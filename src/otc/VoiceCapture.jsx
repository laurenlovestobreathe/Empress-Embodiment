import React, { useRef, useState } from 'react';
import { Mic } from 'lucide-react';
import { captureVoiceProfile } from './voice';
import { ARCHETYPES } from './data';

const MANTRA =
  '“I direct my consciousness to the identity I am stepping into. My next ' +
  'thousand experiences are mine to choose. I give what I have, I gather to ' +
  'be seen and heard, and I align my belonging accordingly.”';

const FEATURE_LABELS = {
  steadiness: 'Steadiness',
  expressiveness: 'Expressiveness',
  brightness: 'Brightness',
  flow: 'Flow',
  pitch: 'Pitch height',
};

export default function VoiceCapture({ voice, onCaptured }) {
  const [state, setState] = useState(voice ? 'done' : 'idle'); // idle|listening|done|error
  const [error, setError] = useState(null);
  const ringRefs = [useRef(null), useRef(null), useRef(null)];

  const start = async () => {
    setError(null);
    setState('listening');
    try {
      const profile = await captureVoiceProfile({
        durationMs: 9000,
        onLevel: (lvl) => {
          ringRefs.forEach((r, i) => {
            if (r.current)
              r.current.style.transform = `scale(${1 + lvl * (0.16 - i * 0.04)})`;
          });
        },
      });
      onCaptured(profile);
      setState('done');
    } catch (e) {
      setError(
        e.message === 'mic-denied'
          ? 'Microphone access was declined. You can pick your archetype below instead.'
          : 'We could not hear enough voice — find a quieter spot and speak a little louder.'
      );
      setState('error');
    }
  };

  const pickManually = (arch) => {
    onCaptured({
      capturedAt: Date.now(),
      manual: true,
      medianPitchHz: null,
      features: null,
      scores: null,
      archetypeId: arch.id,
      archetype: arch,
    });
    setState('done');
  };

  return (
    <div className="voice-stage">
      <div className={`resonance-orb ${state === 'listening' ? 'listening' : ''}`}>
        <span className="ring" ref={ringRefs[0]} />
        <span className="ring r2" ref={ringRefs[1]} />
        <span className="ring r3" ref={ringRefs[2]} />
        <span className="core">
          <Mic size={30} />
        </span>
      </div>

      {state === 'idle' && (
        <>
          <p className="mantra">{MANTRA}</p>
          <p className="dim small" style={{ textAlign: 'center', maxWidth: 480 }}>
            Read the vow aloud for nine seconds. Your voice is analyzed on this
            device only — we keep the resonance signature, never the recording.
          </p>
          <button className="btn btn-gold" style={{ marginTop: 18 }} onClick={start}>
            Begin voice attunement
          </button>
        </>
      )}

      {state === 'listening' && (
        <>
          <p className="mantra">{MANTRA}</p>
          <p className="small" style={{ color: 'var(--gold-bright)' }}>
            Listening… keep speaking.
          </p>
        </>
      )}

      {state === 'error' && (
        <>
          <p className="dim small" style={{ textAlign: 'center', maxWidth: 460 }}>
            {error}
          </p>
          <div className="onboard-actions" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="btn btn-ghost btn-sm" onClick={start}>
              Try again
            </button>
            {ARCHETYPES.map((a) => (
              <button key={a.id} className="chip pick" onClick={() => pickManually(a)}>
                {a.name}
              </button>
            ))}
          </div>
        </>
      )}

      {state === 'done' && voice && (
        <div style={{ width: '100%', maxWidth: 520 }}>
          <div className="arch-result">
            <p className="kicker">Your resonance archetype</p>
            <div className="arch-name">{voice.archetype.name}</div>
            <p className="dim" style={{ marginTop: 6 }}>
              {voice.archetype.line}
            </p>
            <p className="faint small">
              {voice.archetype.quality}
              {voice.medianPitchHz ? ` · median pitch ${voice.medianPitchHz} Hz` : ''}
              {' · pillar: '}
              {voice.archetype.pillar}
            </p>
          </div>
          {voice.features && (
            <div className="feature-rows">
              {Object.entries(voice.features).map(([k, v]) => (
                <div key={k} className="feature-row">
                  <span className="dim">{FEATURE_LABELS[k]}</span>
                  <span className="bar">
                    <i style={{ width: `${Math.round(v * 100)}%` }} />
                  </span>
                  <span className="val">{Math.round(v * 100)}</span>
                </div>
              ))}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <button className="btn btn-ghost btn-sm" onClick={start}>
              Re-attune voice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
