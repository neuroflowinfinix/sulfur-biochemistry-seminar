export const VIDEO_CUES = [
  {
    id: 'crystal-intro',
    label: '01. Element 16 Crystal & Chemical Profile',
    src: '/media/sulfur_crystal_intro.mp4',
    startTime: 0,
    duration: '0:14',
    actIndex: 0,
  },
  {
    id: 'bio-overview',
    label: '02. Biological Macro-Mineral (~1% Protein Mass)',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 0,
    duration: '0:00 - 0:34',
    actIndex: 0,
  },
  {
    id: 'amino-sources',
    label: '03. Cysteine & Methionine Dietary Sources',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 34,
    duration: '0:34 - 0:49',
    actIndex: 1,
  },
  {
    id: 'disulfide-bridges',
    label: '04. Disulfide Bridges (-S-S-) & Fibrous Scaling',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 49,
    duration: '0:49 - 1:19',
    actIndex: 2,
  },
  {
    id: 'thiol-catalyst',
    label: '05. -SH Sulfhydryl Active Bio-Catalyst',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 79,
    duration: '1:19 - 1:34',
    actIndex: 4,
  },
  {
    id: 'systemic-tissues',
    label: '06. Systemic Tissue & Matrix Integration',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 94,
    duration: '1:34 - 1:49',
    actIndex: 3,
  },
  {
    id: 'paps-pathway',
    label: '07. PAPS & Hepatic Sulfoconjugation',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 109,
    duration: '1:49 - 2:09',
    actIndex: 6,
  },
  {
    id: 'urinary-output',
    label: '08. 1.0 g/day Urinary Sulfate Excretion (80/10/10)',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 129,
    duration: '2:09 - 2:37',
    actIndex: 7,
  },
];

