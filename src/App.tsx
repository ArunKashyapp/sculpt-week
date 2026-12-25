import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpFromLine,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Dumbbell,
  FlaskConical,
  Moon,
  Play,
  Settings,
  Sun,
} from 'lucide-react';
import type { AnimationId, AppSettings, AppStore, ChinUpProgress, SetLog } from './types';
import { EXERCISES } from './data/exercises';
import { FACE_CUT_HABITS, FOCUS_META, SCIENCE_PILLARS, WEEKLY_PLAN } from './data/weekPlan';
import {
  computeDaySchedule,
  formatShortDate,
  formatWeekRange,
  getDateForDayIndex,
  getTodayDayIndex,
  pad2,
  shiftWeekKey,
} from './utils/time';
import {
  createEmptyWeek,
  getCurrentWeekKey,
  getExerciseSetLogs,
  getLastWeekBest,
  getOrCreateChinUpProgress,
  getOrCreateDayLog,
  getOrCreateWeek,
  loadStore,
  saveStore,
} from './utils/storage';
import { ChinUpLab } from './components/ChinUpLab';
import { ExerciseDetailPanel } from './components/ExerciseDetailPanel';
import { FaceCutPanel } from './components/FaceCutPanel';
import { MuscleMapMini } from './components/MuscleMapMini';
import { RestTimer } from './components/RestTimer';
import { WeekSettingsModal } from './components/WeekSettingsModal';

type ViewMode = 'day' | 'week' | 'chinups' | 'science';

