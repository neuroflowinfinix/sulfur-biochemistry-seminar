export const SCENES = [
  {
    id: 'structural-architecture',
    actLabel: 'SLIDE 01 / STRUCTURAL ARCHITECTURE',
    kicker: 'DISULFIDE BRIDGES (-S-S-), KERATIN & CHONDROITIN SULFATES',
    title: 'Structural Cross-Linking & Connective Matrices',
    subtitle:
      'Presented by Ujjwal V.V. (Roll No. 26025). Sulfur builds covalent -S-S- protein stability in Insulin, IgG, and Keratin, and hydrates cartilage via sulfated GAGs.',
    beats: [
      {
        title: 'Disulfide Bridges (-S-S-) in Insulin & IgG',
        body: 'Oxidized [[gold|**-SH thiol pairs**]] (*2 R-SH -> R-S-S-R*) lock [[blue|**Insulin (51 aa)**]] (*A6-A11, A7-B7, A20-B19*) and [[purple|__IgG Heavy/Light hinge chains__]].',
        camera: 'scale(1.02) translate3d(1%, 1%, 0)',
      },
      {
        title: 'Cysteine-Rich Alpha-Keratin (Hair & Nails)',
        body: '[[gold|**Alpha-Keratin**]] in *hair cortex (~14% Cys)* and *nail plates* forms dense [[blue|**-S-S- covalent rungs**]]—yielding __high tensile strength & insolubility__.',
        camera: 'scale(1.03) translate3d(0%, 0%, 0)',
      },
      {
        title: 'Chondroitin Sulfates (Cartilage & Bone)',
        body: 'Negatively charged [[gold|**SO4(2-) groups**]] on [[green|**Chondroitin-4/6-sulfate**]] trap *H2O hydration shells* for __elastic weight-bearing shock absorption__.',
        camera: 'scale(1.02) translate3d(-1%, -1%, 0)',
      },
    ],
  },
  {
    id: 'catalysis-redox',
    actLabel: 'SLIDE 02 / ENZYMATIC CATALYSIS & REDOX',
    kicker: 'SULFHYDRYL (-SH) ACTIVE SITES & GLUTATHIONE (GSH)',
    title: 'Sulfhydryl Catalysis & Cellular Redox Shield',
    subtitle:
      'Unblocked -SH groups drive enzyme catalysis and glutathione peroxide detoxification, while heavy metals halt catalysis via mercaptide formation.',
    beats: [
      {
        title: 'Nucleophilic -SH Enzyme Active Sites',
        body: 'Critical metabolic enzymes require free [[gold|**-SH sulfhydryl groups**]] inside the *catalytic pocket* to [[green|__bind substrates at 100% velocity__]].',
        camera: 'scale(1.02) translate3d(1%, 1%, 0)',
      },
      {
        title: 'Heavy-Metal & Oxidative Enzyme Inhibition',
        body: '[[red|**Hg++ and Pb++**]] or oxidation bind catalytic [[gold|*-SH pockets*]] into *mercaptides (-S-Hg-S-)*, immediately __blocking substrate turnover__.',
        camera: 'scale(1.03) translate3d(1%, -1%, 0)',
      },
      {
        title: 'Glutathione (GSH) Antioxidant Cycle',
        body: '[[green|**Glu-Cys(-SH)-Gly (GSH)**]] neutralizes peroxides (*2 GSH + H2O2 -> GSSG + 2 H2O*) and regenerates via [[purple|__Glutathione Reductase (NADPH)__]].',
        camera: 'scale(1.02) translate3d(-1%, -1%, 0)',
      },
    ],
  },
  {
    id: 'coenzymes-sam',
    actLabel: 'SLIDE 03 / CO-ENZYMES & METHYLATION',
    kicker: 'THIAMINE, BIOTIN, LIPOIC ACID, CoA-SH & SAM',
    title: 'Sulfur Co-Enzymes & Universal Transmethylation',
    subtitle:
      'Sulfur rings and reactive thiols drive decarboxylation, carboxylation, acyl group transfer, and SAM-dependent methyl biosynthesis.',
    beats: [
      {
        title: 'Thiamine (B1 / TPP) & Biotin (B7) S-Rings',
        body: '[[blue|**Thiamine (TPP)**]] carries a *thiazole S-ring* for pyruvate decarboxylation; [[green|**Biotin (B7)**]] carries a __thiophene S-ring__ for CO2 carboxylation.',
        camera: 'scale(1.02) translate3d(1%, 1%, 0)',
      },
      {
        title: 'Lipoic Acid & Pantothenic Acid (CoA-SH)',
        body: '[[purple|**Lipoic acid**]] swings a redox *dithiolane -S-S- arm* (*PDH/KGDH*), while [[gold|**CoA-SH**]] forms __high-energy acyl~S-CoA thioesters__.',
        camera: 'scale(1.03) translate3d(0%, 0%, 0)',
      },
      {
        title: 'SAM: Universal Methyl (-CH3) Donor',
        body: '[[gold|**L-Methionine + ATP -> SAM**]] (*MAT*) donates reactive [[green|**-CH3 groups**]] for *DNA methylation, Epinephrine, Creatine & Lecithin* synthesis.',
        camera: 'scale(1.02) translate3d(-1%, -1%, 0)',
      },
    ],
  },
  {
    id: 'paps-sulfoconjugation',
    actLabel: 'SLIDE 04 / ACTIVE SULFATE & DETOXIFICATION',
    kicker: 'PHOSPHOADENOSINE PHOSPHOSULFATE (PAPS) PATHWAY',
    title: 'PAPS: Sole Active Sulfate Donor & Detoxification',
    subtitle:
      'Every biological sulfate esterification—from cartilage GAGs and steroids to hepatic detoxification of phenols and indoles—depends exclusively on PAPS.',
    beats: [
      {
        title: 'Two-Step Sulfate Activation (ATP -> APS -> PAPS)',
        body: '[[gold|**ATP + SO4(2-)**]] converts via *ATP Sulfurylase* to *APS*, then *APS Kinase* forms [[gold|__PAPS — the sole active sulfate donor__]].',
        camera: 'scale(1.02) translate3d(1%, 1%, 0)',
      },
      {
        title: 'GAG Matrix & Steroid Hormone Sulfation',
        body: 'Sulfotransferases transfer [[blue|**SO4(2-) exclusively from PAPS**]] onto *Chondroitin / Heparan GAGs* and [[purple|__steroid hormone conjugates__]].',
        camera: 'scale(1.03) translate3d(0%, 0%, 0)',
      },
      {
        title: 'Hepatic Detoxification of Phenols & Indoles',
        body: 'Hepatic [[green|**PAPS sulfoconjugation**]] converts toxic gut *phenols & indoles* into hydrophilic [[green|__Indoxyl Sulfate__]] for safe renal clearance.',
        camera: 'scale(1.02) translate3d(-1%, -1%, 0)',
      },
    ],
  },
];
