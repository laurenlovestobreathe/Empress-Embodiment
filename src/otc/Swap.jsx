import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { COMMUNITY, ARCHETYPES } from './data';
import { rankedSwaps } from './match';

const parseSkills = (s) =>
  s
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

export default function Swap({ profile, onUpdateProfile }) {
  const [have, setHave] = useState((profile.skillsHave || []).join(', '));
  const [want, setWant] = useState((profile.skillsWant || []).join(', '));
  const [editing, setEditing] = useState(false);

  const matches = rankedSwaps(COMMUNITY, profile);

  const save = () => {
    onUpdateProfile({
      ...profile,
      skillsHave: parseSkills(have),
      skillsWant: parseSkills(want),
    });
    setEditing(false);
  };

  return (
    <div className="stagger">
      <div className="card" style={{ marginBottom: 20 }}>
        <p className="kicker">Skill swap · give what you have</p>
        <h2 className="display">
          Arrive a student. <em>Leave a teacher.</em>
        </h2>
        <p className="dim" style={{ maxWidth: 620 }}>
          Ten-minute teachings traded across the membership. A mutual swap —
          you teach them, they teach you — is a double mastery experience: two
          entries for your log in one sitting.
        </p>
        <div className="row" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
          {(profile.skillsHave || []).map((s) => (
            <span className="chip gold" key={`h-${s}`}>
              offers · {s}
            </span>
          ))}
          {(profile.skillsWant || []).map((s) => (
            <span className="chip moss" key={`w-${s}`}>
              seeks · {s}
            </span>
          ))}
          <button className="chip pick" onClick={() => setEditing((v) => !v)}>
            <RefreshCw size={12} /> edit skills
          </button>
        </div>
        {editing && (
          <div className="log-form" style={{ maxWidth: 560 }}>
            <label className="field">I can offer</label>
            <input type="text" value={have} onChange={(e) => setHave(e.target.value)} />
            <label className="field">I want to learn</label>
            <input type="text" value={want} onChange={(e) => setWant(e.target.value)} />
            <div className="row">
              <button className="btn btn-gold btn-sm" onClick={save}>
                Save
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="event-grid">
        {matches.map(({ member, youLearn, youTeach, mutual }, i) => {
          const arch = ARCHETYPES.find((a) => a.id === member.archetype);
          return (
            <div
              className={`swap-card ${mutual ? 'mutual' : ''}`}
              key={member.id}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="swap-head">
                <span className="avatar">{member.name[0]}</span>
                <span>
                  <div style={{ fontWeight: 500 }}>{member.name}</div>
                  <div className="faint small">
                    {arch?.name} · building {member.metric}
                  </div>
                </span>
                {mutual && (
                  <span className="mutual-badge" style={{ marginLeft: 'auto' }}>
                    mutual swap
                  </span>
                )}
              </div>
              <div className="swap-lines">
                <span className="lane">
                  {youLearn.length ? (
                    <>
                      They teach you <b>{youLearn.join(', ')}</b>
                    </>
                  ) : (
                    <>
                      They offer <b>{member.offers.join(', ')}</b>
                    </>
                  )}
                </span>
                <span className="lane">
                  {youTeach.length ? (
                    <>
                      You teach them <b>{youTeach.join(', ')}</b>
                    </>
                  ) : (
                    <>
                      They seek <b>{member.wants.join(', ')}</b>
                    </>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
