import { Group, Mesh, OctahedronGeometry, TorusGeometry, Vector3 } from 'three';
import {
  createAtom,
  createAtomMaterial,
  createBond,
  createCurvedFlowArc,
  createGlassMaterial,
  createHelixTube,
  createParticleCloud,
  createRingMesh,
  lerp,
} from '../threeHelpers.js';

/** Sulfur Slide 1: Insulin/IgG Disulfide Bridges (Beat 0) -> Keratin Coiled-Coil (Beat 1) -> SO4^2- Hydration (Beat 2) */
function buildStructural3D() {
  const root = new Group();

  // Beat 0: Insulin A & B Helices + Luminous Amber Disulfide Bridges
  const insulinGroup = new Group();
  const helixA = createHelixTube({ turns: 2.6, radius: 0.45, height: 3.1, tubeRadius: 0.12, color: 0x0284c7 });
  helixA.rotation.z = Math.PI / 2;
  helixA.position.set(0, 0.72, 0);
  insulinGroup.add(helixA);

  const helixB = createHelixTube({ turns: 3.0, radius: 0.45, height: 3.5, tubeRadius: 0.12, color: 0x059669, phase: Math.PI });
  helixB.rotation.z = Math.PI / 2;
  helixB.position.set(0, -0.72, 0);
  insulinGroup.add(helixB);

  const disulfidePairs = [
    [[-0.85, 0.55, 0.15], [-0.85, -0.55, 0.15]],
    [[0.85, 0.55, -0.15], [0.85, -0.55, -0.15]],
  ];
  const sAtoms = [];
  disulfidePairs.forEach(([p1, p2]) => {
    const mid1 = [p1[0], 0.22, p1[2]];
    const mid2 = [p1[0], -0.22, p1[2]];
    insulinGroup.add(createBond(p1, mid1, 0.055, 0x94a3b8));
    insulinGroup.add(createBond(mid1, mid2, 0.075, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 }));
    insulinGroup.add(createBond(mid2, p2, 0.055, 0x94a3b8));
    const s1 = createAtom(0.19, 0xf59e0b, mid1, { emissive: 0xd97706, emissiveIntensity: 0.35 });
    const s2 = createAtom(0.19, 0xf59e0b, mid2, { emissive: 0xd97706, emissiveIntensity: 0.35 });
    sAtoms.push(s1, s2);
    insulinGroup.add(s1, s2);
  });
  // Intra-chain A6-A11 loop
  const intra = createRingMesh(0.38, 0.05, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.3 });
  intra.position.set(-0.35, 1.08, 0.2);
  insulinGroup.add(intra);
  root.add(insulinGroup);

  // Beat 1: Tightening Coiled-Coil Alpha-Keratin Fiber Bundle
  const keratinGroup = new Group();
  const k1 = createHelixTube({ turns: 3.8, radius: 0.36, height: 3.6, tubeRadius: 0.13, color: 0xd97706, phase: 0 });
  const k2 = createHelixTube({ turns: 3.8, radius: 0.36, height: 3.6, tubeRadius: 0.13, color: 0x0369a1, phase: Math.PI });
  k1.rotation.z = Math.PI / 2;
  k2.rotation.z = Math.PI / 2;
  keratinGroup.add(k1, k2);
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.48;
    keratinGroup.add(createBond([x, 0.3, 0], [x, -0.3, 0], 0.055, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.4 }));
    keratinGroup.add(createAtom(0.12, 0xfbbf24, [x, 0.14, 0], { emissive: 0xd97706, emissiveIntensity: 0.3 }));
    keratinGroup.add(createAtom(0.12, 0xfbbf24, [x, -0.14, 0], { emissive: 0xd97706, emissiveIntensity: 0.3 }));
  }
  keratinGroup.visible = false;
  root.add(keratinGroup);

  // Beat 2: SO4^2- Tetrahedral Sulfate + Orbiting H2O Hydration Dipoles
  const gagGroup = new Group();
  const polymer = createHelixTube({ turns: 1.5, radius: 0.3, height: 3.8, tubeRadius: 0.11, color: 0x047857 });
  polymer.rotation.z = Math.PI / 2;
  gagGroup.add(polymer);

  const waterDipoles = [];
  [-1.1, 0, 1.1].forEach((xPos, idx) => {
    const so4 = new Group();
    so4.position.set(xPos, idx % 2 === 0 ? 0.65 : -0.65, 0);
    so4.add(createAtom(0.24, 0xf59e0b, [0, 0, 0], { emissive: 0xd97706, emissiveIntensity: 0.35 }));
    [
      [0.34, 0.22, 0.18],
      [-0.34, 0.22, -0.18],
      [0, -0.36, 0.24],
      [0, 0.18, -0.36],
    ].forEach((op) => {
      so4.add(createBond([0, 0, 0], op, 0.045, 0xcbd5e1));
      so4.add(createAtom(0.13, 0xef4444, op));
    });
    const shell = createRingMesh(0.75, 0.025, 0x38bdf8, { transparent: true, opacity: 0.65, emissiveIntensity: 0.2 });
    shell.rotation.x = Math.PI / 3 + idx * 0.4;
    so4.add(shell);

    for (let w = 0; w < 3; w++) {
      const h2o = new Group();
      h2o.add(createAtom(0.1, 0x0284c7, [0, 0, 0], { emissiveIntensity: 0.25 }));
      h2o.add(createAtom(0.06, 0xf8fafc, [0.1, 0.07, 0]));
      h2o.add(createAtom(0.06, 0xf8fafc, [-0.1, 0.07, 0]));
      const ang = (w / 3) * Math.PI * 2;
      h2o.userData = { baseAngle: ang, radius: 0.78, speed: 1.1 + idx * 0.2 };
      so4.add(h2o);
      waterDipoles.push(h2o);
    }
    gagGroup.add(so4);
  });
  gagGroup.visible = false;
  root.add(gagGroup);

  return {
    group: root,
    update(t, beat, reduced) {
      insulinGroup.visible = beat === 0;
      keratinGroup.visible = beat === 1;
      gagGroup.visible = beat === 2;

      if (reduced) return;
      if (beat === 0) {
        insulinGroup.rotation.y = Math.sin(t * 0.6) * 0.35;
        sAtoms.forEach((a, i) => {
          const s = 1 + Math.sin(t * 3 + i) * 0.08;
          a.scale.setScalar(s);
        });
      } else if (beat === 1) {
        keratinGroup.rotation.x = t * 0.55;
        keratinGroup.rotation.y = Math.sin(t * 0.45) * 0.25;
      } else {
        gagGroup.rotation.y = Math.sin(t * 0.5) * 0.32;
        waterDipoles.forEach((h) => {
          const a = h.userData.baseAngle + t * h.userData.speed;
          h.position.set(Math.cos(a) * h.userData.radius, Math.sin(a) * 0.45, Math.sin(a) * h.userData.radius);
          h.rotation.y = a;
        });
      }
    },
  };
}

