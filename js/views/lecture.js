import { h, toast } from '../util.js';
import { LECTURES, PARTS, REGIONS, REGION_STYLE, isDone, toggleDone, statusBadge, videoUrl, youtubeUrl, OCW_URL } from '../state.js';
import { BrainViewer } from '../brain3d.js';
import { WIDGETS } from '../widgets/index.js';
import { glossaryLinker } from './glossary.js';
import { stage } from '../stage.js';

export async function renderLecture(app, l) {
  const part = PARTS.find(p => p.n === l.part);
  const badge = statusBadge(l);
  const prev = LECTURES.find(x => x.n === l.n - 1), next = LECTURES.find(x => x.n === l.n + 1);
  const cleanups = [];

  /* ---- header ---- */
  const doneBtn = h('button', { class: 'btn small' + (isDone(l.n) ? ' on' : ''), onclick: () => {
    const v = toggleDone(l.n); doneBtn.classList.toggle('on', v); doneBtn.textContent = v ? '✓ Understood' : 'Mark as understood';
    toast(v ? `Lecture ${l.n} marked as understood` : `Lecture ${l.n} unmarked`);
    document.dispatchEvent(new Event('progress'));
  } }, isDone(l.n) ? '✓ Understood' : 'Mark as understood');
  const head = h('header', { class: 'lecture-head' },
    h('div', { class: 'crumbs' }, h('a', { href: '#/' }, 'Course'), '›', `Part ${part.n} · ${part.title}`, h('span', { class: 'badge ' + badge.cls }, badge.text)),
    h('h1', {}, `${l.n}. ${l.title}`),
    h('p', { class: 'tagline' }, l.tagline),
    h('div', { class: 'row', style: { marginTop: '.6rem' } }, doneBtn,
      l.video ? h('a', { class: 'btn small', href: youtubeUrl(l.video), target: '_blank', rel: 'noopener' }, '▶ Original lecture video') : null,
      h('a', { class: 'btn small', href: OCW_URL, target: '_blank', rel: 'noopener' }, 'MIT OCW course page')));

  /* ---- article ---- */
  const article = h('article', { class: 'article' });
  article.append(h('div', { class: 'bigidea' }, h('div', { class: 'lbl' }, 'The big idea'), h('p', {}, l.big)));
  if (l.missing) article.append(h('div', { class: 'notice' }, h('b', {}, 'Study guide. '), l.missing));
  const widgetHosts = [];
  l.sections.forEach((s, i) => {
    article.append(h('h2', { id: 'sec-' + i }, s.h));
    const box = h('div', { html: s.html }); article.append(box);
  });
  // Widgets after the last section keep reading flow simple; each is also reachable from the anchor row.
  const ctx = { lecture: l, viewer: null };
  const widgetsWrap = h('div', {}); article.append(widgetsWrap);

  if (l.video) {
    const vslot = h('div', {});
    const btn = h('button', { class: 'btn', onclick: () => { vslot.innerHTML = ''; vslot.append(h('iframe', { class: 'video', src: videoUrl(l.video), title: `Lecture ${l.n} video`, allow: 'accelerometer; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, loading: 'lazy' })); } }, '▶ Watch the lecture here');
    article.append(h('h2', {}, 'Watch the lecture'), h('p', {}, 'The video loads from YouTube only when you click (privacy-friendly).'), btn, vslot);
  }
  if (l.think?.length) article.append(h('h2', {}, 'Think about it'), h('ul', { class: 'think' }, l.think.map(q => h('li', {}, q))));
  article.append(h('div', { class: 'pager' },
    prev ? h('a', { href: `#/lecture/${prev.n}` }, h('small', {}, '← Previous'), `${prev.n}. ${prev.title}`) : h('span'),
    next ? h('a', { href: `#/lecture/${next.n}`, style: { textAlign: 'right' } }, h('small', {}, 'Next →'), `${next.n}. ${next.title}`) : h('span')));

  /* ---- aside: 3D viewer + regions + terms ---- */
  const slot = h('div', { class: 'viewer-slot' });
  const info = h('div', { class: 'srcline', style: { margin: '.5rem 0 0' } }, 'Drag to rotate · scroll to zoom · click a region');
  const chips = h('div', { class: 'chips' });
  const selected = h('div', { style: { fontSize: '.88rem', minHeight: '1.4rem' } });
  const viewer = new BrainViewer(slot, {
    regions: REGION_STYLE, showAll: false, view: 'left',
    onPick: id => {
      if (!id) { selected.innerHTML = ''; return; }
      const inLecture = l.regions.includes(id);
      selected.innerHTML = `<b>${REGIONS[id].name}</b> ${inLecture ? '' : '<span class="badge">not in this lecture</span>'} — <a href="#/brain/${id}">open in Explorer →</a>`;
    },
  });
  ctx.viewer = viewer;
  viewer.ready.then(() => stage(viewer, l.regions));
  l.regions.forEach(id => chips.append(h('a', { class: 'chip', href: `#/brain/${id}`, title: REGIONS[id].name,
    onmouseenter: () => viewer.setHover(id), onmouseleave: () => viewer.setHover(null) },
    h('i', { style: { background: REGIONS[id].color } }), REGIONS[id].name.split(' (')[0])));
  const viewBtns = h('div', { class: 'viewbtns' }, ['left', 'right', 'top', 'front', 'back', 'bottom'].map(v => h('button', { class: 'btn small', onclick: () => viewer.setView(v) }, v[0].toUpperCase() + v.slice(1))),
    h('button', { class: 'btn small', onclick: () => stage(viewer, l.regions) }, 'Reset'),
    h('button', { class: 'btn small', onclick: () => { viewer.setOpacity(viewer.state.opacity < 1 ? 1 : 0.25); } }, 'Ghost cortex'));
  const aside = h('aside', { class: 'aside' },
    h('div', { class: 'vcard' }, slot, viewBtns,
      h('div', { class: 'vbody' }, h('h4', {}, 'Brain regions in this lecture'), chips, selected, info)),
    l.terms?.length ? h('div', { class: 'side-box terms' }, h('h4', {}, 'Key terms'), h('dl', {}, l.terms.map(([t, d]) => [h('dt', {}, t), h('dd', {}, d)]))) : null,
    h('div', { class: 'side-box' }, h('h4', {}, 'In this lecture'), h('div', { style: { fontSize: '.88rem', display: 'grid', gap: '.25rem' } },
      l.sections.map((s, i) => h('a', { href: 'javascript:void 0', onclick: e => { e.preventDefault(); document.getElementById('sec-' + i)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, s.h)),
      l.widgets?.length ? h('a', { href: 'javascript:void 0', onclick: e => { e.preventDefault(); widgetsWrap.scrollIntoView({ behavior: 'smooth' }); } }, '⚡ Interactive demos') : null)));

  app.append(h('div', { class: 'lecture' }, head, article, aside));

  /* ---- widgets (built after layout so canvases can measure width) ---- */
  if (l.widgets?.length) {
    widgetsWrap.append(h('h2', {}, 'Try it yourself'));
    for (const id of l.widgets) {
      const w = WIDGETS[id];
      if (!w) { widgetsWrap.append(h('div', { class: 'warn' }, h('p', {}, `Missing demo: ${id}`))); continue; }
      const body = h('div', { class: 'wbody' });
      widgetsWrap.append(h('section', { class: 'widget' }, h('header', {}, h('b', {}, w.title), h('span', {}, 'Interactive')), body));
      try { const c = w.build(body, ctx); if (typeof c === 'function') cleanups.push(c); if (w.caption) body.append(h('p', { class: 'cap' }, w.caption)); }
      catch (e) { console.error(e); body.append(h('p', {}, 'This demo failed to load: ' + e.message)); }
    }
  }
  glossaryLinker(article, l);
  return () => { cleanups.forEach(c => c()); viewer.dispose(); };
}
