export const CHLORIDE_SCENES = [
  {
    id: 'chloride-sources-balance',
    actLabel: 'SLIDE 01 / SOURCES & HOMEOSTASIS',
    kicker: 'EXTRACELLULAR ELECTROLYTE | PARALLEL Na⁺ BALANCE | RENAL THRESHOLD',
    title: 'Chloride Sources, Daily Balance & Conservation',
    subtitle:
      'Presented by Jayesh Patil (Roll No. 26064). Cl⁻ tracks Sodium (Na⁺) intake and output to preserve fluid homeostasis, osmotic pressure, and acid-base balance.',
    beats: [
      {
        title: 'Essential Extracellular Anion (Parallel to Na⁺)',
        body: '[[blue|**Chloride (Cl⁻)**]] runs in strict parallel with [[gold|**Sodium (Na⁺)**]]—jointly maintaining *fluid homeostasis*, __osmotic pressure__, and *acid-base balance*.',
        camera: 'scale(1)',
      },
      {
        title: 'Dietary Intake (5–10 g/day) & Renal Output (5–8 g/day)',
        body: 'Ingested primarily as [[gold|**NaCl (5–10 g/day)**]] (*elevated in processed foods*). Kidneys excrete [[blue|**5–8 g/day**]] above the __~110 mEq/L renal threshold__.',
        camera: 'scale(1)',
      },
      {
        title: 'Zero-Excretion Conservation on Na⁺-Free Diet',
        body: 'Physiological [[green|**electrolyte conservation**]] is so tight that on a strictly *sodium-free diet*, urine contains [[red|__absolutely zero Na⁺ and zero Cl⁻__]].',
        camera: 'scale(1)',
      },
    ],
  },
  {
    id: 'chloride-transport-cftr',
    actLabel: 'SLIDE 02 / MEMBRANE TRANSPORT',
    kicker: 'PASSIVE ION CHANNELS | CFTR MUTATION | RENAL & INTESTINAL UPTAKE',
    title: 'Absorption, CFTR Channel & Coupled Reabsorption',
    subtitle:
      'Protein-carrier pores transport Cl⁻ across lipid bilayers; CFTR point mutations cause cystic fibrosis, while Na⁺-Cl⁻ coupling drives water reabsorption.',
    beats: [
      {
        title: 'Gated Selective Ion Channels (Protein-Dependent)',
        body: '[[blue|**Passive Cl⁻ channels**]] form *gated, selective protein pores* across the lipid bilayer—transporting Cl⁻ down its gradient (*not via lipid solubility*).',
        camera: 'scale(1)',
      },
      {
        title: 'CFTR Channel Defect & Cystic Fibrosis',
        body: 'A [[red|**point mutation in CFTR**]] blocks Cl⁻ efflux; water shifts out of *lungs and pancreas*, producing [[red|__abnormally thick, fatal mucus__]].',
        camera: 'scale(1)',
      },
      {
        title: 'Proximal Tubular Water Coupling & ORS',
        body: 'Kidneys reabsorb [[green|**Cl⁻ alongside Na⁺**]] in proximal tubules, forcing *obligatory H₂O reabsorption*; intestines use this in [[blue|__oral rehydration fluid (ORS)__]].',
        camera: 'scale(1)',
      },
    ],
  },
  {
    id: 'chloride-donnan-values',
    actLabel: 'SLIDE 03 / NORMAL VALUES & DONNAN',
    kicker: 'PLASMA (96–106 mEq/L) | CSF (~125 mEq/L) | GIBBS-DONNAN EQUILIBRIUM',
    title: 'Normal Fluid Levels & Gibbs-Donnan Equilibrium',
    subtitle:
      'Cerebrospinal fluid holds the highest chloride concentration in the body (~125 mEq/L) due to lower non-diffusible protein anions across the membrane.',
    beats: [
      {
        title: 'Blood Plasma vs. Cerebrospinal Fluid (CSF)',
        body: 'Normal [[red|**Blood Plasma Cl⁻**]] is *96 – 106 mEq/L*, whereas [[blue|**CSF Cl⁻**]] reaches __~125 mEq/L__—higher than *any other body fluid*.',
        camera: 'scale(1)',
      },
      {
        title: 'Non-Diffusible Protein Anion Asymmetry',
        body: 'Plasma contains abundant [[gold|**non-diffusible protein anions (Pr⁻)**]], while CSF has *dramatically lower protein concentration* across the barrier.',
        camera: 'scale(1)',
      },
      {
        title: 'Gibbs-Donnan Electrical Neutrality Compensation',
        body: 'To maintain [[green|**strict electrical neutrality**]], diffusible [[blue|**Cl⁻ ions**]] accumulate in CSF—raising CSF Cl⁻ to __~125 mEq/L__.',
        camera: 'scale(1)',
      },
    ],
  },
  {
    id: 'chloride-physiological-functions',
    actLabel: 'SLIDE 04 / PHYSIOLOGICAL FUNCTIONS',
    kicker: 'HAMBURGER CHLORIDE SHIFT | GASTRIC PARIETAL HCl (pH 0.8)',
    title: 'Chloride Shift & Gastric HCl Secretion',
    subtitle:
      'Cl⁻ swaps with HCO₃⁻ in erythrocytes to buffer CO₂ transport and enters gastric parietal cells to generate concentrated hydrochloric acid at pH 0.8.',
    beats: [
      {
        title: 'Chloride Shift (Hamburger Effect) in Tissues',
        body: 'Tissue *CO₂* forms [[blue|**H₂CO₃**]] (*Carbonic Anhydrase*) → *H⁺ + HCO₃⁻*. As [[red|**HCO₃⁻ exits RBCs**]], [[blue|**Cl⁻ enters**]] to preserve __electrical neutrality__.',
        camera: 'scale(1)',
      },
      {
        title: 'Venous RBC Swelling & Pulmonary Reversal',
        body: 'High intracellular [[blue|**Cl⁻**]] draws water so *venous RBCs slightly bulge*; in the [[green|**lungs**]], as CO₂ is expelled, the shift __completely reverses__.',
        camera: 'scale(1)',
      },
      {
        title: 'Gastric Parietal Cell HCl Secretion (pH 0.8)',
        body: 'Parietal cells absorb [[purple|**HCO₃⁻ into blood**]] in exchange for [[blue|**Cl⁻**]], while apical *H⁺/K⁺ ATPase* + Cl⁻ form [[gold|__gastric HCl at pH 0.8__]].',
        camera: 'scale(1)',
      },
    ],
  },
  {
    id: 'chloride-clinical-pathology',
    actLabel: 'SLIDE 05 / CLINICAL PATHOLOGY',
    kicker: 'HYPERCHLOREMIA | HYPOCHLOREMIA | URINE Cl⁻ DIAGNOSTICS',
    title: 'Clinical Disorders & Urine Chloride Diagnostics',
    subtitle:
      'Pathological shifts above 106 mEq/L or below 96 mEq/L reflect acid-base and endocrine disorders, differentiated in metabolic alkalosis by urine Cl⁻.',
    beats: [
      {
        title: 'Hyperchloremia (> 106 mEq/L)',
        body: 'Elevated Cl⁻ arises from [[red|**Dehydration**]], [[gold|**Cushing syndrome**]] (*mineralocorticoids*), [[blue|**Severe diarrhea**]] (*HCO₃⁻ loss*), and *Renal tubular acidosis*.',
        camera: 'scale(1)',
      },
      {
        title: 'Hypochloremia (< 96 mEq/L)',
        body: 'Depleted Cl⁻ arises from [[purple|**Excessive vomiting**]] (*HCl loss → hypochloremic alkalosis*), [[blue|**Excessive sweating**]], and *Addison disease* (*low aldosterone*).',
        camera: 'scale(1)',
      },
      {
        title: 'Urine Cl⁻ Marker in Metabolic Alkalosis',
        body: 'Urine Cl⁻ separates etiology: [[green|**< 10 mmol/L = Chloride Responsive**]] (*prolonged vomiting*) vs. [[red|**> 10 mmol/L = Chloride Resistant**]].',
        camera: 'scale(1)',
      },
    ],
  },
];
