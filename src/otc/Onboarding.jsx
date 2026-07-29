import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { IDENTITY_METRICS } from './data';
import VoiceCapture from './VoiceCapture';

const parseSkills = (s) =>
  s
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [metricId, setMetricId] = useState(null);
  const [vision, setVision] = useState('');
  const [habit, setHabit] = useState('');
  const [micro, setMicro] = useState('');
  const [have, setHave] = useState('');
  const [want, setWant] = useState('');
  const [voice, setVoice] = useState(null);

  const finish = () => {
    onComplete({
      name: name.trim() || 'Member',
      metricId,
      vision: vision.trim(),
      anchor: { habit: habit.trim(), micro: micro.trim() },
      skillsHave: parseSkills(have),
      skillsWant: parseSkills(want),
      voice,
      startedAt: Date.now(),
    });
  };

  const steps = [
    // 0 — welcome
    <div key="w">
      <p className="kicker">One Thousand Club</p>
      <h2 className="display">
        Who are you <em>becoming?</em>
      </h2>
      <p className="dim" style={{ maxWidth: 560 }}>
        The neuroscience is clear: your next 1,000 experiences will shape who
        you become in the next two years. Unsatisfied with some aspects of the
        past? Direct your consciousness to the identity you want to step into —
        and we align those next 1,000 experiences to rewrite the future,
        together, today.
      </p>
      <label className="field">What should the circle call you?</label>
      <input
        type="text"
        value={name}
        placeholder="Your name"
        onChange={(e) => setName(e.target.value)}
      />
      <div className="onboard-actions">
        <button className="btn btn-gold" onClick={() => setStep(1)}>
          Begin <ArrowRight size={15} style={{ verticalAlign: '-2px' }} />
        </button>
      </div>
    </div>,

    // 1 — primary metric
    <div key="m">
      <p className="kicker">Step one</p>
      <h2 className="display">
        Pick <em>one</em> primary metric.
      </h2>
      <p className="dim">
        What identity trait do you want to build over the next two years?
        Neurons that fire together, wire together — one clear trait focuses a
        thousand firings.
      </p>
      <div className="metric-grid">
        {IDENTITY_METRICS.map((m) => (
          <button
            key={m.id}
            className={`metric-card ${metricId === m.id ? 'on' : ''}`}
            onClick={() => setMetricId(m.id)}
          >
            <div className="name">{m.label}</div>
            <div className="line">{m.line}</div>
          </button>
        ))}
      </div>
      <div className="onboard-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => setStep(0)}>
          Back
        </button>
        <button className="btn btn-gold" disabled={!metricId} onClick={() => setStep(2)}>
          Continue
        </button>
      </div>
    </div>,

    // 2 — two-year vision
    <div key="v">
      <p className="kicker">Step two</p>
      <h2 className="display">
        Two years from today, <em>who answers to your name?</em>
      </h2>
      <p className="dim">
        Describe the person you are stepping into. We use this to align your
        events, swaps, and daily stack. Mention what matters: presence, sound,
        movement, space, belonging, mastery…
      </p>
      <label className="field">In two years, I am…</label>
      <textarea
        value={vision}
        placeholder="e.g., A grounded, articulate founder who leads regenerative gatherings and moves every day…"
        onChange={(e) => setVision(e.target.value)}
      />
      <div className="onboard-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => setStep(1)}>
          Back
        </button>
        <button className="btn btn-gold" disabled={!vision.trim()} onClick={() => setStep(3)}>
          Continue
        </button>
      </div>
    </div>,

    // 3 — anchor habit
    <div key="a">
      <p className="kicker">Step three</p>
      <h2 className="display">
        Anchor to a routine you <em>already</em> do.
      </h2>
      <p className="dim">
        Pair a micro-experience with a habit you do without thinking. The
        formula: after [existing habit], I will [micro-experience].
      </p>
      <label className="field">After…</label>
      <input
        type="text"
        value={habit}
        placeholder="my morning coffee"
        onChange={(e) => setHabit(e.target.value)}
      />
      <label className="field">I will…</label>
      <input
        type="text"
        value={micro}
        placeholder="do 5 minutes of deliberate practice"
        onChange={(e) => setMicro(e.target.value)}
      />
      {habit.trim() && micro.trim() && (
        <p className="anchor-note">
          After <b>{habit.trim()}</b>, I will <b>{micro.trim()}</b>.
        </p>
      )}
      <div className="onboard-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => setStep(2)}>
          Back
        </button>
        <button
          className="btn btn-gold"
          disabled={!habit.trim() || !micro.trim()}
          onClick={() => setStep(4)}
        >
          Continue
        </button>
      </div>
    </div>,

    // 4 — skills
    <div key="s">
      <p className="kicker">Step four</p>
      <h2 className="display">
        Give what you have. <em>Gather what you seek.</em>
      </h2>
      <p className="dim">
        The club runs on skill exchange. List what you can teach in ten
        minutes, and what you want to learn. Separate skills with commas.
      </p>
      <label className="field">I can offer</label>
      <input
        type="text"
        value={have}
        placeholder="breathwork, copywriting, sound healing…"
        onChange={(e) => setHave(e.target.value)}
      />
      <label className="field">I want to learn</label>
      <input
        type="text"
        value={want}
        placeholder="public speaking, permaculture, negotiation…"
        onChange={(e) => setWant(e.target.value)}
      />
      <div className="onboard-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => setStep(3)}>
          Back
        </button>
        <button
          className="btn btn-gold"
          disabled={!parseSkills(have).length || !parseSkills(want).length}
          onClick={() => setStep(5)}
        >
          Continue
        </button>
      </div>
    </div>,

    // 5 — voice
    <div key="vc">
      <p className="kicker">Final step</p>
      <h2 className="display">
        Let the club <em>hear</em> you.
      </h2>
      <p className="dim">
        Belonging is a frequency. Your resonance archetype tunes which circles,
        summits, and swaps we place you in.
      </p>
      <VoiceCapture voice={voice} onCaptured={setVoice} />
      <div className="onboard-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => setStep(4)}>
          Back
        </button>
        <button className="btn btn-gold" disabled={!voice} onClick={finish}>
          Enter the club
        </button>
      </div>
    </div>,
  ];

  return (
    <div className="onboard card">
      <div className="onboard-step">
        {String(step + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
      </div>
      {steps[step]}
    </div>
  );
}
