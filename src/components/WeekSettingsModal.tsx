import React, { useRef, useState } from 'react';
import { Clock, Download, RotateCcw, Upload, X } from 'lucide-react';
import type { AppSettings, AppStore } from '../types';
import { exportStoreJson, importStoreJson } from '../utils/storage';

interface WeekSettingsModalProps {
  open: boolean;
  onClose: () => void;
  store: AppStore;
  weekKey: string;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onImportStore: (next: AppStore) => void;
  onResetWeek: () => void;
}

export const WeekSettingsModal: React.FC<WeekSettingsModalProps> = ({
  open,
  onClose,
  store,
  weekKey,
  onUpdateSettings,
  onImportStore,
  onResetWeek,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [status, setStatus] = useState<string>('');

  if (!open) return null;

  const handleExport = () => {
    const json = exportStoreJson(store);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `oddevens-workout-backup-${weekKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Exported local backup JSON.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const next = importStoreJson(String(reader.result ?? ''));
      if (next) {
        onImportStore(next);
        setStatus('Backup restored successfully.');
      } else {
        setStatus('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Settings and local backup" onClick={onClose}>
      <div className="modal-sheet small" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="eyebrow">Local Storage · Zero Cloud · Zero Ads</div>
            <h2>Routine & Backup Settings</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <div className="settings-body">
          <div className="setting-row">
            <div>
              <div className="setting-label">
                <Clock size={14} /> Default Workout Time
              </div>
              <p className="setting-desc">Sets your base daily time slot across the week.</p>
            </div>
            <input
              type="time"
              className="time-input mono"
              value={store.settings.defaultStartTime}
              onChange={(e) => onUpdateSettings({ defaultStartTime: e.target.value })}
            />
          </div>

          <label className="setting-row clickable">
            <div>
              <div className="setting-label">Apply default time to all 7 days</div>
              <p className="setting-desc">Overrides Sat/Sun morning slots with your chosen time.</p>
            </div>
            <input
              type="checkbox"
              className="toggle-checkbox"
              checked={store.settings.useGlobalStartTime}
              onChange={(e) => onUpdateSettings({ useGlobalStartTime: e.target.checked })}
            />
          </label>

          <div className="setting-row">
            <div>
              <div className="setting-label">Weight Unit</div>
              <p className="setting-desc">Used in all set trackers and previous-week comparison.</p>
            </div>
            <div className="seg-toggle">
              <button
                type="button"
                className={store.settings.unit === 'kg' ? 'active' : ''}
                onClick={() => onUpdateSettings({ unit: 'kg' })}
              >
                kg
              </button>
              <button
                type="button"
                className={store.settings.unit === 'lb' ? 'active' : ''}
                onClick={() => onUpdateSettings({ unit: 'lb' })}
              >
                lb
              </button>
            </div>
          </div>

          <div className="divider" />

          <div className="backup-actions">
            <button type="button" className="btn-outline" onClick={handleExport}>
              <Download size={14} /> Export JSON Backup
            </button>
            <button type="button" className="btn-outline" onClick={() => fileRef.current?.click()}>
              <Upload size={14} /> Restore Backup
            </button>
            <input ref={fileRef} type="file" accept="application/json" hidden onChange={handleImportFile} />
          </div>

          <button
            type="button"
            className="btn-danger-ghost"
            onClick={() => {
              onResetWeek();
              setStatus(`Cleared logs for ${weekKey}.`);
            }}
          >
            <RotateCcw size={14} /> Reset Logs for {weekKey}
          </button>

          {status && <p className="settings-status">{status}</p>}

          <p className="settings-note">
            Every set, weight, custom time, and Face-Cut checkoff saves automatically in your browser’s{' '}
            <code>localStorage</code> keyed by week (<code>{weekKey}</code>) — works offline and hosts free on Vercel.
          </p>
        </div>
      </div>
    </div>
  );
};
