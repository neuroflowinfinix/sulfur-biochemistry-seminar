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
        body: '[[gold|**Atomic No. 16**]] ([[blue|*2-8-6 valence shell*]]): __crystalline yellow sulfur__ anchors biological architecture rather than floating as free salts.',
        camera: 'scale(1.14) translate3d(0%, 0%, 0)',
      },
      {
        title: '1% Body Protein Benchmark',
        body: 'Human body proteins contain approximately [[gold|**1% sulfur by weight**]]—delivered *exclusively* through [[green|__organic sulfur amino acids__]].',
        camera: 'scale(1.22) translate3d(13%, 0%, 0) rotateY(5deg)',
      },
      {
        title: 'Four Core Biochemical Pillars',
        body: '[[blue|**-S-S- polypeptide bridges**]], [[gold|*cartilage & keratin matrices*]], [[purple|**-SH enzymes & PAPS detox**]], and [[green|__1 g/day urinary sulfate__]].',
        camera: 'scale(1.18) translate3d(-11%, 0%, 0) rotateY(-5deg)',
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
        body: 'Digested proteins release [[gold|**Cysteine**]] (*-CH2-SH*) and [[blue|**Methionine**]] (*-CH2-CH2-S-CH3*)—our __sole utilizable sulfur sources__.',
        camera: 'scale(1.2) translate3d(10%, 10%, 0) rotateY(4deg)',
      },
      {
        title: 'Portal Delivery to the Systemic Pool',
        body: 'Absorbed [[green|**Cysteine & Methionine**]] stream through the *portal circulation* directly into [[blue|__tissue synthesis & hepatic reserves__]].',
        camera: 'scale(1.2) translate3d(-12%, 10%, 0) rotateY(-4deg)',
      },
      {
        title: 'Inorganic Sulfates Are NOT Utilized',
        body: 'Inorganic sulfates of [[red|**Na+, K+, and Mg++**]]—even though abundant in food—are [[red|__NOT utilized__]] in *human biochemical pathways*.',
        camera: 'scale(1.14) translate3d(0%, -10%, 0) rotateX(3deg)',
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
        body: 'Adjacent polypeptide chains carry free [[gold|**sulfhydryl (-SH)**]] side chains on *cysteine residues* prior to [[blue|__oxidative locking__]].',
        camera: 'scale(1.16) translate3d(0%, 9%, 0)',
      },
      {
        title: 'Insulin A & B Chain Covalent Lock',
        body: 'Oxidation snaps [[gold|**-S-S- disulfide bridges**]] shut—tethering the [[blue|*21-aa A-chain*]] and [[green|*30-aa B-chain*]] of [[blue|__Insulin__]] into active hormone geometry.',
        camera: 'scale(1.2) translate3d(11%, -8%, 0) rotateY(4deg)',
      },
      {
        title: 'Immunoglobulin (IgG) Hinge Integrity',
        body: 'Heavy and light polypeptide chains of [[purple|**Immunoglobulins (antibodies)**]] are riveted together by [[gold|__hinge -S-S- bridges__]] into their *Y-shaped frame*.',
        camera: 'scale(1.2) translate3d(-11%, -8%, 0) rotateY(-4deg)',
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
        body: '[[blue|**Chondroitin sulfates**]] (*sulfated glycosaminoglycans*) bind water inside [[green|__cartilage & bone__]] to form a hydrated, *weight-bearing cushion*.',
        camera: 'scale(1.22) translate3d(12%, 0%, 0) rotateY(5deg)',
      },
      {
        title: 'Sulfur-Rich Keratin in Hair & Nails',
        body: '[[gold|**Keratin**]] in [[gold|__hair and nails__]] is exceptionally rich in *sulfur-containing cysteine*, packing dense alpha-helical fibers.',
        camera: 'scale(1.22) translate3d(-12%, 0%, 0) rotateY(-5deg)',
      },
      {
        title: 'Dense -S-S- Cross-Rungs Give Macro Rigidity',
        body: 'Covalent [[blue|**-S-S- cross-links**]] stitch keratin coils together—converting *molecular cysteine density* into [[gold|__macroscopic tensile strength__]].',
        camera: 'scale(1.04) translate3d(0%, 0%, 0)',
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
        body: 'Many metabolic enzymes require intact [[gold|**-SH groups**]] directly inside their *catalytic pocket* to [[blue|__bind and activate substrates__]].',
        camera: 'scale(1.2) translate3d(0%, 4%, 0)',
      },
      {
        title: 'Glutathione (GSH) Antioxidant Shield',
        body: '[[green|**Glutathione (Glu-Cys-Gly)**]] relies on its [[gold|*-SH thiol*]] to neutralize toxic peroxides: [[blue|__2 GSH + H2O2 -> GSSG + 2 H2O__]].',
        camera: 'scale(1.22) translate3d(13%, 2%, 0) rotateY(5deg)',
      },
      {
        title: 'Reversible 2 R-SH <=> R-S-S-R Switching',
        body: 'Rapid [[purple|**thiol-disulfide redox cycling**]] protects enzymes, while [[red|__heavy metals (Hg++, Pb++)__]] *block -SH* and halt catalysis.',
        camera: 'scale(1.22) translate3d(-13%, 2%, 0) rotateY(-5deg)',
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
        body: '[[blue|**Thiamine (B1)**]] uses its *thiazole sulfur ring* for decarboxylation, while [[green|**Biotin (B7)**]] uses a __thiophene ring__ for CO2 transfer.',
        camera: 'scale(1.16) translate3d(0%, 9%, 0)',
      },
      {
        title: 'Lipoic Acid & Pantothenic Acid (CoA-SH)',
        body: '[[purple|**Lipoic acid**]] swings a *dithiolane -S-S- arm*, while [[gold|**Pantothenic acid -> CoA-SH**]] forms __high-energy acyl-thioester bonds__.',
        camera: 'scale(1.12) translate3d(0%, 4%, 0)',
      },
      {
        title: 'SAM: Primary Methyl (-CH3) Donor',
        body: '[[gold|**Methionine + ATP**]] synthesize [[blue|**SAM (-S+-CH3)**]], firing *methyl groups* across [[green|__DNA, epinephrine & lipid transmethylation__]].',
        camera: 'scale(1.18) translate3d(0%, -11%, 0) rotateX(3deg)',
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
        body: 'Gut bacteria produce [[red|**toxic phenols & indoles**]] from tryptophan, entering the liver via *portal blood* alongside [[blue|__GAG precursors__]].',
        camera: 'scale(1.22) translate3d(13%, 0%, 0) rotateY(5deg)',
      },
      {
        title: 'PAPS Monopoly: The ONLY Active Sulfate Donor',
        body: 'To introduce sulfate into *glycosaminoglycans* or detoxify *phenols*, sulfate can [[gold|**ONLY**]] be donated by [[gold|__PAPS__]] (*ATP -> APS -> PAPS*).',
        camera: 'scale(1.24) translate3d(0%, 0%, 0)',
      },
      {
        title: 'Indoxyl Sulfate Safe Renal Clearance',
        body: 'Hepatic sulfoconjugation converts toxic indoles into polar [[green|**Indoxyl Sulfate**]]—safely excreted out via *renal filtration*.',
        camera: 'scale(1.22) translate3d(-13%, 0%, 0) rotateY(-5deg)',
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
        body: 'All sulfur groups are *ultimately oxidized* in the [[red|**liver**]] to [[gold|__sulfate (SO4)__]] before entering renal circulation.',
        camera: 'scale(1.18) translate3d(11%, 9%, 0) rotateY(4deg)',
      },
      {
        title: 'Renal Filtration (~1 g/day Total)',
        body: 'Kidneys clear oxidized sulfate into urine, averaging [[gold|**~1.0 g/day**]] of *total urinary sulfur* across __three diagnostic categories__.',
        camera: 'scale(1.18) translate3d(-11%, 9%, 0) rotateY(-4deg)',
      },
      {
        title: '80% / 10% / 10% Three-Fraction Split',
        body: '[[gold|**80% Inorganic sulfates**]] (~0.8 g), [[blue|**10% Ethereal / Organic sulfates**]] (~0.1 g), and [[purple|**10% Neutral unoxidized sulfur**]] (~0.1 g).',
        camera: 'scale(1.12) translate3d(0%, -9%, 0)',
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
        body: 'Three diagnostic urine tubes represent the [[gold|**~1 g/day**]] excreted sulfur fractions. *Click anywhere* to run each reagent test __sequentially__.',
        camera: 'scale(1.02) translate3d(0%, 0%, 0)',
      },
      {
        title: 'Inorganic (80%): Direct BaCl2 White Precipitate',
        body: '*Proportional to protein intake*. Treating urine directly with [[blue|**Barium Chloride (BaCl2)**]] yields an immediate [[gold|__white BaSO4 precipitate__]].',
        camera: 'scale(1.24) translate3d(14%, 0%, 0) rotateY(5deg)',
      },
      {
        title: 'Ethereal (10%): Boil with HCl + BaCl2',
        body: 'From *tryptophan -> phenol/indoxyl* by gut bacteria (rises in [[red|**intestinal stasis**]]). No direct ppt; must [[blue|__boil with HCl first__]], then add **BaCl2**.',
        camera: 'scale(1.24) translate3d(0%, 0%, 0)',
      },
      {
        title: 'Neutral (10%): Jaundice & Amino Aciduria Spike',
        body: 'Amino acids, thiocyanates & urochrome (*does NOT vary with diet*). Elevated in [[red|**obstructive jaundice**]] ([[gold|__taurocholic acid__]]) & [[purple|**amino acidurias**]].',
        camera: 'scale(1.24) translate3d(-14%, 0%, 0) rotateY(-5deg)',
      },
    ],
  },
  {
    id: 'synthesis-theater',
    actLabel: 'ACT 10 / BIOCHEMICAL SYNTHESIS',
    kicker: 'SEMINAR SUMMARY & ELEMENT 16 ARCHIVE',
    title: 'The Sulfur Homeostatic Loop',
    subtitle:
      'Complete metabolic circuit from Cysteine & Methionine intake to 1 g/day renal excretion — presented by Ujjwal V.V., Roll No. 26025, First Year MBBS.',
    videoCueId: 'bio-overview',
    beats: [
      {
        title: 'Intake & Structural Architecture',
        body: 'Organic [[green|**Cysteine & Methionine**]] (*~1% protein wt*) forge covalent [[gold|**-S-S- bridges**]] ([[blue|__Insulin, IgG__]]), *keratin*, and *chondroitin sulfates*.',
        camera: 'scale(1.1) translate3d(4%, 4%, 0)',
      },
      {
        title: 'Catalysis, Co-Enzymes & PAPS Detox',
        body: '[[blue|**-SH active sites**]], [[green|**Glutathione**]], *B-vitamin co-enzymes* (Thiamine, Biotin, CoA, Lipoic acid), **SAM**, and [[gold|__PAPS__]] power metabolism & detox.',
        camera: 'scale(1.12) translate3d(0%, -4%, 0)',
      },
      {
        title: 'Renal Clearance & Clinical Diagnostics',
        body: 'Hepatic oxidation outputs [[gold|**~1 g/day urinary sulfur**]] ([[gold|__80% inorganic__]], [[blue|__10% ethereal__]], [[purple|__10% neutral__]])—presented by *Ujjwal V.V. (26025)*.',
        camera: 'scale(1.03) translate3d(0%, 0%, 0)',
      },
    ],
  },
];
