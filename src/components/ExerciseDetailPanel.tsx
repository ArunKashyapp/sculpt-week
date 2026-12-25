import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  FlaskConical,
  ListChecks,
  TrendingUp,
  Video,
  Wind,
  X,
} from 'lucide-react';
import type { Exercise, ScheduledExercise, SetLog } from '../types';
import { AnatomyAnimator } from './AnatomyAnimator';
import { YouTubeClipCard } from './YouTubeClipCard';
import { formatSeconds } from '../utils/time';

interface ExerciseDetailPanelProps {
  exercise: Exercise;
  scheduled: ScheduledExercise;
  timeWindowLabel: string;
  unit: 'kg' | 'lb';
  setLogs: SetLog[];
  lastWeekBest: { weight: string; reps: string; weekKey: string } | null;
  onUpdateSet: (setIndex: number, patch: Partial<SetLog>, triggerRest: boolean) => void;
  onStartRest: () => void;
  onClose?: () => void;
}

export const ExerciseDetailPanel: React.FC<ExerciseDetailPanelProps> = ({
  exercise,
  scheduled,
  timeWindowLabel,
  unit,
  setLogs,
  lastWeekBest,
  onUpdateSet,
  onStartRest,
  onClose,
}) => {
  const [tab, setTab] = useState<'log' | 'video' | 'form' | 'science'>('log');
  const completedSets = setLogs.filter((s) => s.done).length;

  return (
    <div className="detail-panel card">
      <div className="detail-head">
        <div>
          <div className="detail-meta-row">
            <span className="slot-pill mono">
              <Clock size={12} /> {timeWindowLabel}
            </span>
            <span className="rir-pill mono">{exercise.rirTarget}</span>
            {scheduled.restSeconds > 0 && (
              <span className="rest-pill mono">Rest {formatSeconds(scheduled.restSeconds)}</span>
            )}
            {exercise.video && (
              <button
                type="button"
                className="video-jump-pill"
                onClick={() => setTab('video')}
              >
                <Video size={11} /> Watch clip
              </button>
            )}
          </div>
          <h2 className="detail-title">{exercise.name}</h2>
          <p className="detail-sub">
            {exercise.equipment} ·{' '}
            <strong>
              {scheduled.sets} × {scheduled.reps}
            </strong>
          </p>
        </div>

        {onClose && (
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close exercise viewer">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Live 60fps Anatomical Animation / Reference Image Stage */}
      <AnatomyAnimator key={exercise.id} exercise={exercise} />

      {/* Quick switch tabs */}
      <div className="detail-tabs four" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'log'}
          className={`d-tab ${tab === 'log' ? 'active' : ''}`}
          onClick={() => setTab('log')}
        >
          <ListChecks size={13} />
          <span>
            Log <span className="tab-count mono">{completedSets}/{scheduled.sets}</span>
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'video'}
          className={`d-tab ${tab === 'video' ? 'active' : ''}`}
          onClick={() => setTab('video')}
        >
          <Video size={13} />
          <span>Video</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'form'}
          className={`d-tab ${tab === 'form' ? 'active' : ''}`}
          onClick={() => setTab('form')}
        >
          <Wind size={13} />
          <span>Form</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'science'}
          className={`d-tab ${tab === 'science' ? 'active' : ''}`}
          onClick={() => setTab('science')}
        >
          <FlaskConical size={13} />
          <span>Science</span>
        </button>
      </div>

      {tab === 'log' && (
        <div className="detail-body">
          {lastWeekBest && (
            <div className="overload-banner">
              <TrendingUp size={14} />
              <span>
                Previous best ({lastWeekBest.weekKey}):{' '}
                <strong className="mono">
                  {lastWeekBest.weight ? `${lastWeekBest.weight} ${unit}` : 'BW'} × {lastWeekBest.reps || '—'}
                </strong>{' '}
                — aim for +1 rep or small weight bump.
              </span>
            </div>
          )}

          <div className="set-table">
            <div className="set-header mono">
              <span>SET</span>
              <span>WEIGHT ({unit.toUpperCase()})</span>
              <span>REPS</span>
              <span>DONE</span>
            </div>

            {setLogs.map((log, idx) => (
              <div key={idx} className={`set-row ${log.done ? 'done' : ''}`}>
                <span className="set-num mono">{idx + 1}</span>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder={exercise.category === 'cardio' ? 'incline' : '0'}
                  value={log.weight}
                  onChange={(e) => onUpdateSet(idx, { weight: e.target.value }, false)}
                  aria-label={`Set ${idx + 1} weight`}
                  className="set-input mono"
                />
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder={scheduled.reps}
                  value={log.reps}
                  onChange={(e) => onUpdateSet(idx, { reps: e.target.value }, false)}
                  aria-label={`Set ${idx + 1} reps`}
                  className="set-input mono"
                />
                <button
                  type="button"
                  className={`set-check ${log.done ? 'done' : ''}`}
                  onClick={() => onUpdateSet(idx, { done: !log.done }, !log.done && scheduled.restSeconds > 0)}
                  aria-label={log.done ? `Mark set ${idx + 1} incomplete` : `Complete set ${idx + 1}`}
                >
                  {log.done && <Check size={15} strokeWidth={3} />}
                </button>
              </div>
            ))}
          </div>

          {scheduled.restSeconds > 0 && (
            <button type="button" className="btn-soft-rest" onClick={onStartRest}>
              <Clock size={14} /> Start {formatSeconds(scheduled.restSeconds)} Rest Timer
            </button>
          )}
        </div>
      )}

      {tab === 'video' && (
        <div className="detail-body">
          {exercise.video ? (
            <>
              <div className="cue-label">Verified Trainer Form Clip</div>
              <YouTubeClipCard key={exercise.video.videoId} video={exercise.video} />
              <p className="science-footnote">
                Tap thumbnail to play right inside the app — zero background video lag when browsing your plan.
              </p>
            </>
          ) : (
            <p className="science-copy">No clip attached yet.</p>
          )}
        </div>
      )}

      {tab === 'form' && (
        <div className="detail-body">
          <div className="cue-block">
            <div className="cue-label">Execution Cues</div>
            <ul className="cue-list">
              {exercise.cues.map((cue, i) => (
                <li key={i}>
                  <span className="cue-idx mono">{i + 1}</span>
                  <span>{cue}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="breath-box">
            <Wind size={15} />
            <div>
              <strong>Breathing:</strong> {exercise.breathing}
            </div>
          </div>

          <div className="avoid-box">
            <AlertTriangle size={15} />
            <div>
              <strong>Avoid:</strong> {exercise.avoid}
            </div>
          </div>
        </div>
      )}

      {tab === 'science' && (
        <div className="detail-body">
          <div className="science-card-inner">
            <div className="cue-label">Why Exercise Science Picks This</div>
            <p className="science-copy">{exercise.scienceWhy}</p>
            <div className="science-tags">
              <span className="sci-tag">Tempo: {exercise.tempoLabel}</span>
              <span className="sci-tag">Target: {exercise.rirTarget}</span>
              <span className="sci-tag">Primary: {exercise.primaryMuscles.join(', ')}</span>
            </div>
          </div>
          {scheduled.suggestedNote && (
            <p className="coach-note">
              <strong>This session:</strong> {scheduled.suggestedNote}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
