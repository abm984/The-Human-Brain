import { h } from '../util.js';
import { LECTURES, PARTS, REGIONS, REGION_STYLE, isDone, doneCount, statusBadge } from '../state.js';
import { BrainViewer } from '../brain3d.js';

export async function renderHome(app) {
  const total = LECTURES.length;
  const slot = h('div', { class: 'viewer-slot' });
  const hero = h('section', { class: 'hero' },
    h('div', {},
      h('h1', {}, 'Learn the human brain — ', h('span', { style: { color: 'var(--accent)' } }, 'in 3D.')),
      h('p', {}, 'An interactive study companion to MIT 9.13 “The Human Brain”. Read all 25 lectures in order, then jump into a real 3D brain: every lecture links to the regions it is about, and every region links back to its lectures.'),
      h('div', { class: 'row', style: { marginTop: '1rem' } },
        h('a', { class: 'btn primary', href: '#/lecture/1' }, 'Start with Lecture 1'),
        h('a', { class: 'btn', href: '#/brain' }, 'Open 3D Brain Explorer')),
      h('div', { style: { marginTop: '1.2rem' } },
        h('div', { class: 'row', style: { justifyContent: 'space-between', fontSize: '.85rem', color: 'var(--muted)' } },
          h('span', {}, 'Your progress'), h('span', { id: 'pcount' }, `${doneCount()} / ${total} lectures marked understood`)),
        h('div', { class: 'progress' }, h('i', { style: { width: (doneCount() / total * 100) + '%' } })))),
    slot);
  const viewer = new BrainViewer(slot, {
    regions: REGION_STYLE, showAll: true, autoRotate: true, view: 'oblique',
    onPick: id => { if (id) location.hash = '#/brain/' + id; },
  });
  const wrap = h('div', {}, hero,
    h('div', { class: 'cards', style: { marginTop: '1.2rem' } },
      howCard('📖', 'Course view', 'Follow the lectures in the original order with plain-language explanations, key terms, and interactive demos.'),
      howCard('🧠', '3D Brain Explorer', 'Rotate, slice, inflate and click a real MRI-based brain; each region explains what it does.'),
      howCard('🔗', 'Everything is linked', 'Each lecture highlights its regions in 3D; each region lists the lectures that discuss it.'),
      howCard('🧪', 'Hands-on demos', 'Simulators for fMRI timing, grid cells, number sense, speech, music, theory of mind, attention and more.')));
  for (const p of PARTS) {
    const ls = LECTURES.filter(l => l.part === p.n);
    wrap.append(h('div', { class: 'part' }, h('h2', {}, `Part ${p.n} · ${p.title}`), h('p', {}, p.blurb)));
    wrap.append(h('div', { class: 'cards' }, ls.map(l => {
      const b = statusBadge(l);
      return h('a', { class: 'card' + (isDone(l.n) ? ' done' : ''), href: `#/lecture/${l.n}` },
        h('span', { class: 'n' }, `LECTURE ${l.n}`),
        h('h3', {}, l.title),
        h('p', {}, l.tagline),
        h('div', { class: 'chips' }, h('span', { class: 'badge ' + b.cls }, b.text),
          ...l.regions.slice(0, 3).map(r => h('span', { class: 'chip', style: { cursor: 'inherit' } }, h('i', { style: { background: REGIONS[r].color } }), REGIONS[r].name.split(' (')[0]))));
    })));
  }
  wrap.append(h('footer', { class: 'site' },
    h('p', {}, 'Built from the open course materials of ', h('a', { href: 'https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/', target: '_blank', rel: 'noopener' }, 'MIT OpenCourseWare 9.13 The Human Brain (Spring 2019, Prof. Nancy Kanwisher)'), ', licensed CC BY-NC-SA 4.0. This is an unofficial study aid: explanations are paraphrased and extended, and lectures marked “Study guide” had no slides, video or notes in the provided resources, so they are written from general knowledge.'),
    h('p', {}, '3D brain: fsaverage cortical surface and Destrieux parcellation (FreeSurfer), Harvard-Oxford subcortical atlas (FSL) and AAL3 (cerebellum), via nilearn. For education only — not medical advice.')));
  app.append(wrap);
  return () => viewer.dispose();
}
function howCard(icon, title, text) {
  return h('div', { class: 'card', style: { cursor: 'default' } }, h('h3', {}, icon + ' ' + title), h('p', {}, text));
}
