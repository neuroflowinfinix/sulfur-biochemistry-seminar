import React, { useEffect, useRef, useState } from 'react';
import { Clock, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer } from 'three';
import { SCENE_3D_REGISTRY } from '../../three/sceneRegistry3D.js';
import { disposeObject3D, isWebGLAvailable, lerp, setupStudioLighting } from '../../three/threeHelpers.js';
import { SvgCube, SvgRotateCcw } from '../Icons.jsx';

export default function Scene3DCanvas({
  sceneId,
  beat,
  theme = 'sulfur',
  hudTitle,
  hudBadge,
  isOutgoing = false,
  fallback,
}) {
  const containerRef = useRef(null);
  const beatRef = useRef(beat);
  const orbitRef = useRef({
    rotX: 0.14,
    rotY: -0.18,
    targetX: 0.14,
    targetY: -0.18,
    hoverX: 0,
    hoverY: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    moved: false,
  });

  const [webglSupported] = useState(() => isWebGLAvailable());
  const [force2D, setForce2D] = useState(false);
  const [renderError, setRenderError] = useState(false);

  useEffect(() => {
    beatRef.current = beat;
  }, [beat]);

  const showFallback = isOutgoing || !webglSupported || force2D || renderError;

  useEffect(() => {
    if (showFallback) return undefined;
    const container = containerRef.current;
    const builder = SCENE_3D_REGISTRY[sceneId];
    if (!container || !builder) return undefined;

    let renderer;
    let scene;
    let camera;
    let built;
    let rafId = 0;
    let resizeObserver;
    let disposed = false;

    try {
      const width = Math.max(container.clientWidth, 240);
      const height = Math.max(container.clientHeight, 180);

      renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      renderer.outputColorSpace = SRGBColorSpace;
      renderer.domElement.className = 'scene-3d-webgl-canvas';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      scene = new Scene();
      camera = new PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, 0.25, 6.2);
      setupStudioLighting(scene, theme);

      built = builder();
      scene.add(built.group);

      const reducedQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      const clock = new Clock();

      resizeObserver = new ResizeObserver((entries) => {
        if (disposed || !renderer || !camera) return;
        const rect = entries[0]?.contentRect;
        if (!rect || rect.width < 10 || rect.height < 10) return;
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setSize(rect.width, rect.height, false);
      });
      resizeObserver.observe(container);

      const animate = () => {
        if (disposed) return;
        rafId = window.requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();
        const reduced = Boolean(reducedQuery?.matches);
        const orb = orbitRef.current;

        orb.rotX = lerp(orb.rotX, orb.targetX + orb.hoverY, 0.1);
        orb.rotY = lerp(orb.rotY, orb.targetY + orb.hoverX, 0.1);
        built.group.rotation.x = orb.rotX;
        built.group.rotation.y = orb.rotY;

        built.update(elapsed, beatRef.current, reduced);
        renderer.render(scene, camera);
      };
      animate();
    } catch {
      setRenderError(true);
    }

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      if (scene) disposeObject3D(scene);
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss?.();
        if (renderer.domElement?.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, [sceneId, theme, showFallback]);

  const handlePointerDown = (e) => {
    e.stopPropagation();
    const orb = orbitRef.current;
    orb.dragging = true;
    orb.moved = false;
    orb.startX = e.clientX;
    orb.startY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const orb = orbitRef.current;
    if (orb.dragging) {
      const dx = e.clientX - orb.startX;
      const dy = e.clientY - orb.startY;
      if (Math.hypot(dx, dy) > 4) orb.moved = true;
      orb.targetY += dx * 0.0085;
      orb.targetX = Math.max(-1.1, Math.min(1.1, orb.targetX + dy * 0.0075));
      orb.startX = e.clientX;
      orb.startY = e.clientY;
    } else {
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      orb.hoverX = nx * 0.14;
      orb.hoverY = ny * 0.09;
    }
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();
    orbitRef.current.dragging = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handlePointerLeave = () => {
    orbitRef.current.dragging = false;
    orbitRef.current.hoverX = 0;
    orbitRef.current.hoverY = 0;
  };

  const handleResetView = (e) => {
    e.stopPropagation();
    orbitRef.current.targetX = 0.14;
    orbitRef.current.targetY = -0.18;
    orbitRef.current.hoverX = 0;
    orbitRef.current.hoverY = 0;
  };

  return (
    <div
      className="scene-3d-shell"
      onClick={(e) => {
        if (orbitRef.current.moved) {
          e.stopPropagation();
          orbitRef.current.moved = false;
        }
      }}
    >
      <div className="scene-3d-hud-top" onClick={(e) => e.stopPropagation()}>
        <div className="scene-3d-title-pill">
          <SvgCube size={14} />
          <span>{hudTitle}</span>
        </div>

        <div className="scene-3d-controls">
          {!showFallback && (
            <button
              type="button"
              className="scene-3d-btn"
              onClick={handleResetView}
              title="Reset 3D camera"
              aria-label="Reset 3D camera"
            >
              <SvgRotateCcw size={12} />
              <span>Reset</span>
            </button>
          )}
          {webglSupported && !renderError && (
            <button
              type="button"
              className="scene-3d-btn"
              onClick={(e) => {
                e.stopPropagation();
                setForce2D((v) => !v);
              }}
              title={force2D ? 'Switch to interactive 3D model' : 'Switch to 2D schematic'}
            >
              <span>{force2D ? '3D View' : '2D View'}</span>
            </button>
          )}
        </div>
      </div>

      {showFallback ? (
        <div className="scene-3d-fallback">{fallback}</div>
      ) : (
        <div
          ref={containerRef}
          className="scene-3d-mount"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          aria-label={`${hudTitle} interactive 3D model`}
        />
      )}

      {hudBadge && (
        <div className="scene-3d-hud-bottom" onClick={(e) => e.stopPropagation()}>
          <span className="hud-chip">{hudBadge}</span>
          {!showFallback && <span className="hud-hint">Drag to orbit 3D model</span>}
        </div>
      )}
    </div>
  );
}
