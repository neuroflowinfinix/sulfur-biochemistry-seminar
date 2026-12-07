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
        {/* Top HUD */}
        <header className="hud-top" onClick={(e) => e.stopPropagation()}>
          <div className="hud-brand">
            <span className="element-badge">16 | S | SULFUR BIOCHEMISTRY</span>
            <span className="act-pill">{currentScene.actLabel}</span>
          </div>

          <div className="presenter-chip">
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
        </header>

        {/* Main 3D Camera Stage */}
        <main key={transitionKey} className="stage-camera scene-enter">
          <div className="scene-grid">
            {/* Narrative & Sequential Beats */}
            <section className="narrative-col">
              <div className="scene-kicker">{currentScene.kicker}</div>
              <h1 className="scene-title">{currentScene.title}</h1>
              <p className="scene-subtitle">{currentScene.subtitle}</p>

              <div className="beat-stack">
                {currentScene.beats.map((b, idx) => {
                  const status =
                    idx === beatIndex ? 'active' : idx < beatIndex ? 'revealed' : 'locked';
                  return (
                    <div
                      key={b.title}
                      className={`beat-card ${status}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setBeatIndex(idx);
                      }}
                    >
                      <div className="beat-header">
                        <span className="beat-index">{idx + 1}</span>
                        <span className="beat-title">{b.title}</span>
                      </div>
                      <div className="beat-body">{b.body}</div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Animated SVG & Camera Perspective Stage */}
            <section className="visual-col">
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
            </section>
          </div>
        </main>

        {/* Bottom Presentation Controls */}
        <footer className="hud-bottom" onClick={(e) => e.stopPropagation()}>
          <div className="progress-dots" aria-label="Slide Progress">
            {SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                title={scene.title}
                aria-label={`Jump to ${scene.title}`}
                className={`slide-dot ${idx === actIndex ? 'current' : idx < actIndex ? 'visited' : ''}`}
                onClick={() => goToAct(idx, 0)}
              />
            ))}
          </div>

          <div className="click-cue">
            <span className="pulse-dot" />
            <span>
              Click screen to advance ({actIndex + 1}/{SCENES.length} | Beat {beatIndex + 1}/{currentScene.beats.length})
            </span>
          </div>

          <div className="hud-actions">
            <button type="button" className="hud-btn" onClick={stepBackward} aria-label="Previous Beat">
              <SvgChevronLeft />
              <span>Prev</span>
            </button>
            <button type="button" className="hud-btn" onClick={stepForward} aria-label="Next Beat">
              <span>Next</span>
              <SvgChevronRight />
            </button>
            <button
              type="button"
              className="hud-btn accent"
              onClick={() => setVideoCueModal(currentScene.videoCueId)}
            >
              <SvgFilmReel />
              <span>Video Cutaway</span>
            </button>
            <button
              type="button"
              className="hud-btn"
              onClick={() => setShowChapters(true)}
            >
              <SvgLayers />
              <span>Slides</span>
            </button>
            <button type="button" className="hud-btn" onClick={toggleFullscreen} aria-label="Toggle Fullscreen">
              <SvgFullscreen />
            </button>
          </div>
        </footer>

        {/* Chapter Overview Overlay */}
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
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#22d3ee' }}>
                      {scene.actLabel}
                    </div>
                    <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '15px', fontWeight: 700, marginTop: '3px' }}>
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
