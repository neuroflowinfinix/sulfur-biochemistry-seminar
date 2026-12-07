import React, { useEffect, useRef, useState } from 'react';
import { VIDEO_CUES } from '../data/scenes.js';
import { SvgClose } from './Icons.jsx';

export default function VideoTheaterModal({ initialCueId, onClose, onJumpToAct }) {
  const [activeCue, setActiveCue] = useState(
    () => VIDEO_CUES.find((c) => c.id === initialCueId) || VIDEO_CUES[0]
  );
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const handleLoaded = () => {
      vid.currentTime = activeCue.startTime;
      vid.play().catch(() => {});
    };

    if (vid.readyState >= 1) {
      vid.currentTime = activeCue.startTime;
      vid.play().catch(() => {});
    } else {
      vid.addEventListener('loadedmetadata', handleLoaded, { once: true });
    }
  }, [activeCue]);

  return (
    <div
      className="overlay-backdrop"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div className="overlay-panel" onClick={(e) => e.stopPropagation()}>
        <div className="overlay-header">
          <div>
            <div className="scene-kicker">EXTRACTED BIOCHEMISTRY VIDEO ARCHIVE</div>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', marginTop: '4px' }}>
              Element 16 — Biochemical Segments Only
            </h2>
          </div>
          <button type="button" className="hud-btn" onClick={onClose} aria-label="Close Video Theater">
            <SvgClose />
            <span>Close</span>
          </button>
        </div>

        <div className="video-layout">
          <div>
            <video
              ref={videoRef}
              key={activeCue.src}
              className="video-player"
              controls
              playsInline
              src={activeCue.src}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
              <span style={{ fontSize: '12.5px', color: '#475569' }}>
                Active Chapter: <strong style={{ color: '#b45309' }}>{activeCue.label}</strong>
              </span>
              <button
                type="button"
                className="hud-btn accent"
                onClick={() => {
                  onJumpToAct(activeCue.actIndex);
                  onClose();
                }}
              >
                Go to Matching Slide
              </button>
            </div>
          </div>

          <div className="video-cue-list">
            {VIDEO_CUES.map((cue) => (
              <button
                key={cue.id}
                type="button"
                className={`cue-btn ${cue.id === activeCue.id ? 'active' : ''}`}
                onClick={() => setActiveCue(cue)}
              >
                <div style={{ fontWeight: 700, color: cue.id === activeCue.id ? '#0284c7' : '#0f172a' }}>
                  {cue.label}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px', fontFamily: 'JetBrains Mono, monospace' }}>
                  Timestamp: {cue.duration}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
