import React, { useEffect, useRef, useState } from 'react';
import { Award, Check, ChevronLeft, ChevronRight, Clock, Pause, Play } from 'lucide-react';
import type { ChinUpProgress } from '../types';
import { CHIN_UP_RULES, CHIN_UP_STAGES, CHIN_UP_VIDEOS } from '../data/chinupPlan';
import { AnatomyDefs, HeadSide, MuscleLimb } from './anatomyDefs';
import { YouTubeClipCard } from './YouTubeClipCard';
import { formatSeconds } from '../utils/time';

interface ChinUpLabProps {
  progress: ChinUpProgress;
  weekKey: string;
  onUpdate: (patch: Partial<ChinUpProgress>) => void;
  onToggleSession: (dayIndex: number) => void;
  onStartRest: (seconds: number, label: string) => void;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const ChinUpAnimation: React.FC<{ stageLevel: number }> = ({ stageLevel }) => {
  const [playing, setPlaying] = useState(true);
  const [t, setT] = useState(0);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current != null) {
        const dt = Math.min(0.1, (now - lastRef.current) / 1000);
        setT((prev) => (prev + dt) % 4.5);
      }
      lastRef.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // Smooth pull -> chin over bar pause -> controlled negative lower!
  let p = 0;
  let phaseLabel = 'Dead Hang';
  if (stageLevel === 1) {
    p = 0.06 + Math.sin(t * 1.4) * 0.05;
    phaseLabel = 'Active Hang · Shoulders Down';
  } else if (stageLevel === 2) {
    p = 0.05 + (0.5 - 0.5 * Math.cos((t / 4.5) * Math.PI * 2)) * 0.2;
    phaseLabel = 'Scapular Pull';
  } else if (stageLevel === 3) {
    // Slow 5s-style eccentric negative from top down!
    const r = (t / 4.5);
    p = 1 - Math.min(1, r * 1.15);
    phaseLabel = p > 0.8 ? 'Hold Chin Over Bar' : 'Slow 5s Lower (Negative)';
  } else {
    const r = t / 4.5;
    if (r < 0.3) {
      p = r / 0.3;
      phaseLabel = 'Pull Elbows Down';
    } else if (r < 0.45) {
      p = 1;
      phaseLabel = 'Chin Over Bar';
    } else {
      p = 1 - (r - 0.45) / 0.55;
      phaseLabel = 'Control Descent';
    }
  }

  const shoulderY = lerp(112, 62, p);
  const hipY = lerp(178, 128, p);
  const elbowX = lerp(170, 152, p);
  const elbowY = lerp(74, 88, p);

  return (
    <div className="animator-shell">
      <div className="animator-topbar">
        <div className="muscle-legend">
          <span className="legend-chip primary">
            <span className="dot primary" /> Lats & Biceps
          </span>
          <span className="legend-chip secondary">
            <span className="dot secondary" /> Forearms & Grip
          </span>
        </div>
        <button
          type="button"
          className="ctrl-btn"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? 'Pause chin-up animation' : 'Play chin-up animation'}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>
      <div className="animator-stage">
        <svg viewBox="0 0 400 265" className="anatomy-svg" role="img" aria-label="Animated chin-up progression">
          <AnatomyDefs peakGlow={p} />
          <rect x="0" y="0" width="400" height="265" fill="url(#studioBg)" />

          {/* Pull-up bar */}
          <line x1="90" y1="36" x2="310" y2="36" stroke="#1E2024" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="96" y1="34" x2="304" y2="34" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

          {/* Band helper visual on Stage 4 */}
          {stageLevel === 4 && (
            <path
              d={`M200 38 Q${lerp(186, 178, p)} ${(38 + hipY + 34) / 2} 200 ${hipY + 46}`}
              fill="none"
              stroke="#2F6B55"
              strokeWidth="4.5"
              opacity={0.75}
              strokeDasharray="6 3"
            />
          )}

          {/* Far arm */}
          <MuscleLimb x1={212} y1={shoulderY} x2={230 + (1 - p) * -10} y2={elbowY} w1={19} w2={14} fill="url(#mPrimary)" />
          <MuscleLimb x1={230 + (1 - p) * -10} y1={elbowY} x2={228} y2={36} w1={14} w2={10.5} fill="url(#mSecondary)" />

