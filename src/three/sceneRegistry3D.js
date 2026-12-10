import { SULFUR_3D_BUILDERS } from './builders/sulfurScenes3D.js';
import { CHLORIDE_3D_BUILDERS } from './builders/chlorideScenes3D.js';
import { COBALT_MO_3D_BUILDERS } from './builders/cobaltMoScenes3D.js';
import { MANGANESE_3D_BUILDERS } from './builders/manganeseScenes3D.js';

export const SCENE_3D_REGISTRY = {
  ...SULFUR_3D_BUILDERS,
  ...CHLORIDE_3D_BUILDERS,
  ...COBALT_MO_3D_BUILDERS,
  ...MANGANESE_3D_BUILDERS,
};
