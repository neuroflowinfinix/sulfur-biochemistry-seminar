import React, { Suspense, lazy } from 'react';
import { CalloutCard } from '../utils/richText.jsx';

const Scene3DCanvas = lazy(() => import('./three/Scene3DCanvas.jsx'));

export default function SlideStageLayout({
  sceneId,
  theme,
  beat,
  beats,
  hudTitle,
  hudBadge,
  isOutgoing = false,
  stepSpecs,
  renderActiveSchematic,
  renderFallback3D,
}) {
  const revealedSpecs = stepSpecs.slice(0, beat + 1);
  const currentSpec = stepSpecs[beat] || stepSpecs[0];

  return (
    <div className="slide-split-stage" data-beats={beat + 1}>
      {/* Left Visual Stage: Persistent Interactive 3D Model + Active Beat 2D Schematic */}
      <div className="slide-visual-column">
        <div className="slide-3d-card">
          <Suspense
            fallback={
              <div className="scene-3d-shell">
                <div className="scene-3d-fallback">
                  {renderFallback3D ? renderFallback3D() : renderActiveSchematic(beat)}
                </div>
              </div>
            }
          >
            <Scene3DCanvas
              sceneId={sceneId}
              beat={beat}
              theme={theme}
              hudTitle={hudTitle}
              hudBadge={hudBadge || currentSpec.hudCaption}
              isOutgoing={isOutgoing}
              fallback={renderFallback3D ? renderFallback3D() : renderActiveSchematic(beat)}
            />
          </Suspense>
        </div>

        <div className="slide-2d-strip">{renderActiveSchematic(beat)}</div>
      </div>

      {/* Center Connector */}
      <div
        className="row-connector-bridge stage-bridge"
        aria-hidden="true"
        style={{ '--bridge-color': currentSpec.accent }}
      >
        <span className="bridge-dot" />
        <span className="bridge-line" />
        <span className="bridge-arrow" />
      </div>

      {/* Right Explanation Column: Centered & Stacked Revealed Beat Callouts */}
      <div className="slide-callout-column" data-revealed={revealedSpecs.length}>
        {revealedSpecs.map((spec, idx) => (
          <CalloutCard
            key={spec.stepLabel}
            accent={spec.accent}
            stepLabel={spec.stepLabel}
            title={beats[idx].title}
            body={beats[idx].body}
            active={idx === beat}
          />
        ))}
      </div>
    </div>
  );
}
