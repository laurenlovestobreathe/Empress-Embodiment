import React from 'react';
import { PILLARS, IDENTITY_METRICS } from './data';
import { rankedEvents } from './match';

export default function Events({ profile }) {
  const events = rankedEvents(profile);
  const metric = IDENTITY_METRICS.find((m) => m.id === profile.metricId);
  const arch = profile.voice?.archetype;

  return (
    <div className="stagger">
      <div className="card" style={{ marginBottom: 20 }}>
        <p className="kicker">Curated events · Regenerative Summit constellation</p>
        <h2 className="display">
          Align your <em>belonging</em> accordingly.
        </h2>
        <p className="dim" style={{ maxWidth: 640 }}>
          How space, presence, movement, and sound drive cellular regeneration —
          and in turn, regeneration of the economy and planet. Each gathering is
          scored against your resonance
          {arch ? (
            <>
              {' '}
              (<span className="gold-em">{arch.name}</span>)
            </>
          ) : null}
          , your primary metric ({metric?.label}), and your two-year vision.
        </p>
      </div>

      <div className="event-grid">
        {events.map((e, i) => (
          <div
            className={`event-card ${i === 0 ? 'top' : ''}`}
            key={e.id}
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <div className="pillar">{PILLARS[e.pillar]}</div>
            <h4>{e.title}</h4>
            <div className="meta">
              {e.format} · {e.when}
            </div>
            <p className="desc">{e.desc}</p>
            <div className="res-meter">
              <span>Resonance</span>
              <span className="track">
                <i style={{ width: `${e.score}%` }} />
              </span>
              <span className="pct">{e.score}%</span>
            </div>
            {i === 0 && (
              <p className="small" style={{ color: 'var(--gold-bright)', marginTop: 12, marginBottom: 0 }}>
                Strongest match for who you are becoming.
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
