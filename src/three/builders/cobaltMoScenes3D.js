import { Group } from 'three';
import {
  createAtom,
  createBond,
  createCurvedFlowArc,
  createParticleCloud,
  createRingMesh,
  lerp,
} from '../threeHelpers.js';

/** Cobalt & Molybdenum Slide 1: Dual 3D Atomic Orbital Showcase (42 Mo & 27 Co) */
function buildMoCoClassification3D() {
  const root = new Group();

  const buildAtomModel = (x, coreColor, ringColor) => {
    const g = new Group();
    g.position.set(x, 0, 0);
    const nucleus = createAtom(0.38, coreColor, [0, 0, 0], { emissive: coreColor, emissiveIntensity: 0.35 });
    const r1 = createRingMesh(0.82, 0.025, ringColor, { emissiveIntensity: 0.35 });
    const r2 = createRingMesh(1.08, 0.025, ringColor, { emissiveIntensity: 0.3 });
    r1.rotation.x = Math.PI / 3;
    r2.rotation.y = Math.PI / 3;
    const e1 = createAtom(0.09, 0xfef08a, [0.82, 0, 0], { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
    const e2 = createAtom(0.09, 0x38bdf8, [0, 1.08, 0], { emissive: 0x0284c7, emissiveIntensity: 0.6 });
    r1.add(e1);
    r2.add(e2);
    g.add(nucleus, r1, r2);
    g.userData = { r1, r2, nucleus };
    return g;
  };

  const moAtom = buildAtomModel(-1.25, 0x0f766e, 0x14b8a6);
  const coAtom = buildAtomModel(1.25, 0x1d4ed8, 0x60a5fa);
  root.add(moAtom, coAtom);
  root.add(createParticleCloud(34, 4.2, 0x99f6e4, 0.06));

  return {
    group: root,
    update(t, beat, reduced) {
      moAtom.scale.setScalar(lerp(moAtom.scale.x, beat === 1 ? 1.18 : 1.0, 0.1));
      coAtom.scale.setScalar(lerp(coAtom.scale.x, beat === 2 ? 1.18 : 1.0, 0.1));
      if (reduced) return;
      moAtom.userData.r1.rotation.z = t * 1.1;
      moAtom.userData.r2.rotation.x = -t * 0.9;
      coAtom.userData.r1.rotation.z = -t * 1.25;
      coAtom.userData.r2.rotation.x = t * 1.05;
      root.rotation.y = Math.sin(t * 0.4) * 0.22;
    },
  };
}

/** Cobalt & Molybdenum Slide 2: 3D Molybdopterin (MoCo) Coordination + Purine Electron Transfer */
function buildMoPhysiology3D() {
  const root = new Group();
  const moCore = createAtom(0.4, 0x0f766e, [0, 0, 0], { emissive: 0x14b8a6, emissiveIntensity: 0.35 });
  root.add(moCore);

  // 4 Sulfur dithiolene ligands
  const sCoords = [
    [-0.78, 0.56, 0.28],
    [0.78, 0.56, -0.28],
    [-0.78, -0.56, -0.28],
    [0.78, -0.56, 0.28],
  ];
  sCoords.forEach((p) => {
    root.add(createBond([0, 0, 0], p, 0.055, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.3 }));
    root.add(createAtom(0.18, 0xf59e0b, p, { emissive: 0xd97706, emissiveIntensity: 0.35 }));
  });

  // Substituted Pterin Ring
  const pterinRing = createRingMesh(1.32, 0.04, 0x0369a1, { emissiveIntensity: 0.25 });
  pterinRing.rotation.x = Math.PI / 2.4;
  root.add(pterinRing);

  // Electron Relay Arc: Substrate -> Mo -> FAD -> H2O2
  const relayArc = createCurvedFlowArc([[-1.85, -0.4, 0], [0, 0.7, 0.35], [1.85, -0.4, 0]], 0.045, 0x6d28d9);
  root.add(relayArc.mesh);
  const purine = createAtom(0.24, 0x0284c7, [-1.85, -0.4, 0]);
  const peroxide = createAtom(0.24, 0xbe123c, [1.85, -0.4, 0], { emissive: 0xdc2626, emissiveIntensity: 0.3 });
  const eOrb = createAtom(0.12, 0xfef08a, [-1.85, -0.4, 0], { emissive: 0xf59e0b, emissiveIntensity: 0.8 });
  root.add(purine, peroxide, eOrb);

  return {
    group: root,
    update(t, beat, reduced) {
      relayArc.mesh.visible = beat >= 2;
      purine.visible = beat >= 2;
      peroxide.visible = beat >= 2;
      eOrb.visible = beat >= 2;
      if (reduced) return;
      root.rotation.y = Math.sin(t * 0.45) * 0.35;
      pterinRing.rotation.z = t * 0.35;
      if (beat >= 2) {
        eOrb.position.copy(relayArc.curve.getPointAt((t * 0.65) % 1));
      }
    },
  };
}

/** Cobalt & Molybdenum Slide 3: Thiomolybdate Trapping Cu2+ (Beat 1) -> Cysteine + Cu Restoration (Beat 2) */
function buildMoToxicity3D() {
  const root = new Group();
  const moTetra = new Group();
  moTetra.add(createAtom(0.36, 0xbe123c, [0, 0, 0], { emissive: 0x9f1239, emissiveIntensity: 0.3 }));
  [
    [0.65, 0.5, 0.4],
    [-0.65, 0.5, -0.4],
    [0.65, -0.5, -0.4],
    [-0.65, -0.5, 0.4],
  ].forEach((p) => {
    moTetra.add(createBond([0, 0, 0], p, 0.05, 0xf59e0b));
    moTetra.add(createAtom(0.16, 0xf59e0b, p));
  });
  root.add(moTetra);

  const cuSpheres = [-1.45, 1.45].map((cx, i) => {
    const cu = createAtom(0.28, 0xd97706, [cx, i === 0 ? 0.55 : -0.55, 0], { emissive: 0xb45309, emissiveIntensity: 0.35 });
    cu.userData = { freePos: [cx, i === 0 ? 0.55 : -0.55, 0], trappedPos: [i === 0 ? -0.5 : 0.5, 0, 0.45] };
    root.add(cu);
    return cu;
  });

  const cysShield = createRingMesh(1.18, 0.04, 0x059669, { emissive: 0x047857, emissiveIntensity: 0.4 });
  cysShield.visible = false;
  root.add(cysShield);

  return {
    group: root,
    update(t, beat, reduced) {
      const trapped = beat === 1;
      cysShield.visible = beat === 2;
      cuSpheres.forEach((cu) => {
        const target = trapped ? cu.userData.trappedPos : cu.userData.freePos;
        cu.position.x = lerp(cu.position.x, target[0], 0.1);
        cu.position.y = lerp(cu.position.y, target[1], 0.1);
        cu.position.z = lerp(cu.position.z, target[2], 0.1);
      });
      if (reduced) return;
      moTetra.rotation.y = t * 0.55;
      moTetra.rotation.x = Math.sin(t * 0.4) * 0.25;
      cysShield.rotation.x = t * 0.85;
      cysShield.rotation.y = -t * 0.6;
    },
  };
}

/** Cobalt & Molybdenum Slide 4: Museum-Grade 3D Vitamin B12 Corrin Ring + 5th/6th Axial Ligands + EPO Rings */
function buildCoVitaminB123D() {
  const root = new Group();

  // Equatorial Corrin Macrocycle
  const corrinGroup = new Group();
  const coCore = createAtom(0.44, 0x1d4ed8, [0, 0, 0], { emissive: 0x2563eb, emissiveIntensity: 0.42, metalness: 0.4 });
  corrinGroup.add(coCore);

  const pyrroles = [
    [1.05, 0, 1.05],
    [-1.05, 0, 1.05],
    [-1.05, 0, -1.05],
    [1.05, 0, -1.05],
  ];
  pyrroles.forEach((p, idx) => {
    const next = pyrroles[(idx + 1) % 4];
    corrinGroup.add(createBond([0, 0, 0], p, 0.055, 0x60a5fa, { emissive: 0x1d4ed8, emissiveIntensity: 0.3 }));
    corrinGroup.add(createAtom(0.2, 0x0284c7, p, { emissive: 0x0369a1, emissiveIntensity: 0.3 }));
    corrinGroup.add(createBond(p, next, 0.045, 0x1e3a8a));
    const outer = createRingMesh(0.32, 0.035, 0x3b82f6);
    outer.position.set(p[0] * 1.28, 0, p[2] * 1.28);
    outer.rotation.x = Math.PI / 2;
    corrinGroup.add(outer);
  });

  const outerRing = createRingMesh(1.68, 0.035, 0x1e3a8a, { transparent: true, opacity: 0.65 });
  outerRing.rotation.x = Math.PI / 2;
  corrinGroup.add(outerRing);
  root.add(corrinGroup);

  // Beat 1: 5th (Benzimidazole Bottom) & 6th (-CH3 / Adenosyl Top) Axial Ligands
  const axialTop = new Group();
  axialTop.add(createBond([0, 0.4, 0], [0, 1.25, 0], 0.05, 0x047857, { emissive: 0x059669, emissiveIntensity: 0.35 }));
  axialTop.add(createAtom(0.26, 0x059669, [0, 1.32, 0], { emissive: 0x047857, emissiveIntensity: 0.4 }));
  root.add(axialTop);

  const axialBottom = new Group();
  axialBottom.add(createBond([0, -0.4, 0], [0, -1.25, 0], 0.05, 0x6d28d9, { emissive: 0x5b21b6, emissiveIntensity: 0.35 }));
  const dmbRing = createRingMesh(0.34, 0.045, 0x6d28d9, { emissiveIntensity: 0.35 });
  dmbRing.position.set(0, -1.32, 0);
  axialBottom.add(dmbRing);
  root.add(axialBottom);

  // Beat 2: Concentric Erythropoietin Energy Rings
  const epoRing1 = createRingMesh(2.05, 0.03, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.5 });
  const epoRing2 = createRingMesh(2.3, 0.025, 0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.45 });
  root.add(epoRing1, epoRing2);

  return {
    group: root,
    update(t, beat, reduced) {
      const showAxial = beat >= 1;
      axialTop.position.y = lerp(axialTop.position.y, showAxial ? 0 : 1.1, 0.12);
      axialBottom.position.y = lerp(axialBottom.position.y, showAxial ? 0 : -1.1, 0.12);
      axialTop.visible = showAxial || axialTop.position.y < 0.95;
      axialBottom.visible = showAxial || axialBottom.position.y > -0.95;

      epoRing1.visible = beat >= 2;
      epoRing2.visible = beat >= 2;

      if (reduced) return;
      root.rotation.x = 0.42;
      corrinGroup.rotation.y = t * 0.45;
      if (beat >= 2) {
        epoRing1.rotation.x = Math.PI / 2 + Math.sin(t * 1.1) * 0.35;
        epoRing2.rotation.y = t * 0.8;
      }
    },
  };
}

