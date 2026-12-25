export type MuscleGroup = 'chest' | 'abs' | 'forearms' | 'posture' | 'cardio';

export type AnimationId =
  | 'incline-db-press'
  | 'flat-db-press'
  | 'dumbbell-pullover'
  | 'cable-chest-fly'
  | 'pushup-slow'
  | 'hanging-leg-raise'
  | 'cable-crunch'
  | 'ab-wheel-rollout'
  | 'side-plank-dip'
  | 'wrist-curl'
  | 'reverse-wrist-curl'
  | 'hammer-curl'
  | 'farmer-carry'
  | 'chin-tuck'
  | 'incline-walk';

export interface ExerciseTempo {
  eccentric: number; // seconds lowering / lengthening
  pauseBottom: number; // seconds stretch hold
  concentric: number; // seconds lifting / contracting
  pauseTop: number; // seconds peak squeeze
}

export interface ExerciseVideo {
  videoId: string;
  title: string;
  channel: string;
  note?: string;
}

export interface Exercise {
  id: AnimationId;
  name: string;
  shortName: string;
  category: MuscleGroup;
  equipment: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  tempo: ExerciseTempo;
  tempoLabel: string;
  breathing: string;
  cues: string[];
  avoid: string;
  scienceWhy: string;
  rirTarget: string; // e.g. "1–2 RIR"
  video?: ExerciseVideo;
  referenceImage?: string;
  referenceCaption?: string;
}

export interface ScheduledExercise {
  exerciseId: AnimationId;
  sets: number;
  reps: string; // e.g. "8–12", "12–15", "45s hold", "30m walk"
  restSeconds: number;
  durationMinutes: number; // total time budget including sets + rest + setup
  suggestedNote?: string;
  isWarmup?: boolean;
}

export interface DayPlan {
  dayIndex: number; // 0 = Mon, 6 = Sun
  shortDay: string;
  fullDay: string;
  title: string;
  subtitle: string;
  focus: MuscleGroup[];
  defaultStartTime: string; // "18:30" (24h HH:mm)
  warmupMinutes: number;
  warmupSummary: string;
  exercises: ScheduledExercise[];
  isRestDay?: boolean;
}

export interface FaceCutHabit {
  id: string;
  label: string;
  detail: string;
  targetTime: string;
  category: 'debloat' | 'lean' | 'posture' | 'recovery';
}

export interface SetLog {
  done: boolean;
  weight: string;
  reps: string;
}

export interface DayLog {
  exerciseLogs: Record<string, SetLog[]>; // exerciseId -> SetLog[]
  warmupDone: boolean;
  habitsDone: Record<string, boolean>; // habitId -> boolean
  notes: string;
  bodyWeight: string;
}

export interface ChinUpProgress {
  currentStage: number; // 1..6
  bestMaxRepsOrSec: string;
  sessionsDone: Record<number, boolean>; // dayIndex (0=Mon, 2=Wed, 4=Fri) -> boolean
  notes: string;
}

export interface WeekData {
  weekKey: string; // e.g. "2026-W52"
  days: Record<number, DayLog>; // 0..6
  customStartTimes: Record<number, string>; // override start time per day
  chinUp?: ChinUpProgress;
  updatedAt: string;
}

export interface AppSettings {
  unit: 'kg' | 'lb';
  defaultStartTime: string; // global default workout time "18:30"
  theme: 'light' | 'dark';
  useGlobalStartTime: boolean;
}

export interface AppStore {
  version: number;
  settings: AppSettings;
  weeks: Record<string, WeekData>;
}
