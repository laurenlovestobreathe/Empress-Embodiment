import React from 'react';
import { GOAL, IDENTITY_METRICS, MILESTONES } from './data';
import { ProgressRing, MilestoneList, PaceNote } from './Progress';

export default function Journey({ profile, log }) {
  const metric = IDENTITY_METRICS.find((m) => m.id === profile.metricId);
  const byCat = log.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + 1;
    return acc;
  }, {});
  const nextMilestone = MILESTONES.find((m) => m > log.length) || GOAL;

  return (
    <div className="stagger">
      <div className="card">
        <p className="kicker">The journey · becoming {metric?.label}</p>
        <h2 className="display">
          {log.length === 0 ? (
            <>
              Entry <em>one</em> starts the rewrite.
            </>
          ) : (
            <>
              {log.length} {log.length === 1 ? 'entry' : 'entries'} of{' '}
              <em>overwhelming proof.</em>
            </>
          )}
        </h2>
        <div className="ring-wrap">
          <ProgressRing count={log.length} size={220} />
          <div style={{ flex: 1, minWidth: 240 }}>
            <MilestoneList count={log.length} />
            <PaceNote count={log.length} startedAt={profile.startedAt} />
            <p className="dim small" style={{ marginTop: 10 }}>
              Next milestone: <b className="gold-em">{nextMilestone}</b> ·
              lanes so far — novelty {byCat.novelty || 0}, mastery{' '}
              {byCat.mastery || 0}, friction {byCat.friction || 0}.
            </p>
          </div>
        </div>
      </div>

      <div className="card section-gap">
        <p className="kicker moss">The experience log</p>
        {log.length === 0 ? (
          <p className="dim">
            Nothing here yet. Tonight, write one sentence: “Today's new
            experience was X, and I learned Y.” Seeing 100, then 300, then 700
            entries creates overwhelming proof of growth for your self-concept.
          </p>
        ) : (
          [...log]
            .sort((a, b) => b.ts - a.ts)
            .map((e, i) => (
              <div className="log-entry" key={e.id} style={{ animationDelay: `${Math.min(i, 12) * 0.04}s` }}>
                <span className="when">{e.date}</span>
                <span className="what">
                  <b>{e.experience}</b>
                  <span className="dim"> — and I learned {e.learned}</span>
                </span>
                <span className="cat">{e.category}</span>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