export const SCENES = [
  {
    id: 'element-16',
    actLabel: 'ACT 01 / ELEMENTAL IDENTITY',
    kicker: 'ATOMIC NO. 16 | SYMBOL S | FIRST YEAR MBBS BIOCHEMISTRY',
    title: 'Sulfur: The Biochemical Anchor of Life',
    subtitle:
      'Presented by Ujjwal V.V. (Roll No. 26025). An essential macro-mineral representing roughly 1% of body protein weight, driving structure, catalysis, and detoxification.',
    videoCueId: 'crystal-intro',
    beats: [
      {
        title: 'Chemical Profile & Valence State',
        body: 'Atomic Number 16 (2-8-6 shell). Distinctive crystalline yellow solid, recognizable by volatile hydrogen sulfide (H2S) chemistry.',
        camera: 'scale(1) rotateY(0deg) rotateX(0deg)',
      },
      {
        title: '1% Protein Mass Benchmark',
        body: 'Body proteins contain approximately 1% sulfur by weight—anchored into polypeptide architecture rather than floating as free salts.',
        camera: 'scale(1.06) rotateY(-5deg) rotateX(3deg)',
      },
      {
        title: 'Four Core Metabolic Domains',
        body: 'Covalent disulfide (-S-S-) cross-links, connective tissue matrices, -SH enzymatic catalysis, and hepatic PAPS sulfoconjugation.',
        camera: 'scale(1.03) rotateY(4deg) rotateX(-2deg)',
      },
    ],
  },
  {
    id: 'dietary-sources',
    actLabel: 'ACT 02 / SOURCES & ABSORPTION',
    kicker: 'BIOAVAILABLE INPUTS VS INORGANIC REJECTION',
    title: 'Organic Amino Acids Only',
    subtitle:
      'Dietary protein supplies sulfur strictly through organic amino acids—while dietary inorganic salts are bypassed completely.',
    videoCueId: 'amino-sources',
    beats: [
      {
        title: 'Cysteine & Methionine',
        body: 'The two primary sulfur-containing amino acids absorbed from dietary proteins supply virtually all utilizable biological sulfur.',
        camera: 'scale(1.02) rotateY(3deg) translateX(6px)',
      },
      {
        title: 'Inorganic Sulfates Are NOT Utilized',
        body: 'Inorganic sulfates of Na+, K+, and Mg++—even though abundant in food—cannot be assimilated into human biochemical pathways.',
        camera: 'scale(1.08) rotateY(-6deg) translateX(-8px)',
      },
      {
        title: 'Portal Delivery to Hepatocytes & Tissues',
        body: 'Absorbed cysteine and methionine enter circulation to build structural peptides, co-enzymes, and hepatic sulfate reserves.',
        camera: 'scale(1.03) rotateX(4deg)',
      },
    ],
  },
  {
    id: 'disulfide-bridges',
    actLabel: 'ACT 03 / MOLECULAR ARCHITECTURE',
    kicker: 'COVALENT POLYPEPTIDE LOCKING',
    title: 'Disulfide Bridges (-S-S-)',
    subtitle:
      'Oxidized thiol pairs forge rigid covalent cross-links that fold and tether polypeptide subunits into biologically active conformations.',
    videoCueId: 'disulfide-bridges',
    beats: [
      {
        title: 'Cysteine-to-Cysteine Covalent Lock',
        body: 'Adjacent -SH side chains oxidize into a stable -S-S- disulfide bridge, preventing unfolding under physiological stress.',
        camera: 'scale(1.05) rotateY(-4deg)',
      },
      {
        title: 'Insulin Stabilization',
        body: 'Connects the A-chain and B-chain of insulin via inter-chain and intra-chain disulfide bonds essential for hormone activity.',
        camera: 'scale(1.1) rotateY(5deg) rotateX(2deg)',
      },
      {
        title: 'Immunoglobulin Integrity',
        body: 'Holds heavy and light polypeptide chains of antibodies (immunoglobulins) in their precise Y-shaped antigen-binding geometry.',
        camera: 'scale(1.04) rotateY(-2deg) rotateX(-3deg)',
      },
    ],
  },
  {
    id: 'structural-tissues',
    actLabel: 'ACT 04 / CONNECTIVE & HARD TISSUES',
    kicker: 'CHONDROITIN SULFATES & KERATIN MATRIX',
    title: 'Cartilage, Bone, Hair & Nails',
    subtitle:
      'Microscopic sulfur bonds scale into macroscopic mechanical strength across skeletal joints and epidermal appendages.',
    videoCueId: 'systemic-tissues',
    beats: [
      {
        title: 'Chondroitin Sulfates in Cartilage & Bone',
        body: 'Sulfated glycosaminoglycans form the hydrated, weight-bearing extracellular matrix cushioning articular cartilage and bone.',
        camera: 'scale(1.06) rotateY(4deg) translateY(6px)',
      },
      {
        title: 'Keratin Tensile Architecture',
        body: 'Keratin is exceptionally rich in sulfur-containing cysteine; dense disulfide cross-linking creates rigid strength in hair and nails.',
        camera: 'scale(1.09) rotateY(-5deg) translateY(-6px)',
      },
      {
        title: 'Sulfation Dependency',
        body: 'Without active sulfate incorporation into proteoglycans, connective matrix hydration and skeletal resilience degrade.',
        camera: 'scale(1.02) rotateX(3deg)',
      },
    ],
  },
  {
    id: 'thiol-catalysts',
    actLabel: 'ACT 05 / ENZYMES & ANTIOXIDANTS',
    kicker: 'THE -SH (SULFHYDRYL) METABOLIC KEY',
    title: 'Active Sites & Glutathione (GSH)',
    subtitle:
      'Free sulfhydryl (-SH) groups act as reactive nucleophiles and redox shields at the core of enzymatic catalysis.',
    videoCueId: 'thiol-catalyst',
    beats: [
      {
        title: 'Enzymatic Active-Site -SH Groups',
        body: 'Numerous metabolic enzymes and functional peptides require intact -SH groups at their catalytic pocket for activation and regulation.',
        camera: 'scale(1.04) rotateY(-4deg)',
      },
      {
        title: 'Glutathione (GSH) Antioxidant Shield',
        body: 'Glutathione relies directly on its cysteine -SH moiety to neutralize reactive peroxides and preserve cellular redox balance.',
        camera: 'scale(1.1) rotateY(5deg) rotateX(2deg)',
      },
      {
        title: 'Reversible Thiol-Disulfide Switching',
        body: 'Cycling between reduced thiol (2 GSH) and oxidized disulfide (GSSG) protects critical proteins from oxidative damage.',
        camera: 'scale(1.03) rotateX(-3deg)',
      },
    ],
  },
  {
    id: 'coenzymes-sam',
    actLabel: 'ACT 06 / CO-ENZYMES & METHYLATION',
    kicker: 'VITAMIN DERIVATIVES & TRANSMETHYLATION',
    title: 'Sulfur Co-Enzymes & SAM',
    subtitle:
      'Essential B-complex co-factors and methionine-derived methyl donors carry sulfur at the heart of intermediary metabolism.',
    videoCueId: 'thiol-catalyst',
    beats: [
      {
        title: 'Thiamine, Biotin & Lipoic Acid',
        body: 'Co-enzymes derived from thiamine (B1), biotin (B7), and lipoic acid incorporate sulfur rings or dithiolane bridges for group transfer.',
        camera: 'scale(1.03) rotateY(4deg)',
      },
      {
        title: 'Pantothenic Acid & Coenzyme A (CoA-SH)',
        body: 'Coenzyme A terminates in a reactive -SH group that forms high-energy acyl-thioester bonds driving lipid and TCA metabolism.',
        camera: 'scale(1.08) rotateY(-5deg)',
      },
      {
        title: 'SAM (S-Adenosyl Methionine)',
        body: 'Synthesized from methionine and ATP, SAM serves as the primary methyl (-CH3) donor for cellular transmethylation reactions.',
        camera: 'scale(1.04) rotateX(4deg)',
      },
    ],
  },
  {
    id: 'paps-detox',
    actLabel: 'ACT 07 / HEPATIC DETOXIFICATION',
    kicker: 'PHOSPHOADENOSINE PHOSPHOSULFATE (PAPS)',
    title: 'PAPS: The Sole Sulfate Transporter',
    subtitle:
      'Systemic sulfoconjugation of toxins and glycosaminoglycans depends exclusively on one universal active-sulfate donor.',
    videoCueId: 'paps-pathway',
    beats: [
      {
        title: 'Input Stage: Phenols, Indoles & GAG Precursors',
        body: 'Harmful phenols and indoles generated by intestinal bacterial action—alongside GAG precursors—enter the liver for processing.',
        camera: 'scale(1.04) rotateY(5deg)',
      },
      {
        title: 'Catalyst Stage: PAPS Monopoly',
        body: 'If sulfate is to be introduced into glycosaminoglycans or phenols for detoxification, it can ONLY be donated by PAPS.',
        camera: 'scale(1.1) rotateY(0deg) rotateX(3deg)',
      },
      {
        title: 'Output Stage: Indoxyl Sulfate Excretion',
        body: 'Toxic indoles are conjugated with active sulfate into water-soluble indoxyl sulfate, safely cleared through the kidneys.',
        camera: 'scale(1.05) rotateY(-5deg)',
      },
    ],
  },
  {
    id: 'hepatic-renal-output',
    actLabel: 'ACT 08 / METABOLIC FATE & EXCRETION',
    kicker: 'HEPATIC OXIDATION TO URINARY SULFATE (SO4)',
    title: 'Total Urinary Excretion: ~1 g/day',
    subtitle:
      'All sulfur groups are ultimately oxidized in the liver to sulfate (SO4) and partitioned into three distinct urinary fractions.',
    videoCueId: 'urinary-output',
    beats: [
      {
        title: 'Hepatic Oxidation to SO4',
        body: 'Hepatocytes oxidize catabolized sulfur amino acids into inorganic sulfate (SO4) before releasing it into renal filtration.',
        camera: 'scale(1.03) rotateY(4deg)',
      },
      {
        title: 'Calibrated Daily Output (~1 g/day)',
        body: 'Total sulfur excreted in urine averages 1 gram per day across three diagnostically distinct chemical categories.',
        camera: 'scale(1.08) rotateY(-4deg)',
      },
      {
        title: '80% / 10% / 10% Partition',
        body: 'Inorganic sulfates (~80%), Organic/Ethereal conjugated sulfates (~10%), and Neutral unoxidized sulfur (~10%).',
        camera: 'scale(1.04) rotateX(-3deg)',
      },
    ],
  },
  {
    id: 'diagnostic-lab',
    actLabel: 'ACT 09 / INTERACTIVE DIAGNOSTIC LAB',
    kicker: 'URINARY FRACTIONATION & CLINICAL MARKERS',
    title: 'BaCl2 Precipitation & Clinical Significance',
    subtitle:
      'Click the reagent buttons on the right stage to run live tests—or click anywhere else to advance through each fraction sequentially.',
    videoCueId: 'urinary-output',
    beats: [
      {
        title: 'Inorganic Sulfates (80%): Direct BaCl2 Test',
        body: 'Proportional to dietary protein intake. Treating urine directly with Barium Chloride (BaCl2) yields an immediate white BaSO4 precipitate.',
        camera: 'scale(1.04) rotateY(4deg)',
      },
      {
        title: 'Ethereal / Organic Sulfates (10%): Putrefaction Marker',
        body: 'Tryptophan -> phenol & indoxyl by gut bacteria; increases in intestinal stasis. Requires boiling with HCl BEFORE adding BaCl2 to precipitate white BaSO4.',
        camera: 'scale(1.05) rotateY(0deg)',
      },
      {
        title: 'Neutral / Unoxidized Sulfur (10%): Clinical Spikes',
        body: 'Amino acids, thiocyanates, urochrome; invariant with diet. Elevated in obstructive jaundice (taurocholic acid) and amino acidurias.',
        camera: 'scale(1.04) rotateY(-4deg)',
      },
    ],
  },
  {
    id: 'synthesis-theater',
    actLabel: 'ACT 10 / BIOCHEMICAL SYNTHESIS',
    kicker: 'SEMINAR SUMMARY & ELEMENT 16 VIDEO ARCHIVE',
    title: 'The Sulfur Homeostatic Loop',
    subtitle:
      'Complete metabolic circuit from Cysteine & Methionine intake to 1 g/day renal excretion — presented by Ujjwal V.V., Roll No. 26025, First Year MBBS.',
    videoCueId: 'bio-overview',
    beats: [
      {
        title: 'Intake & Structure',
        body: 'Organic Cysteine & Methionine (~1% protein weight) forge -S-S- bridges (insulin, IgG), keratin, and chondroitin sulfates.',
        camera: 'scale(1.02) rotateY(3deg)',
      },
      {
        title: 'Catalysis & Conjugation',
        body: '-SH thiols (GSH), B-vitamin co-enzymes (Thiamine, Biotin, CoA, Lipoic acid), SAM, and PAPS power metabolism and detoxification.',
        camera: 'scale(1.06) rotateY(-3deg)',
      },
      {
        title: 'Excretion & Clinical Diagnostics',
        body: 'Hepatic oxidation outputs ~1 g/day urinary sulfur (80% inorganic, 10% ethereal, 10% neutral) differentiated by BaCl2, HCl hydrolysis, and clinical markers.',
        camera: 'scale(1) rotateY(0deg)',
      },
    ],
  },
];
