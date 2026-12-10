import { Group, Mesh, BoxGeometry, CylinderGeometry, MeshStandardMaterial } from 'three';
import {
  createAtom,
  createAtomMaterial,
  createBilayerPatch,
  createBond,
  createErythrocyteMesh,
  createParticleCloud,
  createRingMesh,
  lerp,
} from '../threeHelpers.js';

/** Chloride Slide 1: Hydrated Na+ / Cl- ECF Cluster + Kinetic 3D Analytical Balance Scale */
function buildChlorideBalance3D() {
  const root = new Group();

  // Base & Central Pillar of 3D Balance Scale
  const baseMat = new MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.55 });
  const base = new Mesh(new CylinderGeometry(0.9, 1.05, 0.16, 32), baseMat);
  base.position.set(0, -1.35, 0);
  const pillar = new Mesh(new CylinderGeometry(0.08, 0.11, 2.1, 18), baseMat);
  pillar.position.set(0, -0.25, 0);
  root.add(base, pillar);

  const beamGroup = new Group();
  beamGroup.position.set(0, 0.82, 0);
  const beamBar = new Mesh(new BoxGeometry(2.7, 0.1, 0.14), new MeshStandardMaterial({ color: 0x0369a1, metalness: 0.45, roughness: 0.25 }));
  beamGroup.add(beamBar);

  // Left Pan (Na+ golden cluster)
  const leftPan = new Group();
  leftPan.position.set(-1.22, -0.75, 0);
  leftPan.add(createBond([0, 0.75, 0], [0, 0, 0], 0.025, 0x64748b));
  leftPan.add(createRingMesh(0.45, 0.04, 0x64748b));
  leftPan.add(createAtom(0.24, 0xf59e0b, [0, 0.18, 0], { emissive: 0xd97706, emissiveIntensity: 0.3 }));
  leftPan.add(createAtom(0.16, 0xfbbf24, [-0.22, 0.14, 0.16]));
  beamGroup.add(leftPan);

  // Right Pan (Cl- cyan cluster)
  const rightPan = new Group();
  rightPan.position.set(1.22, -0.75, 0);
  rightPan.add(createBond([0, 0.75, 0], [0, 0, 0], 0.025, 0x64748b));
  rightPan.add(createRingMesh(0.45, 0.04, 0x64748b));
  rightPan.add(createAtom(0.26, 0x0284c7, [0, 0.18, 0], { emissive: 0x0369a1, emissiveIntensity: 0.35 }));
  rightPan.add(createAtom(0.16, 0x38bdf8, [0.22, 0.14, -0.16]));
  beamGroup.add(rightPan);

  root.add(beamGroup);

  const ecfIons = [];
  for (let i = 0; i < 8; i++) {
    const isCl = i % 2 === 0;
    const ion = createAtom(0.12, isCl ? 0x38bdf8 : 0xfbbf24, [(i - 3.5) * 0.48, (i % 3) * 0.45 - 0.5, i % 2 ? 0.65 : -0.65], {
      emissiveIntensity: 0.3,
    });
    ion.userData = { baseY: ion.position.y, phase: i * 0.9 };
    root.add(ion);
    ecfIons.push(ion);
  }

  return {
    group: root,
    update(t, beat, reduced) {
      if (reduced) return;
      root.rotation.y = Math.sin(t * 0.4) * 0.25;
      const amp = beat === 2 ? 0.02 : 0.09;
      beamGroup.rotation.z = Math.sin(t * 1.4) * amp;
      leftPan.rotation.z = -beamGroup.rotation.z;
      rightPan.rotation.z = -beamGroup.rotation.z;
      ecfIons.forEach((ion) => {
        ion.position.y = ion.userData.baseY + Math.sin(t * 1.8 + ion.userData.phase) * 0.14;
      });
    },
  };
}