/** Sulfur Slide 2: Translucent Enzyme -SH Pocket (Beat 0) -> Hg2+/Pb2+ Docking (Beat 1) -> GSH<=>GSSG Loop (Beat 2) */
function buildCatalysis3D() {
  const root = new Group();

  // Beats 0 & 1: Enzyme Catalytic Pocket + Heavy Metal Docking
  const enzymePocket = new Group();
  const shellGeo = new TorusGeometry(1.15, 0.48, 22, 42, Math.PI * 1.48);
  const shellMat = createGlassMaterial(0x0284c7, 0.38);
  const cleftMesh = new Mesh(shellGeo, shellMat);
  cleftMesh.rotation.z = Math.PI * 0.26;
  cleftMesh.position.set(-0.35, 0, 0);
  enzymePocket.add(cleftMesh);

  // Two active-site -SH sulfhydryl arms
  const sh1 = createAtom(0.24, 0xf59e0b, [0.35, 0.42, 0.15], { emissive: 0xd97706, emissiveIntensity: 0.45 });
  const sh2 = createAtom(0.24, 0xf59e0b, [0.35, -0.42, -0.15], { emissive: 0xd97706, emissiveIntensity: 0.45 });
  enzymePocket.add(createBond([-0.2, 0.42, 0.1], [0.35, 0.42, 0.15], 0.06, 0xfbbf24));
  enzymePocket.add(createBond([-0.2, -0.42, -0.1], [0.35, -0.42, -0.15], 0.06, 0xfbbf24));
  enzymePocket.add(sh1, sh2);

  // Substrate octahedron
  const subGeo = new OctahedronGeometry(0.42, 0);
  const subMat = createAtomMaterial(0x10b981, { emissive: 0x047857, emissiveIntensity: 0.25 });
  const substrate = new Mesh(subGeo, subMat);
  substrate.position.set(1.0, 0, 0);
  enzymePocket.add(substrate);

  // Heavy metal blockers (Hg2+, Pb2+)
  const hg = createAtom(0.32, 0xdc2626, [2.2, 0.9, 0.3], { metalness: 0.55, roughness: 0.2, emissive: 0x991b1b, emissiveIntensity: 0.35 });
  const pb = createAtom(0.26, 0x991b1b, [2.5, -0.8, -0.3], { metalness: 0.5, roughness: 0.25 });
  enzymePocket.add(hg, pb);
  root.add(enzymePocket);

  // Beat 2: Glutathione (GSH <=> GSSG) Redox Loop
  const gshGroup = new Group();
  const gsh1 = createAtom(0.36, 0x059669, [-1.2, 0, 0], { emissive: 0x047857, emissiveIntensity: 0.28 });
  const gssg = createAtom(0.44, 0xd97706, [1.2, 0, 0], { emissive: 0xb45309, emissiveIntensity: 0.28 });
  gshGroup.add(gsh1, gssg);

  const topArc = createCurvedFlowArc([[-1.0, 0.35, 0], [0, 1.1, 0.3], [1.0, 0.35, 0]], 0.055, 0x0284c7);
  const botArc = createCurvedFlowArc([[1.0, -0.35, 0], [0, -1.1, -0.3], [-1.0, -0.35, 0]], 0.055, 0x6d28d9);
  gshGroup.add(topArc.mesh, botArc.mesh);

  const peroxideOrb = createAtom(0.14, 0xef4444, [0, 0.9, 0], { emissive: 0xdc2626, emissiveIntensity: 0.5 });
  const nadphOrb = createAtom(0.14, 0x8b5cf6, [0, -0.9, 0], { emissive: 0x6d28d9, emissiveIntensity: 0.5 });
  gshGroup.add(peroxideOrb, nadphOrb);
  gshGroup.visible = false;
  root.add(gshGroup);

  return {
    group: root,
    update(t, beat, reduced) {
      enzymePocket.visible = beat < 2;
      gshGroup.visible = beat === 2;
      const blocked = beat >= 1;

      if (beat < 2) {
        const targetSubX = blocked ? 1.85 : 0.92;
        const targetSubY = blocked ? 0.85 : Math.sin(t * 2.2) * 0.14;
        substrate.position.x = lerp(substrate.position.x, targetSubX, 0.1);
        substrate.position.y = lerp(substrate.position.y, targetSubY, 0.1);

        const targetHgX = blocked ? 0.72 : 2.6;
        const targetHgY = blocked ? 0.0 : 1.1;
        hg.position.x = lerp(hg.position.x, targetHgX, 0.1);
        hg.position.y = lerp(hg.position.y, targetHgY, 0.1);
        hg.position.z = lerp(hg.position.z, blocked ? 0 : 0.4, 0.1);
        hg.visible = blocked || hg.position.x < 2.4;

        const targetPbX = blocked ? 1.35 : 2.8;
        const targetPbY = blocked ? -0.62 : -1.0;
        pb.position.x = lerp(pb.position.x, targetPbX, 0.1);
        pb.position.y = lerp(pb.position.y, targetPbY, 0.1);
        pb.visible = blocked || pb.position.x < 2.6;

        shellMat.color.setHex(blocked ? 0xbe123c : 0x0284c7);
        if (!reduced) {
          enzymePocket.rotation.y = Math.sin(t * 0.5) * 0.25;
          substrate.rotation.y = t * (blocked ? 0.3 : 1.5);
          sh1.scale.setScalar(blocked ? 0.9 : 1 + Math.sin(t * 3.5) * 0.1);
          sh2.scale.setScalar(blocked ? 0.9 : 1 + Math.cos(t * 3.5) * 0.1);
        }
      } else if (!reduced) {
        gshGroup.rotation.y = Math.sin(t * 0.45) * 0.28;
        const u = (t * 0.45) % 1;
        peroxideOrb.position.copy(topArc.curve.getPointAt(u));
        nadphOrb.position.copy(botArc.curve.getPointAt(u));
      }
    },
  };
}