          {/* Head */}
          <HeadSide cx={200} cy={shoulderY - 26} facing={1} />

          {/* Torso */}
          <path
            d={`M183 ${shoulderY - 6} L217 ${shoulderY - 6} L214 ${hipY + 2} L186 ${hipY + 2} Z`}
            fill="url(#mGray)"
            stroke="#4B5058"
            strokeWidth="0.95"
          />
          {/* Primary lats highlight */}
          <path
            d={`M184 ${shoulderY + 2} Q178 ${shoulderY + 26} 187 ${hipY - 8} L194 ${shoulderY + 12} Z`}
            fill="url(#mPrimary)"
          />
          <path
            d={`M216 ${shoulderY + 2} Q222 ${shoulderY + 26} 213 ${hipY - 8} L206 ${shoulderY + 12} Z`}
            fill="url(#mPrimary)"
          />

          {/* Shorts & legs */}
          <rect x="184" y={hipY - 4} width="32" height="24" rx="7" fill="url(#shortsDark)" />
          <MuscleLimb x1={194} y1={hipY + 18} x2={192} y2={hipY + 62} w1={19} w2={14} fill="url(#mGrayDeep)" />
          <MuscleLimb x1={206} y1={hipY + 18} x2={208} y2={hipY + 64} w1={20} w2={14} fill="url(#mGray)" />

          {/* Near arm (underhand bicep + forearm highlight!) */}
          <MuscleLimb x1={188} y1={shoulderY} x2={elbowX} y2={elbowY} w1={20} w2={15} fill="url(#mPrimary)" />
          <MuscleLimb x1={elbowX} y1={elbowY} x2={172} y2={36} w1={15} w2={11} fill="url(#mSecondary)" />
        </svg>

        <div className="phase-badge">
          <span className={`phase-dot ${p > 0.72 ? 'peak' : ''}`} />
          <span>{phaseLabel}</span>
          <span className="phase-tempo mono">Stage {stageLevel}/6</span>
        </div>
      </div>
    </div>
  );
};

const PRACTICE_DAYS = [
  { dayIndex: 0, label: 'Mon', sub: 'Fresh start' },
  { dayIndex: 2, label: 'Wed', sub: 'Mid-week' },
  { dayIndex: 4, label: 'Fri', sub: 'Finish strong' },
];

const STAGE_SHORT_NAMES: Record<number, string> = {
  1: 'Dead Hang',
  2: 'Scap Pull',
  3: 'Negatives',
  4: 'Assisted',
  5: 'Strict 1–3',
  6: '3×6–10',
};