/** Chloride Slide 2: Phospholipid Bilayer + CFTR Pore (Beat 0) -> Blocked DeltaF508 (Beat 1) -> Na+Cl-H2O (Beat 2) */
function buildChlorideTransport3D() {
  const root = new Group();
  const bilayer = createBilayerPatch({ cols: 8, rows: 2, gapRadius: 0.9, headColor: 0x0284c7 });
  root.add(bilayer);

  // Transmembrane Channel Barrels (4 helices around pore)
  const poreGroup = new Group();
  const helices = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const h = new Mesh(
      new CylinderGeometry(0.24, 0.24, 1.75, 16),
      createAtomMaterial(0x0369a1, { emissiveIntensity: 0.15 })
    );
    h.position.set(Math.cos(a) * 0.52, 0, Math.sin(a) * 0.52);
    helices.push(h);
    poreGroup.add(h);
  }
  root.add(poreGroup);

  // Mutated Blockade Gate
  const blockGate = createAtom(0.38, 0xbe123c, [0, 0, 0], { emissive: 0x9f1239, emissiveIntensity: 0.45 });
  blockGate.visible = false;
  root.add(blockGate);

  // Streaming Cl- / Na+ / H2O Particles
  const streamIons = [];
  for (let i = 0; i < 6; i++) {
    const ion = createAtom(0.14, i % 2 === 0 ? 0x38bdf8 : 0xf59e0b, [0, 1.3 - i * 0.45, 0], { emissiveIntensity: 0.45 });
    ion.userData = { offset: i / 6, isNa: i % 2 === 1 };
    root.add(ion);
    streamIons.push(ion);
  }

  return {
    group: root,
    update(t, beat, reduced) {
      const isBlocked = beat === 1;
      blockGate.visible = isBlocked;
      helices.forEach((h, i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const targetR = isBlocked ? 0.36 : 0.54;
        h.position.x = lerp(h.position.x, Math.cos(a) * targetR, 0.12);
        h.position.z = lerp(h.position.z, Math.sin(a) * targetR, 0.12);
        h.material.color.setHex(isBlocked ? 0x9f1239 : beat === 2 ? 0x047857 : 0x0369a1);
      });

      if (reduced) return;
      root.rotation.y = Math.sin(t * 0.45) * 0.35;
      root.rotation.x = 0.28;

      streamIons.forEach((ion) => {
        const u = (t * 0.45 + ion.userData.offset) % 1;
        if (isBlocked) {
          ion.position.y = 0.72 + Math.sin(t * 4 + ion.userData.offset * 10) * 0.18;
          ion.position.x = Math.cos(ion.userData.offset * 12) * 0.35;
        } else {
          ion.position.y = 1.45 - u * 2.9;
          ion.position.x = beat === 2 && ion.userData.isNa ? 0.25 : 0;
        }
        ion.material.color.setHex(beat === 2 && ion.userData.isNa ? 0xf59e0b : 0x38bdf8);
      });
    },
  };
}

/** Chloride Slide 3: Blood-CSF Membrane + Large Plasma Pr- Anions Driving Cl- into CSF */
function buildChlorideDonnan3D() {
  const root = new Group();

  // Semipermeable Membrane Plane
  const membrane = new Mesh(
    new BoxGeometry(0.14, 2.8, 2.8),
    createAtomMaterial(0x0369a1, { transparent: true, opacity: 0.38, roughness: 0.18 })
  );
  root.add(membrane);

  // Large Non-Diffusible Plasma Proteins (Left side, x < 0)
  const proteins = [];
  for (let i = 0; i < 5; i++) {
    const p = createAtom(0.34, 0xd97706, [-1.15 - (i % 2) * 0.45, (i - 2) * 0.55, (i % 3 - 1) * 0.45], {
      emissive: 0xb45309,
      emissiveIntensity: 0.25,
    });
    p.userData = { basePos: p.position.clone(), phase: i * 1.1 };
    root.add(p);
    proteins.push(p);
  }

  // Smaller Diffusible Cl- Ions (Concentrated on Right CSF side x > 0)
  const chlorides = [];
  for (let i = 0; i < 10; i++) {
    const cl = createAtom(0.14, 0x0284c7, [0.75 + (i % 3) * 0.42, ((i % 5) - 2) * 0.48, ((i % 2) - 0.5) * 0.9], {
      emissive: 0x0369a1,
      emissiveIntensity: 0.38,
    });
    cl.userData = { baseX: cl.position.x, baseY: cl.position.y, phase: i * 0.7 };
    root.add(cl);
    chlorides.push(cl);
  }

  return {
    group: root,
    update(t, beat, reduced) {
      if (reduced) return;
      root.rotation.y = Math.sin(t * 0.4) * 0.28;
      proteins.forEach((p) => {
        p.position.y = p.userData.basePos.y + Math.sin(t * 1.1 + p.userData.phase) * 0.14;
      });
      chlorides.forEach((cl, i) => {
        const shift = beat >= 2 ? 0.32 : 0;
        cl.position.x = cl.userData.baseX + shift + Math.sin(t * 1.6 + cl.userData.phase) * 0.12;
        cl.position.y = cl.userData.baseY + Math.cos(t * 1.4 + i) * 0.1;
      });
    },
  };
}