/** Sulfur Slide 3: B1/B7 Rings (Beat 0) -> Lipoamide/CoA (Beat 1) -> SAM Methyl Trajectories (Beat 2) */
function buildCoenzymes3D() {
  const root = new Group();

  // Beat 0: Thiamine Thiazole + Biotin Thiophene 5-Membered Rings
  const ringsGroup = new Group();
  const buildS5Ring = (centerX, ringColor) => {
    const g = new Group();
    g.position.set(centerX, 0, 0);
    const pts = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      pts.push([Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0]);
    }
    for (let i = 0; i < 5; i++) {
      const next = (i + 1) % 5;
      g.add(createBond(pts[i], pts[next], 0.065, ringColor));
      const isSulfur = i === 0;
      g.add(
        createAtom(isSulfur ? 0.22 : 0.14, isSulfur ? 0xf59e0b : ringColor, pts[i], {
          emissiveIntensity: isSulfur ? 0.4 : 0.15,
        })
      );
    }
    return g;
  };
  const thiazole = buildS5Ring(-1.05, 0x0284c7);
  const thiophene = buildS5Ring(1.05, 0x047857);
  ringsGroup.add(thiazole, thiophene);
  root.add(ringsGroup);

  // Beat 1: Lipoamide Swinging Dithiolane Arm + CoA-SH Thioester
  const thiolGroup = new Group();
  const lipoArm = new Group();
  lipoArm.position.set(-1.0, 0.85, 0);
  lipoArm.add(createBond([0, 0, 0], [0, -1.2, 0], 0.06, 0x6d28d9));
  lipoArm.add(createAtom(0.2, 0xf59e0b, [-0.24, -1.3, 0], { emissive: 0xd97706, emissiveIntensity: 0.4 }));
  lipoArm.add(createAtom(0.2, 0xf59e0b, [0.24, -1.3, 0], { emissive: 0xd97706, emissiveIntensity: 0.4 }));
  lipoArm.add(createBond([-0.24, -1.3, 0], [0.24, -1.3, 0], 0.07, 0xfbbf24));
  thiolGroup.add(lipoArm);

  const coaGroup = new Group();
  coaGroup.position.set(1.05, 0, 0);
  coaGroup.add(createAtom(0.28, 0xb45309, [-0.45, 0, 0], { emissive: 0x92400e, emissiveIntensity: 0.3 }));
  coaGroup.add(createBond([-0.45, 0, 0], [0.45, 0, 0], 0.08, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.45 }));
  coaGroup.add(createAtom(0.32, 0xf59e0b, [0.45, 0, 0], { emissive: 0xd97706, emissiveIntensity: 0.35 }));
  thiolGroup.add(coaGroup);
  thiolGroup.visible = false;
  root.add(thiolGroup);

  // Beat 2: SAM Universal Methyl (-CH3) Donor Firing Methyl Particles
  const samGroup = new Group();
  const samCore = createAtom(0.54, 0x78350f, [-0.85, 0, 0], { emissive: 0xb45309, emissiveIntensity: 0.32 });
  const samHalo = createRingMesh(0.84, 0.035, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.4 });
  samHalo.position.copy(samCore.position);
  samGroup.add(samCore, samHalo);

  const methylShots = [];
  const targets = [
    [1.45, 0.85, 0.25],
    [1.55, 0.28, -0.3],
    [1.55, -0.28, 0.3],
    [1.45, -0.85, -0.25],
  ];
  targets.forEach((tp, idx) => {
    const arc = createCurvedFlowArc([[-0.4, 0, 0], [0.5, tp[1] * 0.65, tp[2] * 1.4], tp], 0.038, 0x047857);
    samGroup.add(arc.mesh);
    samGroup.add(createAtom(0.22, [0x0369a1, 0xb45309, 0x047857, 0x6d28d9][idx], tp));
    const ch3 = createAtom(0.14, 0x10b981, [-0.4, 0, 0], { emissive: 0x059669, emissiveIntensity: 0.5 });
    ch3.userData = { curve: arc.curve, offset: idx * 0.25 };
    samGroup.add(ch3);
    methylShots.push(ch3);
  });
  samGroup.visible = false;
  root.add(samGroup);

  return {
    group: root,
    update(t, beat, reduced) {
      ringsGroup.visible = beat === 0;
      thiolGroup.visible = beat === 1;
      samGroup.visible = beat === 2;
      if (reduced) return;

      if (beat === 0) {
        thiazole.rotation.y = t * 0.85;
        thiazole.rotation.x = Math.sin(t * 0.7) * 0.25;
        thiophene.rotation.y = -t * 0.85;
        thiophene.rotation.x = Math.cos(t * 0.7) * 0.25;
      } else if (beat === 1) {
        lipoArm.rotation.z = Math.sin(t * 2.0) * 0.38;
        coaGroup.rotation.y = Math.sin(t * 0.8) * 0.45;
      } else {
        samHalo.rotation.x = t * 0.9;
        samHalo.rotation.y = t * 0.6;
        methylShots.forEach((m) => {
          const u = (t * 0.45 + m.userData.offset) % 1;
          m.position.copy(m.userData.curve.getPointAt(u));
        });
      }
    },
  };
}

