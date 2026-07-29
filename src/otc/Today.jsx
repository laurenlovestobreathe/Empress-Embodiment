import React, { useEffect, useState } from 'react';
import { Check, Feather } from 'lucide-react';
import { MICRO_STACK, IDENTITY_METRICS } from './data';
import { ProgressRing, MilestoneList, PaceNote } from './Progress';

const DAY_KEY = 'otc.day';
const todayStr = () => new Date().toISOString().slice(0, 10);

function loadDay() {
  try {
    const d = JSON.parse(localStorage.getItem(DAY_KEY));
    return d && d.date === todayStr() ? d : { date: todayStr(), done: {} };
  } catch {
    return { date: todayStr(), done: {} };
  }
}

export default function Today({ profile, log, onAddEntry }) {
  const [day, setDay] = useState(loadDay);
  const [experience, setExperience] = useState('');
  const [learned, setLearned] = useState('');
  const [category, setCategory] = useState('novelty');
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    localStorage.setItem(DAY_KEY, JSON.stringify(day));
  }, [day]);

  const metric = IDENTITY_METRICS.find((m) => m.id === profile.metricId);
  const doneCount = Object.keys(day.done).length;

  const toggle = (item, catKey) => {
    setDay((d) => {
      const done = { ...d.done };
      if (done[item.id]) delete done[item.id];
      else done[item.id] = catKey;
      return { ...d, done };
    });
    if (!day.done[item.id]) {
      setCategory(catKey);
      if (!experience) setExperience(item.title);
    }
  };

  const submit = () => {
    if (!experience.trim() || !learned.trim()) return;
    onAddEntry({
      id: `e${Date.now()}`,
      date: todayStr(),
      ts: Date.now(),
      experience: experience.trim(),
      learned: learned.trim(),
      category,
    });
    setExperience('');
    setLearned('');
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2400);
  };

  return (
    <div className="grid-2 stagger">
      <div>
        <div className="card">
          <p className="kicker">Today's stack · building {metric?.label}</p>
          <h3 className="card-title">1 to 2 micro-experiences. That's the whole game.</h3>
          <p className="dim small">
            {doneCount === 0
              ? 'Novelty spurs neuroplasticity, mastery builds self-efficacy, friction widens the comfort zone. Pick from any lane.'
              : doneCount === 1
              ? 'One down. A second is a bonus — beyond two is diminishing returns.'
              : 'Stack complete. Log it below and let it compound.'}
          </p>
          {profile.anchor?.habit && (
            <p className="anchor-note">
              After <b>{profile.anchor.habit}</b>, I will <b>{profile.anchor.micro}</b>.
            </p>
          )}
          <hr className="divider" />
          {Object.entries(MICRO_STACK).map(([catKey, cat]) => (
            <div className="stack-cat" key={catKey}>
              <div className="cat-head">
                <span className="t">{cat.label}</span>
                <span className="s">{cat.sub}</span>
              </div>
              {cat.items.map((item) => (
                <div
                  key={item.id}
                  className={`micro ${day.done[item.id] ? 'done' : ''}`}
                  onClick={() => toggle(item, catKey)}
                  role="checkbox"
                  aria-checked={!!day.done[item.id]}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && toggle(item, catKey)}
                >
                  <span className="tick">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>
                    <div className="t">{item.title}</div>
                    <div className="d">{item.detail}</div>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="card section-gap">
          <p className="kicker moss">Evening · the 1-line experience log</p>
          <h3 className="card-title">
            “Today's new experience was X, and I learned Y.”
          </h3>
          <div className="log-form">
            <label className="field">Today's new experience was…</label>
            <input
              type="text"
              value={experience}
              placeholder="a hard conversation I'd been avoiding"
              onChange={(e) => setExperience(e.target.value)}
            />
            <label className="field">…and I learned</label>
            <input
              type="text"
              value={learned}
              placeholder="the dread was worse than the conversation"
              onChange={(e) => setLearned(e.target.value)}
            />
            <div className="row">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ width: 'auto' }}
              >
                <option value="novelty">Novelty</option>
                <option value="mastery">Mastery</option>
                <option value="friction">Friction</option>
              </select>
              <button
                className="btn btn-gold btn-sm"
                disabled={!experience.trim() || !learned.trim()}
                onClick={submit}
              >
                <Feather size={14} style={{ verticalAlign: '-2px' }} /> Log entry #
                {log.length + 1}
              </button>
              {savedFlash && (
                <span className="small" style={{ color: 'var(--moss)' }}>
                  Wired in. Neurons that fire together, wire together.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <p className="kicker">Proof of growth</p>
        <div className="ring-wrap">
          <ProgressRing count={log.length} />
          <MilestoneList count={log.length} />
        </div>
        <PaceNote count={log.length} startedAt={profile.startedAt} />
      </div>
    </div>
  );
}
