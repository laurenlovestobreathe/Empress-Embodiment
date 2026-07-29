// In-browser voice resonance analysis. Nothing leaves the device:
// audio is analyzed live via Web Audio and only derived numbers are kept.

import { ARCHETYPES } from './data';

function autocorrelatePitch(buf, sampleRate) {
  // Returns fundamental frequency in Hz, or 0 if the frame is unvoiced.
  const SIZE = buf.length;
  let rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / SIZE);
  if (rms < 0.008) return { pitch: 0, rms };

  const minLag = Math.floor(sampleRate / 400); // 400 Hz ceiling
  const maxLag = Math.floor(sampleRate / 70); // 70 Hz floor
  let bestLag = -1;
  let bestCorr = 0;
  for (let lag = minLag; lag <= maxLag && lag < SIZE / 2; lag++) {
    let corr = 0;
    for (let i = 0; i < SIZE - lag; i++) corr += buf[i] * buf[i + lag];
    corr /= SIZE - lag;
    if (corr > bestCorr) {
      bestCorr = corr;
      bestLag = lag;
    }
  }
  if (bestLag === -1 || bestCorr < rms * rms * 0.3) return { pitch: 0, rms };
  return { pitch: sampleRate / bestLag, rms };
}

function spectralCentroid(freqData, sampleRate, fftSize) {
  let num = 0;
  let den = 0;
  for (let i = 0; i < freqData.length; i++) {
    const mag = Math.pow(10, freqData[i] / 20);
    num += mag * (i * sampleRate) / fftSize;
    den += mag;
  }
  return den > 0 ? num / den : 0;
}

const median = (a) =>
  a.length ? [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)] : 0;
const mean = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0);
const cv = (a) => {
  const m = mean(a);
  if (!m) return 0;
  const sd = Math.sqrt(mean(a.map((v) => (v - m) * (v - m))));
  return sd / m;
};
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// Records for `durationMs`, streaming a 0..1 level to `onLevel`,
// then resolves with a resonance profile.
export function captureVoiceProfile({ durationMs = 9000, onLevel } = {}) {
  return new Promise(async (resolve, reject) => {
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      reject(new Error('mic-denied'));
      return;
    }

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    source.connect(analyser);

    const timeBuf = new Float32Array(analyser.fftSize);
    const freqBuf = new Float32Array(analyser.frequencyBinCount);
    const pitches = [];
    const energies = [];
    const centroids = [];
    let voiced = 0;
    let total = 0;

    const started = performance.now();
    const timer = setInterval(() => {
      analyser.getFloatTimeDomainData(timeBuf);
      analyser.getFloatFrequencyData(freqBuf);
      const { pitch, rms } = autocorrelatePitch(timeBuf, ctx.sampleRate);
      total += 1;
      energies.push(rms);
      if (onLevel) onLevel(clamp01(rms * 8));
      if (pitch > 0) {
        voiced += 1;
        pitches.push(pitch);
        centroids.push(spectralCentroid(freqBuf, ctx.sampleRate, analyser.fftSize));
      }
      if (performance.now() - started >= durationMs) {
        clearInterval(timer);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close();
        if (pitches.length < 8) {
          reject(new Error('too-quiet'));
          return;
        }
        resolve(buildProfile({ pitches, energies, centroids, voiced, total }));
      }
    }, 60);
  });
}

function buildProfile({ pitches, energies, centroids, voiced, total }) {
  const medPitch = median(pitches);
  const pitchNorm = clamp01((medPitch - 85) / (280 - 85)); // 0 deep … 1 high
  const express = clamp01(cv(pitches) / 0.35); // pitch range used
  const steady = clamp01(1 - cv(energies.filter((e) => e > 0.004)) / 0.9);
  const bright = clamp01((mean(centroids) - 400) / 2600); // timbre brilliance
  const flow = clamp01(voiced / Math.max(1, total) / 0.8); // voiced-time ratio

  const scores = {
    anchor: 0.55 * (1 - pitchNorm) + 0.45 * steady,
    beacon: 0.55 * bright + 0.25 * flow + 0.2 * steady,
    current: 0.5 * flow + 0.3 * (1 - bright) + 0.2 * express,
    tide: 0.6 * express + 0.25 * (1 - steady) + 0.15 * bright,
  };
  const sum = Object.values(scores).reduce((s, v) => s + v, 0);
  Object.keys(scores).forEach((k) => (scores[k] = scores[k] / sum));
  const archetypeId = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];

  return {
    capturedAt: Date.now(),
    medianPitchHz: Math.round(medPitch),
    features: {
      pitch: pitchNorm,
      expressiveness: express,
      steadiness: steady,
      brightness: bright,
      flow,
    },
    scores,
    archetypeId,
    archetype: ARCHETYPES.find((a) => a.id === archetypeId),
  };
}

// Simple voice-note recorder for the audio journal.
export async function createRecorder() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const chunks = [];
  const rec = new MediaRecorder(stream);
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const stopped = new Promise((resolve) => {
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      resolve(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
    };
  });
  rec.start();
  return {
    stop: () => {
      if (rec.state !== 'inactive') rec.stop();
      return stopped;
    },
  };
}
