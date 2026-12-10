// Shared data + persistent progress.
import { LECTURES, PARTS, lectureByNum } from '../data/lectures.js';
import { REGIONS, GROUPS } from '../data/regions.js';

export { LECTURES, PARTS, lectureByNum, REGIONS, GROUPS };

/** regionId -> [lecture numbers] (derived from each lecture's `regions`) */
export const REGION_LECTURES = {};
for (const id of Object.keys(REGIONS)) REGION_LECTURES[id] = [];
for (const l of LECTURES) for (const r of l.regions) REGION_LECTURES[r].push(l.n);

/** minimal map used by the 3D viewer */
export const REGION_STYLE = Object.fromEntries(Object.entries(REGIONS).map(([k, v]) => [k, { color: v.color, name: v.name }]));

const KEY = 'humanbrain.progress.v1';
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* private mode */ }
export const isDone = n => done.has(n);
export function toggleDone(n) {
  done.has(n) ? done.delete(n) : done.add(n);
  try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* ignore */ }
  return done.has(n);
}
export const doneCount = () => done.size;

export const videoUrl = id => `https://www.youtube-nocookie.com/embed/${id}`;
export const youtubeUrl = id => `https://www.youtube.com/watch?v=${id}`;
export const OCW_URL = 'https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/';

export function statusBadge(l) {
  return l.status === 'slides'
    ? { text: 'Slides + transcript', cls: 'ok' }
    : { text: 'Study guide', cls: 'warm' };
}
