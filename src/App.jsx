import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SCENES } from './data/scenes.js';
import {
  Element16Scene,
  OrganicSourcesScene,
  InorganicExclusionScene,
  DisulfideInsulinScene,
  ImmunoglobulinScene,
} from './components/scenes/ScenesPartA.jsx';
import {
  ChondroitinScene,
  KeratinScene,
  ThiolActiveSiteScene,
  GlutathioneRedoxScene,
  BCoenzymesScene,
} from './components/scenes/ScenesPartB.jsx';
import {
  SamCycleScene,
  PapsDetoxScene,
  ExcretionFlowScene,
  DiagnosticLabScene,
  SynthesisTheaterScene,
} from './components/scenes/ScenesPartC.jsx';
import VideoTheaterModal from './components/VideoTheaterModal.jsx';
import {
  SvgChevronLeft,
  SvgChevronRight,
  SvgFullscreen,
} from './components/Icons.jsx';

const SCENE_COMPONENTS = [
  Element16Scene,
  OrganicSourcesScene,
  InorganicExclusionScene,
  DisulfideInsulinScene,
  ImmunoglobulinScene,
  ChondroitinScene,
  KeratinScene,
  ThiolActiveSiteScene,
  GlutathioneRedoxScene,
  BCoenzymesScene,
  SamCycleScene,
  PapsDetoxScene,
  ExcretionFlowScene,
  DiagnosticLabScene,
  SynthesisTheaterScene,
];

export default function App() {
  const [actIndex, setActIndex] = useState(0);
  const [beatIndex, setBeatIndex] = useState(0);
  const [outgoingSlide, setOutgoingSlide] = useState(null);
  const [glideDirection, setGlideDirection] = useState('forward');
  const [videoCueModal, setVideoCueModal] = useState(null);
  const viewportRef = useRef(null);
  const glideTimerRef = useRef(null);

  const currentScene = SCENES[actIndex];

  const totalBeats = SCENES.reduce((acc, s) => acc + s.beats.length, 0);
  const completedBeats =
    SCENES.slice(0, actIndex).reduce((acc, s) => acc + s.beats.length, 0) + beatIndex + 1;
  const progressPercent = (completedBeats / totalBeats) * 100;

  const goToAct = useCallback(
    (nextAct, nextBeat = 0) => {
      const bounded = Math.max(0, Math.min(SCENES.length - 1, nextAct));
      if (bounded === actIndex) {
        setBeatIndex(nextBeat);
        return;
      }
      const dir = bounded > actIndex ? 'forward' : 'backward';
      setGlideDirection(dir);
      setOutgoingSlide({ act: actIndex, beat: beatIndex, dir, id: `${actIndex}-${Date.now()}` });
      setActIndex(bounded);
      setBeatIndex(nextBeat);

      if (glideTimerRef.current) clearTimeout(glideTimerRef.current);
      glideTimerRef.current = setTimeout(() => {
        setOutgoingSlide(null);
      }, 620);
    },
    [actIndex, beatIndex]
  );

  useEffect(() => () => clearTimeout(glideTimerRef.current), []);

  const stepForward = useCallback(() => {
    if (videoCueModal) return;
    if (beatIndex < currentScene.beats.length - 1) {
      setBeatIndex((b) => b + 1);
    } else if (actIndex < SCENES.length - 1) {
      goToAct(actIndex + 1, 0);
    }
  }, [actIndex, beatIndex, currentScene.beats.length, goToAct, videoCueModal]);

  const stepBackward = useCallback(() => {
    if (videoCueModal) return;
    if (beatIndex > 0) {
      setBeatIndex((b) => b - 1);
    } else if (actIndex > 0) {
      const prevAct = actIndex - 1;
      goToAct(prevAct, SCENES[prevAct].beats.length - 1);
    }
  }, [actIndex, beatIndex, goToAct, videoCueModal]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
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

  const renderSlideLayer = (sceneIdx, bIdx, layerClass, keyVal) => {
    const scene = SCENES[sceneIdx];
    const beatObj = scene.beats[bIdx] || scene.beats[0];
    const Visual = SCENE_COMPONENTS[sceneIdx];
    return (
      <div key={keyVal} className={`stage-layer ${layerClass}`}>
        <header className="slide-header-stamp">
          <div className="slide-title-block">
            <div className="scene-kicker">
              {scene.actLabel} | {scene.kicker}
            </div>
            <h1 className="scene-title">{scene.title}</h1>
          </div>

          <div className="header-right-meta" onClick={(e) => e.stopPropagation()}>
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

            <div className="slide-counter-pill">
              {sceneIdx + 1}/{SCENES.length} • {bIdx + 1}/{scene.beats.length}
            </div>

            <nav className="corner-dock" aria-label="Presentation Controls">
              <button type="button" className="dock-btn" onClick={stepBackward} aria-label="Previous Beat">
                <SvgChevronLeft />
              </button>
              <button type="button" className="dock-btn" onClick={stepForward} aria-label="Next Beat">
                <SvgChevronRight />
              </button>
              <button type="button" className="dock-btn" onClick={toggleFullscreen} aria-label="Fullscreen">
                <SvgFullscreen />
              </button>
            </nav>
          </div>
        </header>

        <section className="explainer-canvas">
          <div
            className="visual-camera-rig"
            style={{
              transform: beatObj?.camera || 'scale(1)',
            }}
          >
            <Visual
              beat={bIdx}
              beats={scene.beats}
              onOpenVideo={(cueId) => setVideoCueModal(cueId || scene.videoCueId)}
            />
          </div>
        </section>
      </div>
    );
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
      <div className="stage-frame">
        {/* Full-Screen Dual-Layer Cross-Glide Presentation Stage (No Bottom Box!) */}
        <main className="stage-camera-stack">
          {outgoingSlide &&
            renderSlideLayer(
              outgoingSlide.act,
              outgoingSlide.beat,
              `outgoing-${outgoingSlide.dir}`,
              `out-${outgoingSlide.id}`
            )}
          {renderSlideLayer(
            actIndex,
            beatIndex,
            outgoingSlide ? `incoming-${glideDirection}` : '',
            `in-${actIndex}`
          )}
        </main>

        {/* Whisper-thin Progress Rail */}
        <div className="slide-progress-rail">
          <div className="slide-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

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
