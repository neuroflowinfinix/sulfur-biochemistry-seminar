import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SEMINARS } from './data/seminars.js';
import SeminarPortal from './components/SeminarPortal.jsx';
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
  const viewportRef = useRef(null);
  const glideTimerRef = useRef(null);

  const scenes = activeSeminar?.scenes || SEMINARS[0].scenes;
  const currentScene = scenes[actIndex] || scenes[0];

  const totalBeats = scenes.reduce((acc, s) => acc + s.beats.length, 0);
  const completedBeats =
    scenes.slice(0, actIndex).reduce((acc, s) => acc + s.beats.length, 0) + beatIndex + 1;
  const progressPercent = (completedBeats / totalBeats) * 100;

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
      }, 620);
    },
    [actIndex, beatIndex, scenes.length]
  );

  useEffect(() => () => clearTimeout(glideTimerRef.current), []);

  const stepForward = useCallback(() => {
    if (!activeSeminar) return;
    if (beatIndex < currentScene.beats.length - 1) {
      setBeatIndex((b) => b + 1);
    } else if (actIndex < scenes.length - 1) {
      goToAct(actIndex + 1, 0);
    }
  }, [activeSeminar, actIndex, beatIndex, currentScene.beats.length, goToAct, scenes.length]);

  const stepBackward = useCallback(() => {
    if (!activeSeminar) return;
    if (beatIndex > 0) {
      setBeatIndex((b) => b - 1);
    } else if (actIndex > 0) {
      const prevAct = actIndex - 1;
      goToAct(prevAct, scenes[prevAct].beats.length - 1);
    }
  }, [activeSeminar, actIndex, beatIndex, goToAct, scenes]);

  useEffect(() => {
    if (!activeSeminar) return undefined;
    const onKeyDown = (e) => {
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
  }, [activeSeminar, stepForward, stepBackward]);

  const toggleFullscreen = (e) => {
    e.stopPropagation();
    if (!document.fullscreenElement) {
      viewportRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleStartSeminar = (seminar) => {
    if (glideTimerRef.current) clearTimeout(glideTimerRef.current);
    setOutgoingSlide(null);
    setActIndex(0);
    setBeatIndex(0);
    setActiveSeminar(seminar);
  };

  const handleReturnToPortal = (e) => {
    e.stopPropagation();
    if (glideTimerRef.current) clearTimeout(glideTimerRef.current);
    setOutgoingSlide(null);
    setActiveSeminar(null);
  };

  if (!activeSeminar) {
    return <SeminarPortal seminars={SEMINARS} onStartSeminar={handleStartSeminar} />;
  }

  const renderSlideLayer = (sceneIdx, bIdx, layerClass, keyVal) => {
    const scene = scenes[sceneIdx];
    const beatObj = scene.beats[bIdx] || scene.beats[0];
    const Visual = SCENE_REGISTRY[scene.id];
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
                Presenter: <strong>{activeSeminar.presenter}</strong>
              </span>
              <span className="presenter-divider" />
              <span>
                Roll No: <strong>{activeSeminar.rollNo}</strong>
              </span>
              <span className="presenter-divider" />
              <span>First Year MBBS</span>
            </div>

            <div className="slide-counter-pill">
              {sceneIdx + 1}/{scenes.length} • {bIdx + 1}/{scene.beats.length}
            </div>

            <nav className="corner-dock" aria-label="Presentation Controls">
              <button type="button" className="dock-btn" onClick={handleReturnToPortal} aria-label="Seminar Directory">
                <SvgHome />
              </button>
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
            <Visual beat={bIdx} beats={scene.beats} />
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
        {/* Full-Screen Dual-Layer Cross-Glide Presentation Stage */}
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
      </div>
    </div>
  );
}
