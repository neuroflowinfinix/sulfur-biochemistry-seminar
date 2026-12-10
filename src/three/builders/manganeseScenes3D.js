import { Group, Mesh, SphereGeometry } from 'three';
import {
  createAtom,
  createAtomMaterial,
  createBilayerPatch,
  createBond,
  createGlassMaterial,
  createHelixTube,
  createParticleCloud,
  createRingMesh,
  lerp,
} from '../threeHelpers.js';

/** Manganese Slide 1: Glowing Mn2+ Core Docking into Enzyme Pockets (Carbohydrate / TCA / Urea) */
function buildMnEnzymes3D() {
  const root = new Group();
  const mnCore = createAtom(0.36, 0x7e22ce, [0, 0, 0], { emissive: 0xa855f7, emissiveIntensity: 0.45 });
  const mnAura = createRingMesh(0.62, 0.03, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.45 });
  root.add(mnCore, mnAura);

  const pockets = [
    { pos: [-1.45, 0.75, 0], color: 0x0369a1 },
    { pos: [1.45, 0.75, 0], color: 0x047857 },
    { pos: [0, -1.15, 0.25], color: 0xb45309 },
  ];
  const pocketMeshes = pockets.map((p) => {
    const m = createAtom(0.42, p.color, p.pos, { transparent: true, opacity: 0.78, emissiveIntensity: 0.2 });
    root.add(createBond([0, 0, 0], p.pos, 0.04, p.color));
    root.add(m);
    return m;
  });

  return {
    group: root,
    update(t, beat, reduced) {
      pocketMeshes.forEach((m, idx) => {
        m.scale.setScalar(lerp(m.scale.x, beat === idx ? 1.22 : 0.92, 0.1));
      });
      if (reduced) return;
      root.rotation.y = Math.sin(t * 0.45) * 0.3;
      mnAura.rotation.x = t * 1.1;
      mnAura.rotation.y = t * 0.7;
    },
  };
}

/** Manganese Slide 2: Proteoglycan Matrix + DNA Double Helix with Gliding RNA Polymerase */
function buildMnMatrixRna3D() {
  const root = new Group();

  // Beats 0 & 1: Branching Proteoglycan / GAG Matrix
  const matrixGroup = new Group();
  const backbone = createHelixTube({ turns: 1.5, radius: 0.25, height: 3.4, tubeRadius: 0.1, color: 0x0369a1 });
  backbone.rotation.z = Math.PI / 2;
  matrixGroup.add(backbone);
  [-1.1, -0.35, 0.4, 1.1].forEach((x, idx) => {
    const y = idx % 2 === 0 ? 0.7 : -0.7;
    matrixGroup.add(createBond([x, 0, 0], [x, y, 0.2], 0.045, 0x047857));
    matrixGroup.add(createAtom(0.18, 0xb45309, [x, y, 0.2], { emissiveIntensity: 0.25 }));
  });
  root.add(matrixGroup);

  // Beat 2: Rotating DNA Double Helix + Gliding RNA Polymerase + mRNA Strand
  const rnaGroup = new Group();
  const dna1 = createHelixTube({ turns: 3.0, radius: 0.48, height: 3.8, tubeRadius: 0.09, color: 0x0369a1, phase: 0 });
  const dna2 = createHelixTube({ turns: 3.0, radius: 0.48, height: 3.8, tubeRadius: 0.09, color: 0x0f766e, phase: Math.PI });
  dna1.rotation.z = Math.PI / 2;
  dna2.rotation.z = Math.PI / 2;
  rnaGroup.add(dna1, dna2);

  const rnaPol = createAtom(0.56, 0x7e22ce, [0, 0, 0], { transparent: true, opacity: 0.72, emissive: 0x6d28d9, emissiveIntensity: 0.35 });
  const mrnaTail = createHelixTube({ turns: 1.4, radius: 0.18, height: 1.6, tubeRadius: 0.065, color: 0xd97706 });
  mrnaTail.position.set(0, 0.8, 0.4);
  rnaPol.add(mrnaTail);
  rnaGroup.add(rnaPol);
  rnaGroup.visible = false;
  root.add(rnaGroup);

  return {
    group: root,
    update(t, beat, reduced) {
      matrixGroup.visible = beat < 2;
      rnaGroup.visible = beat === 2;
      if (reduced) return;

      if (beat < 2) {
        matrixGroup.rotation.y = Math.sin(t * 0.5) * 0.32;
        matrixGroup.rotation.x = Math.cos(t * 0.4) * 0.18;
      } else {
        rnaGroup.rotation.x = t * 0.65;
        rnaPol.position.x = Math.sin(t * 0.8) * 1.1;
      }
    },
  };
}

