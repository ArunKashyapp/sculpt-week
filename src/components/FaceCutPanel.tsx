import React from 'react';
import { Check, Droplets, Footprints, Moon, ShieldCheck, Sparkles, Utensils } from 'lucide-react';
import { FACE_CUT_HABITS } from '../data/weekPlan';
import type { FaceCutHabit } from '../types';

interface FaceCutPanelProps {
  habitsDone: Record<string, boolean>;
  onToggleHabit: (habitId: string) => void;
  expanded?: boolean;
}

function getHabitIcon(habit: FaceCutHabit) {
  switch (habit.id) {
    case 'water':
      return <Droplets size={14} />;
    case 'steps':
      return <Footprints size={14} />;
    case 'sleep':
      return <Moon size={14} />;
    case 'posture':
      return <ShieldCheck size={14} />;
    default:
      return <Utensils size={14} />;
  }
}

export const FaceCutPanel: React.FC<FaceCutPanelProps> = ({
  habitsDone,
  onToggleHabit,
  expanded = false,
}) => {
  const doneCount = FACE_CUT_HABITS.filter((h) => habitsDone[h.id]).length;
  const pct = Math.round((doneCount / FACE_CUT_HABITS.length) * 100);

  return (
    <section className={`card face-cut-card ${expanded ? 'expanded' : ''}`}>
      <div className="face-cut-head">
        <div>
          <div className="eyebrow">
            <Sparkles size={12} />
            Daily Face Cut & Abs Reveal
          </div>
          <h3>Debloat, Cut & Jawline Protocol</h3>
        </div>
        <div className="mini-progress-pill mono">
          {doneCount}/{FACE_CUT_HABITS.length} · {pct}%
        </div>
      </div>

      <div className="habit-bar-track">
        <div className="habit-bar-fill" style={{ width: `${pct}%` }} />
      </div>

      <ul className="habit-list">
        {FACE_CUT_HABITS.map((habit) => {
          const checked = Boolean(habitsDone[habit.id]);
          return (
            <li key={habit.id}>
              <button
                type="button"
                className={`habit-row ${checked ? 'checked' : ''}`}
                onClick={() => onToggleHabit(habit.id)}
              >
                <span className={`habit-check ${checked ? 'checked' : ''}`}>
                  {checked && <Check size={12} strokeWidth={3} />}
                </span>
                <span className="habit-icon">{getHabitIcon(habit)}</span>
                <span className="habit-text">
                  <span className="habit-label">{habit.label}</span>
                  <span className="habit-detail">{habit.detail}</span>
                </span>
                <span className="habit-time mono">{habit.targetTime}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="science-footnote">
        <strong>Science note:</strong> Spot-reducing cheek fat is impossible. Real face definition comes from
        overall fat loss, balanced sodium/potassium + water, good sleep, and upright neck posture — skip hard gum & forced clenching (TMJ risk).
      </p>
    </section>
  );
};
