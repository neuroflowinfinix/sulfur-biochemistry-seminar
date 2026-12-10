import { SCENES } from './scenes.js';
import { CHLORIDE_SCENES } from './chlorideScenes.js';

export const SEMINARS = [
  {
    number: 1,
    id: 'neuroflowinfinix',
    name: 'neuroflowinfinix',
    topic: 'Sulfur: Biochemical Functions',
    description:
      '4-slide, 5-minute seminar strictly covering disulfide bridges (-S-S-), keratin & chondroitin sulfates, -SH catalysis & GSH, co-enzymes & SAM, and PAPS.',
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
    topic: 'Chloride (Cl-) Metabolism: Sources, Transport & Clinical Pathology',
    description:
      '5-slide seminar covering NaCl sources & conservation, CFTR & coupled reabsorption, Plasma vs. CSF Gibbs-Donnan balance, Chloride shift & gastric HCl, and hyper/hypochloremia.',
    presenter: 'Jayesh Patil',
    rollNo: '26064',
    course: 'First Year MBBS (Biochemistry)',
    password: 'jay111',
    scenes: CHLORIDE_SCENES,
  },
];
