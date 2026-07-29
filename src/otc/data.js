// One Thousand Club — domain data
// The next 1,000 experiences shape who you become in the next two years.

export const GOAL = 1000;
export const WINDOW_DAYS = 730;
export const MILESTONES = [100, 300, 700, 1000];

export const IDENTITY_METRICS = [
  {
    id: 'resilient',
    label: 'Resilient',
    line: 'I recover, adapt, and grow stronger through friction.',
    tags: ['friction', 'grounding', 'recovery', 'movement'],
  },
  {
    id: 'decisive',
    label: 'Decisive',
    line: 'I choose fast, commit fully, and learn from the outcome.',
    tags: ['friction', 'mastery', 'leadership', 'space'],
  },
  {
    id: 'creative',
    label: 'Creative',
    line: 'I make one small finished thing every day.',
    tags: ['novelty', 'mastery', 'expression', 'sound'],
  },
  {
    id: 'articulate',
    label: 'Articulate',
    line: 'My voice carries exactly what I mean, when it matters.',
    tags: ['sound', 'expression', 'friction', 'presence'],
  },
  {
    id: 'connected',
    label: 'Connected',
    line: 'I gather to be seen and heard, and I see and hear others.',
    tags: ['presence', 'belonging', 'novelty', 'space'],
  },
  {
    id: 'regenerative',
    label: 'Regenerative',
    line: 'My habits regenerate my cells, my community, and my economy.',
    tags: ['grounding', 'movement', 'presence', 'recovery'],
  },
];

// The Daily Micro-Experience Stack — 1 to 2 per day reaches ~1,000 in 730 days.
export const MICRO_STACK = {
  novelty: {
    label: 'Novelty',
    sub: 'Neuroplasticity — force the brain off autopilot',
    items: [
      {
        id: 'reverse-route',
        title: 'The Reverse Route',
        detail:
          'Take a completely different way home, brush your teeth with your non-dominant hand, or work from a new physical spot.',
      },
      {
        id: 'micro-exploration',
        title: 'Micro-Exploration',
        detail:
          'Read 1 article or listen to 10 minutes on a subject completely outside your field.',
      },
      {
        id: 'perspective-swap',
        title: 'Perspective Swap',
        detail:
          'Ask someone with a radically different background, age, or worldview how they approach a daily challenge.',
      },
    ],
  },
  mastery: {
    label: 'Mastery',
    sub: 'Self-efficacy — build a track record of handling it',
    items: [
      {
        id: 'deliberate-practice',
        title: '10-Minute Deliberate Practice',
        detail:
          'Practice a skill at the precise edge of your ability — where you fail 15–20% of the time.',
      },
      {
        id: 'micro-creation',
        title: 'Micro-Creation',
        detail:
          'Produce one small finished artifact today — a code snippet, a paragraph, a drawing, a meal modification.',
      },
      {
        id: 'decision-fasting',
        title: 'Decision Fasting',
        detail:
          'Make one non-critical decision in under 5 seconds to train decisiveness.',
      },
    ],
  },
  friction: {
    label: 'Friction',
    sub: 'Emotional expansion — widen the comfort zone',
    items: [
      {
        id: 'courage-call',
        title: 'The 5-Second Courage Call',
        detail:
          'Send the email, start the conversation, or speak up within 5 seconds of thinking about it.',
      },
      {
        id: 'micro-rejection',
        title: 'Micro-Rejection Practice',
        detail:
          'Ask for a small favor or accommodation where a "no" is possible.',
      },
      {
        id: 'boundary',
        title: 'Boundary Enforcement',
        detail:
          'Say a clear, polite "no" to a low-priority request without an elaborate excuse.',
      },
    ],
  },
};

// Voice resonance archetypes, mapped to the four summit pillars.
export const ARCHETYPES = [
  {
    id: 'anchor',
    name: 'The Anchor',
    pillar: 'space',
    quality: 'Low, steady resonance',
    line: 'Your voice holds ground. Rooms settle around your frequency.',
    affinities: ['grounding', 'space', 'recovery', 'belonging'],
  },
  {
    id: 'current',
    name: 'The Current',
    pillar: 'movement',
    quality: 'Flowing, rhythmic tempo',
    line: 'Your voice moves. You carry momentum into every circle you join.',
    affinities: ['movement', 'friction', 'leadership', 'novelty'],
  },
  {
    id: 'beacon',
    name: 'The Beacon',
    pillar: 'sound',
    quality: 'Bright, projected clarity',
    line: 'Your voice cuts through. People remember what you say.',
    affinities: ['sound', 'expression', 'mastery', 'leadership'],
  },
  {
    id: 'tide',
    name: 'The Tide',
    pillar: 'presence',
    quality: 'Expressive, wide dynamic range',
    line: 'Your voice breathes. You make people feel seen and heard.',
    affinities: ['presence', 'belonging', 'expression', 'novelty'],
  },
];

