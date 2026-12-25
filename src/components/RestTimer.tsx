import React, { useEffect } from 'react';
import { Minus, Pause, Play, Plus, Timer, X } from 'lucide-react';
import { formatSeconds } from '../utils/time';

interface RestTimerProps {
  remaining: number;
  total: number;
  running: boolean;
  label: string;
  onTick: () => void;
  onToggle: () => void;
  onAdjust: (delta: number) => void;
  onClose: () => void;
}

function playBeep() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [880, 1174].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.14 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.2);
    });
  } catch {
    // audio blocked quietly
  }
}

export const RestTimer: React.FC<RestTimerProps> = ({
  remaining,
  total,
  running,
  label,
  onTick,
  onToggle,
  onAdjust,
  onClose,
}) => {
  useEffect(() => {
    if (!running || remaining <= 0) return;
    const id = window.setInterval(() => {
      onTick();
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, remaining, onTick]);

  useEffect(() => {
    if (remaining === 0 && total > 0) {
      playBeep();
    }
  }, [remaining, total]);

  const pct = total > 0 ? Math.min(100, Math.max(0, (remaining / total) * 100)) : 0;
  const done = remaining <= 0;

  return (
    <div className={`rest-timer-bar ${done ? 'done' : ''}`} role="status" aria-live="polite">
      <div className="rest-timer-progress" style={{ width: `${pct}%` }} />
      <div className="rest-timer-inner">
        <div className="rest-timer-info">
          <Timer size={15} className="rt-icon" />
          <span className="rest-timer-clock mono">{formatSeconds(remaining)}</span>
          <span className="rest-timer-label">{done ? 'Next Set!' : label.replace(/^Rest · /, '')}</span>
        </div>

        <div className="rest-timer-actions">
          <button type="button" className="rt-btn" onClick={() => onAdjust(-15)} aria-label="Subtract 15 seconds">
            <Minus size={12} />15
          </button>
          <button type="button" className="rt-btn primary" onClick={onToggle} aria-label={running ? 'Pause timer' : 'Resume timer'}>
            {running ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button type="button" className="rt-btn" onClick={() => onAdjust(15)} aria-label="Add 15 seconds">
            <Plus size={12} />15
          </button>
          <button type="button" className="rt-btn ghost" onClick={onClose} aria-label="Dismiss timer">
            <X size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
