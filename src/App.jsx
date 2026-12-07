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
  SvgFullscreen,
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

/** Parses lightweight markup ([[color|...]], **bold**, __underline__, *italic*) into rich styled JSX */
function renderInlineFormatting(text, colorClass = '') {
  const tokenRegex = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className={`rt-bold ${colorClass}`}>
          {renderInlineFormatting(part.slice(2, -2), colorClass)}
        </strong>
      );
    }
    if (part.startsWith('__') && part.endsWith('__')) {
      return (
        <u key={idx} className={`rt-underline ${colorClass}`}>
          {renderInlineFormatting(part.slice(2, -2), colorClass)}
        </u>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className={`rt-italic ${colorClass}`}>
          {renderInlineFormatting(part.slice(1, -1), colorClass)}
        </em>
      );
    }
    return (
      <span key={idx} className={colorClass || undefined}>
        {part}
      </span>
    );
  });
}

function renderRichText(raw) {
  const colorBlockRegex = /\[\[(gold|blue|green|red|purple)\|([^\]]+)\]\]/g;
  const nodes = [];
  let lastIdx = 0;
  let match;
  let keyCounter = 0;

  while ((match = colorBlockRegex.exec(raw)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(
        <React.Fragment key={`t-${keyCounter++}`}>
          {renderInlineFormatting(raw.slice(lastIdx, match.index))}
        </React.Fragment>
      );
    }
    const colorClass = `rt-${match[1]}`;
    nodes.push(
      <React.Fragment key={`c-${keyCounter++}`}>
        {renderInlineFormatting(match[2], colorClass)}
      </React.Fragment>
    );
    lastIdx = colorBlockRegex.lastIndex;
  }

  if (lastIdx < raw.length) {
    nodes.push(
      <React.Fragment key={`t-${keyCounter++}`}>
        {renderInlineFormatting(raw.slice(lastIdx))}
      </React.Fragment>
    );
  }
  return nodes;
}

export default function App() {
  const [actIndex, setActIndex] = useState(0);
  const [beatIndex, setBeatIndex] = useState(0);
  const [outgoingSlide, setOutgoingSlide] = useState(null);
  const [glideDirection, setGlideDirection] = useState('forward');
  const [videoCueModal, setVideoCueModal] = useState(null);
  const viewportRef = useRef(null);
  const glideTimerRef = useRef(null);

  const currentScene = SCENES[actIndex];
  const currentBeat = currentScene.beats[beatIndex];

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
      }, 650);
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
      <div className="ambient-grid" />

      <div className="stage-frame">
        {/* Dual-Layer Smooth Cross-Glide Slide Transition Stack */}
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

        {/* Dedicated Bottom Rich-Typography Explanation Box (Clean, No Reel/Slide Buttons) */}
        <footer className="explainer-footer" onClick={(e) => e.stopPropagation()}>
          <div className="slide-counter-pill">
            SLIDE {actIndex + 1}/{SCENES.length}
          </div>

          <div
            key={`${actIndex}-${beatIndex}`}
            className="explainer-caption"
            onClick={stepForward}
          >
            <div className="caption-accent" />
            <div className="caption-copy">
              <div className="caption-meta">
                <span className="beat-badge">
                  STEP {beatIndex + 1}/{currentScene.beats.length}
                </span>
                <span className="caption-title">{currentBeat.title}</span>
              </div>
              <p className="caption-body">{renderRichText(currentBeat.body)}</p>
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
        </footer>

        {/* Whisper-thin Progress Rail */}
        <div className="slide-progress-rail">
          <div className="slide-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* Extracted Biochemical Video Reel Modal (opened cleanly via Act 1 / Act 10 SVG badge) */}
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
