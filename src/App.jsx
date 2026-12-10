import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SEMINARS } from './data/seminars.js';
import SeminarPortal from './components/SeminarPortal.jsx';
import SlideOverviewModal from './components/SlideOverviewModal.jsx';
import ShortcutsModal from './components/ShortcutsModal.jsx';
import {
  StructuralArchitectureScene,
  CatalysisRedoxScene,
  CoenzymesSamScene,
  PapsSulfoconjugationScene,
} from './components/scenes/BiochemScenes.jsx';
import {
  ChlorideBalanceScene,
  ChlorideTransportScene,
  ChlorideDonnanScene,
  ChlorideFunctionsScene,
  ChloridePathologyScene,
} from './components/scenes/ChlorideScenes.jsx';
import {
  MoCoClassificationScene,
  MoPhysiologyEnzymesScene,
  MoDeficiencyToxicityScene,
  CoVitaminB12Scene,
  MoCoSummaryMatrixScene,
} from './components/scenes/CobaltMolybdenumScenes.jsx';
import {
  MnMetabolicEnzymesScene,
  MnMatrixGlycosylScene,
  MnAntioxidantSodScene,
  MnBiosynthesisSummaryScene,
} from './components/scenes/ManganeseScenes.jsx';
import {
  SvgChevronLeft,
  SvgChevronRight,
  SvgFullscreen,
  SvgGrid,
  SvgHelp,
  SvgHome,
} from './components/Icons.jsx';

const SCENE_REGISTRY = {
  'structural-architecture': StructuralArchitectureScene,
  'catalysis-redox': CatalysisRedoxScene,
  'coenzymes-sam': CoenzymesSamScene,
  'paps-sulfoconjugation': PapsSulfoconjugationScene,
  'chloride-sources-balance': ChlorideBalanceScene,
  'chloride-transport-cftr': ChlorideTransportScene,
  'chloride-donnan-values': ChlorideDonnanScene,
  'chloride-physiological-functions': ChlorideFunctionsScene,
  'chloride-clinical-pathology': ChloridePathologyScene,
  'mo-co-classification': MoCoClassificationScene,
  'mo-physiology-enzymes': MoPhysiologyEnzymesScene,
  'mo-deficiency-toxicity': MoDeficiencyToxicityScene,
  'co-vitamin-b12': CoVitaminB12Scene,
  'mo-co-summary-matrix': MoCoSummaryMatrixScene,
  'mn-metabolic-enzymes': MnMetabolicEnzymesScene,
  'mn-matrix-glycosyl': MnMatrixGlycosylScene,
  'mn-antioxidant-sod': MnAntioxidantSodScene,
  'mn-biosynthesis-summary': MnBiosynthesisSummaryScene,
};

