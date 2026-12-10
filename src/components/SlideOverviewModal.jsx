import React from 'react';
import { SvgClose } from './Icons.jsx';

export default function SlideOverviewModal({ seminar, scenes, activeActIndex, onSelectSlide, onClose }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Slide Overview Grid"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div className="modal-panel overview-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="scene-kicker">
              {seminar.displayName || seminar.name} • {scenes.length} SLIDES
            </div>
            <h2 className="modal-title">Slide Overview &amp; Quick Jump</h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close Overview">
            <SvgClose size={16} />
            <span>Close</span>
          </button>
        </div>

        <div className="overview-grid">
          {scenes.map((scene, idx) => {
            const isActive = idx === activeActIndex;
            return (
              <button
                key={scene.id}
                type="button"
                className={`overview-card ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  onSelectSlide(idx);
                  onClose();
                }}
              >
                <div className="overview-card-head">
                  <span className="overview-slide-num">SLIDE 0{idx + 1}</span>
                  <span className="overview-beat-count">{scene.beats.length} Beats</span>
                </div>
                <div className="overview-card-title">{scene.title}</div>
                <div className="overview-card-kicker">{scene.kicker}</div>
                <ul className="overview-beat-list">
                  {scene.beats.map((b, bIdx) => (
                    <li key={b.title}>
                      <span className="overview-beat-idx">{bIdx + 1}.</span>
                      <span>{b.title}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
