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
        title: 'Element 16 Atomic Profile',
        body: 'Atomic Number 16 with a 2-8-6 electron shell: yellow crystalline sulfur anchors biological architecture rather than floating as free salts.',
        camera: 'scale(1.06) translate3d(0px, 6px, 0px)',
      },
      {
        title: '1% Body Protein Benchmark',
        body: 'Human body proteins contain approximately 1% sulfur by weight—delivered exclusively via organic sulfur amino acids.',
        camera: 'scale(1.09) translate3d(70px, -6px, 0px) rotateY(4deg)',
      },
      {
        title: 'Four Core Biochemical Pillars',
        body: 'From -S-S- polypeptide bridges and cartilage/keratin matrices to -SH active enzymes, PAPS detoxification, and 1 g/day renal sulfate clearance.',
        camera: 'scale(1.05) translate3d(-55px, 0px, 0px) rotateY(-4deg)',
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
        title: 'Cysteine & Methionine Intake',
        body: 'Digested dietary proteins release Cysteine (-CH2-SH) and Methionine (-CH2-CH2-S-CH3)—our sole utilizable biological sulfur sources.',
        camera: 'scale(1.08) translate3d(55px, 28px, 0px) rotateY(3deg)',
      },
      {
        title: 'Portal Delivery to the Systemic Pool',
        body: 'Absorbed Cysteine and Methionine stream through the portal circulation straight into tissue protein synthesis and hepatic metabolism.',
        camera: 'scale(1.08) translate3d(-65px, 28px, 0px) rotateY(-4deg)',
      },
      {
        title: 'Inorganic Sulfates Are NOT Utilized',
        body: 'Inorganic sulfates of Na+, K+, and Mg++—even though present in food—bounce off human metabolic pathways and cannot be utilized.',
        camera: 'scale(1.06) translate3d(0px, -36px, 0px) rotateX(3deg)',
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
        title: 'Approaching Cysteine -SH Side Chains',
        body: 'Adjacent polypeptide chains carry free sulfhydryl (-SH) groups on cysteine residues prior to oxidative locking.',
        camera: 'scale(1.06) translate3d(0px, 34px, 0px)',
      },
      {
        title: 'Insulin A & B Chain Covalent Lock',
        body: 'Oxidation snaps -S-S- disulfide bridges shut—tethering the 21-aa A-chain and 30-aa B-chain of Insulin into active hormone geometry.',
        camera: 'scale(1.08) translate3d(60px, -24px, 0px) rotateY(4deg)',
      },
      {
        title: 'Immunoglobulin (IgG) Hinge Integrity',
        body: 'Heavy and light polypeptide chains of antibodies are riveted together by -S-S- disulfide bonds into their Y-shaped antigen-binding frame.',
        camera: 'scale(1.08) translate3d(-60px, -28px, 0px) rotateY(-4deg)',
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
        body: 'Negatively charged sulfate groups on glycosaminoglycans trap water inside articular cartilage, cushioning weight-bearing bone joints.',
        camera: 'scale(1.09) translate3d(70px, 0px, 0px) rotateY(4deg)',
      },
      {
        title: 'Sulfur-Rich Keratin in Hair & Nails',
        body: 'Epidermal hair shafts and nail plates are densely packed with sulfur-rich alpha-keratin helices.',
        camera: 'scale(1.09) translate3d(-70px, 6px, 0px) rotateY(-4deg)',
      },
      {
        title: 'Dense -S-S- Cross-Rungs Give Macro Rigidity',
        body: 'Covalent disulfide rungs stitch keratin cables together, turning molecular cysteine density into high tensile strength.',
        camera: 'scale(1.04) translate3d(0px, 0px, 0px)',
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
        title: 'Enzymatic Active-Site -SH Pockets',
        body: 'Many enzymes require an unblocked -SH group directly inside their catalytic pocket to bind substrates and drive reaction velocity.',
        camera: 'scale(1.09) translate3d(0px, 32px, 0px)',
      },
      {
        title: 'Glutathione (GSH) Antioxidant Shield',
        body: 'The tripeptide Glu-Cys(-SH)-Gly uses its thiol hydrogen to neutralize destructive peroxides (2 GSH + H2O2 -> GSSG + 2 H2O).',
        camera: 'scale(1.09) translate3d(74px, -6px, 0px) rotateY(4deg)',
      },
      {
        title: 'Reversible 2 R-SH <=> R-S-S-R Switching',
        body: 'Rapid thiol-disulfide redox cycling protects critical cellular enzymes from irreversible oxidative damage or heavy-metal inhibition.',
        camera: 'scale(1.09) translate3d(-74px, -6px, 0px) rotateY(-4deg)',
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
        title: 'Thiamine (B1) & Biotin (B7) Sulfur Rings',
        body: 'Thiamine pyrophosphate uses its thiazole sulfur ring for decarboxylation, while Biotin carries a sulfur thiophene ring for carboxylation.',
        camera: 'scale(1.08) translate3d(0px, 38px, 0px)',
      },
      {
        title: 'Lipoic Acid & Pantothenic Acid (CoA-SH)',
        body: 'Lipoic acid swings a dithiolane -S-S- redox arm, and Pantothenic acid forms CoA-SH with a reactive terminal thiol for acyl-group transfer.',
        camera: 'scale(1.07) translate3d(0px, 10px, 0px)',
      },
      {
        title: 'SAM: Primary Methyl (-CH3) Donor',
        body: 'Methionine + ATP form S-Adenosyl Methionine (SAM), whose high-energy sulfonium center fires methyl groups across transmethylation pathways.',
        camera: 'scale(1.09) translate3d(0px, -46px, 0px) rotateX(3deg)',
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
        title: 'Phenols, Indoles & GAG Precursors Enter Liver',
        body: 'Intestinal bacteria convert tryptophan into toxic phenols and indoles, which travel via portal blood into hepatocytes alongside GAG precursors.',
        camera: 'scale(1.09) translate3d(76px, 10px, 0px) rotateY(4deg)',
      },
      {
        title: 'PAPS Monopoly: The ONLY Active Sulfate Donor',
        body: 'To introduce sulfate into glycosaminoglycans or detoxify phenols, the human body can ONLY use Phosphoadenosine Phosphosulfate (PAPS).',
        camera: 'scale(1.12) translate3d(0px, 8px, 0px)',
      },
      {
        title: 'Indoxyl Sulfate Safe Renal Clearance',
        body: 'Sulfoconjugation converts toxic indoles into polar, water-soluble indoxyl sulfate—safely excreted out through the kidneys.',
        camera: 'scale(1.09) translate3d(-76px, 10px, 0px) rotateY(-4deg)',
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
        title: 'Hepatic Oxidation to Sulfate (SO4)',
        body: 'All catabolized sulfur groups are ultimately oxidized inside the liver to sulfate (SO4) before entering renal clearance.',
        camera: 'scale(1.09) translate3d(68px, 32px, 0px) rotateY(4deg)',
      },
      {
        title: 'Renal Filtration (~1 g/day Total)',
        body: 'Kidneys clear the oxidized sulfate load into urine, totaling approximately 1 gram of urinary sulfur every day.',
        camera: 'scale(1.09) translate3d(-68px, 32px, 0px) rotateY(-4deg)',
      },
      {
        title: '80% / 10% / 10% Three-Fraction Split',
        body: 'Daily urinary sulfur partitions into 80% Inorganic sulfates, 10% Organic (ethereal) sulfates, and 10% Neutral unoxidized sulfur.',
        camera: 'scale(1.06) translate3d(0px, -36px, 0px)',
      },
    ],
  },
  {
    id: 'diagnostic-lab',
    actLabel: 'ACT 09 / DIAGNOSTIC BENCH',
    kicker: 'URINARY FRACTIONATION & CLINICAL MARKERS',
    title: 'BaCl2 Precipitation & Clinical Significance',
    subtitle:
      'Sequential wet-lab precipitation differentiates all three urinary sulfur fractions.',
    videoCueId: 'urinary-output',
    beats: [
      {
        title: 'Three Urinary Sulfur Samples Ready',
        body: 'Three diagnostic urine tubes represent the three excreted fractions (~1 g/day total). Click to add reagents sequentially.',
        camera: 'scale(1.02) translate3d(0px, 0px, 0px)',
      },
      {
        title: 'Inorganic (80%): Direct BaCl2 White Precipitate',
        body: 'Proportional to protein intake. Adding BaCl2 directly precipitates dense white Barium Sulfate (BaSO4) snow immediately.',
        camera: 'scale(1.11) translate3d(84px, 0px, 0px) rotateY(4deg)',
      },
      {
        title: 'Ethereal (10%): Boil with HCl + BaCl2',
        body: 'Formed from tryptophan -> phenol/indoxyl by gut bacteria (elevated in intestinal stasis). No direct ppt; must boil with HCl first, then add BaCl2.',
        camera: 'scale(1.11) translate3d(0px, 0px, 0px)',
      },
      {
        title: 'Neutral (10%): Jaundice & Amino Aciduria Spike',
        body: 'Unoxidized amino acids, thiocyanates & urochrome; does NOT vary with diet. Rises sharply in obstructive jaundice (taurocholic acid) & amino acidurias.',
        camera: 'scale(1.11) translate3d(-84px, 0px, 0px) rotateY(-4deg)',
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
        title: 'Intake & Structural Architecture',
        body: 'Organic Cysteine & Methionine (~1% protein mass) forge covalent -S-S- bridges (insulin, IgG), keratin, and chondroitin sulfates.',
        camera: 'scale(1.05) translate3d(0px, 24px, 0px)',
      },
      {
        title: 'Catalysis, Co-Enzymes & PAPS Detox',
        body: '-SH active pockets, Glutathione, B-vitamin co-enzymes (Thiamine, Biotin, CoA, Lipoic acid), SAM, and PAPS power metabolism and liver detox.',
        camera: 'scale(1.06) translate3d(0px, -22px, 0px)',
      },
      {
        title: 'Renal Clearance & Seminar Archive',
        body: 'Hepatic oxidation outputs ~1 g/day urinary sulfur (80% inorganic, 10% ethereal, 10% neutral) — click the Video Reel to replay the extracted MP4 clips.',
        camera: 'scale(1.02) translate3d(0px, 0px, 0px)',
      },
    ],
  },
];
