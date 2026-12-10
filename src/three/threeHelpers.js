import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  LatheGeometry,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Points,
  PointsMaterial,
  RingGeometry,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three';

export const THEME_PALETTES = {
  sulfur: {
    primary: 0xd97706,
    secondary: 0x0369a1,
    accent: 0x047857,
    alert: 0xbe123c,
    violet: 0x6d28d9,
    rim: 0xfef3c7,
  },
  chloride: {
    primary: 0x0284c7,
    secondary: 0x0f766e,
    accent: 0xbe123c,
    alert: 0x6d28d9,
    rim: 0xbae6fd,
  },
  cobalt: {
    primary: 0x1d4ed8,
    secondary: 0x0f766e,
    accent: 0x6d28d9,
    alert: 0xbe123c,
    rim: 0x93c5fd,
  },
  manganese: {
    primary: 0x7e22ce,
    secondary: 0x0f766e,
    accent: 0xbe123c,
    alert: 0xd97706,
    rim: 0xe9d5ff,
  },
};

export function isWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function setupStudioLighting(scene, theme = 'sulfur') {
  const palette = THEME_PALETTES[theme] || THEME_PALETTES.sulfur;

  const hemi = new HemisphereLight(0xffffff, 0xcbd5e1, 0.95);
  scene.add(hemi);

  const ambient = new AmbientLight(0xffffff, 0.35);
  scene.add(ambient);

  const keyLight = new DirectionalLight(0xfffbeb, 1.45);
  keyLight.position.set(5, 7, 6);
  scene.add(keyLight);

  const fillLight = new DirectionalLight(0xe0f2fe, 0.75);
  fillLight.position.set(-6, 2, 4);
  scene.add(fillLight);

  const rimLight = new DirectionalLight(palette.rim, 1.15);
  rimLight.position.set(-3, -4, -6);
  scene.add(rimLight);
}

export function createAtomMaterial(color, opts = {}) {
  return new MeshPhysicalMaterial({
    color,
    roughness: opts.roughness ?? 0.24,
    metalness: opts.metalness ?? 0.14,
    clearcoat: opts.clearcoat ?? 0.65,
    clearcoatRoughness: opts.clearcoatRoughness ?? 0.18,
    emissive: opts.emissive ?? color,
    emissiveIntensity: opts.emissiveIntensity ?? 0.12,
    transparent: Boolean(opts.transparent),
    opacity: opts.opacity ?? 1,
  });
}

export function createGlassMaterial(color, opacity = 0.28) {
  return new MeshPhysicalMaterial({
    color,
    roughness: 0.16,
    metalness: 0.05,
    transmission: 0.35,
    transparent: true,
    opacity,
    side: DoubleSide,
    depthWrite: false,
  });
}

export function createAtom(radius, color, position = [0, 0, 0], matOpts = {}) {
  const geo = new SphereGeometry(radius, 28, 22);
  const mat = createAtomMaterial(color, matOpts);
  const mesh = new Mesh(geo, mat);
  mesh.position.set(position[0], position[1], position[2]);
  return mesh;
}

