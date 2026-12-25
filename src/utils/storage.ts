import type { AppStore, ChinUpProgress, DayLog, SetLog, WeekData } from '../types';
import { getISOWeekKey, shiftWeekKey } from './time';

const STORAGE_KEY = 'sculptweek_store_v1';

export function createEmptyChinUpProgress(defaultStage = 1): ChinUpProgress {
  return {
    currentStage: defaultStage,
    bestMaxRepsOrSec: '',
    sessionsDone: {},
    notes: '',
  };
}

export function getOrCreateChinUpProgress(store: AppStore, weekKey: string): ChinUpProgress {
  const wk = store.weeks[weekKey];
  if (wk?.chinUp) return wk.chinUp;
  // Inherit stage level from most recent previous week so user never resets!
  for (let offset = -1; offset >= -6; offset--) {
    const prevKey = shiftWeekKey(weekKey, offset);
    const prev = store.weeks[prevKey]?.chinUp;
    if (prev) return createEmptyChinUpProgress(prev.currentStage);
  }
  return createEmptyChinUpProgress(1);
}

export function createDefaultStore(): AppStore {
  return {
    version: 1,
    settings: {
      unit: 'kg',
      defaultStartTime: '18:30',
      theme: 'light',
      useGlobalStartTime: false,
    },
    weeks: {},
  };
}

export function createEmptyDayLog(): DayLog {
  return {
    exerciseLogs: {},
    warmupDone: false,
    habitsDone: {},
    notes: '',
    bodyWeight: '',
  };
}

export function createEmptyWeek(weekKey: string): WeekData {
  return {
    weekKey,
    days: {},
    customStartTimes: {},
    updatedAt: new Date().toISOString(),
  };
}

export function loadStore(): AppStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStore();
    const parsed = JSON.parse(raw) as Partial<AppStore>;
    return {
      version: 1,
      settings: {
        unit: parsed.settings?.unit === 'lb' ? 'lb' : 'kg',
        defaultStartTime: parsed.settings?.defaultStartTime || '18:30',
        theme: parsed.settings?.theme === 'dark' ? 'dark' : 'light',
        useGlobalStartTime: Boolean(parsed.settings?.useGlobalStartTime),
      },
      weeks: parsed.weeks && typeof parsed.weeks === 'object' ? parsed.weeks : {},
    };
  } catch {
    return createDefaultStore();
  }
}

export function saveStore(store: AppStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function getOrCreateWeek(store: AppStore, weekKey: string): WeekData {
  return store.weeks[weekKey] ?? createEmptyWeek(weekKey);
}

export function getOrCreateDayLog(week: WeekData, dayIndex: number): DayLog {
  return week.days[dayIndex] ?? createEmptyDayLog();
}

export function getExerciseSetLogs(
  dayLog: DayLog,
  exerciseId: string,
  targetSets: number,
  defaultReps: string
): SetLog[] {
  const existing = dayLog.exerciseLogs[exerciseId] ?? [];
  const next: SetLog[] = [];
  for (let i = 0; i < targetSets; i++) {
    next.push(
      existing[i] ?? {
        done: false,
        weight: '',
        reps: defaultReps.replace(/–.*$/, '').replace(/[^0-9]/g, '') || '',
      }
    );
  }
  return next;
}

/**
 * Looks up the most recent logged weight/reps for an exercise from the previous week(s)
 * so the user can progressively overload week to week.
 */
export function getLastWeekBest(
  store: AppStore,
  currentWeekKey: string,
  exerciseId: string
): { weight: string; reps: string; weekKey: string } | null {
  for (let offset = -1; offset >= -6; offset--) {
    const prevKey = shiftWeekKey(currentWeekKey, offset);
    const week = store.weeks[prevKey];
    if (!week) continue;
    for (const dayLog of Object.values(week.days)) {
      const sets = dayLog.exerciseLogs[exerciseId];
      if (!sets) continue;
      const doneWithWeight = sets.filter((s) => s.done && (s.weight || s.reps));
      if (doneWithWeight.length > 0) {
        const last = doneWithWeight[doneWithWeight.length - 1];
        return { weight: last.weight, reps: last.reps, weekKey: prevKey };
      }
    }
  }
  return null;
}

export function exportStoreJson(store: AppStore): string {
  return JSON.stringify(store, null, 2);
}

export function importStoreJson(raw: string): AppStore | null {
  try {
    const parsed = JSON.parse(raw) as Partial<AppStore>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (!parsed.weeks || typeof parsed.weeks !== 'object') return null;
    return {
      version: 1,
      settings: {
        unit: parsed.settings?.unit === 'lb' ? 'lb' : 'kg',
        defaultStartTime: parsed.settings?.defaultStartTime || '18:30',
        theme: parsed.settings?.theme === 'dark' ? 'dark' : 'light',
        useGlobalStartTime: Boolean(parsed.settings?.useGlobalStartTime),
      },
      weeks: parsed.weeks,
    };
  } catch {
    return null;
  }
}

export function getCurrentWeekKey(): string {
  return getISOWeekKey(new Date());
}
