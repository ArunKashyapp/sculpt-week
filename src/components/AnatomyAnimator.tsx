import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Image as ImageIcon, Pause, Play, Sparkles } from 'lucide-react';
import type { Exercise } from '../types';
import { AnatomyDefs } from './anatomyDefs';
import { SCENE_MAP } from './anatomyScenes';

interface AnatomyAnimatorProps {
  exercise: Exercise;
  compact?: boolean;
}

type PhaseInfo = {
  label: string;
  progress: number; // 0 (start/stretch) -> 1 (peak contraction)
  rawRatio: number; // 0..1 of entire rep cycle
};

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function evaluatePhase(elapsed: number, exercise: Exercise): PhaseInfo {
  const { eccentric, pauseBottom, concentric, pauseTop } = exercise.tempo;
  const total = Math.max(1.2, eccentric + pauseBottom + concentric + pauseTop);
  const t = ((elapsed % total) + total) % total;

  // Order: concentric (drive to peak) -> pauseTop (squeeze) -> eccentric (lower slowly) -> pauseBottom (stretch)
  if (t < concentric) {
    const r = t / Math.max(0.05, concentric);
    return { label: 'Contract · Drive', progress: easeInOut(r), rawRatio: t / total };
  }
  const t1 = t - concentric;
  if (t1 < pauseTop) {
    return { label: 'Peak Squeeze', progress: 1, rawRatio: t / total };
  }
  const t2 = t1 - pauseTop;
  if (t2 < eccentric) {
    const r = t2 / Math.max(0.05, eccentric);
    return { label: 'Lower Slowly', progress: 1 - easeInOut(r), rawRatio: t / total };
  }
  return { label: 'Stretch · Pause', progress: 0, rawRatio: t / total };
}

export const AnatomyAnimator: React.FC<AnatomyAnimatorProps> = ({ exercise, compact = false }) => {
  const hasRefImage = Boolean(exercise.referenceImage);
  const [mode, setMode] = useState<'animate' | 'reference'>('animate');
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.5 | 1 | 1.5>(1);
  const [elapsed, setElapsed] = useState(0);
  const lastTimeRef = useRef<number | null>(null);

  const totalCycle = useMemo(() => {
    const { eccentric, pauseBottom, concentric, pauseTop } = exercise.tempo;
    return Math.max(1.2, eccentric + pauseBottom + concentric + pauseTop);
  }, [exercise.tempo]);

  useEffect(() => {
    if (!playing || mode !== 'animate') {
      lastTimeRef.current = null;
      return;
    }
    let rafId = 0;
    const tick = (now: number) => {
      if (lastTimeRef.current != null) {
        const dt = Math.min(0.1, (now - lastTimeRef.current) / 1000);
        setElapsed((prev) => (prev + dt * speed) % (totalCycle * 1000));
      }
      lastTimeRef.current = now;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed, mode, totalCycle]);

  const phase = useMemo(() => evaluatePhase(elapsed, exercise), [elapsed, exercise]);
  const cycle = ((elapsed / 2.2) % 1 + 1) % 1;
  const Scene = SCENE_MAP[exercise.id];

  return (
    <div className={`animator-shell ${compact ? 'animator-compact' : ''}`}>
      {/* Mode switcher bar when anatomical studio image exists */}
      <div className="animator-topbar">
        <div className="muscle-legend">
          <span className="legend-chip primary">
            <span className="dot primary" />
            {exercise.primaryMuscles[0]}
          </span>
          {exercise.secondaryMuscles[0] && (
            <span className="legend-chip secondary">
              <span className="dot secondary" />
              {exercise.secondaryMuscles[0]}
            </span>
          )}
        </div>

        {hasRefImage && (
          <div className="mode-pills" role="tablist" aria-label="View mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'animate'}
              className={`mode-pill ${mode === 'animate' ? 'active' : ''}`}
              onClick={() => setMode('animate')}
            >
              <Sparkles size={13} />
              Animate
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'reference'}
              className={`mode-pill ${mode === 'reference' ? 'active' : ''}`}
              onClick={() => setMode('reference')}
            >
              <ImageIcon size={13} />
              Anatomy
            </button>
          </div>
        )}
      </div>

      {/* Studio White Stage (matches clean studio look of uploaded image) */}
      <div className="animator-stage">
        {mode === 'reference' && exercise.referenceImage ? (
          <div className="ref-image-wrap">
            <img
              src={exercise.referenceImage}
              alt={`${exercise.name} anatomical reference`}
              className="ref-image"
            />
            {exercise.referenceCaption && (
              <p className="ref-caption">{exercise.referenceCaption}</p>
            )}
          </div>
        ) : (
          <>
            <svg
              viewBox="0 0 400 290"
              className="anatomy-svg"
              role="img"
              aria-label={`Animated demonstration of ${exercise.name}`}
            >
              <AnatomyDefs peakGlow={phase.progress} />
              <rect x="0" y="0" width="400" height="290" fill="url(#studioBg)" />
              <Scene p={phase.progress} cycle={cycle} />
            </svg>

            {/* Floating phase indicator badge */}
            <div className="phase-badge">
              <span className={`phase-dot ${phase.progress > 0.7 ? 'peak' : ''}`} />
              <span>{phase.label}</span>
              <span className="phase-tempo mono">{exercise.tempoLabel}</span>
            </div>
          </>
        )}
      </div>

      {/* Playback & scrub controls */}
      {mode === 'animate' && (
        <div className="animator-controls">
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>

          <div className="scrub-wrap">
            <input
              type="range"
              min={0}
              max={totalCycle}
              step={0.02}
              value={elapsed % totalCycle}
              onChange={(e) => {
                setPlaying(false);
                setElapsed(Number(e.target.value));
              }}
              aria-label="Scrub exercise rep position"
              className="scrub-slider"
            />
            <div className="scrub-labels">
              <span>Stretch</span>
              <span>Mid</span>
              <span>Peak</span>
              <span>Return</span>
            </div>
          </div>

          <div className="speed-group" role="group" aria-label="Animation speed">
            {([0.5, 1, 1.5] as const).map((s) => (
              <button
                key={s}
                type="button"
                className={`speed-btn ${speed === s ? 'active' : ''}`}
                onClick={() => setSpeed(s)}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
