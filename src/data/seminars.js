import { SCENES } from './scenes.js';
import { CHLORIDE_SCENES } from './chlorideScenes.js';
import { COBALT_MOLYBDENUM_SCENES } from './cobaltMolybdenumScenes.js';
import { MANGANESE_SCENES } from './manganeseScenes.js';

export const SEMINARS = [
  {
    number: 1,
    id: 'neuroflowinfinix',
    name: 'neuroflowinfinix',
    displayName: 'Neuroflowinfinix',
    theme: 'sulfur',
    accent: '#b45309',
    topic: 'Sulfur: Biochemical Functions',
    description:
      '4-slide seminar covering disulfide bridges (-S-S-), keratin & chondroitin sulfates, -SH catalysis & GSH, co-enzymes & SAM, and PAPS.',
    presenter: 'Ujjwal V.V.',
    rollNo: '26025',
    course: 'First Year MBBS (Biochemistry)',
    password: 'sat0001',
    scenes: SCENES,
  },
  {
    number: 2,
    id: 'chloride-metabolism',
    name: 'chloride metabolism',
    displayName: 'Chloride Metabolism',
    theme: 'chloride',
    accent: '#0369a1',
    topic: 'Chloride (Cl⁻) Metabolism: Sources, Transport & Clinical Pathology',
    description:
      '5-slide seminar covering NaCl sources & conservation, CFTR & coupled reabsorption, Plasma vs. CSF Gibbs-Donnan balance, Chloride shift & gastric HCl, and hyper/hypochloremia.',
    presenter: 'Jayesh Patil',
    rollNo: '26064',
    course: 'First Year MBBS (Biochemistry)',
    password: 'jay111',
    scenes: CHLORIDE_SCENES,
  },
  {
    number: 3,
    id: 'cobalt-and-molybdenum',
    name: 'cobalt and molybdenum',
    displayName: 'Cobalt & Molybdenum',
    theme: 'cobalt',
    accent: '#1d4ed8',
    topic: 'Cobalt & Molybdenum: Trace Elements, B12 Corrin & Clinical Pathology',
    description:
      '5-slide seminar covering microminerals (< 100 mg/day), molybdoprotein & xanthine oxidase, molybdenosis & Cu/Cys therapy, Vitamin B12 Corrin ring, and Mo vs. Co matrix.',
    presenter: 'Alok Yadav',
    rollNo: '26098',
    course: 'First Year MBBS (Biochemistry)',
    password: 'guitar333',
    scenes: COBALT_MOLYBDENUM_SCENES,
  },
  {
    number: 4,
    id: 'biochemical-functions-of-manganese',
    name: 'biochemical functions of manganese',
    displayName: 'Biochemical Functions of Manganese',
    theme: 'manganese',
    accent: '#7e22ce',
    topic: 'Manganese (Mn): Enzymatic Cofactors, Mn-SOD & Biosynthesis',
    description:
      '4-slide seminar covering Mn enzyme cofactors (hexokinase, IDH, SDH, arginase), glycosyltransferases & RNA polymerase, mitochondrial Mn-SOD & anti-peroxidation, and hemoglobin & cholesterol synthesis.',
    presenter: 'Om Thule',
    rollNo: '26091',
    course: 'First Year MBBS (Biochemistry)',
    password: 'om999',
    scenes: MANGANESE_SCENES,
  },
];
