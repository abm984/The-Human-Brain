import { h, icon } from '../util.js';
import { LECTURES, PARTS, REGION_STYLE, isDone, doneCount, statusBadge } from '../state.js';
import { BrainViewer } from '../brain3d.js';
import { NEUROWAVE_URL, FLOWFOCUS_URL, PROFILE } from '../../data/profile.js';

const PART_COLORS = ['#0a84ff', '#30d158', '#ff9f0a', '#bf5af2', '#ff375f'];
const LINK_STYLE = { GitHub: ['GH', '#3a3a3c'], LinkedIn: ['in', '#0a66c2'], Credly: ['Cr', '#ff6b00'], Instagram: ['Ig', '#e1306c'] };

export async function renderHome(app) {
  const total = LECTURES.length, done = doneCount();
  const next = LECTURES.find(l => !isDone(l.n));
  const slot = h('div', { class: 'viewer-slot' });

  /* progress ring */
  const R = 40, C = 2 * Math.PI * R;
  const ring = h('div', { class: 'ring', html: `<svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="${R}"/><circle class="fg" cx="50" cy="50" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><b>${done}/${total}</b>` });
  requestAnimationFrame(() => requestAnimationFrame(() => { const fg = ring.querySelector('.fg'); if (fg) fg.style.strokeDashoffset = C * (1 - done / total); }));

  const hero = h('section', { class: 'hero' },
    h('div', { class: 'hero-main' },
      h('div', { class: 'ring-wrap' }, ring,
        h('div', {}, h('h3', {}, done === total ? 'Course complete' : done ? 'Your progress' : 'Ready when you are'),
          h('p', {}, done === total ? 'You marked every lecture as understood.' : `${done} of ${total} lectures marked understood`))),
      h('div', { class: 'row' },
        h('a', { class: 'btn primary', href: next ? `#/lecture/${next.n}` : '#/lecture/1' }, next ? (done ? `Continue · Lecture ${next.n}` : 'Start Lecture 1') : 'Review from Lecture 1'),
        h('a', { class: 'btn', href: '#/brain' }, 'Open 3D brain'))),
    slot);

  const viewer = new BrainViewer(slot, {
    regions: REGION_STYLE, showAll: true, autoRotate: true, view: 'oblique',
    onPick: id => { if (id) location.hash = '#/brain/' + id; },
  });

  const tile = (ico, color, title, sub, href, ext) => h('a', { class: 'tile', href, target: ext ? '_blank' : null, rel: ext ? 'noopener' : null },
    h('span', { class: 'app', style: { background: color } }, icon(ico)), h('div', {}, h('b', {}, title + (ext ? ' ↗' : '')), h('small', {}, sub)));

  const wrap = h('div', {},
    h('div', { class: 'eyebrow' }, 'MIT 9.13 · Study atlas'),
    h('h1', { class: 'largetitle' }, 'The Human Brain'),
    h('p', { class: 'subtitle' }, 'Twenty-five lectures in course order, each tied to the regions of a real 3D brain you can rotate, slice and click.'),
    hero,
    h('div', { class: 'tiles' },
      tile('cube', '#0a84ff', '3D Brain Explorer', 'Slice, inflate and select 31 regions', '#/brain'),
      tile('wave', '#ff9f0a', 'NeuroWave', 'A separate interactive course on EEG', NEUROWAVE_URL, true),
      tile('target', '#bf5af2', 'Flow Focus', 'ADHD assessment and therapy, a separate site', FLOWFOCUS_URL, true),
      tile('book', '#30d158', 'Glossary', 'Every key term, searchable', '#/glossary')));

  for (const p of PARTS) {
    const color = PART_COLORS[(p.n - 1) % PART_COLORS.length];
    wrap.append(h('div', { class: 'section-h' }, `Part ${p.n} · ${p.title}`), p.blurb ? h('div', { class: 'section-sub' }, p.blurb) : null);
    wrap.append(h('div', { class: 'group' }, LECTURES.filter(l => l.part === p.n).map(l => {
      const b = statusBadge(l);
      return h('a', { class: 'item', href: `#/lecture/${l.n}` },
        h('span', { class: 'sq', style: { background: color } }, l.n),
        h('span', { class: 't' }, h('b', {}, l.title), h('small', {}, l.tagline)),
        h('span', { class: 'end' }, l.status !== 'slides' ? h('span', { class: 'badge ' + b.cls }, b.text) : null, isDone(l.n) ? h('i', { class: 'tick' }) : null, h('i', { class: 'chev' })));
    })));
  }

  wrap.append(h('div', { class: 'section-h' }, 'Connect'),
    h('p', { class: 'connect-note' }, `Made by ${PROFILE.name}. ${PROFILE.role}. Questions, feedback or collaboration are welcome.`),
    h('div', { class: 'group' }, PROFILE.links.map(l => {
      const [abbr, bg] = LINK_STYLE[l.label] || [l.label.slice(0, 2), '#636366'];
      return h('a', { class: 'item', href: l.href, target: '_blank', rel: 'noopener' },
        h('span', { class: 'app', style: { background: bg } }, abbr),
        h('span', { class: 't' }, h('b', {}, l.label), h('small', {}, l.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))),
        h('span', { class: 'end' }, h('i', { class: 'chev' })));
    })));

  wrap.append(h('footer', { class: 'site' },
    h('p', {}, 'Built from the open course materials of ', h('a', { href: 'https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/', target: '_blank', rel: 'noopener' }, 'MIT OpenCourseWare 9.13 The Human Brain (Spring 2019, Prof. Nancy Kanwisher)'), ', licensed CC BY-NC-SA 4.0. This is an unofficial study aid: explanations are paraphrased and extended, and lectures marked “Study guide” had no slides, video or notes in the provided resources, so they are written from general knowledge.'),
    h('p', {}, '3D brain: fsaverage cortical surface and Destrieux parcellation (FreeSurfer), Harvard-Oxford subcortical atlas (FSL) and AAL3 (cerebellum), via nilearn. For education only — not medical advice.')));
  app.append(wrap);
  return () => viewer.dispose();
}
