import type { DayPlan, FaceCutHabit } from '../types';

/**
 * Evidence-based 7-day weekly split engineered strictly for:
 *  - Chest: 16 direct sets/wk (30° incline + flat press + constant-tension cable fly + pullover finisher)
 *  - 6-Pack Abs: 16 direct sets/wk (loaded cable crunch + pelvic-curl hanging raise + ab rollout + obliques)
 *  - Forearms: 14 direct sets/wk across all 3 compartments (brachioradialis, flexors w/ finger roll, extensors)
 *    with strict order-of-operations (dynamic curls BEFORE static farmer carries!)
 *  - Face Cut: Fat loss (Zone-2 + steps) + Sodium/Potassium/Water de-bloat + Chin Tuck posture (zero myths!)
 */
export const WEEKLY_PLAN: DayPlan[] = [
  {
    dayIndex: 0,
    shortDay: 'Mon',
    fullDay: 'Monday',
    title: 'Chest & Forearms A',
    subtitle: 'Upper Chest + Dynamic Forearms',
    focus: ['chest', 'forearms', 'posture'],
    defaultStartTime: '18:30',
    warmupMinutes: 5,
    warmupSummary: 'Arm circles, band pull-aparts, 2 light warm-up sets of 30° incline press',
    exercises: [
      {
        exerciseId: 'incline-db-press',
        sets: 4,
        reps: '8–10',
        restSeconds: 90,
        durationMinutes: 12,
        suggestedNote: '30° bench. Deep stretch, 1–2 RIR. Add reps weekly.',
      },
      {
        exerciseId: 'flat-db-press',
        sets: 3,
        reps: '10–12',
        restSeconds: 90,
        durationMinutes: 10,
        suggestedNote: 'Mid-chest thickness with 3s controlled lowering.',
      },
      {
        exerciseId: 'hammer-curl',
        sets: 3,
        reps: '10–12',
        restSeconds: 60,
        durationMinutes: 8,
        suggestedNote: 'Brachioradialis mass — placed BEFORE static grip work.',
      },
      {
        exerciseId: 'wrist-curl',
        sets: 3,
        reps: '15–20',
        restSeconds: 45,
        durationMinutes: 6,
        suggestedNote: 'Roll bar down to fingertips, curl fingers THEN wrist.',
      },
      {
        exerciseId: 'chin-tuck',
        sets: 2,
        reps: '12 holds',
        restSeconds: 30,
        durationMinutes: 4,
        suggestedNote: '3s straight-back glide — resets jawline posture.',
      },
    ],
  },
  {
    dayIndex: 1,
    shortDay: 'Tue',
    fullDay: 'Tuesday',
    title: '6-Pack Abs & Lean Cut',
    subtitle: 'Loaded Flexion + Zone-2 Burn',
    focus: ['abs', 'cardio', 'posture'],
    defaultStartTime: '18:30',
    warmupMinutes: 4,
    warmupSummary: 'Cat-cow spine waves, dead hang 30s, gentle torso rotations',
    exercises: [
      {
        exerciseId: 'cable-crunch',
        sets: 4,
        reps: '10–15',
        restSeconds: 60,
        durationMinutes: 9,
        suggestedNote: 'Lock hips, curl ribs to hips. Progressive overload!',
      },
      {
        exerciseId: 'hanging-leg-raise',
        sets: 4,
        reps: '10–15',
        restSeconds: 60,
        durationMinutes: 9,
        suggestedNote: 'Curl tailbone UP (posterior tilt) — hits lower abs.',
      },
      {
        exerciseId: 'side-plank-dip',
        sets: 3,
        reps: '12 / side',
        restSeconds: 45,
        durationMinutes: 7,
        suggestedNote: 'Clean oblique definition without over-thickening waist.',
      },
      {
        exerciseId: 'incline-walk',
        sets: 1,
        reps: '20 min',
        restSeconds: 0,
        durationMinutes: 20,
        suggestedNote: 'Hands off rails. Reveals 6-pack & jawline via fat loss.',
      },
    ],
  },
  {
    dayIndex: 2,
    shortDay: 'Wed',
    fullDay: 'Wednesday',
    title: 'Forearms & Face Cut',
    subtitle: 'Extensors → Carries + Recovery',
    focus: ['forearms', 'posture', 'cardio'],
    defaultStartTime: '18:30',
    warmupMinutes: 3,
    warmupSummary: 'Wrist circles, neck mobility, shoulder blade squeezes',
    exercises: [
      {
        exerciseId: 'reverse-wrist-curl',
        sets: 3,
        reps: '15–20',
        restSeconds: 45,
        durationMinutes: 6,
        suggestedNote: 'Done FIRST (fresh) to build outer forearm ridge cleanly.',
      },
      {
        exerciseId: 'farmer-carry',
        sets: 4,
        reps: '45s walk',
        restSeconds: 75,
        durationMinutes: 9,
        suggestedNote: 'Placed AFTER curls per science so grip isn’t pre-fatigued.',
      },
      {
        exerciseId: 'chin-tuck',
        sets: 3,
        reps: '12 holds',
        restSeconds: 30,
        durationMinutes: 5,
        suggestedNote: 'Ears stacked over shoulders; relaxed jaw, nasal breath.',
      },
      {
        exerciseId: 'incline-walk',
        sets: 1,
        reps: '15 min',
        restSeconds: 0,
        durationMinutes: 15,
        suggestedNote: 'Low-fatigue active recovery toward 10k steps.',
      },
    ],
  },
  {
    dayIndex: 3,
    shortDay: 'Thu',
    fullDay: 'Thursday',
    title: 'Chest & Forearms B',
    subtitle: 'Constant-Tension Fly + Pullover',
    focus: ['chest', 'forearms', 'abs'],
    defaultStartTime: '18:30',
    warmupMinutes: 5,
    warmupSummary: 'Shoulder mobility, 12 slow push-ups, light wrist warm-up',
    exercises: [
      {
        exerciseId: 'incline-db-press',
        sets: 3,
        reps: '10–12',
        restSeconds: 90,
        durationMinutes: 10,
        suggestedNote: 'Primary upper-chest stretch stimulus for Session B.',
      },
      {
        exerciseId: 'cable-chest-fly',
        sets: 3,
        reps: '12–15',
        restSeconds: 60,
        durationMinutes: 8,
        suggestedNote: 'Beats DB flyes: constant tension from stretch to squeeze.',
      },
      {
        exerciseId: 'dumbbell-pullover',
        sets: 3,
        reps: '10–12',
        restSeconds: 75,
        durationMinutes: 9,
        suggestedNote: 'Finisher for serratus, ribcage stretch & lower pecs.',
      },
      {
        exerciseId: 'wrist-curl',
        sets: 3,
        reps: '15–20',
        restSeconds: 45,
        durationMinutes: 6,
        suggestedNote: 'Full fingertip unroll -> squeeze up.',
      },
      {
        exerciseId: 'reverse-wrist-curl',
        sets: 3,
        reps: '15–20',
        restSeconds: 45,
        durationMinutes: 6,
        suggestedNote: 'Balances forearm flexors & protects elbows.',
      },
    ],
  },
  {
    dayIndex: 4,
    shortDay: 'Fri',
    fullDay: 'Friday',
    title: 'Abs Elongation & Cut',
    subtitle: 'Ab Rollout + Loaded Flexion',
    focus: ['abs', 'cardio', 'posture'],
    defaultStartTime: '18:30',
    warmupMinutes: 4,
    warmupSummary: 'Thoracic rotations, glute-squeezed plank 30s, easy march',
    exercises: [
      {
        exerciseId: 'ab-wheel-rollout',
        sets: 4,
        reps: '8–12',
        restSeconds: 75,
        durationMinutes: 9,
        suggestedNote: 'Loaded lengthening! Keep tailbone tucked, flat back.',
      },
      {
        exerciseId: 'cable-crunch',
        sets: 3,
        reps: '12–15',
        restSeconds: 60,
        durationMinutes: 7,
        suggestedNote: 'Beat Tuesday’s reps or add 2.5 kg.',
      },
      {
        exerciseId: 'hanging-leg-raise',
        sets: 3,
        reps: '12–15',
        restSeconds: 60,
        durationMinutes: 7,
        suggestedNote: 'Slow negative, zero momentum.',
      },
      {
        exerciseId: 'incline-walk',
        sets: 1,
        reps: '20 min',
        restSeconds: 0,
        durationMinutes: 20,
        suggestedNote: 'Systemic deficit conditioning for crisp jawline.',
      },
    ],
  },
  {
    dayIndex: 5,
    shortDay: 'Sat',
    fullDay: 'Saturday',
    title: 'Pump & Polish',
    subtitle: 'Chest Fly, Brachioradialis & Core',
    focus: ['chest', 'forearms', 'abs'],
    defaultStartTime: '10:00',
    warmupMinutes: 4,
    warmupSummary: 'Easy shoulder & wrist flow + 10 slow push-ups',
    exercises: [
      {
        exerciseId: 'pushup-slow',
        sets: 3,
        reps: '12–20',
        restSeconds: 60,
        durationMinutes: 7,
        suggestedNote: 'Free scapula glide (serratus) + 1s hover at bottom.',
      },
      {
        exerciseId: 'cable-chest-fly',
        sets: 3,
        reps: '15',
        restSeconds: 60,
        durationMinutes: 7,
        suggestedNote: 'High-tension pump finish — 0–1 RIR.',
      },
      {
        exerciseId: 'hammer-curl',
        sets: 3,
        reps: '12–15',
        restSeconds: 60,
        durationMinutes: 7,
        suggestedNote: 'Done BEFORE farmer carries so tension stays high.',
      },
      {
        exerciseId: 'farmer-carry',
        sets: 3,
        reps: '45s walk',
        restSeconds: 60,
        durationMinutes: 7,
        suggestedNote: 'Heavy grip finisher with proud, tall neck posture.',
      },
      {
        exerciseId: 'side-plank-dip',
        sets: 2,
        reps: '15 / side',
        restSeconds: 45,
        durationMinutes: 5,
        suggestedNote: 'Sharp waist finish.',
      },
    ],
  },
  {
    dayIndex: 6,
    shortDay: 'Sun',
    fullDay: 'Sunday',
    title: 'Recovery & Debloat',
    subtitle: 'Steps, Posture & Growth',
    focus: ['posture', 'cardio'],
    defaultStartTime: '09:00',
    warmupMinutes: 2,
    warmupSummary: 'Hydrate with water + potassium, roll shoulders open',
    isRestDay: true,
    exercises: [
      {
        exerciseId: 'chin-tuck',
        sets: 3,
        reps: '12 holds',
        restSeconds: 30,
        durationMinutes: 5,
        suggestedNote: 'Morning posture reset to sharpen submental angle.',
      },
      {
        exerciseId: 'incline-walk',
        sets: 1,
        reps: '30 min',
        restSeconds: 0,
        durationMinutes: 30,
        suggestedNote: 'Easy outdoor walk — fat burn with zero recovery cost.',
      },
    ],
  },
];