export const ChinUpLab: React.FC<ChinUpLabProps> = ({
  progress,
  weekKey,
  onUpdate,
  onToggleSession,
  onStartRest,
}) => {
  const stage = CHIN_UP_STAGES.find((s) => s.level === progress.currentStage) ?? CHIN_UP_STAGES[0];
  const doneCount = PRACTICE_DAYS.filter((d) => progress.sessionsDone[d.dayIndex]).length;

  return (
    <section className="chinup-view">
      <div className="overview-head">
        <div>
          <div className="eyebrow">0 → 10 Strict Reps Roadmap · {weekKey}</div>
          <h1>Chin-Up Builder Lab</h1>
          <p className="day-subtitle">
            Bad at chin-ups right now? Totally normal — follow this exact 6-stage ladder 3×/week and unlock your first
            clean reps (plus huge bonus forearm & bicep growth!).
          </p>
        </div>
        <span className="slot-pill mono cu-hero-pill">{doneCount}/3 this wk</span>
      </div>

      {/* Stage Stepper Pills */}
      <div className="stage-strip" role="tablist" aria-label="Chin-up progression stages">
        {CHIN_UP_STAGES.map((st) => {
          const isCurrent = st.level === stage.level;
          const isPast = st.level < stage.level;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`stage-pill ${isCurrent ? 'active' : ''} ${isPast ? 'unlocked' : ''}`}
              onClick={() => onUpdate({ currentStage: st.level })}
            >
              <span className="mono stage-num">L{st.level}</span>
              <span className="stage-name">{STAGE_SHORT_NAMES[st.level]}</span>
            </button>
          );
        })}
      </div>

      <div className="workspace-grid">
        <div className="col-left">
          {/* Active Stage Card */}
          <article className="card stage-hero-card">
            <div className="detail-meta-row">
              <span className="slot-pill mono">Stage {stage.level} of 6</span>
              <span className="rir-pill mono">{stage.setsReps}</span>
              <span className="rest-pill mono">Rest {formatSeconds(stage.restSeconds)}</span>
            </div>
            <h2 className="detail-title">{stage.name}</h2>
            <p className="day-subtitle" style={{ marginBottom: 12 }}>
              <strong>Level-up goal:</strong> {stage.goalToUnlock}
            </p>

            <ChinUpAnimation stageLevel={stage.level} />

            <div className="stage-nav-row">
              <button
                type="button"
                className="btn-outline"
                disabled={stage.level === 1}
                onClick={() => onUpdate({ currentStage: Math.max(1, stage.level - 1) })}
              >
                <ChevronLeft size={14} /> Prev Stage
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onStartRest(stage.restSeconds, `Chin-Up L${stage.level}`)}
              >
                <Clock size={14} /> Rest {formatSeconds(stage.restSeconds)}
              </button>
              <button
                type="button"
                className="btn-outline"
                disabled={stage.level === 6}
                onClick={() => onUpdate({ currentStage: Math.min(6, stage.level + 1) })}
              >
                Next <ChevronRight size={14} />
              </button>
            </div>

            <div className="science-card-inner" style={{ marginTop: 14 }}>
              <div className="cue-label">Why This Stage Unlocks Chin-Ups</div>
              <p className="science-copy">{stage.why}</p>
            </div>

            <ul className="cue-list" style={{ marginTop: 12 }}>
              {stage.cues.map((c, i) => (
                <li key={i}>
                  <span className="cue-idx mono">{i + 1}</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* 3x/Week Practice Checkoff + PR */}
          <section className="card face-cut-card">
            <div className="face-cut-head">
              <div>
                <div className="eyebrow">
                  <Award size={12} /> This Week’s Practice ({weekKey})
                </div>
                <h3>3 Short 10-Min Sessions</h3>
              </div>
              <span className="mini-progress-pill mono">{doneCount}/3 done</span>
            </div>

            <div className="chinup-sessions-row">
              {PRACTICE_DAYS.map((d) => {
                const done = Boolean(progress.sessionsDone[d.dayIndex]);
                return (
                  <button
                    key={d.dayIndex}
                    type="button"
                    className={`cu-session-btn ${done ? 'done' : ''}`}
                    onClick={() => onToggleSession(d.dayIndex)}
                  >
                    <span className={`habit-check ${done ? 'checked' : ''}`}>
                      {done && <Check size={12} strokeWidth={3} />}
                    </span>
                    <span className="cu-day">{d.label}</span>
                    <span className="cu-sub">{d.sub}</span>
                  </button>
                );
              })}
            </div>

            <div className="notes-grid" style={{ marginTop: 12 }}>
              <label className="notes-field">
                <span className="eyebrow">Best PR (reps or sec)</span>
                <input
                  type="text"
                  placeholder="e.g. 25s hang or 3 reps"
                  value={progress.bestMaxRepsOrSec}
                  onChange={(e) => onUpdate({ bestMaxRepsOrSec: e.target.value })}
                  className="text-input mono"
                />
              </label>
              <label className="notes-field wide">
                <span className="eyebrow">Chin-Up Note</span>
                <input
                  type="text"
                  placeholder="Negatives felt way smoother today..."
                  value={progress.notes}
                  onChange={(e) => onUpdate({ notes: e.target.value })}
                  className="text-input"
                />
              </label>
            </div>
          </section>
        </div>

        <aside className="col-right">
          <div className="card detail-panel" style={{ marginBottom: 16 }}>
            <div className="cue-label">Top Beginner Chin-Up Tutorials</div>
            <div className="yt-stack">
              {CHIN_UP_VIDEOS.map((vid) => (
                <YouTubeClipCard key={vid.videoId} video={vid} />
              ))}
            </div>
          </div>

          <div className="card detail-panel">
            <div className="cue-label">4 Golden Chin-Up Rules</div>
            <ul className="sci-evidence-list">
              {CHIN_UP_RULES.map((rule, i) => (
                <li key={i}>{rule}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
};