// Curated events — the Regenerative Summit constellation.
// Pillars: space, presence, movement, sound → cellular regeneration →
// regeneration of the economy & planet.
export const EVENTS = [
  {
    id: 'summit',
    title: 'Regenerative Summit',
    pillar: 'all',
    format: 'Flagship · 3 days',
    when: 'Equinox weekend',
    tags: ['space', 'presence', 'movement', 'sound', 'belonging', 'grounding'],
    desc: 'How space, presence, movement, and sound drive cellular regeneration — and in turn, regeneration of the economy and planet.',
  },
  {
    id: 'voice-circle',
    title: 'Voice Activation Circle',
    pillar: 'sound',
    format: 'Circle · 2 hrs',
    when: 'Weekly, Thursday',
    tags: ['sound', 'expression', 'presence', 'friction'],
    desc: 'Toning, resonance work, and 90-second spoken activations. Practice being heard at cellular volume.',
  },
  {
    id: 'stillness',
    title: 'Breath & Stillness Immersion',
    pillar: 'presence',
    format: 'Immersion · half day',
    when: 'New moon',
    tags: ['presence', 'grounding', 'recovery'],
    desc: 'Long-exhale breathwork and unstructured stillness. Downshift the nervous system so regeneration can begin.',
  },
  {
    id: 'somatic-lab',
    title: 'Somatic Strength Lab',
    pillar: 'movement',
    format: 'Lab · 90 min',
    when: 'Twice weekly',
    tags: ['movement', 'friction', 'recovery', 'mastery'],
    desc: 'Load, spiral, and ground. Strength practice at the edge where the body rewrites its predictive baseline.',
  },
  {
    id: 'belonging-studio',
    title: 'Architecture of Belonging',
    pillar: 'space',
    format: 'Studio · evening',
    when: 'Monthly',
    tags: ['space', 'belonging', 'novelty', 'leadership'],
    desc: 'Design the physical and social spaces that make gathering inevitable. Bring one room you want to change.',
  },
  {
    id: 'decision-dojo',
    title: 'Decision Dojo',
    pillar: 'movement',
    format: 'Dojo · 75 min',
    when: 'Biweekly',
    tags: ['friction', 'leadership', 'mastery', 'movement'],
    desc: 'Timed calls, micro-rejection reps, and boundary drills. Decisiveness as a trainable tissue.',
  },
  {
    id: 'skill-salon',
    title: 'Skill Exchange Salon',
    pillar: 'presence',
    format: 'Salon · evening',
    when: 'Monthly',
    tags: ['mastery', 'novelty', 'belonging', 'expression'],
    desc: 'Give what you have. Ten-minute teachings traded across the membership — arrive a student, leave a teacher.',
  },
  {
    id: 'cold-courage',
    title: 'Cold Water & Courage',
    pillar: 'movement',
    format: 'Outdoor · dawn',
    when: 'Weekly, Sunday',
    tags: ['friction', 'grounding', 'recovery', 'movement'],
    desc: 'Cold immersion with a courage call after. The comfort zone widens one gasp at a time.',
  },
  {
    id: 'sound-bath',
    title: 'Cellular Sound Bath',
    pillar: 'sound',
    format: 'Bath · 2 hrs',
    when: 'Full moon',
    tags: ['sound', 'recovery', 'presence', 'grounding'],
    desc: 'Gong, voice, and frequency work aimed at the tissue level. Resonance as a longevity practice.',
  },
];

// Seeded members for the skill-swap floor.
export const COMMUNITY = [
  {
    id: 'm1',
    name: 'Amara O.',
    archetype: 'anchor',
    metric: 'regenerative',
    offers: ['breathwork', 'fermentation', 'facilitation'],
    wants: ['public speaking', 'video editing'],
  },
  {
    id: 'm2',
    name: 'Jonah P.',
    archetype: 'beacon',
    metric: 'articulate',
    offers: ['public speaking', 'copywriting'],
    wants: ['breathwork', 'strength training'],
  },
  {
    id: 'm3',
    name: 'Sofia R.',
    archetype: 'tide',
    metric: 'connected',
    offers: ['somatic movement', 'event hosting'],
    wants: ['fundraising', 'permaculture'],
  },
  {
    id: 'm4',
    name: 'Dev K.',
    archetype: 'current',
    metric: 'decisive',
    offers: ['strength training', 'negotiation'],
    wants: ['sound healing', 'copywriting'],
  },
  {
    id: 'm5',
    name: 'Lena M.',
    archetype: 'anchor',
    metric: 'creative',
    offers: ['sound healing', 'illustration'],
    wants: ['facilitation', 'negotiation'],
  },
  {
    id: 'm6',
    name: 'Theo B.',
    archetype: 'tide',
    metric: 'resilient',
    offers: ['permaculture', 'cold exposure coaching'],
    wants: ['illustration', 'event hosting'],
  },
];

export const PILLARS = {
  space: 'Space',
  presence: 'Presence',
  movement: 'Movement',
  sound: 'Sound',
  all: 'All four pillars',
};
