# 1000 · One Thousand Club

**Who are you becoming? Align your belonging accordingly.**

The neuroscience shows that your next 1,000 experiences will shape who you
become in the next two years. One Thousand Club is a membership app that
aligns those experiences to the identity you want to step into — together,
today.

We are a collective that creates belonging and measures its biometrics as a
core pillar of longevity. Our ethos: give what you have, gather to be seen and
heard, and find the keys to freedom through alignment & resonance in the
community.

## What the app does

- **Onboarding** — the three-part framework:
  1. **Pick 1 primary metric** — the identity trait to build in 2 years
     (Resilient, Decisive, Creative, Articulate, Connected, Regenerative).
  2. **Anchor to existing routines** — "After [morning coffee], I will
     [5 minutes of deliberate practice]."
  3. **A 1-line experience log** — "Today's new experience was X, and I
     learned Y." Milestones at 100, 300, 700 build overwhelming proof of
     growth for your self-concept.
- **Voice biometrics** — a 9-second on-device voice attunement (Web Audio
  pitch, steadiness, brightness, expressiveness, flow) categorizes each member
  into a resonance archetype: **The Anchor** (space), **The Current**
  (movement), **The Beacon** (sound), or **The Tide** (presence). Only the
  derived signature is kept; the recording never leaves the device.
- **Today's stack** — 1–2 daily micro-experiences across three lanes of brain
  activation: **Novelty** (neuroplasticity), **Mastery** (self-efficacy), and
  **Friction** (emotional expansion). 1–2/day × 730 days ≈ 1,000.
- **Journey** — the 1,000-experience progress ring, pace tracking against the
  two-year window, and the full experience log.
- **Curated events** — the Regenerative Summit constellation (how space,
  presence, movement, and sound drive cellular regeneration — and in turn,
  regeneration of the economy and planet). Every event is scored against the
  member's resonance archetype, primary metric, and two-year vision.
- **Skill swap** — give what you have: members list what they can teach and
  what they want to learn; mutual swaps are surfaced as double mastery
  experiences.
- **Audio journal** — spoken evening reflections recorded with MediaRecorder
  and stored privately on-device in IndexedDB.

## Local setup

```bash
npm install
npm start
```

Opens on http://localhost:3000. Voice features need a browser with microphone
access (Chrome, Edge, Safari, Firefox).

## Tech stack

- React 18 (Create React App)
- Web Audio API for on-device voice analysis — no audio ever uploaded
- MediaRecorder + IndexedDB for private audio journaling
- localStorage for profile and experience log
- Lucide React icons · Fraunces / Spline Sans typography

## Structure

```
src/otc/
  OneThousandClub.jsx   app shell + navigation
  Onboarding.jsx        6-step intake (metric → vision → anchor → skills → voice)
  Today.jsx             daily micro-experience stack + 1-line log
  Journey.jsx           progress ring, milestones, experience log
  Events.jsx            resonance-scored event matching
  Swap.jsx              skill exchange floor
  Journal.jsx           audio journaling
  VoiceCapture.jsx      voice attunement UI
  voice.js              pitch/timbre analysis + archetype classification
  match.js              event + swap matching engine
  data.js               metrics, stack, archetypes, events, community
  storage.js            localStorage + IndexedDB persistence
```
