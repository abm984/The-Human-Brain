import { scales, mtTuning, dissectionTour, illuminant, methodsMap } from './w_basics.js';
import { hrfSim, factorial, mvpa } from './w_methods.js';
import { pathIntegration, spatialCells, devCurves, rewired, popVector } from './w_space.js';
import { weber, numberNeurons, cochlea, vowel, intervals, rsa } from './w_sound.js';
import { gardenPath, whoDidWhat, sallyAnne, networks, designChecklist, convFilters, posner, bigMap } from './w_social.js';

/** id (as used in data/lectures) -> { title, caption, build(body, ctx) } */
export const WIDGETS = {
  'scales': scales, 'mt-tuning': mtTuning, 'dissection-tour': dissectionTour, 'illuminant': illuminant, 'methods-map': methodsMap,
  'hrf': hrfSim, 'factorial': factorial, 'mvpa': mvpa,
  'path-integration': pathIntegration, 'spatial-cells': spatialCells, 'dev-curves': devCurves, 'rewired': rewired, 'pop-vector': popVector,
  'weber': weber, 'number-neurons': numberNeurons, 'cochlea': cochlea, 'vowel': vowel, 'intervals': intervals, 'rsa': rsa,
  'garden-path': gardenPath, 'who-did-what': whoDidWhat, 'sally-anne': sallyAnne, 'networks': networks,
  'design-checklist': designChecklist, 'conv-filters': convFilters, 'posner': posner, 'big-map': bigMap,
};