/** Manganese Slide 3: Mitochondrial Mn-SOD Interception + Phospholipid Lipid Peroxidation Shield */
function buildMnSod3D() {
  const root = new Group();

  // Translucent Mitochondrial Outer Chamber
  const mitoShell = new Mesh(
    new SphereGeometry(1.45, 28, 22),
    createGlassMaterial(0x0369a1, 0.22)
  );
  mitoShell.scale.set(1.45, 0.85, 0.85);
  root.add(mitoShell);

  // Rotating Mn-SOD Core
  const sodCore = createAtom(0.44, 0x7e22ce, [0, 0, 0], { emissive: 0x9333ea, emissiveIntensity: 0.45 });
  const sodRing = createRingMesh(0.76, 0.035, 0x10b981, { emissive: 0x059669, emissiveIntensity: 0.45 });
  root.add(sodCore, sodRing);

  // Incoming Superoxide Radicals (Crimson) & Outgoing Calm Products (Blue H2O2)
  const radicals = [];
  for (let i = 0; i < 4; i++) {
    const rad = createAtom(0.16, 0xe11d48, [-1.7, (i - 1.5) * 0.42, 0], { emissive: 0xbe123c, emissiveIntensity: 0.5 });
    rad.userData = { offset: i * 0.25, y: (i - 1.5) * 0.42 };
    root.add(rad);
    radicals.push(rad);
  }

  // Beat 2: Phospholipid Membrane Shield
  const shieldMembrane = createBilayerPatch({ cols: 6, rows: 2, gapRadius: 0, headColor: 0x059669 });
  shieldMembrane.position.set(0, -1.25, 0);
  shieldMembrane.visible = false;
  root.add(shieldMembrane);

  return {
    group: root,
    update(t, beat, reduced) {
      shieldMembrane.visible = beat === 2;
      if (reduced) return;
      root.rotation.y = Math.sin(t * 0.45) * 0.28;
      sodRing.rotation.x = t * 1.15;
      sodRing.rotation.y = t * 0.65;

      radicals.forEach((r) => {
        const u = (t * 0.45 + r.userData.offset) % 1;
        const x = lerp(-1.85, 1.85, u);
        r.position.set(x, r.userData.y * (1 - Math.abs(x) * 0.22), Math.sin(u * Math.PI) * 0.35);
        r.material.color.setHex(x < 0 ? 0xe11d48 : 0x0284c7);
        r.material.emissive.setHex(x < 0 ? 0xbe123c : 0x0369a1);
      });
    },
  };
}

/** Manganese Slide 4: 3D Heme Porphyrin Ring + 4-Ring Cholesterol Sterol Nucleus */
function buildMnBiosynthesis3D() {
  const root = new Group();

  // Left: Heme Porphyrin Ring
  const hemeGroup = new Group();
  hemeGroup.position.set(-1.18, 0, 0);
  hemeGroup.add(createAtom(0.32, 0xbe123c, [0, 0, 0], { emissive: 0x9f1239, emissiveIntensity: 0.4 }));
  hemeGroup.add(createRingMesh(0.84, 0.045, 0xe11d48, { emissiveIntensity: 0.25 }));
  [0, 1, 2, 3].forEach((i) => {
    const a = (i / 4) * Math.PI * 2;
    hemeGroup.add(createAtom(0.14, 0x047857, [Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0]));
  });
  root.add(hemeGroup);

  // Right: 4-Ring Steroid / Cholesterol Nucleus (A, B, C, D rings)
  const sterolGroup = new Group();
  sterolGroup.position.set(1.05, 0, 0);
  const ringPositions = [
    [-0.52, -0.24, 0],
    [-0.08, -0.24, 0],
    [0.24, 0.18, 0],
    [0.64, 0.18, 0],
  ];
  ringPositions.forEach((rp, idx) => {
    const r = createRingMesh(idx === 3 ? 0.24 : 0.28, 0.04, 0xd97706, { emissive: 0xb45309, emissiveIntensity: 0.25 });
    r.position.set(...rp);
    sterolGroup.add(r);
  });
  root.add(sterolGroup);
  root.add(createParticleCloud(34, 4.0, 0xc084fc, 0.06));

  return {
    group: root,
    update(t, beat, reduced) {
      hemeGroup.scale.setScalar(lerp(hemeGroup.scale.x, beat === 0 ? 1.15 : 1.0, 0.1));
      sterolGroup.scale.setScalar(lerp(sterolGroup.scale.x, beat === 1 ? 1.15 : 1.0, 0.1));
      if (reduced) return;
      hemeGroup.rotation.y = t * 0.6;
      hemeGroup.rotation.x = 0.35;
      sterolGroup.rotation.y = -t * 0.55;
      sterolGroup.rotation.x = 0.25;
    },
  };
}

export const MANGANESE_3D_BUILDERS = {
  'mn-metabolic-enzymes': buildMnEnzymes3D,
  'mn-matrix-glycosyl': buildMnMatrixRna3D,
  'mn-antioxidant-sod': buildMnSod3D,
  'mn-biosynthesis-summary': buildMnBiosynthesis3D,
};