export default function App() {
  const [activeSeminar, setActiveSeminar] = useState(null);
  const [actIndex, setActIndex] = useState(0);
  const [beatIndex, setBeatIndex] = useState(0);
  const [outgoingSlide, setOutgoingSlide] = useState(null);
  const [glideDirection, setGlideDirection] = useState('forward');
  const [showOverview, setShowOverview] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const viewportRef = useRef(null);
  const glideTimerRef = useRef(null);

  const scenes = activeSeminar?.scenes || SEMINARS[0].scenes;
  const currentScene = scenes[actIndex] || scenes[0];

  const isAtStart = actIndex === 0 && beatIndex === 0;
  const isAtEnd = actIndex === scenes.length - 1 && beatIndex === currentScene.beats.length - 1;

  const goToAct = useCallback(
    (nextAct, nextBeat = 0) => {
      const bounded = Math.max(0, Math.min(scenes.length - 1, nextAct));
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
      }, 540);
    },
    [actIndex, beatIndex, scenes.length]
  );

  useEffect(() => () => clearTimeout(glideTimerRef.current), []);

  const stepForward = useCallback(() => {
    if (!activeSeminar || showOverview || showShortcuts) return;
    if (beatIndex < currentScene.beats.length - 1) {
      setBeatIndex((b) => b + 1);
    } else if (actIndex < scenes.length - 1) {
      goToAct(actIndex + 1, 0);
    }
  }, [activeSeminar, actIndex, beatIndex, currentScene.beats.length, goToAct, scenes.length, showOverview, showShortcuts]);

  const stepBackward = useCallback(() => {
    if (!activeSeminar || showOverview || showShortcuts) return;
    if (beatIndex > 0) {
      setBeatIndex((b) => b - 1);
    } else if (actIndex > 0) {
      const prevAct = actIndex - 1;
      goToAct(prevAct, scenes[prevAct].beats.length - 1);
    }
  }, [activeSeminar, actIndex, beatIndex, goToAct, scenes, showOverview, showShortcuts]);

  const toggleFullscreen = useCallback((e) => {
    e?.stopPropagation?.();
    if (!document.fullscreenElement) {
      viewportRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const navRef = useRef(null);
  navRef.current = {
    activeSeminar,
    actIndex,
    beatIndex,
    scenes,
    showOverview,
    showShortcuts,
    goToAct,
    stepForward,
    stepBackward,
    toggleFullscreen,
  };

  useEffect(() => {
    if (!activeSeminar) return undefined;
    const onKeyDown = (e) => {
      const s = navRef.current;
      if (!s?.activeSeminar) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }

      if (e.key === 'Escape') {
        if (s.showOverview || s.showShortcuts) {
          e.preventDefault();
          setShowOverview(false);
          setShowShortcuts(false);
        }
        return;
      }

      if (e.key === '?') {
        e.preventDefault();
        setShowOverview(false);
        setShowShortcuts((prev) => !prev);
        return;
      }

      if (e.key === 'g' || e.key === 'G' || e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        setShowShortcuts(false);
        setShowOverview((prev) => !prev);
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        s.toggleFullscreen();
        return;
      }

      if (s.showOverview || s.showShortcuts) return;

      const isSpace = e.key === ' ' || e.code === 'Space';
      if (e.key === 'Home') {
        e.preventDefault();
        s.goToAct(0, 0);
      } else if (e.key === 'End') {
        e.preventDefault();
        const lastAct = s.scenes.length - 1;
        s.goToAct(lastAct, s.scenes[lastAct].beats.length - 1);
      } else if (
        e.key === 'ArrowRight' ||
        isSpace ||
        e.key === 'PageDown' ||
        (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A')
      ) {
        e.preventDefault();
        s.stepForward();
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
        e.preventDefault();
        s.stepBackward();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [Boolean(activeSeminar)]);

  const handleStartSeminar = (seminar) => {
    if (glideTimerRef.current) clearTimeout(glideTimerRef.current);
    setOutgoingSlide(null);
    setShowOverview(false);
    setShowShortcuts(false);
    setActIndex(0);
    setBeatIndex(0);
    setActiveSeminar(seminar);
  };

  const handleReturnToPortal = (e) => {
    e.stopPropagation();
    if (glideTimerRef.current) clearTimeout(glideTimerRef.current);
    setOutgoingSlide(null);
    setShowOverview(false);
    setShowShortcuts(false);
    setActiveSeminar(null);
  };

  if (!activeSeminar) {
    return <SeminarPortal seminars={SEMINARS} onStartSeminar={handleStartSeminar} />;
  }

  const renderSlideBody = (sceneIdx, bIdx, layerClass, keyVal) => {
    const scene = scenes[sceneIdx];
    const beatObj = scene.beats[bIdx] || scene.beats[0];
    const Visual = SCENE_REGISTRY[scene.id];
    return (
      <div key={keyVal} className={`stage-layer ${layerClass}`}>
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
              isOutgoing={layerClass.startsWith('outgoing')}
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
      data-theme={activeSeminar.theme || 'sulfur'}
      onClick={stepForward}
      onContextMenu={(e) => {
        e.preventDefault();
        stepBackward();
      }}
    >
      <div className="stage-frame">
        {/* Persistent Static Header (Decoupled from Slide Transitions) */}
        <header className="slide-header-stamp" onClick={(e) => e.stopPropagation()}>
          <div className="slide-title-block">
            <div className="scene-kicker">
              <span className="kicker-act">{currentScene.actLabel}</span>
              <span className="kicker-sep">|</span>
              <span className="kicker-detail normal-case">{currentScene.kicker}</span>
            </div>
            <h1 className="scene-title">{currentScene.title}</h1>
          </div>

          <div className="header-right-meta">
            <div className="presenter-stamp">
              <span>
                Presenter: <strong>{activeSeminar.presenter}</strong>
              </span>
              <span className="presenter-divider" />
              <span>
                Roll No: <strong>{activeSeminar.rollNo}</strong>
              </span>
              <span className="presenter-divider" />
              <span>First Year MBBS</span>
            </div>

            <div className="slide-counter-pill" aria-live="polite">
              <span>
                Slide {actIndex + 1}/{scenes.length}
              </span>
              <span className="counter-dot" />
              <span>
                Beat {beatIndex + 1}/{currentScene.beats.length}
              </span>
            </div>

            <nav className="corner-dock" aria-label="Presentation Controls">
              <button
                type="button"
                className="dock-btn"
                onClick={handleReturnToPortal}
                aria-label="Seminar Directory"
                title="Seminar Directory"
              >
                <SvgHome />
              </button>
              <button
                type="button"
                className="dock-btn"
                onClick={stepBackward}
                disabled={isAtStart}
                aria-disabled={isAtStart}
                aria-label="Previous Beat"
                title="Previous Beat (Left Arrow)"
              >
                <SvgChevronLeft />
              </button>
              <button
                type="button"
                className="dock-btn"
                onClick={stepForward}
                disabled={isAtEnd}
                aria-disabled={isAtEnd}
                aria-label="Next Beat"
                title="Next Beat (Right Arrow / Space)"
              >
                <SvgChevronRight />
              </button>
              <button
                type="button"
                className="dock-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowShortcuts(false);
                  setShowOverview((prev) => !prev);
                }}
                aria-label="Slide Overview Grid"
                title="Slide Overview (G)"
              >
                <SvgGrid />
              </button>
              <button
                type="button"
                className="dock-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowOverview(false);
                  setShowShortcuts((prev) => !prev);
                }}
                aria-label="Keyboard Shortcuts"
                title="Keyboard Shortcuts (?)"
              >
                <SvgHelp />
              </button>
              <button
                type="button"
                className="dock-btn"
                onClick={toggleFullscreen}
                aria-label="Fullscreen"
                title="Toggle Fullscreen (F)"
              >
                <SvgFullscreen />
              </button>
            </nav>
          </div>
        </header>

        {/* Cross-Gliding Slide Content Stack */}
        <main className="stage-camera-stack">
          {outgoingSlide &&
            renderSlideBody(
              outgoingSlide.act,
              outgoingSlide.beat,
              `outgoing-${outgoingSlide.dir}`,
              `out-${outgoingSlide.id}`
            )}
          {renderSlideBody(
            actIndex,
            beatIndex,
            outgoingSlide ? `incoming-${glideDirection}` : '',
            `in-${actIndex}`
          )}
        </main>

        {/* Interactive Segmented Slide & Beat Progress Dock */}
        <footer
          className="segmented-progress-dock"
          aria-label="Slide Progress Navigation"
          onClick={(e) => e.stopPropagation()}
        >
          {scenes.map((sc, idx) => {
            const isPast = idx < actIndex;
            const isCurrent = idx === actIndex;
            const fillRatio = isPast
              ? 100
              : isCurrent
              ? ((beatIndex + 1) / sc.beats.length) * 100
              : 0;
            return (
              <button
                key={sc.id}
                type="button"
                className={`progress-segment ${isCurrent ? 'is-current' : ''} ${isPast ? 'is-past' : ''}`}
                onClick={() => goToAct(idx, 0)}
                aria-label={`Jump to Slide ${idx + 1}: ${sc.title}`}
              >
                <span className="segment-tooltip">
                  0{idx + 1}. {sc.title}
                </span>
                <span className="segment-track">
                  <span className="segment-fill" style={{ width: `${fillRatio}%` }} />
                </span>
              </button>
            );
          })}
        </footer>

        {showOverview && (
          <SlideOverviewModal
            seminar={activeSeminar}
            scenes={scenes}
            activeActIndex={actIndex}
            onSelectSlide={(targetAct) => goToAct(targetAct, 0)}
            onClose={() => setShowOverview(false)}
          />
        )}

        {showShortcuts && <ShortcutsModal onClose={() => setShowShortcuts(false)} />}
      </div>
    </div>
  );
}
