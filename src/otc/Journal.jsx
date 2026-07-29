import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';
import { createRecorder } from './voice';
import { saveClip, getClip, deleteClip } from './storage';

const NOTES_KEY = 'otc.audioNotes';

const loadNotes = () => {
  try {
    return JSON.parse(localStorage.getItem(NOTES_KEY)) || [];
  } catch {
    return [];
  }
};

const PROMPTS = [
  'Speak tonight’s line out loud: today’s new experience was X, and I learned Y.',
  'What did your body learn today that your mind hasn’t caught up to yet?',
  'Where did you feel most seen or heard today?',
  'Which lane was today — novelty, mastery, or friction? Say why.',
  'Speak to the person you’ll be in two years. What do they need to hear?',
];

export default function Journal({ profile }) {
  const [notes, setNotes] = useState(loadNotes);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [urls, setUrls] = useState({});
  const recRef = useRef(null);
  const timerRef = useRef(null);
  const prompt = PROMPTS[new Date().getDate() % PROMPTS.length];

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  // hydrate object URLs for stored clips
  useEffect(() => {
    let alive = true;
    notes.forEach((n) => {
      if (urls[n.id]) return;
      getClip(n.id).then((blob) => {
        if (alive && blob)
          setUrls((u) => ({ ...u, [n.id]: URL.createObjectURL(blob) }));
      });
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notes]);

  const start = async () => {
    setError(null);
    try {
      recRef.current = await createRecorder();
      setRecording(true);
      setSeconds(0);
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } catch {
      setError('Microphone access was declined — enable it to record voice entries.');
    }
  };

  const stop = async () => {
    clearInterval(timerRef.current);
    const blob = await recRef.current.stop();
    setRecording(false);
    const id = `a${Date.now()}`;
    await saveClip(id, blob);
    setNotes((n) => [
      { id, date: new Date().toISOString().slice(0, 10), seconds },
      ...n,
    ]);
  };

  const remove = async (id) => {
    await deleteClip(id);
    if (urls[id]) URL.revokeObjectURL(urls[id]);
    setUrls((u) => {
      const next = { ...u };
      delete next[id];
      return next;
    });
    setNotes((n) => n.filter((x) => x.id !== id));
  };

  return (
    <div className="stagger">
      <div className="card" style={{ marginBottom: 20 }}>
        <p className="kicker">Audio journal · heard, even by yourself</p>
        <h2 className="display">
          Your voice keeps the <em>record.</em>
        </h2>
        <p className="dim" style={{ maxWidth: 600 }}>
          Some evenings the sentence wants to be spoken, not typed. Recordings
          stay on this device — a private archive of the voice you are growing
          into.
        </p>
        <p className="anchor-note">{prompt}</p>
        <div className="journal-rec section-gap">
          <button
            className={`rec-btn ${recording ? 'live' : ''}`}
            onClick={recording ? stop : start}
            aria-label={recording ? 'Stop recording' : 'Start recording'}
          >
            {recording ? <Square size={22} /> : <Mic size={24} />}
          </button>
          <span className="dim small">
            {recording
              ? `Recording… ${seconds}s — tap to finish`
              : 'Tap to record tonight’s reflection'}
          </span>
        </div>
        {error && (
          <p className="small" style={{ color: 'var(--clay)' }}>
            {error}
          </p>
        )}
      </div>

      <div className="card">
        <p className="kicker moss">Archive · {notes.length} recording{notes.length === 1 ? '' : 's'}</p>
        {notes.length === 0 ? (
          <p className="dim">No recordings yet. The first one is a friction rep.</p>
        ) : (
          notes.map((n) => (
            <div className="log-entry" key={n.id} style={{ alignItems: 'center' }}>
              <span className="when">{n.date}</span>
              <span>
                {urls[n.id] ? (
                  <audio controls src={urls[n.id]} preload="metadata" />
                ) : (
                  <span className="faint small">loading…</span>
                )}
              </span>
              <button
                className="chip pick"
                onClick={() => remove(n.id)}
                aria-label="Delete recording"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