export function App() {
  const [store, setStore] = useState<AppStore>(() => loadStore());
  const [weekKey, setWeekKey] = useState<string>(() => getCurrentWeekKey());
  const [selectedDay, setSelectedDay] = useState<number>(() => getTodayDayIndex());
  const [selectedExId, setSelectedExId] = useState<AnimationId>(
    () => WEEKLY_PLAN[getTodayDayIndex()].exercises[0].exerciseId
  );
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [mobileModalOpen, setMobileModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Rest timer state
  const [timer, setTimer] = useState<{
    active: boolean;
    remaining: number;
    total: number;
    running: boolean;
    label: string;
  }>({ active: false, remaining: 0, total: 0, running: false, label: '' });

  // Persist every change automatically to localStorage
  useEffect(() => {
    saveStore(store);
  }, [store]);

  // Live device clock (ticks every second for accurate date, time & active block highlight)
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Apply light/dark theme attribute on <html>
  useEffect(() => {
    document.documentElement.dataset.theme = store.settings.theme;
  }, [store.settings.theme]);

  const currentWeekKey = getCurrentWeekKey();
  const isCurrentWeek = weekKey === currentWeekKey;
  const todayIdx = (() => {
    const d = now.getDay();
    return d === 0 ? 6 : d - 1;
  })();
  const isSelectedToday = isCurrentWeek && selectedDay === todayIdx;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const liveDateLabel = now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  const liveTimeLabel = now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const handleStartNow = () => {
    handleSetStartTime(selectedDay, `${pad2(now.getHours())}:${pad2(now.getMinutes())}`);
  };

  const weekData = useMemo(() => getOrCreateWeek(store, weekKey), [store, weekKey]);
  const chinUpProgress = useMemo(() => getOrCreateChinUpProgress(store, weekKey), [store, weekKey]);
  const dayPlan = WEEKLY_PLAN[selectedDay];
  const dayLog = useMemo(() => getOrCreateDayLog(weekData, selectedDay), [weekData, selectedDay]);

  // Effective start time for a day
  const getDayStartTime = (dIdx: number) => {
    if (weekData.customStartTimes[dIdx]) return weekData.customStartTimes[dIdx];
    if (store.settings.useGlobalStartTime) return store.settings.defaultStartTime;
    return WEEKLY_PLAN[dIdx].defaultStartTime;
  };

  const dayStartTime = getDayStartTime(selectedDay);
  const schedule = useMemo(() => computeDaySchedule(dayPlan, dayStartTime), [dayPlan, dayStartTime]);

  // Weekly completion progress across all sets
  const weeklyStats = useMemo(() => {
    let totalSets = 0;
    let doneSets = 0;
    let totalHabits = FACE_CUT_HABITS.length * 7;
    let doneHabits = 0;
    for (const dp of WEEKLY_PLAN) {
      const dl = getOrCreateDayLog(weekData, dp.dayIndex);
      doneHabits += FACE_CUT_HABITS.filter((h) => dl.habitsDone[h.id]).length;
      for (const ex of dp.exercises) {
        totalSets += ex.sets;
        const logs = getExerciseSetLogs(dl, ex.exerciseId, ex.sets, ex.reps);
        doneSets += logs.filter((l) => l.done).length;
      }
    }
    return {
      totalSets,
      doneSets,
      pct: totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0,
      doneHabits,
      totalHabits,
    };
  }, [weekData]);

  // Helper mutator for current week/day
  const updateDayLog = (
    dIdx: number,
    updater: (prev: ReturnType<typeof getOrCreateDayLog>) => ReturnType<typeof getOrCreateDayLog>
  ) => {
    setStore((prev) => {
      const wk = getOrCreateWeek(prev, weekKey);
      const dl = getOrCreateDayLog(wk, dIdx);
      const updatedDl = updater(dl);
      return {
        ...prev,
        weeks: {
          ...prev.weeks,
          [weekKey]: {
            ...wk,
            days: { ...wk.days, [dIdx]: updatedDl },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleSetStartTime = (dIdx: number, timeStr: string) => {
    setStore((prev) => {
      const wk = getOrCreateWeek(prev, weekKey);
      return {
        ...prev,
        weeks: {
          ...prev.weeks,
          [weekKey]: {
            ...wk,
            customStartTimes: { ...wk.customStartTimes, [dIdx]: timeStr },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const startRest = (seconds: number, exName: string) => {
    if (seconds <= 0) return;
    setTimer({
      active: true,
      remaining: seconds,
      total: seconds,
      running: true,
      label: `Rest · ${exName}`,
    });
  };

  const handleUpdateSet = (
    exerciseId: AnimationId,
    targetSets: number,
    defaultReps: string,
    setIndex: number,
    patch: Partial<SetLog>,
    triggerRest: boolean,
    restSeconds: number
  ) => {
    updateDayLog(selectedDay, (dl) => {
      const logs = getExerciseSetLogs(dl, exerciseId, targetSets, defaultReps);
      logs[setIndex] = { ...logs[setIndex], ...patch };
      return {
        ...dl,
        exerciseLogs: { ...dl.exerciseLogs, [exerciseId]: logs },
      };
    });
    if (triggerRest && restSeconds > 0) {
      startRest(restSeconds, EXERCISES[exerciseId].shortName);
    }
  };

  const handleQuickCompleteExercise = (exerciseId: AnimationId, sets: number, reps: string) => {
    updateDayLog(selectedDay, (dl) => {
      const logs = getExerciseSetLogs(dl, exerciseId, sets, reps);
      const allDone = logs.every((l) => l.done);
      const nextLogs = logs.map((l) => ({ ...l, done: !allDone }));
      return {
        ...dl,
        exerciseLogs: { ...dl.exerciseLogs, [exerciseId]: nextLogs },
      };
    });
  };

  const handleToggleHabit = (habitId: string) => {
    updateDayLog(selectedDay, (dl) => ({
      ...dl,
      habitsDone: { ...dl.habitsDone, [habitId]: !dl.habitsDone[habitId] },
    }));
  };

  const handleUpdateChinUp = (patch: Partial<ChinUpProgress>) => {
    setStore((prev) => {
      const wk = getOrCreateWeek(prev, weekKey);
      const cu = getOrCreateChinUpProgress(prev, weekKey);
      return {
        ...prev,
        weeks: {
          ...prev.weeks,
          [weekKey]: {
            ...wk,
            chinUp: { ...cu, ...patch },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleToggleChinUpSession = (dIdx: number) => {
    const cu = getOrCreateChinUpProgress(store, weekKey);
    handleUpdateChinUp({
      sessionsDone: { ...cu.sessionsDone, [dIdx]: !cu.sessionsDone[dIdx] },
    });
  };

  const handleUpdateSettings = (patch: Partial<AppSettings>) => {
    setStore((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleResetWeek = () => {
    setStore((prev) => ({
      ...prev,
      weeks: {
        ...prev.weeks,
        [weekKey]: createEmptyWeek(weekKey),
      },
    }));
  };

  // Current active spotlight exercise
  const activeSlot = schedule.slots.find((s) => s.exercise.exerciseId === selectedExId) ?? schedule.slots[0];
  const activeExercise = EXERCISES[activeSlot.exercise.exerciseId];
  const activeSetLogs = getExerciseSetLogs(
    dayLog,
    activeExercise.id,
    activeSlot.exercise.sets,
    activeSlot.exercise.reps
  );
  const lastWeekBest = useMemo(
    () => getLastWeekBest(store, weekKey, activeExercise.id),
    [store, weekKey, activeExercise.id]
  );

  const openExercise = (id: AnimationId) => {
    setSelectedExId(id);
    if (window.innerWidth < 1024) {
      setMobileModalOpen(true);
    }
  };

  const startNextIncomplete = () => {
    const next = schedule.slots.find((s) => {
      const logs = getExerciseSetLogs(dayLog, s.exercise.exerciseId, s.exercise.sets, s.exercise.reps);
      return logs.some((l) => !l.done);
    });
    const target = next ?? schedule.slots[0];
    openExercise(target.exercise.exerciseId);
  };

  const switchView = (mode: ViewMode) => {
    setViewMode(mode);
    window.scrollTo(0, 0);
  };

  return (
    <div className={`app-shell ${timer.active ? 'has-timer' : ''}`}>
      {/* Sticky top navigation bar */}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark">
              <Dumbbell size={16} strokeWidth={2.4} />
            </span>
            <div>
              <span className="brand-name">Oddeven&apos;s Workout</span>
              <span className="brand-sub">Zero Ads · Local Save</span>
            </div>
          </div>

          <div className="week-switcher" aria-label="Week selector">
            <button
              type="button"
              className="icon-btn sm"
              onClick={() => setWeekKey((w) => shiftWeekKey(w, -1))}
              aria-label="Previous week"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="week-label"
              onClick={() => {
                setWeekKey(currentWeekKey);
                setSelectedDay(todayIdx);
              }}
              title="Jump to current week"
            >
              <span className="mono week-code">{weekKey}</span>
              <span className="week-range">{formatWeekRange(weekKey)}</span>
            </button>
            <button
              type="button"
              className="icon-btn sm"
              onClick={() => setWeekKey((w) => shiftWeekKey(w, 1))}
              aria-label="Next week"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="topbar-right">
            <div className="live-clock-chip mono" title="Live device date & time">
              <span className="live-pulse" />
              <span>{liveDateLabel}</span>
              <span className="sep">·</span>
              <strong>{liveTimeLabel}</strong>
            </div>
            <div className="wk-progress-chip mono" title="Weekly completed sets">
              <span className="dot primary" />
              {weeklyStats.pct}% wk
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() =>
                handleUpdateSettings({ theme: store.settings.theme === 'dark' ? 'light' : 'dark' })
              }
              aria-label="Toggle theme"
            >
              {store.settings.theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSettingsOpen(true)}
              aria-label="Open settings and backup"
            >
              <Settings size={17} />
            </button>
          </div>
        </div>

        {/* Navigation sub-tabs */}
        <div className="nav-tabs-bar desktop-tabs-only">
          <div className="nav-tabs-inner">
            <button
              type="button"
              className={`nav-tab ${viewMode === 'day' ? 'active' : ''}`}
              onClick={() => switchView('day')}
            >
              <Play size={13} /> Daily Workout
            </button>
            <button
              type="button"
              className={`nav-tab ${viewMode === 'week' ? 'active' : ''}`}
              onClick={() => switchView('week')}
            >
              <CalendarDays size={13} /> Full Week
            </button>
            <button
              type="button"
              className={`nav-tab ${viewMode === 'chinups' ? 'active' : ''}`}
              onClick={() => switchView('chinups')}
            >
              <ArrowUpFromLine size={13} /> Chin-Up Lab
            </button>
            <button
              type="button"
              className={`nav-tab ${viewMode === 'science' ? 'active' : ''}`}
              onClick={() => switchView('science')}
            >
              <FlaskConical size={13} /> Science & Plan
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
        {/* Horizontal 7-Day Selector Strip (always visible in Daily mode) */}
        {viewMode === 'day' && (
          <>
            <nav className="day-strip" aria-label="Days of the week">
              {WEEKLY_PLAN.map((dp) => {
                const dateObj = getDateForDayIndex(weekKey, dp.dayIndex);
                const dl = getOrCreateDayLog(weekData, dp.dayIndex);
                const total = dp.exercises.reduce((acc, e) => acc + e.sets, 0);
                const done = dp.exercises.reduce((acc, e) => {
                  const logs = getExerciseSetLogs(dl, e.exerciseId, e.sets, e.reps);
                  return acc + logs.filter((l) => l.done).length;
                }, 0);
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                const isToday = isCurrentWeek && dp.dayIndex === todayIdx;
                const isSelected = dp.dayIndex === selectedDay;

                return (
                  <button
                    key={dp.dayIndex}
                    type="button"
                    className={`day-chip ${isSelected ? 'selected' : ''} ${pct === 100 ? 'complete' : ''}`}
                    onClick={() => setSelectedDay(dp.dayIndex)}
                  >
                    <div className="day-chip-top">
                      <span className="day-short">{dp.shortDay}</span>
                      {isToday && <span className="today-dot" title="Today" />}
                    </div>
                    <span className="day-date mono">{dateObj.getDate()}</span>
                    <span className="day-chip-title">{dp.isRestDay ? 'Rest/Cut' : dp.focus[0]}</span>
                    <div className="day-chip-bar">
                      <div className="day-chip-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </button>
                );
              })}
            </nav>

            <div className="workspace-grid">
              {/* LEFT COLUMN: Day Summary + Timed Exercise Schedule + Face-Cut Checklist */}
              <div className="col-left">
                <section className="card day-hero">
                  <div className="day-hero-main">
                    <div>
                      <div className="day-date-line mono">
                        {dayPlan.fullDay}, {formatShortDate(getDateForDayIndex(weekKey, selectedDay))}
                        <span className="sep">·</span>
                        <span>
                          {schedule.startLabel} – {schedule.endLabel}
                        </span>
                        <span className="sep">·</span>
                        <span>{schedule.totalMinutes} min</span>
                      </div>
                      <h1 className="day-title">{dayPlan.title}</h1>
                      <p className="day-subtitle">{dayPlan.subtitle}</p>
                      <div className="focus-badges">
                        {dayPlan.focus.map((f) => {
                          const meta = FOCUS_META[f];
                          return (
                            <span
                              key={f}
                              className="focus-badge"
                              style={{ color: meta.color, backgroundColor: meta.bg }}
                            >
                              {meta.label}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <div className="day-hero-visual">
                      <MuscleMapMini focus={dayPlan.focus} size={66} />
                    </div>
                  </div>

                  <div className="day-hero-actions">
                    <div className="time-controls-row">
                      <label className="inline-time-edit">
                        <Clock size={14} />
                        <span>Start</span>
                        <input
                          type="time"
                          value={dayStartTime}
                          onChange={(e) => handleSetStartTime(selectedDay, e.target.value)}
                          className="time-input sm mono"
                          aria-label="Workout start time"
                        />
                      </label>
                      {isSelectedToday && (
                        <button type="button" className="btn-start-now" onClick={handleStartNow}>
                          Now
                        </button>
                      )}
                    </div>
                    <button type="button" className="btn-primary" onClick={startNextIncomplete}>
                      <Play size={14} fill="currentColor" /> Animate & Start
                    </button>
                  </div>
                </section>

                {/* Timed Exercise Timeline */}
                <section className="card timeline-card">
                  <div className="section-head">
                    <h2>Today’s Exact Schedule</h2>
                    <span className="mono muted-sm">
                      {isSelectedToday
                        ? nowMinutes < schedule.startMin
                          ? `Starts in ${schedule.startMin - nowMinutes}m`
                          : nowMinutes >= schedule.endMin
                            ? 'Window complete'
                            : 'LIVE NOW'
                        : `${dayPlan.exercises.length} exercises`}
                    </span>
                  </div>

                  {/* Warm-up Block */}
                  <button
                    type="button"
                    className={`timeline-row warmup ${dayLog.warmupDone ? 'done' : ''}`}
                    onClick={() => updateDayLog(selectedDay, (dl) => ({ ...dl, warmupDone: !dl.warmupDone }))}
                  >
                    <div className="tl-time mono">
                      <span>{schedule.warmupStart}</span>
                      <span className="tl-end">{schedule.warmupEnd}</span>
                    </div>
                    <div className="tl-rail">
                      <span className={`tl-node ${dayLog.warmupDone ? 'done' : ''}`}>
                        {dayLog.warmupDone && <Check size={11} strokeWidth={3} />}
                      </span>
                    </div>
                    <div className="tl-content">
                      <div className="tl-title">Warm-Up ({dayPlan.warmupMinutes} min)</div>
                      <div className="tl-meta">{dayPlan.warmupSummary}</div>
                    </div>
                  </button>

                  {/* Main Exercise Blocks */}
                  {schedule.slots.map((slot) => {
                    const ex = EXERCISES[slot.exercise.exerciseId];
                    const logs = getExerciseSetLogs(
                      dayLog,
                      ex.id,
                      slot.exercise.sets,
                      slot.exercise.reps
                    );
                    const doneCount = logs.filter((l) => l.done).length;
                    const isComplete = doneCount === slot.exercise.sets;
                    const isActive = ex.id === selectedExId;
                    const isLiveNow =
                      isSelectedToday && nowMinutes >= slot.startMin && nowMinutes < slot.endMin;

                    return (
                      <div
                        key={ex.id}
                        className={`timeline-row exercise ${isActive ? 'active' : ''} ${isComplete ? 'done' : ''} ${isLiveNow ? 'live-now' : ''}`}
                        onClick={() => openExercise(ex.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openExercise(ex.id);
                          }
                        }}
                      >
                        <div className="tl-time mono">
                          <span>{slot.startLabel}</span>
                          <span className="tl-end">{slot.endLabel}</span>
                        </div>
                        <div className="tl-rail">
                          <button
                            type="button"
                            className={`tl-node clickable ${isComplete ? 'done' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQuickCompleteExercise(ex.id, slot.exercise.sets, slot.exercise.reps);
                            }}
                            aria-label={`Toggle all sets done for ${ex.name}`}
                          >
                            {isComplete && <Check size={11} strokeWidth={3} />}
                          </button>
                        </div>
                        <div className="tl-content">
                          <div className="tl-top-row">
                            <span className="tl-title">{ex.name}</span>
                            {isLiveNow && <span className="live-slot-tag mono">NOW</span>}
                            {ex.referenceImage && <span className="ref-tag">Anatomy Art</span>}
                          </div>
                          <div className="tl-stats mono">
                            <span>
                              {slot.exercise.sets} × {slot.exercise.reps}
                            </span>
                            <span className="sep">·</span>
                            <span>{slot.exercise.durationMinutes} min</span>
                            <span className="sep">·</span>
                            <span className={doneCount > 0 ? 'accent-text' : ''}>
                              {doneCount}/{slot.exercise.sets} sets
                            </span>
                            {ex.video && (
                              <>
                                <span className="sep">·</span>
                                <span className="tl-vid-hint">▶ Video</span>
                              </>
                            )}
                          </div>
                          {slot.exercise.suggestedNote && (
                            <div className="tl-note">{slot.exercise.suggestedNote}</div>
                          )}
                        </div>
                        <div className="tl-arrow">
                          <Play size={13} />
                        </div>
                      </div>
                    );
                  })}
                </section>

                {/* Bonus Chin-Up Lab Shortcut on Mon / Wed / Fri */}
                {(selectedDay === 0 || selectedDay === 2 || selectedDay === 4) && (
                  <button
                    type="button"
                    className="card chinup-banner"
                    onClick={() => switchView('chinups')}
                  >
                    <span className="chinup-banner-icon">
                      <ArrowUpFromLine size={17} />
                    </span>
                    <span className="chinup-banner-text">
                      <strong>Chin-Up Practice Day · Level {chinUpProgress.currentStage}/6</strong>
                      <span>
                        {chinUpProgress.sessionsDone[selectedDay]
                          ? 'Checked off for today — nice work!'
                          : 'Tap to open your 10-min chin-up progression & video guide'}
                      </span>
                    </span>
                    <ChevronRight size={17} className="muted-icon" />
                  </button>
                )}

                {/* Daily Face Cut / Debloat Habits */}
                <FaceCutPanel habitsDone={dayLog.habitsDone} onToggleHabit={handleToggleHabit} />

                {/* Daily Bodyweight & Notes */}
                <section className="card notes-card">
                  <div className="notes-grid">
                    <label className="notes-field">
                      <span className="eyebrow">Morning Weight ({store.settings.unit})</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder="e.g. 72.4"
                        value={dayLog.bodyWeight}
                        onChange={(e) =>
                          updateDayLog(selectedDay, (dl) => ({ ...dl, bodyWeight: e.target.value }))
                        }
                        className="text-input mono"
                      />
                    </label>
                    <label className="notes-field wide">
                      <span className="eyebrow">Quick Note (Pump, energy, jaw bloat)</span>
                      <input
                        type="text"
                        placeholder="Felt strong on incline, low bloat today..."
                        value={dayLog.notes}
                        onChange={(e) =>
                          updateDayLog(selectedDay, (dl) => ({ ...dl, notes: e.target.value }))
                        }
                        className="text-input"
                      />
                    </label>
                  </div>
                </section>
              </div>

              {/* RIGHT COLUMN (Desktop): Live Sticky Anatomical Animator + Set Logger */}
              <aside className="col-right desktop-only">
                <div className="sticky-aside">
                  <ExerciseDetailPanel
                    exercise={activeExercise}
                    scheduled={activeSlot.exercise}
                    timeWindowLabel={`${activeSlot.startLabel} – ${activeSlot.endLabel}`}
                    unit={store.settings.unit}
                    setLogs={activeSetLogs}
                    lastWeekBest={lastWeekBest}
                    onUpdateSet={(idx, patch, triggerRest) =>
                      handleUpdateSet(
                        activeExercise.id,
                        activeSlot.exercise.sets,
                        activeSlot.exercise.reps,
                        idx,
                        patch,
                        triggerRest,
                        activeSlot.exercise.restSeconds
                      )
                    }
                    onStartRest={() => startRest(activeSlot.exercise.restSeconds, activeExercise.shortName)}
                  />
                </div>
              </aside>
            </div>
          </>
        )}

        {/* FULL WEEK TIMETABLE VIEW */}
        {viewMode === 'week' && (
          <section className="week-overview">
            <div className="overview-head">
              <div>
                <div className="eyebrow">Weekly Schedule · {weekKey}</div>
                <h1>All 7 Days at a Glance</h1>
                <p className="day-subtitle">
                  {weeklyStats.doneSets}/{weeklyStats.totalSets} sets done · {weeklyStats.doneHabits}/
                  {weeklyStats.totalHabits} Face-Cut habits checked this week
                </p>
              </div>
              <span className="wk-big-pct mono">{weeklyStats.pct}%</span>
            </div>

            <div className="week-grid">
              {WEEKLY_PLAN.map((dp) => {
                const startT = getDayStartTime(dp.dayIndex);
                const sch = computeDaySchedule(dp, startT);
                const dateObj = getDateForDayIndex(weekKey, dp.dayIndex);
                const dl = getOrCreateDayLog(weekData, dp.dayIndex);
                const doneSets = dp.exercises.reduce((acc, e) => {
                  const logs = getExerciseSetLogs(dl, e.exerciseId, e.sets, e.reps);
                  return acc + logs.filter((l) => l.done).length;
                }, 0);
                const totalSets = dp.exercises.reduce((acc, e) => acc + e.sets, 0);

                return (
                  <article key={dp.dayIndex} className={`card wk-day-card ${dp.isRestDay ? 'rest' : ''}`}>
                    <div className="wk-day-top">
                      <div>
                        <span className="wk-day-label mono">
                          {dp.shortDay} · {formatShortDate(dateObj)}
                        </span>
                        <h3>{dp.title}</h3>
                        <span className="wk-time-window mono">
                          {sch.startLabel} – {sch.endLabel} ({sch.totalMinutes}m)
                        </span>
                      </div>
                      <MuscleMapMini focus={dp.focus} size={44} />
                    </div>

                    <ul className="wk-ex-list">
                      {sch.slots.map((s) => {
                        const ex = EXERCISES[s.exercise.exerciseId];
                        return (
                          <li key={ex.id}>
                            <span className="wk-ex-time mono">{s.startLabel}</span>
                            <span className="wk-ex-name">{ex.shortName}</span>
                            <span className="wk-ex-sets mono">
                              {s.exercise.sets}×{s.exercise.reps}
                            </span>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="wk-card-foot">
                      <span className="mono muted-sm">
                        {doneSets}/{totalSets} sets
                      </span>
                      <button
                        type="button"
                        className="btn-link"
                        onClick={() => {
                          setSelectedDay(dp.dayIndex);
                          setViewMode('day');
                        }}
                      >
                        Open Day →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* CHIN-UP BUILDER VIEW */}
        {viewMode === 'chinups' && (
          <ChinUpLab
            progress={chinUpProgress}
            weekKey={weekKey}
            onUpdate={handleUpdateChinUp}
            onToggleSession={handleToggleChinUpSession}
            onStartRest={(sec, lbl) => startRest(sec, lbl)}
          />
        )}

        {/* SCIENCE & PLAN VIEW */}
        {viewMode === 'science' && (
          <section className="science-view">
            <div className="overview-head">
              <div>
                <div className="eyebrow">Evidence-Based Programming</div>
                <h1>Why Every Exercise Is In Your Week</h1>
                <p className="day-subtitle">
                  Built on stretch-mediated hypertrophy, EMG mechanics, forearm order-of-operations, and fat-loss
                  physiology — zero filler, zero gym myths.
                </p>
              </div>
            </div>

            <div className="science-grid">
              {SCIENCE_PILLARS.map((pillar) => (
                <article key={pillar.title} className="card sci-pillar-card">
                  <div className="sci-pillar-head">
                    <h3>{pillar.title}</h3>
                    <span className="slot-pill mono">{pillar.volume}</span>
                  </div>
                  <p className="sci-summary">{pillar.summary}</p>
                  <ul className="sci-evidence-list">
                    {pillar.evidence.map((ev, i) => (
                      <li key={i}>{ev}</li>
                    ))}
                  </ul>
                  <div className="myth-box">
                    <strong>Myth skipped:</strong> {pillar.mythBusted}
                  </div>
                </article>
              ))}
            </div>

            <section className="card deploy-card">
              <div className="eyebrow">Free Hosting · Your Own Private App</div>
              <h3>Host on Vercel in 30 Seconds</h3>
              <p className="science-copy">
                Zero database, zero sign-up, zero ads — your logs save locally per week inside your browser.
              </p>
              <pre className="code-block mono">
                <code>{`npm install -g vercel\nvercel --prod`}</code>
              </pre>
            </section>
          </section>
        )}
      </main>

      {/* Mobile full-sheet modal when tapping an exercise */}
      {mobileModalOpen && (
        <div
          className="modal-backdrop mobile-only"
          role="dialog"
          aria-modal="true"
          aria-label={activeExercise.name}
          onClick={() => setMobileModalOpen(false)}
        >
          <div className="modal-sheet full" onClick={(e) => e.stopPropagation()}>
            <ExerciseDetailPanel
              exercise={activeExercise}
              scheduled={activeSlot.exercise}
              timeWindowLabel={`${activeSlot.startLabel} – ${activeSlot.endLabel}`}
              unit={store.settings.unit}
              setLogs={activeSetLogs}
              lastWeekBest={lastWeekBest}
              onUpdateSet={(idx, patch, triggerRest) =>
                handleUpdateSet(
                  activeExercise.id,
                  activeSlot.exercise.sets,
                  activeSlot.exercise.reps,
                  idx,
                  patch,
                  triggerRest,
                  activeSlot.exercise.restSeconds
                )
              }
              onStartRest={() => startRest(activeSlot.exercise.restSeconds, activeExercise.shortName)}
              onClose={() => setMobileModalOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Rest Countdown Bar */}
      {timer.active && (
        <RestTimer
          remaining={timer.remaining}
          total={timer.total}
          running={timer.running}
          label={timer.label}
          onTick={() =>
            setTimer((t) =>
              t.remaining <= 1 ? { ...t, remaining: 0, running: false } : { ...t, remaining: t.remaining - 1 }
            )
          }
          onToggle={() => setTimer((t) => ({ ...t, running: !t.running }))}
          onAdjust={(delta) =>
            setTimer((t) => {
              const next = Math.max(0, t.remaining + delta);
              return { ...t, remaining: next, total: Math.max(t.total, next) };
            })
          }
          onClose={() => setTimer((t) => ({ ...t, active: false, running: false }))}
        />
      )}

      {/* Smartphone Fixed Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <button
          type="button"
          className={`mb-item ${viewMode === 'day' ? 'active' : ''}`}
          onClick={() => switchView('day')}
        >
          <Play size={18} />
          <span>Today</span>
        </button>
        <button
          type="button"
          className={`mb-item ${viewMode === 'week' ? 'active' : ''}`}
          onClick={() => switchView('week')}
        >
          <CalendarDays size={18} />
          <span>Week</span>
        </button>
        <button
          type="button"
          className={`mb-item ${viewMode === 'chinups' ? 'active' : ''}`}
          onClick={() => switchView('chinups')}
        >
          <ArrowUpFromLine size={18} />
          <span>Chin-Ups</span>
        </button>
        <button
          type="button"
          className={`mb-item ${viewMode === 'science' ? 'active' : ''}`}
          onClick={() => switchView('science')}
        >
          <FlaskConical size={18} />
          <span>Science</span>
        </button>
      </nav>

      {/* Settings & Backup Modal */}
      <WeekSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        store={store}
        weekKey={weekKey}
        onUpdateSettings={handleUpdateSettings}
        onImportStore={setStore}
        onResetWeek={handleResetWeek}
      />
    </div>
  );
}

export default App;