/** Chloride Slide 4: 3D Biconcave Erythrocyte + Band 3 AE1 (Beat 0) -> Venous Swell (Beat 1) -> Gastric Parietal HCl (Beat 2) */
function buildChlorideFunctions3D() {
  const root = new Group();

  // Beats 0 & 1: 3D Sculpted Biconcave Erythrocyte + Band 3 Antiporter
  const rbcGroup = new Group();
  const rbcMesh = createErythrocyteMesh(1.0, 0xdc2626);
  rbcMesh.rotation.x = 0.55;
  rbcGroup.add(rbcMesh);

  const ae1 = new Mesh(
    new CylinderGeometry(0.22, 0.22, 0.7, 16),
    createAtomMaterial(0x0369a1, { emissiveIntensity: 0.3 })
  );
  ae1.position.set(1.42, 0, 0);
  ae1.rotation.z = Math.PI / 2;
  rbcGroup.add(ae1);

  const clInOrb = createAtom(0.15, 0x38bdf8, [2.1, 0.15, 0], { emissiveIntensity: 0.5 });
  const hco3OutOrb = createAtom(0.15, 0xfbbf24, [1.0, -0.15, 0], { emissiveIntensity: 0.45 });
  rbcGroup.add(clInOrb, hco3OutOrb);
  root.add(rbcGroup);

  // Beat 2: Gastric Parietal Cell Apical H+/K+ ATPase & Cl- Secretion -> HCl
  const parietalGroup = new Group();
  const apicalMembrane = createBilayerPatch({ cols: 7, rows: 2, gapRadius: 0.85, headColor: 0x6d28d9 });
  parietalGroup.add(apicalMembrane);

  const atpase = new Mesh(
    new CylinderGeometry(0.28, 0.28, 1.5, 18),
    createAtomMaterial(0x6d28d9, { emissive: 0x5b21b6, emissiveIntensity: 0.35 })
  );
  atpase.position.set(-0.45, 0, 0);
  const clChan = new Mesh(
    new CylinderGeometry(0.22, 0.22, 1.5, 18),
    createAtomMaterial(0x0284c7, { emissive: 0x0369a1, emissiveIntensity: 0.35 })
  );
  clChan.position.set(0.45, 0, 0);
  parietalGroup.add(atpase, clChan);

  const hIon = createAtom(0.14, 0xf59e0b, [-0.45, -1.0, 0], { emissiveIntensity: 0.55 });
  const clIon = createAtom(0.16, 0x38bdf8, [0.45, -1.0, 0], { emissiveIntensity: 0.55 });
  parietalGroup.add(hIon, clIon);
  parietalGroup.visible = false;
  root.add(parietalGroup);

  return {
    group: root,
    update(t, beat, reduced) {
      rbcGroup.visible = beat < 2;
      parietalGroup.visible = beat === 2;

      if (beat < 2) {
        const swellScale = beat === 1 ? 1.18 : 1.0;
        rbcMesh.scale.y = lerp(rbcMesh.scale.y, beat === 1 ? 1.48 : 1.0, 0.08);
        rbcMesh.scale.x = lerp(rbcMesh.scale.x, swellScale, 0.08);
        rbcMesh.scale.z = lerp(rbcMesh.scale.z, swellScale, 0.08);
        if (!reduced) {
          rbcGroup.rotation.y = Math.sin(t * 0.55) * 0.35;
          const u = (t * 0.65) % 1;
          clInOrb.position.x = lerp(2.25, 0.75, u);
          hco3OutOrb.position.x = lerp(0.75, 2.25, u);
        }
      } else if (!reduced) {
        parietalGroup.rotation.y = Math.sin(t * 0.45) * 0.3;
        parietalGroup.rotation.x = 0.25;
        const u = (t * 0.6) % 1;
        hIon.position.y = lerp(-1.2, 1.35, u);
        clIon.position.y = lerp(-1.2, 1.35, (u + 0.3) % 1);
      }
    },
  };
}

/** Chloride Slide 5: 3D Volumetric Electrolyte Spectrum (Hyper >106, Normal 96-106, Hypo <96) */
function buildChloridePathology3D() {
  const root = new Group();
  const cols = [
    { x: -1.35, h: 2.35, color: 0xbe123c },
    { x: 0, h: 1.55, color: 0x047857 },
    { x: 1.35, h: 0.85, color: 0x6d28d9 },
  ];
  const bars = cols.map((c) => {
    const mesh = new Mesh(
      new CylinderGeometry(0.42, 0.42, c.h, 24),
      createAtomMaterial(c.color, { transparent: true, opacity: 0.88, emissiveIntensity: 0.25 })
    );
    mesh.position.set(c.x, c.h / 2 - 1.15, 0);
    mesh.userData = { baseH: c.h };
    root.add(mesh);
    return mesh;
  });
  root.add(createParticleCloud(38, 4.0, 0x38bdf8, 0.07));

  return {
    group: root,
    update(t, beat, reduced) {
      if (reduced) return;
      root.rotation.y = Math.sin(t * 0.45) * 0.28;
      bars.forEach((b, idx) => {
        const focus = (beat === 0 && idx === 0) || (beat === 1 && idx === 2) || (beat === 2 && idx === 1);
        const s = focus ? 1.08 + Math.sin(t * 3.0) * 0.05 : 0.96;
        b.scale.set(s, 1, s);
      });
    },
  };
}

export const CHLORIDE_3D_BUILDERS = {
  'chloride-sources-balance': buildChlorideBalance3D,
  'chloride-transport-cftr': buildChlorideTransport3D,
  'chloride-donnan-values': buildChlorideDonnan3D,
  'chloride-physiological-functions': buildChlorideFunctions3D,
  'chloride-clinical-pathology': buildChloridePathology3D,
};