/** Sulfur Slide 4: Two-Step Sulfate Activation (ATP + SO4 -> APS -> PAPS) & Transfer */
function buildPaps3D() {
  const root = new Group();
  const so4Node = createAtom(0.36, 0x0284c7, [-1.55, 0, 0], { emissive: 0x0369a1, emissiveIntensity: 0.28 });
  const apsNode = createAtom(0.42, 0xd97706, [0, 0, 0], { emissive: 0xb45309, emissiveIntensity: 0.3 });
  const papsNode = createAtom(0.52, 0x78350f, [1.55, 0, 0], { emissive: 0xd97706, emissiveIntensity: 0.42 });

  const papsRing1 = createRingMesh(0.76, 0.04, 0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.45 });
  papsRing1.position.copy(papsNode.position);
  const papsRing2 = createRingMesh(0.92, 0.03, 0x10b981, { emissive: 0x047857, emissiveIntensity: 0.35 });
  papsRing2.position.copy(papsNode.position);

  root.add(so4Node, apsNode, papsNode, papsRing1, papsRing2);

  const arc1 = createCurvedFlowArc([[-1.2, 0, 0], [-0.75, 0.45, 0.25], [-0.35, 0, 0]], 0.05, 0xd97706);
  const arc2 = createCurvedFlowArc([[0.35, 0, 0], [0.78, 0.45, -0.25], [1.15, 0, 0]], 0.05, 0xb45309);
  root.add(arc1.mesh, arc2.mesh);

  // Target nodes (Beat 1: GAG/Steroids, Beat 2: Indoxyl Sulfate Detox)
  const gagTarget = createAtom(0.3, 0x0369a1, [1.55, 1.05, 0.35], { emissiveIntensity: 0.25 });
  const detoxTarget = createAtom(0.32, 0x059669, [1.55, -1.05, -0.35], { emissiveIntensity: 0.3 });
  const gagArc = createCurvedFlowArc([[1.55, 0.45, 0], [1.75, 0.78, 0.2], [1.55, 1.05, 0.35]], 0.04, 0x0284c7);
  const detoxArc = createCurvedFlowArc([[1.55, -0.45, 0], [1.75, -0.78, -0.2], [1.55, -1.05, -0.35]], 0.04, 0x047857);
  root.add(gagTarget, detoxTarget, gagArc.mesh, detoxArc.mesh);

  const pulseOrb = createAtom(0.14, 0xfef08a, [-1.2, 0, 0], { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
  const transferOrb = createAtom(0.14, 0x34d399, [1.55, 0, 0], { emissive: 0x059669, emissiveIntensity: 0.75 });
  root.add(pulseOrb, transferOrb);
  root.add(createParticleCloud(36, 4.0, 0xfbbf24, 0.06));

  return {
    group: root,
    update(t, beat, reduced) {
      gagTarget.visible = beat >= 1;
      gagArc.mesh.visible = beat >= 1;
      detoxTarget.visible = beat >= 2;
      detoxArc.mesh.visible = beat >= 2;
      transferOrb.visible = beat >= 1;

      if (reduced) return;
      root.rotation.y = Math.sin(t * 0.4) * 0.24;
      papsRing1.rotation.x = t * 1.1;
      papsRing1.rotation.y = t * 0.6;
      papsRing2.rotation.y = -t * 0.9;
      papsRing2.rotation.z = t * 0.5;

      const u = (t * 0.55) % 1;
      if (u < 0.5) {
        pulseOrb.position.copy(arc1.curve.getPointAt(u * 2));
      } else {
        pulseOrb.position.copy(arc2.curve.getPointAt((u - 0.5) * 2));
      }
      if (beat >= 1) {
        const activeCurve = beat === 1 ? gagArc.curve : detoxArc.curve;
        transferOrb.position.copy(activeCurve.getPointAt((t * 0.65) % 1));
      }
    },
  };
}

export const SULFUR_3D_BUILDERS = {
  'structural-architecture': buildStructural3D,
  'catalysis-redox': buildCatalysis3D,
  'coenzymes-sam': buildCoenzymes3D,
  'paps-sulfoconjugation': buildPaps3D,
};