/**
 * Science-backed daily Face-Cut & Abs Visibility protocol.
 * No fake gimmicks — jawline sharpness = lower body fat + fluid balance + posture.
 */
export const FACE_CUT_HABITS: FaceCutHabit[] = [
  {
    id: 'water',
    label: '3.0–3.5L Water (Evenly)',
    detail: 'Stops body from hoarding puffy subcutaneous water in cheeks.',
    targetTime: 'All day',
    category: 'debloat',
  },
  {
    id: 'steps',
    label: '9,000–10,000 Steps',
    detail: 'Drives systemic fat loss — the only way abs & jawline truly pop.',
    targetTime: 'By 9 PM',
    category: 'lean',
  },
  {
    id: 'sodium',
    label: 'Cut Junk Salt + Add Potassium',
    detail: 'Skip salty snacks; eat banana, spinach, or coconut water to flush sodium.',
    targetTime: 'Meals',
    category: 'debloat',
  },
  {
    id: 'protein',
    label: 'Hit Protein (1.6–2g / kg)',
    detail: 'Preserves & builds chest/forearm muscle while dropping body fat.',
    targetTime: 'Meals',
    category: 'lean',
  },
  {
    id: 'posture',
    label: 'Head Stacked + Nasal Breath',
    detail: 'Fix forward-head slouch; tongue rests softly up — NEVER clench jaw.',
    targetTime: '3× daily',
    category: 'posture',
  },
  {
    id: 'sleep',
    label: '7.5–8h Sleep (No Late Sugar)',
    detail: 'Cuts morning "moon-face" fluid stasis, cortisol & late cravings.',
    targetTime: '11 PM',
    category: 'recovery',
  },
];