/** Cobalt & Molybdenum Slide 5: Side-by-Side Mo-Pterin vs Co-Corrin 3D Centerpiece */
function buildMoCoSummary3D() {
  const root = new Group();

  // Left: Mo-Pterin
  const moSide = new Group();
  moSide.position.set(-1.15, 0, 0);
  moSide.add(createAtom(0.34, 0x0f766e, [0, 0, 0], { emissive: 0x14b8a6, emissiveIntensity: 0.3 }));
  moSide.add(createRingMesh(0.75, 0.04, 0xf59e0b, { emissiveIntensity: 0.3 }));
  root.add(moSide);

  // Right: Co-Corrin
  const coSide = new Group();
  coSide.position.set(1.15, 0, 0);
  coSide.add(createAtom(0.36, 0x1d4ed8, [0, 0, 0], { emissive: 0x2563eb, emissiveIntensity: 0.35 }));
  coSide.add(createRingMesh(0.82, 0.045, 0x60a5fa, { emissiveIntensity: 0.35 }));
  coSide.add(createBond([0, -0.7, 0], [0, 0.7, 0], 0.04, 0x6d28d9));
  root.add(coSide);

  return {
    group: root,
    update(t, beat, reduced) {
      moSide.scale.setScalar(lerp(moSide.scale.x, beat === 0 ? 1.12 : 1.0, 0.1));
      coSide.scale.setScalar(lerp(coSide.scale.x, beat >= 1 ? 1.12 : 1.0, 0.1));
      if (reduced) return;
      moSide.rotation.y = t * 0.7;
      moSide.rotation.x = 0.4;
      coSide.rotation.y = -t * 0.7;
      coSide.rotation.x = 0.4;
    },
  };
}

export const COBALT_MO_3D_BUILDERS = {
  'mo-co-classification': buildMoCoClassification3D,
  'mo-physiology-enzymes': buildMoPhysiology3D,
  'mo-deficiency-toxicity': buildMoToxicity3D,
  'co-vitamin-b12': buildCoVitaminB123D,
  'mo-co-summary-matrix': buildMoCoSummary3D,
};
