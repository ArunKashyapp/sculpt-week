import type { DayPlan, ScheduledExercise } from '../types';

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Returns ISO week key like "2026-W52" for a given Date (Mon-start).
 */
export function getISOWeekKey(date: Date): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7; // Mon=1..Sun=7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${pad2(weekNo)}`;
}

/**
 * Returns the Monday Date for a given ISO week key "YYYY-Www".
 */
export function getMondayOfISOWeek(weekKey: string): Date {
  const match = /^(\d{4})-W(\d{2})$/.exec(weekKey);
  if (!match) return getMondayOfDate(new Date());
  const year = Number(match[1]);
  const week = Number(match[2]);
  const jan4 = new Date(year, 0, 4);
  const jan4Day = jan4.getDay() || 7;
  const mondayWeek1 = new Date(year, 0, 4 - (jan4Day - 1));
  const result = new Date(mondayWeek1);
  result.setDate(mondayWeek1.getDate() + (week - 1) * 7);
  result.setHours(0, 0, 0, 0);
  return result;
}

export function getMondayOfDate(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay() || 7;
  d.setDate(d.getDate() - (day - 1));
  d.setHours(0, 0, 0, 0);
  return d;
}

export function shiftWeekKey(weekKey: string, deltaWeeks: number): string {
  const monday = getMondayOfISOWeek(weekKey);
  monday.setDate(monday.getDate() + deltaWeeks * 7);
  return getISOWeekKey(monday);
}

export function getDateForDayIndex(weekKey: string, dayIndex: number): Date {
  const monday = getMondayOfISOWeek(weekKey);
  const d = new Date(monday);
  d.setDate(monday.getDate() + dayIndex);
  return d;
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function formatWeekRange(weekKey: string): string {
  const mon = getMondayOfISOWeek(weekKey);
  const sun = new Date(mon);
  sun.setDate(mon.getDate() + 6);
  const sameMonth = mon.getMonth() === sun.getMonth();
  const monStr = mon.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const sunStr = sameMonth
    ? sun.toLocaleDateString(undefined, { day: 'numeric' })
    : sun.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return `${monStr} – ${sunStr}`;
}

export function getTodayDayIndex(): number {
  const d = new Date().getDay(); // Sun=0, Mon=1..Sat=6
  return d === 0 ? 6 : d - 1;
}

/**
 * Converts "18:30" to minutes since midnight.
 */
export function parseTimeToMinutes(timeStr: string): number {
  const parts = timeStr.split(':');
  const h = Number(parts[0] ?? 18);
  const m = Number(parts[1] ?? 30);
  if (Number.isNaN(h) || Number.isNaN(m)) return 18 * 60 + 30;
  return h * 60 + m;
}

/**
 * Converts minutes since midnight (wrapping modulo 1440) to "6:30 PM".
 */
export function formatMinutes12h(totalMinutes: number): string {
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${pad2(m)} ${suffix}`;
}

export function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${pad2(r)}`;
}

export interface TimedSlot {
  exercise: ScheduledExercise;
  startLabel: string;
  endLabel: string;
  startMin: number;
  endMin: number;
}

export interface ComputedDaySchedule {
  startMin: number;
  endMin: number;
  totalMinutes: number;
  startLabel: string;
  endLabel: string;
  warmupStart: string;
  warmupEnd: string;
  slots: TimedSlot[];
}

export function computeDaySchedule(day: DayPlan, startTimeHHMM: string): ComputedDaySchedule {
  const startMin = parseTimeToMinutes(startTimeHHMM);
  let cursor = startMin;

  const warmupStart = formatMinutes12h(cursor);
  cursor += day.warmupMinutes;
  const warmupEnd = formatMinutes12h(cursor);

  const slots: TimedSlot[] = day.exercises.map((ex) => {
    const s = cursor;
    const e = s + ex.durationMinutes;
    cursor = e;
    return {
      exercise: ex,
      startMin: s,
      endMin: e,
      startLabel: formatMinutes12h(s),
      endLabel: formatMinutes12h(e),
    };
  });

  return {
    startMin,
    endMin: cursor,
    totalMinutes: cursor - startMin,
    startLabel: formatMinutes12h(startMin),
    endLabel: formatMinutes12h(cursor),
    warmupStart,
    warmupEnd,
    slots,
  };
}
