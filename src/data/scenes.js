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
    actIndex: 3,
  },
  {
    id: 'thiol-catalyst',
    label: '05. -SH Sulfhydryl Active Bio-Catalyst',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 79,
    duration: '1:19 - 1:34',
    actIndex: 7,
  },
  {
    id: 'systemic-tissues',
    label: '06. Systemic Tissue & Matrix Integration',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 94,
    duration: '1:34 - 1:49',
    actIndex: 5,
  },
  {
    id: 'paps-pathway',
    label: '07. PAPS & Hepatic Sulfoconjugation',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 109,
    duration: '1:49 - 2:09',
    actIndex: 11,
  },
  {
    id: 'urinary-output',
    label: '08. 1.0 g/day Urinary Sulfate Excretion (80/10/10)',
    src: '/media/sulfur_biochem_reel.mp4',
    startTime: 129,
    duration: '2:09 - 2:37',
    actIndex: 12,
  },
];

export const SCENES = [
  {
    id: 'element-16',
    actLabel: 'SLIDE 01 / ELEMENTAL IDENTITY',
    kicker: 'ATOMIC NO. 16 | SYMBOL S | FIRST YEAR MBBS BIOCHEMISTRY',
    title: 'Sulfur: The Biochemical Anchor of Life',
    subtitle:
      'Presented by Ujjwal V.V. (Roll No. 26025). An essential macro-mineral representing roughly 1% of body protein weight, driving structure, catalysis, and detoxification.',
    videoCueId: 'crystal-intro',
    beats: [
      {
        title: 'Element 16 Atomic Profile',
        body: '[[gold|**Atomic No. 16**]] ([[blue|*2-8-6 valence shell*]]): __crystalline yellow sulfur__ anchors biological architecture rather than floating as free salts.',
        camera: 'scale(1.02) translate3d(2%, 0%, 0)',
      },
      {
        title: '1% Body Protein Benchmark',
        body: 'Human body proteins contain approximately [[gold|**1% sulfur by weight**]]—delivered *exclusively* through [[green|__organic sulfur amino acids__]].',
        camera: 'scale(1.04) translate3d(-2%, -1%, 0)',
      },
      {
        title: 'Four Core Biochemical Pillars',
        body: '[[blue|**-S-S- polypeptide bridges**]], [[gold|*cartilage & keratin matrices*]], [[purple|**-SH enzymes & PAPS detox**]], and [[green|__1 g/day urinary sulfate__]].',
        camera: 'scale(1.01) translate3d(0%, 0%, 0)',
      },
    ],
  },
  {
    id: 'organic-sources',
    actLabel: 'SLIDE 02 / BIOAVAILABLE SOURCES',
    kicker: 'INTESTINAL ASSIMILATION OF SULFUR AMINO ACIDS',
    title: 'Organic Amino Acids: Cysteine & Methionine',
    subtitle:
      'Dietary proteins supply utilizable sulfur strictly through Cysteine and Methionine absorbed into the hepatic portal circulation.',
    videoCueId: 'amino-sources',
    beats: [
      {
        title: 'Protease Release of Cysteine & Methionine',
        body: 'Digested dietary proteins release [[gold|**L-Cysteine**]] (*HS-CH2-AA*) and [[blue|**L-Methionine**]] (*CH3-S-(CH2)2-AA*)—our __only bioavailable sulfur inputs__.',
        camera: 'scale(1.03) translate3d(2%, 1%, 0)',
      },
      {
        title: 'Portal Vein Delivery to Tissues & Liver',
        body: 'Absorbed [[green|**Cysteine & Methionine**]] enter *portal blood* via active transport to fuel [[blue|__protein synthesis, co-enzymes & PAPS__]].',
        camera: 'scale(1.03) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'inorganic-exclusion',
    actLabel: 'SLIDE 03 / INORGANIC EXCLUSION',
    kicker: 'DIETARY INORGANIC SALTS VS HUMAN METABOLISM',
    title: 'Inorganic Sulfates Are NOT Utilized',
    subtitle:
      'Inorganic sulfates of Sodium, Potassium, and Magnesium present in food cannot be assimilated into human biochemical pathways.',
    videoCueId: 'amino-sources',
    beats: [
      {
        title: 'Dietary Inorganic Sulfates (Na+, K+, Mg++)',
        body: 'Food naturally contains inorganic [[red|**Na2SO4, K2SO4, and MgSO4**]] salts alongside *organic protein sulfur*.',
        camera: 'scale(1.03) translate3d(2%, 0%, 0)',
      },
      {
        title: 'Cellular Barrier: Zero Assimilation',
        body: 'Unlike plants & microbes, humans [[red|**CANNOT utilize inorganic sulfates**]] to synthesize [[gold|__Cysteine, Methionine, or body proteins__]].',
        camera: 'scale(1.02) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'disulfide-insulin',
    actLabel: 'SLIDE 04 / COVALENT ARCHITECTURE',
    kicker: 'OXIDATIVE -S-S- CROSS-LINKING IN HORMONES',
    title: 'Disulfide Bridges (-S-S-) & Human Insulin',
    subtitle:
      'Oxidized cysteine thiol pairs forge covalent -S-S- cross-links that fold and lock active peptide hormones.',
    videoCueId: 'disulfide-bridges',
    beats: [
      {
        title: 'Cysteine-to-Cysteine Covalent Snap',
        body: 'Adjacent [[gold|**-SH thiol pairs**]] oxidize (*2 R-SH + [O] -> R-S-S-R + H2O*) into a __rigid covalent disulfide bridge__.',
        camera: 'scale(1.03) translate3d(0%, 2%, 0)',
      },
      {
        title: 'Human Insulin (51 Amino Acids)',
        body: 'Connects the [[blue|**21-aa A-chain**]] and [[green|**30-aa B-chain**]] via *two inter-chain (A7-B7, A20-B19)* and [[gold|__one intra-chain (A6-A11) -S-S- bond__]].',
        camera: 'scale(1.03) translate3d(0%, -2%, 0)',
      },
    ],
  },
  {
    id: 'immunoglobulin-igg',
    actLabel: 'SLIDE 05 / IMMUNE ARCHITECTURE',
    kicker: 'ANTIBODY QUATERNARY STABILIZATION',
    title: 'Immunoglobulins (IgG) Disulfide Frame',
    subtitle:
      'Heavy and light polypeptide chains of antibodies rely on disulfide rivets to preserve their Y-shaped antigen-binding geometry.',
    videoCueId: 'disulfide-bridges',
    beats: [
      {
        title: 'Heavy & Light Polypeptide Chains',
        body: 'Each [[purple|**Immunoglobulin (IgG)**]] comprises *two Heavy chains (Fc + Fab)* and [[blue|__two Light chains__]] forming twin antigen pockets.',
        camera: 'scale(1.03) translate3d(2%, 0%, 0)',
      },
      {
        title: 'Hinge & Inter-Chain -S-S- Rivets',
        body: 'Covalent [[gold|**-S-S- disulfide bridges**]] lock Heavy-Heavy hinge arms and Heavy-Light chains—preventing *unfolding under physiological stress*.',
        camera: 'scale(1.02) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'chondroitin-cartilage',
    actLabel: 'SLIDE 06 / CONNECTIVE MATRIX',
    kicker: 'SULFATED GLYCOSAMINOGLYCANS IN SKELETAL TISSUES',
    title: 'Chondroitin Sulfates: Cartilage & Bone',
    subtitle:
      'Negatively charged sulfate esters on glycosaminoglycans hydrate articular cartilage to withstand mechanical joint compression.',
    videoCueId: 'systemic-tissues',
    beats: [
      {
        title: 'Articular Cartilage & Bone Cushion',
        body: '[[blue|**Chondroitin-4/6-sulfates**]] form the hydrated extracellular matrix cushioning [[green|__articular cartilage and bone__]].',
        camera: 'scale(1.03) translate3d(2%, 0%, 0)',
      },
      {
        title: 'SO4(2-) Hydration & Shock Absorption',
        body: 'Dense [[gold|**negatively charged SO4 groups**]] (*donated exclusively by PAPS*) trap *H2O shells* for __elastic weight-bearing resilience__.',
        camera: 'scale(1.02) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'keratin-fibers',
    actLabel: 'SLIDE 07 / EPIDERMAL STRENGTH',
    kicker: 'CYSTEINE-RICH ALPHA-KERATIN ARCHITECTURE',
    title: 'Sulfur-Rich Keratin: Hair & Nails',
    subtitle:
      'High cysteine density cross-links alpha-keratin helices into rigid epidermal fibers in hair and nails.',
    videoCueId: 'systemic-tissues',
    beats: [
      {
        title: 'Cysteine-Rich Alpha-Keratin Coils',
        body: '[[gold|**Keratin**]] in [[gold|__hair shafts and nail plates__]] is exceptionally rich in *sulfur-containing cysteine residues*.',
        camera: 'scale(1.03) translate3d(0%, 1%, 0)',
      },
      {
        title: 'Dense -S-S- Rungs Build Macro Rigidity',
        body: 'Abundant covalent [[blue|**-S-S- cross-links**]] lock adjacent keratin helices together—producing __high tensile strength and insolubility__.',
        camera: 'scale(1.02) translate3d(0%, -1%, 0)',
      },
    ],
  },
  {
    id: 'thiol-active-sites',
    actLabel: 'SLIDE 08 / ENZYMATIC CATALYSIS',
    kicker: 'SULFHYDRYL (-SH) ACTIVE SITES & INHIBITION',
    title: '-SH Groups at Enzyme Active Sites',
    subtitle:
      'Many metabolic enzymes and functional peptides require an unblocked sulfhydryl (-SH) group at their catalytic pocket.',
    videoCueId: 'thiol-catalyst',
    beats: [
      {
        title: 'Nucleophilic -SH Catalytic Pocket',
        body: 'Critical enzymes rely on free [[gold|**-SH sulfhydryl groups**]] directly at the *active site* to [[blue|__bind and transform substrates__]].',
        camera: 'scale(1.03) translate3d(2%, 0%, 0)',
      },
      {
        title: 'Heavy-Metal & Oxidative Inhibition',
        body: '[[red|**Heavy metals (Hg++, Pb++)**]] or oxidation bind and block [[gold|*-SH pockets*]], immediately __halting catalytic enzyme velocity__.',
        camera: 'scale(1.02) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'glutathione-redox',
    actLabel: 'SLIDE 09 / CELLULAR REDOX SHIELD',
    kicker: 'GLUTATHIONE (GSH) & THIOL-DISULFIDE CYCLING',
    title: 'Glutathione (GSH) Antioxidant System',
    subtitle:
      'The tripeptide Glu-Cys(-SH)-Gly neutralizes reactive peroxides and cycles reversibly between GSH and GSSG.',
    videoCueId: 'thiol-catalyst',
    beats: [
      {
        title: 'Glutathione (GSH) Peroxide Neutralization',
        body: '[[green|**Glutathione (Glu-Cys(-SH)-Gly)**]] uses its [[gold|*-SH thiol*]] to detoxify peroxides: [[blue|__2 GSH + H2O2 -> GSSG + 2 H2O__]].',
        camera: 'scale(1.03) translate3d(2%, 0%, 0)',
      },
      {
        title: 'Reversible 2 GSH <=> GSSG Regeneration',
        body: '[[purple|**Glutathione Reductase (NADPH)**]] reduces *GSSG back to 2 GSH*—preserving cellular protein thiol integrity.',
        camera: 'scale(1.02) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'b-vitamin-cofactors',
    actLabel: 'SLIDE 10 / METABOLIC CO-ENZYMES',
    kicker: 'THIAMINE, BIOTIN, LIPOIC ACID & PANTOTHENIC ACID',
    title: 'Sulfur-Containing Co-Enzymes',
    subtitle:
      'Four essential B-complex and metabolic co-factors incorporate sulfur rings or reactive -SH / -S-S- groups.',
    videoCueId: 'thiol-catalyst',
    beats: [
      {
        title: 'Thiamine (B1) & Biotin (B7)',
        body: '[[blue|**Thiamine (TPP)**]] carries a *thiazole S-ring* for decarboxylation; [[green|**Biotin (B7)**]] carries a __thiophene S-ring__ for carboxylation.',
        camera: 'scale(1.03) translate3d(0%, 2%, 0)',
      },
      {
        title: 'Lipoic Acid & CoA-SH (Pantothenic Acid)',
        body: '[[purple|**Lipoic acid**]] swings a *dithiolane -S-S- arm*, while [[gold|**Pantothenic acid -> CoA-SH**]] forms __high-energy acyl~S-CoA thioesters__.',
        camera: 'scale(1.03) translate3d(0%, -2%, 0)',
      },
    ],
  },
  {
    id: 'sam-transmethylation',
    actLabel: 'SLIDE 11 / TRANSMETHYLATION',
    kicker: 'S-ADENOSYL METHIONINE (SAM) CYCLE',
    title: 'SAM: The Universal Methyl Donor',
    subtitle:
      'Activated from L-Methionine and ATP, SAM carries a high-energy sulfonium methyl (-CH3) group for cellular biosynthesis.',
    videoCueId: 'thiol-catalyst',
    beats: [
      {
        title: 'MAT Activation: Methionine + ATP -> SAM',
        body: '[[gold|**L-Methionine + ATP**]] combine via *Methionine Adenosyltransferase* to form [[blue|__SAM (-S+-CH3)__]].',
        camera: 'scale(1.03) translate3d(2%, 0%, 0)',
      },
      {
        title: 'Cellular Transmethylation Targets',
        body: 'SAM fires reactive [[green|**-CH3 methyl groups**]] into *DNA methylation, Epinephrine, Creatine & Phosphatidylcholine* synthesis.',
        camera: 'scale(1.02) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'paps-detox',
    actLabel: 'SLIDE 12 / HEPATIC DETOXIFICATION',
    kicker: 'PHOSPHOADENOSINE PHOSPHOSULFATE (PAPS)',
    title: 'PAPS: The Sole Active Sulfate Donor',
    subtitle:
      'Introducing sulfate into glycosaminoglycans or detoxifying phenols/indoles depends exclusively on hepatic PAPS.',
    videoCueId: 'paps-pathway',
    beats: [
      {
        title: 'Gut Phenols, Indoles & GAG Precursors',
        body: 'Intestinal bacteria produce [[red|**phenols & indoles**]] from tryptophan, entering the liver alongside [[blue|__GAG matrix precursors__]].',
        camera: 'scale(1.03) translate3d(2%, 0%, 0)',
      },
      {
        title: 'PAPS Monopoly (ATP -> APS -> PAPS)',
        body: 'If sulfate is introduced into *GAGs* or *phenols for detoxification*, it can [[gold|**ONLY**]] be donated by [[gold|__PAPS__]].',
        camera: 'scale(1.04) translate3d(0%, 0%, 0)',
      },
      {
        title: 'Indoxyl Sulfate Safe Renal Clearance',
        body: 'Sulfoconjugation transforms toxic indole into water-soluble [[green|**Indoxyl Sulfate**]], safely excreted in *urine*.',
        camera: 'scale(1.03) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'hepatic-renal-excretion',
    actLabel: 'SLIDE 13 / METABOLIC EXCRETION',
    kicker: 'HEPATIC OXIDATION TO URINARY SULFATE (SO4)',
    title: 'Total Urinary Excretion: ~1.0 g/day',
    subtitle:
      'All sulfur groups are oxidized in the liver to sulfate (SO4) and excreted in urine across an 80% / 10% / 10% distribution.',
    videoCueId: 'urinary-output',
    beats: [
      {
        title: 'Hepatic Oxidation & Renal Output (~1 g/day)',
        body: 'The [[red|**liver**]] oxidizes sulfur groups to [[gold|**SO4**]], cleared by the [[blue|*kidneys*]] at __~1.0 gram of sulfur per day__.',
        camera: 'scale(1.03) translate3d(0%, 2%, 0)',
      },
      {
        title: '80% Inorganic / 10% Ethereal / 10% Neutral',
        body: '[[gold|**80% Inorganic (~0.8 g)**]], [[blue|**10% Ethereal/Organic (~0.1 g)**]], and [[purple|**10% Neutral unoxidized (~0.1 g)**]].',
        camera: 'scale(1.03) translate3d(0%, -2%, 0)',
      },
    ],
  },
  {
    id: 'diagnostic-lab',
    actLabel: 'SLIDE 14 / CLINICAL DIAGNOSTICS',
    kicker: 'BaCl2 PRECIPITATION, HCl BOILING & CLINICAL MARKERS',
    title: 'Urinary Sulfur Fractionation Lab',
    subtitle:
      'Click sequentially to precipitate inorganic sulfates, hydrolyze ethereal sulfates with HCl, and reveal neutral sulfur clinical spikes.',
    videoCueId: 'urinary-output',
    beats: [
      {
        title: 'Three Urinary Fractions Ready for Assay',
        body: 'Three urine aliquots represent the [[gold|**~1 g/day**]] total excretion. *Click anywhere* to add diagnostic reagents __one by one__.',
        camera: 'scale(1.0) translate3d(0%, 0%, 0)',
      },
      {
        title: 'Inorganic (80%): Direct BaCl2 White Ppt',
        body: '*Proportional to protein intake*. Direct [[blue|**BaCl2**]] immediately yields a [[gold|__white BaSO4 precipitate__]].',
        camera: 'scale(1.04) translate3d(2%, 0%, 0)',
      },
      {
        title: 'Ethereal (10%): Boil with HCl + BaCl2',
        body: 'Gut putrefaction (*tryptophan -> phenol/indoxyl*); rises in [[red|**intestinal stasis**]]. Must [[blue|__boil with HCl first__]], then add **BaCl2**.',
        camera: 'scale(1.04) translate3d(0%, 0%, 0)',
      },
      {
        title: 'Neutral (10%): Jaundice & Amino Aciduria',
        body: '*Diet-independent* (*amino acids, SCN-, urochrome*). Spikes in [[red|**obstructive jaundice**]] ([[gold|__taurocholic acid__]]) & [[purple|**amino acidurias**]].',
        camera: 'scale(1.04) translate3d(-2%, 0%, 0)',
      },
    ],
  },
  {
    id: 'synthesis-theater',
    actLabel: 'SLIDE 15 / SEMINAR SYNTHESIS',
    kicker: 'INTEGRATED ELEMENT 16 CIRCUIT & ARCHIVE REEL',
    title: 'The Sulfur Homeostatic Loop',
    subtitle:
      'Complete metabolic circuit from Cysteine & Methionine intake to 1 g/day urinary clearance — presented by Ujjwal V.V. (Roll No. 26025).',
    videoCueId: 'bio-overview',
    beats: [
      {
        title: 'Organic Intake & Covalent Structure',
        body: '[[green|**Cysteine & Methionine**]] (*~1% protein wt*) build [[gold|**-S-S- bridges**]] ([[blue|__Insulin, IgG__]]), *keratin*, and *chondroitin sulfates*.',
        camera: 'scale(1.02) translate3d(0%, 1%, 0)',
      },
      {
        title: 'Catalysis, Co-Enzymes & PAPS Detox',
        body: '[[blue|**-SH active sites**]], [[green|**GSH**]], *B1/B7/Lipoic/CoA*, **SAM**, and [[gold|__PAPS__]] power metabolism & liver detoxification.',
        camera: 'scale(1.02) translate3d(0%, -1%, 0)',
      },
      {
        title: '1 g/day Renal Output & Video Archive',
        body: 'Hepatic oxidation outputs [[gold|**~1 g/day urinary S**]] ([[gold|__80% inorganic__]], [[blue|__10% ethereal__]], [[purple|__10% neutral__]])—*Ujjwal V.V. (26025)*.',
        camera: 'scale(1.01) translate3d(0%, 0%, 0)',
      },
    ],
  },
];
