import { REGIONS } from '../data/regions.js';

const MEDIAL = new Set(['retrosplenial', 'precuneus', 'mpfc', 'acc']);
const VENTRAL = new Set(['fusiform', 'parahippocampal', 'temporal_pole', 'ofc']);

/** Highlight `ids` and pick a camera angle / cortex opacity that actually shows them. */
export function stage(viewer, ids) {
  if (!viewer || viewer.failed || viewer.disposed || !viewer.hemis) return;
  const deep = ids.some(i => ['deep', 'hind'].includes(REGIONS[i].group));
  const medial = ids.filter(i => MEDIAL.has(i)).length, ventral = ids.filter(i => VENTRAL.has(i)).length, lateral = ids.length - medial - ventral;
  viewer.setOpacity(deep ? 0.3 : 1); viewer.setHemisphere('left', true); viewer.setHemisphere('right', true);
  viewer.setHighlight(ids);
  if (deep) viewer.setView('oblique');
  else if (medial > lateral + ventral) { viewer.setHemisphere('right', false); viewer.setView('right'); }
  else if (ventral >= lateral && ventral > 0) viewer.setView('ventral');
  else viewer.setView('left');
}
