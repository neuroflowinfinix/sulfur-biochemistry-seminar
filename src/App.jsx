import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SCENES } from './data/scenes.js';
import {
  Element16Scene,
  DietarySourcesScene,
  DisulfideScene,
  StructuralTissuesScene,
  ThiolCatalystScene,
} from './components/scenes/ScenesPartA.jsx';
import {
  CoenzymesSamScene,
  PapsDetoxScene,
  ExcretionFlowScene,
  DiagnosticLabScene,
  SynthesisTheaterScene,
} from './components/scenes/ScenesPartB.jsx';
import VideoTheaterModal from './components/VideoTheaterModal.jsx';
import {
  SvgChevronLeft,
  SvgChevronRight,
  SvgClose,
  SvgFilmReel,
  SvgFullscreen,
  SvgLayers,
} from './components/Icons.jsx';

const SCENE_COMPONENTS = [
  Element16Scene,
  DietarySourcesScene,
  DisulfideScene,
  StructuralTissuesScene,
  ThiolCatalystScene,
  CoenzymesSamScene,
  PapsDetoxScene,
  ExcretionFlowScene,
  DiagnosticLabScene,
  SynthesisTheaterScene,
];

export default function App() {
  const [actIndex, setActIndex] = useState(0);
  const [beatIndex, setBeatIndex] = useState(0);
  const [showChapters, setShowChapters] = useState(false);
  const [videoCueModal, setVideoCueModal] = useState(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const viewportRef = useRef(null);

  const currentScene = SCENES[actIndex];
  const currentBeat = currentScene.beats[beatIndex];
  const ActiveVisual = SCENE_COMPONENTS[actIndex];

  const totalBeats = SCENES.reduce((acc, s) => acc + s.beats.length, 0);
  const completedBeats =
    SCENES.slice(0, actIndex).reduce((acc, s) => acc + s.beats.length, 0) + beatIndex + 1;
  const progressPercent = (completedBeats / totalBeats) * 100;

  const goToAct = useCallback((nextAct, nextBeat = 0) => {
    const bounded = Math.max(0, Math.min(SCENES.length - 1, nextAct));
    setActIndex(bounded);
    setBeatIndex(nextBeat);
    setTransitionKey((k) => k + 1);
  }, []);

  const stepForward = useCallback(() => {
    if (showChapters || videoCueModal) return;
    if (beatIndex < currentScene.beats.length - 1) {
      setBeatIndex((b) => b + 1);
    } else if (actIndex < SCENES.length - 1) {
      goToAct(actIndex + 1, 0);
    }
  }, [actIndex, beatIndex, currentScene.beats.length, goToAct, showChapters, videoCueModal]);

  const stepBackward = useCallback(() => {
    if (showChapters || videoCueModal) return;
    if (beatIndex > 0) {
      setBeatIndex((b) => b - 1);
    } else if (actIndex > 0) {
      const prevAct = actIndex - 1;
      goToAct(prevAct, SCENES[prevAct].beats.length - 1);
    }
  }, [actIndex, beatIndex, goToAct, showChapters, videoCueModal]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowChapters(false);
        setVideoCueModal(null);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') {
        e.preventDefault();
        stepForward();
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
        e.preventDefault();
        stepBackward();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepForward, stepBackward]);

  const toggleFullscreen = (e) => {
    e.stopPropagation();
    if (!document.fullscreenElement) {
      viewportRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div
      ref={viewportRef}
      className="presentation-viewport"
      onClick={stepForward}
      onContextMenu={(e) => {
        e.preventDefault();
        stepBackward();
      }}
    >
      <div className="ambient-grid" />

      <div className="stage-frame">
        {/* Full-Bleed Animated Custom-SVG Explainer Slide */}
        <main key={transitionKey} className="stage-camera scene-enter">
          <div className="explainer-canvas">
            {/* Editorial Slide Header Stamp */}
            <div className="slide-header-stamp">
              <div className="slide-title-block">
                <div className="scene-kicker">
                  {currentScene.actLabel} | {currentScene.kicker}
                </div>
                <h1 className="scene-title">{currentScene.title}</h1>
              </div>

              <div className="presenter-stamp">
                <span>
                  Presenter: <strong>Ujjwal V.V.</strong>
                </span>
                <span className="presenter-divider" />
                <span>
                  Roll No: <strong>26025</strong>
                </span>
                <span className="presenter-divider" />
                <span>First Year MBBS</span>
              </div>
            </div>

            {/* Dynamic 3D Camera Pan & Zoom Rig over 1280x720 Animated SVG */}
            <div
              className="visual-camera-rig"
              style={{
                transform: currentBeat?.camera || 'scale(1)',
              }}
            >
              <ActiveVisual
                beat={beatIndex}
                onOpenVideo={(cueId) => setVideoCueModal(cueId || currentScene.videoCueId)}
              />
            </div>

            {/* Kinetic Lower-Third Explainer Narration Ribbon */}
            <div
              key={`${actIndex}-${beatIndex}`}
              className="explainer-caption"
              onClick={(e) => {
                e.stopPropagation();
                stepForward();
              }}
            >
              <div className="caption-accent" />
              <div className="caption-copy">
                <div className="caption-meta">
                  <span className="beat-badge">
                    BEAT {beatIndex + 1}/{currentScene.beats.length}
                  </span>
                  <span className="caption-title">{currentBeat.title}</span>
                </div>
                <p className="caption-body">{currentBeat.body}</p>
              </div>
              <div
                className="caption-beats"
                onClick={(e) => e.stopPropagation()}
                aria-label="Scene Beats"
              >
                {currentScene.beats.map((b, idx) => (
                  <button
                    key={b.title}
                    type="button"
                    title={b.title}
                    aria-label={`Beat ${idx + 1}: ${b.title}`}
                    className={`beat-pill-btn ${
                      idx === beatIndex ? 'active' : idx < beatIndex ? 'done' : ''
                    }`}
                    onClick={() => setBeatIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Quiet Corner Slide Counter */}
        <div className="slide-counter-pill">
          SLIDE {actIndex + 1}/{SCENES.length}
        </div>

        {/* Discreet Hover-Reveal Presenter Dock */}
        <nav
          className="corner-dock"
          aria-label="Presentation Controls"
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" className="dock-btn" onClick={stepBackward} aria-label="Previous Beat">
            <SvgChevronLeft />
          </button>
          <button type="button" className="dock-btn" onClick={stepForward} aria-label="Next Beat">
            <SvgChevronRight />
          </button>
          <button
            type="button"
            className="dock-btn accent"
            onClick={() => setVideoCueModal(currentScene.videoCueId)}
          >
            <SvgFilmReel />
            <span>Reel</span>
          </button>
          <button type="button" className="dock-btn" onClick={() => setShowChapters(true)}>
            <SvgLayers />
            <span>Slides</span>
          </button>
          <button type="button" className="dock-btn" onClick={toggleFullscreen} aria-label="Fullscreen">
            <SvgFullscreen />
          </button>
        </nav>

        {/* Whisper-thin Progress Rail */}
        <div className="slide-progress-rail">
          <div className="slide-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* Slide Map Overlay */}
        {showChapters && (
          <div
            className="overlay-backdrop"
            onClick={(e) => {
              e.stopPropagation();
              setShowChapters(false);
            }}
          >
            <div className="overlay-panel" onClick={(e) => e.stopPropagation()}>
              <div className="overlay-header">
                <div>
                  <div className="scene-kicker">FIRST YEAR MBBS SEMINAR DECK</div>
                  <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', marginTop: '4px' }}>
                    Biochemical Properties of Sulfur — All 10 Acts
                  </h2>
                </div>
                <button type="button" className="hud-btn" onClick={() => setShowChapters(false)}>
                  <SvgClose />
                  <span>Close</span>
                </button>
              </div>
              <div className="chapter-grid">
                {SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    className={`chapter-item ${idx === actIndex ? 'active' : ''}`}
                    onClick={() => {
                      goToAct(idx, 0);
                      setShowChapters(false);
                    }}
                  >
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#0284c7', fontWeight: 700 }}>
                      {scene.actLabel}
                    </div>
                    <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '15px', fontWeight: 700, marginTop: '3px', color: '#0f172a' }}>
                      {scene.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Extracted Biochemical Video Reel Modal */}
        {videoCueModal && (
          <VideoTheaterModal
            initialCueId={videoCueModal}
            onClose={() => setVideoCueModal(null)}
            onJumpToAct={(targetAct) => goToAct(targetAct, 0)}
          />
        )}
      </div>
    </div>
  );
}
