// Matching engine: profile → events, and offers/wants → community swaps.

import { ARCHETYPES, EVENTS, IDENTITY_METRICS } from './data';

const norm = (s) => s.trim().toLowerCase();

// Score an event 0..100 against the member's identity metric,
// voice archetype affinities, and 2-year vision keywords.
export function scoreEvent(event, profile) {
  if (!profile) return 0;
  const metric = IDENTITY_METRICS.find((m) => m.id === profile.metricId);
  const arch = ARCHETYPES.find((a) => a.id === profile.voice?.archetypeId);
  const vision = norm(profile.vision || '');

  let score = 0;
  if (metric) {
    const hits = event.tags.filter((t) => metric.tags.includes(t)).length;
    score += 40 * Math.min(1, hits / 2);
  }
  if (arch) {
    const hits = event.tags.filter((t) => arch.affinities.includes(t)).length;
    score += 35 * Math.min(1, hits / 2);
    if (event.pillar === arch.pillar || event.pillar === 'all') score += 10;
  }
  if (vision) {
    const hits = event.tags.filter((t) => vision.includes(t)).length;
    score += 15 * Math.min(1, hits / 1);
  }
  return Math.round(score);
}

export function rankedEvents(profile) {
  return EVENTS.map((e) => ({ ...e, score: scoreEvent(e, profile) })).sort(
    (a, b) => b.score - a.score
  );
}

// Skill-swap matches between the member and a community member.
export function swapMatch(member, profile) {
  const offers = (profile.skillsHave || []).map(norm);
  const wants = (profile.skillsWant || []).map(norm);
  const theirOffers = member.offers.map(norm);
  const theirWants = member.wants.map(norm);

  const youLearn = member.offers.filter((s) => wants.includes(norm(s)));
  const youTeach = (profile.skillsHave || []).filter((s) =>
    theirWants.includes(norm(s))
  );
  const mutual = youLearn.length > 0 && youTeach.length > 0;
  const score =
    youLearn.length * 2 +
    youTeach.length * 2 +
    (mutual ? 3 : 0) +
    (member.archetype === profile.voice?.archetypeId ? 1 : 0) +
    theirOffers.filter((s) => offers.includes(s)).length * 0; // parity, no bonus

  return { member, youLearn, youTeach, mutual, score };
}

export function rankedSwaps(community, profile) {
  return community
    .map((m) => swapMatch(m, profile))
    .sort((a, b) => b.score - a.score);
}