export const FOCUS_META: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  chest: { label: 'Chest', color: '#C85535', bg: 'rgba(220, 107, 74, 0.14)' },
  abs: { label: '6-Pack Abs', color: '#B84A2C', bg: 'rgba(220, 107, 74, 0.12)' },
  forearms: { label: 'Forearms', color: '#6E5247', bg: 'rgba(145, 109, 95, 0.14)' },
  posture: { label: 'Face Cut / Posture', color: '#2F6B55', bg: 'rgba(47, 107, 85, 0.12)' },
  cardio: { label: 'Lean Cut Cardio', color: '#3B5B7E', bg: 'rgba(59, 91, 126, 0.12)' },
};

export interface SciencePillar {
  title: string;
  volume: string;
  summary: string;
  evidence: string[];
  mythBusted: string;
}

export const SCIENCE_PILLARS: SciencePillar[] = [
  {
    title: 'Chest Hypertrophy',
    volume: '19 sets + 3 pullover',
    summary: 'Built on stretch-mediated hypertrophy + constant horizontal-adduction tension.',
    evidence: [
      '30° Incline DB Press (15°–30°) maximizes upper-chest clavicular fibers without overloading front delts.',
      'Cable Chest Fly maintains tension from full stretch to peak squeeze — beats dumbbell flyes & pure pullover isolation.',
      'Dumbbell Pullover sits as a smart finisher for deep serratus anterior & ribcage stretch.',
    ],
    mythBusted: 'Steep 45°+ inclines mostly train shoulders, not upper chest; DB flyes lose tension at the top.',
  },
  {
    title: '6-Pack Abs',
    volume: '18 abs + 5 oblique',
    summary: 'Treat abs like any muscle: loaded spinal flexion + pelvic curl + progressive overload.',
    evidence: [
      'Cable Crunch lets you add 2.5 kg over time in the 8–15 rep zone so 6-pack blocks actually thicken.',
      'Hanging Leg Raise MUST curl the tailbone upward (posterior pelvic tilt) to hit lower abs instead of hip flexors.',
      'Ab Wheel Rollout heavily loads the rectus abdominis in a lengthened anti-extension position.',
    ],
    mythBusted: 'Endless 50-rep crunches & passive planks barely grow muscle thickness — progressive resistance does.',
  },
  {
    title: 'Bigger Forearms',
    volume: '18 dynamic + 7 carries',
    summary: 'Train all 3 compartments evenly (6 each) — and ALWAYS put carries AFTER curls.',
    evidence: [
      'Hammer Curls (neutral grip) shift heavy load to the brachioradialis for upper-forearm pop.',
      'Seated Wrist Curls WITH a fingertip unroll train both wrist & deep finger flexors through full stretch.',
      'Reverse Wrist Curls build the outer extensor ridge & protect elbow tendons from imbalance.',
    ],
    mythBusted: 'Doing heavy farmer carries BEFORE curls pre-fatigues grip and steals growth tension from dynamic reps.',
  },
  {
    title: 'Sharp Face Cut & Jawline',
    volume: 'Daily habits',
    summary: 'Real jawline definition comes from lower body fat, sodium/water balance, and cervical posture.',
    evidence: [
      'Systemic fat loss (steps + Zone-2 incline walk + protein) is the ONLY way to lose under-chin & cheek fat.',
      'Balancing sodium with potassium (banana, spinach, coconut water) + 3.5L water clears puffy morning bloat.',
      'Chin tucks fix forward-head slouch for an instant, structural jawline lift.',
    ],
    mythBusted: 'Spot-reducing face fat is impossible. Hard chewing & forced "mewing" do NOT reshape adult bone and risk TMJ pain.',
  },
];
