import React from 'react';
import { SvgClose } from './Icons.jsx';

const SHORTCUTS = [
  { keys: ['→', 'Space', 'PgDn'], label: 'Advance to next beat or slide' },
  { keys: ['←', 'PgUp', 'Bksp'], label: 'Step back to previous beat or slide' },
  { keys: ['Home', 'End'], label: 'Jump to first or last beat of seminar' },
  { keys: ['G', 'O'], label: 'Toggle Slide Overview Grid' },
  { keys: ['F'], label: 'Toggle Fullscreen mode' },
  { keys: ['?'], label: 'Show or hide Keyboard Shortcuts' },
  { keys: ['Esc'], label: 'Close open modal overlay' },
];

export default function ShortcutsModal({ onClose }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard Shortcuts"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div className="modal-panel shortcuts-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="scene-kicker">PRESENTER CONTROLS</div>
            <h2 className="modal-title">Keyboard &amp; Mouse Shortcuts</h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close Shortcuts">
            <SvgClose size={16} />
            <span>Close</span>
          </button>
        </div>

        <div className="shortcuts-list">
          {SHORTCUTS.map((item) => (
            <div key={item.label} className="shortcut-row">
              <div className="shortcut-keys">
                {item.keys.map((k) => (
                  <kbd key={k} className="kbd-chip">
                    {k}
                  </kbd>
                ))}
              </div>
              <span className="shortcut-desc">{item.label}</span>
            </div>
          ))}
          <div className="shortcut-row">
            <div className="shortcut-keys">
              <kbd className="kbd-chip">Left Click</kbd>
              <kbd className="kbd-chip">Right Click</kbd>
            </div>
            <span className="shortcut-desc">Click stage to advance; right-click to step back</span>
          </div>
        </div>
      </div>
    </div>
  );
}
