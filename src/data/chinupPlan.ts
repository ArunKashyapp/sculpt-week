export interface ChinUpStage {
  level: number;
  id: string;
  name: string;
  goalToUnlock: string;
  setsReps: string;
  restSeconds: number;
  tempo: string;
  why: string;
  cues: string[];
  bonus: string;
}

export const CHIN_UP_STAGES: ChinUpStage[] = [
  {
    level: 1,
    id: 'dead-hang',
    name: 'Active Dead Hangs',
    goalToUnlock: '3 sets × 30–40 sec hold',
    setsReps: '3 × 25–40s',
    restSeconds: 75,
    tempo: 'Steady hold',
    why: 'Builds grip strength, shoulder-capsule stability, and elbow comfort so your hands never quit before your back & biceps do.',
    cues: [
      'Use underhand grip (palms facing YOU), shoulder-width apart.',
      'Hang straight down, keeping ribs tucked — don’t swing.',
      'Pull shoulders slightly down away from ears for the final 10s.',
    ],
    bonus: 'Massive forearm & grip carry-over!',
  },
  {
    level: 2,
    id: 'scap-pulls',
    name: 'Chin-Up Scapular Pulls',
    goalToUnlock: '3 sets × 12 strict reps',
    setsReps: '3 × 8–12',
    restSeconds: 60,
    tempo: '1s up · 1.5s hold · 2s lower',
    why: 'Teaches your brain to initiate chin-ups with your lats instead of shrugging awkwardly or yanking with just your arms.',
    cues: [
      'Start in a full underhand hang with elbows locked straight.',
      'Without bending elbows, pull shoulders DOWN and chest slightly UP.',
      'Hold 1.5s at the top squeeze, then relax back slowly.',
    ],
    bonus: 'Fixes stubborn dead-stop sticking points.',
  },
  {
    level: 3,
    id: 'negatives',
    name: 'Negative Chin-Ups (5s Lower)',
    goalToUnlock: '4 sets × 5 slow 5s reps',
    setsReps: '4 × 3–5 (5s down)',
    restSeconds: 90,
    tempo: '5s eccentric lower',
    why: 'THE #1 fastest science-backed bridge to your first chin-up! Your muscles can lower 20–30% more weight than they can lift.',
    cues: [
      'Use a bench/box or gently jump so your chin clears the bar.',
      'Hold top chin-over-bar position for 1 full second squeezing lats & biceps.',
      'Fight gravity on the way down for a full 5-second count — zero dropping!',
    ],
    bonus: 'Rapidly builds biceps + brachioradialis + lats.',
  },
  {
    level: 4,
    id: 'band-assisted',
    name: 'Band-Assisted / Foot-Assist Chin-Ups',
    goalToUnlock: '3 sets × 8 clean full-ROM reps',
    setsReps: '3 × 6–8',
    restSeconds: 90,
    tempo: '2s lower · 1s pull',
    why: 'Practices the exact full upward path while dialing assistance down gradually from thick band → thin band → bodyweight.',
    cues: [
      'Loop band on the bar and tuck one foot/knee cleanly inside.',
      'Pull chest & chin smoothly up — stop swinging legs.',
      'Keep elbows driving straight down toward your ribs.',
    ],
    bonus: 'Also works great on an assisted chin-up machine!',
  },
  {
    level: 5,
    id: 'first-strict',
    name: 'Strict Bodyweight Singles & Doubles',
    goalToUnlock: '5 clean sets × 3 reps',
    setsReps: '5 × 1–3',
    restSeconds: 120,
    tempo: 'Full hang → chin over bar',
    why: 'Low-rep, fresh-CNS practice locks in strength fast without burning out into sloppy half-reps.',
    cues: [
      'Rest a full 2 min between sets so every rep stays crisp.',
      'Initiate with scapular depression, drive elbows straight down.',
      'Add 1–2 negatives at the end of a set if you stop at 1 rep.',
    ],
    bonus: 'Your first 1→5 reps build insane confidence!',
  },
  {
    level: 6,
    id: 'volume-builder',
    name: 'Hypertrophy Chin-Ups (3×6–10)',
    goalToUnlock: '3 sets × 10+ strict reps',
    setsReps: '3 × 6–10',
    restSeconds: 120,
    tempo: '2.5s lower · 1s pause · 1s pull',
    why: 'Once you hit 3×10 strict, add light weight (2.5–5 kg) on a dip belt or dumbbell between feet for huge back, arm & forearm thickness.',
    cues: [
      'Full stretch at the bottom every single rep (zero half-repping).',
      'Squeeze chest tall toward bar at top with slight pause.',
      'Control the descent — huge stretch stimulus!',
    ],
    bonus: 'Pairs naturally with your forearm & chest goals.',
  },
];

export const CHIN_UP_VIDEOS = [
  {
    videoId: '7ZUWBRvrWBQ',
    title: 'How-To: First Chin-Up (Beginner Tutorial)',
    channel: 'Pullup & Dip',
  },
  {
    videoId: '4_nOqg5eM-A',
    title: 'Beginner Pull-Ups & Chin-Ups Progression',
    channel: 'Isaac Way',
  },
];

export const CHIN_UP_RULES = [
  'Practice 3×/week (Mon, Wed, Fri) — 10 min BEFORE heavy static carries.',
  'Stop 1 rep before form breaks: crisp slow negatives beat ugly kicking reps.',
  'Underhand grip (palms facing you) recruits more biceps + is easier to unlock first.',
  'Once you hit 3 clean sets at your current stage’s goal, tap Next Stage!',
];
