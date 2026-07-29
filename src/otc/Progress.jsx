import React from 'react';
import { GOAL, MILESTONES, WINDOW_DAYS } from './data';

export function ProgressRing({ count, size = 200 }) {
  const r = size / 2 - 10;
  const c = 2 * Math.PI * r;
  const frac = Math.min(1, count / GOAL);
  return (
    <svg
      className="ring-svg"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`${count} of ${GOAL} experiences logged`}
    >
      {MILESTONES.slice(0, 3).map((m, i) => (
        <circle
          key={m}
          cx={size / 2}
          cy={size / 2}
          r={r - 14 - i * 8}
          fill="none"
          stroke={count >= m ? 'rgba(216,171,94,0.35)' : 'rgba(232,226,208,0.07)'}
          strokeWidth="1"
        />
      ))}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(232,226,208,0.1)"
        strokeWidth="6"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="url(#otcGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${c * frac} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dasharray 1s cubic-bezier(.2,.7,.2,1)' }}
      />
      <defs>
        <linearGradient id="otcGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#55764a" />
          <stop offset="100%" stopColor="#eec987" />
        </linearGradient>
      </defs>
      <text x="50%" y="49%" textAnchor="middle" className="big-count">
        {count}
      </text>
      <text x="50%" y="60%" textAnchor="middle" className="of-count">
        OF {GOAL}
      </text>
    </svg>
  );
}

export function MilestoneList({ count }) {
  const labels = {
    100: 'Proof begins',
    300: 'Momentum is visible',
    700: 'Overwhelming evidence',
    1000: 'The identity is yours',
  };
  return (
    <div className="milestones">
      {MILESTONES.map((m) => (
        <div key={m} className={`mile ${count >= m ? 'hit' : ''}`}>
          <span className="dot" />
          <span className="lbl">{m}</span>
          <span className="dim small">{labels[m]}</span>
        </div>
      ))}
    </div>
  );
}

export function PaceNote({ count, startedAt }) {
  const days = Math.max(
    1,
    Math.ceil((Date.now() - (startedAt || Date.now())) / 86400000)
  );
  const rate = count / days;
  const remaining = GOAL - count;
  const daysLeft = rate > 0 ? Math.ceil(remaining / rate) : null;
  const onPace = rate >= GOAL / WINDOW_DAYS;
  return (
    <p className="pace">
      Day <b>{days}</b> of your 730-day window · averaging{' '}
      <b>{rate.toFixed(1)}</b> experiences/day.{' '}
      {count >= GOAL
        ? 'You crossed 1,000. The next thousand is already underway.'
        : onPace
        ? `At this pace you reach 1,000 in ~${daysLeft} days — inside the two-year window.`
        : '1–2 intentional micro-experiences a day reaches 1,000 inside two years.'}
    </p>
  );
}