export function createBond(p1, p2, radius = 0.08, color = 0x94a3b8, matOpts = {}) {
  const start = new Vector3(...p1);
  const end = new Vector3(...p2);
  const dir = new Vector3().subVectors(end, start);
  const len = Math.max(0.001, dir.length());
  const geo = new CylinderGeometry(radius, radius, len, 14);
  const mat = new MeshStandardMaterial({
    color,
    roughness: matOpts.roughness ?? 0.35,
    metalness: matOpts.metalness ?? 0.2,
    emissive: matOpts.emissive ?? 0x000000,
    emissiveIntensity: matOpts.emissiveIntensity ?? 0,
  });
  const mesh = new Mesh(geo, mat);
  mesh.position.copy(start).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

export function createHelixTube({
  turns = 3.2,
  radius = 0.65,
  height = 4.2,
  tubeRadius = 0.14,
  color = 0x0284c7,
  phase = 0,
  pointsCount = 90,
}) {
  const pts = [];
  for (let i = 0; i <= pointsCount; i++) {
    const t = i / pointsCount;
    const angle = t * turns * Math.PI * 2 + phase;
    pts.push(new Vector3(Math.cos(angle) * radius, (t - 0.5) * height, Math.sin(angle) * radius));
  }
  const curve = new CatmullRomCurve3(pts);
  const geo = new TubeGeometry(curve, pointsCount, tubeRadius, 12, false);
  const mat = createAtomMaterial(color, { roughness: 0.28, metalness: 0.1, emissiveIntensity: 0.08 });
  return new Mesh(geo, mat);
}

export function createRingMesh(radius, tubeRadius, color, matOpts = {}) {
  const geo = new TorusGeometry(radius, tubeRadius, 16, 56);
  const mat = createAtomMaterial(color, matOpts);
  return new Mesh(geo, mat);
}

export function createDiscRing(innerR, outerR, color, opacity = 0.35) {
  const geo = new RingGeometry(innerR, outerR, 48);
  const mat = new MeshStandardMaterial({
    color,
    transparent: true,
    opacity,
    side: DoubleSide,
    roughness: 0.4,
    emissive: color,
    emissiveIntensity: 0.18,
  });
  return new Mesh(geo, mat);
}

/** Biconcave erythrocyte mesh via LatheGeometry */
export function createErythrocyteMesh(scale = 1, color = 0xdc2626) {
  const profile = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * Math.PI;
    const r = Math.sin(angle) * 1.55 * scale;
    const rNorm = r / (1.55 * scale);
    const halfThick =
      (0.21 + 0.36 * rNorm * rNorm - 0.25 * Math.pow(rNorm, 4)) * scale * Math.cos(angle) >= 0
        ? (0.21 + 0.36 * rNorm * rNorm - 0.24 * Math.pow(rNorm, 4)) * scale * (Math.cos(angle) >= 0 ? 1 : -1)
        : -(0.21 + 0.36 * rNorm * rNorm - 0.24 * Math.pow(rNorm, 4)) * scale;
    const y = Math.cos(angle) * (0.22 + 0.34 * rNorm * rNorm) * scale;
    profile.push(new Vector2(Math.max(0.001, r), y));
  }
  const geo = new LatheGeometry(profile, 44);
  const mat = createAtomMaterial(color, {
    roughness: 0.3,
    metalness: 0.05,
    clearcoat: 0.45,
    emissiveIntensity: 0.1,
  });
  return new Mesh(geo, mat);
}

/** Phospholipid bilayer patch with gap for transmembrane protein channel */
export function createBilayerPatch({
  cols = 10,
  rows = 3,
  gapRadius = 0.95,
  headColor = 0x0284c7,
  tailColor = 0x94a3b8,
}) {
  const group = new Group();
  const headGeo = new SphereGeometry(0.14, 12, 10);
  const tailGeo = new CylinderGeometry(0.032, 0.032, 0.48, 8);
  const headMat = createAtomMaterial(headColor, { roughness: 0.3, emissiveIntensity: 0.06 });
  const tailMat = new MeshStandardMaterial({ color: tailColor, roughness: 0.6 });

  const spacing = 0.44;
  for (let ix = -cols / 2; ix <= cols / 2; ix++) {
    for (let iz = -rows; iz <= rows; iz++) {
      const x = ix * spacing;
      const z = iz * spacing;
      if (Math.hypot(x, z) < gapRadius) continue;

      const topHead = new Mesh(headGeo, headMat);
      topHead.position.set(x, 0.62, z);
      group.add(topHead);

      const topTail = new Mesh(tailGeo, tailMat);
      topTail.position.set(x, 0.3, z);
      group.add(topTail);

      const botHead = new Mesh(headGeo, headMat);
      botHead.position.set(x, -0.62, z);
      group.add(botHead);

      const botTail = new Mesh(tailGeo, tailMat);
      botTail.position.set(x, -0.3, z);
      group.add(botTail);
    }
  }
  return group;
}

export function createParticleCloud(count = 60, spread = 4.2, color = 0x38bdf8, size = 0.09) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(positions, 3));
  const mat = new PointsMaterial({ color, size, transparent: true, opacity: 0.8 });
  return new Points(geo, mat);
}

export function createCurvedFlowArc(points, tubeRadius = 0.045, color = 0x0284c7) {
  const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
  const geo = new TubeGeometry(curve, 48, tubeRadius, 10, false);
  const mat = createAtomMaterial(color, { emissiveIntensity: 0.28, transparent: true, opacity: 0.85 });
  return { mesh: new Mesh(geo, mat), curve };
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function disposeObject3D(root) {
  if (!root) return;
  const geometries = new Set();
  const materials = new Set();
  root.traverse((obj) => {
    if (obj.geometry) geometries.add(obj.geometry);
    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => materials.add(m));
      } else {
        materials.add(obj.material);
      }
    }
  });
  geometries.forEach((g) => g.dispose?.());
  materials.forEach((m) => {
    if (m.map) m.map.dispose?.();
    m.dispose?.();
  });
}

export function hexColor(hex) {
  return new Color(hex);
}
