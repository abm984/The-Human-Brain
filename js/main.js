import { h, $, $$ } from './util.js';
import { LECTURES, PARTS, REGIONS, REGION_STYLE, isDone, lectureByNum } from './state.js';
import { renderHome } from './views/home.js';
import { renderLecture } from './views/lecture.js';
import { renderExplorer } from './views/explorer.js';
import { renderGlossary } from './views/glossary.js';
import { buildSearch } from './views/search.js';
import { NEUROWAVE_URL } from '../data/profile.js';

$('#eegLink').href = NEUROWAVE_URL;

const app = $('#app');
let cleanup = null;

function buildSidebar() {
  const side = $('#sidebar'); side.innerHTML = '';
  side.append(h('a', { class: 'lec', href: '#/' }, h('span', { class: 'num' }, '⌂'), h('span', {}, 'Course overview')));
  side.append(h('a', { class: 'lec', href: '#/brain' }, h('span', { class: 'num' }, '3D'), h('span', {}, 'Brain Explorer')));
  for (const p of PARTS) {
    side.append(h('h4', {}, `Part ${p.n} · ${p.title}`));
    for (const l of LECTURES.filter(x => x.part === p.n)) {
      side.append(h('a', { class: 'lec' + (isDone(l.n) ? ' done' : ''), href: `#/lecture/${l.n}`, 'data-n': l.n },
        h('span', { class: 'num' }, l.n),
        h('span', {}, l.title, l.status !== 'slides' ? h('span', { class: 'tag' }, 'study guide') : null)));
    }
  }
}
function refreshSidebar() { buildSidebar(); markActive(); }
document.addEventListener('progress', refreshSidebar);
function markActive() {
  const hash = location.hash || '#/';
  $$('#sidebar a.lec').forEach(a => a.classList.toggle('active', a.getAttribute('href') === hash));
  $$('.topnav a').forEach(a => {
    const k = a.dataset.nav;
    a.classList.toggle('active', (k === 'home' && (hash === '#/' || hash.startsWith('#/lecture'))) || (k === 'brain' && hash.startsWith('#/brain')) || (k === 'glossary' && hash.startsWith('#/glossary')));
  });
}

async function route() {
  if (cleanup) { try { cleanup(); } catch (e) { console.error(e); } cleanup = null; }
  document.body.classList.remove('sidebar-open');
  const hash = location.hash || '#/';
  const [, kind, arg] = hash.match(/^#\/([a-z]*)\/?(.*)$/) || [];
  app.innerHTML = '';
  window.scrollTo(0, 0);
  try {
    if (kind === 'lecture') {
      const l = lectureByNum(arg);
      cleanup = l ? await renderLecture(app, l) : (app.append(h('p', {}, 'Lecture not found.')), null);
      document.title = l ? `L${l.n} ${l.title} — Human Brain Atlas` : 'Human Brain Atlas';
    } else if (kind === 'brain') {
      cleanup = await renderExplorer(app, arg);
      document.title = '3D Brain Explorer — Human Brain Atlas';
    } else if (kind === 'glossary') {
      cleanup = renderGlossary(app); document.title = 'Glossary — Human Brain Atlas';
    } else {
      cleanup = await renderHome(app); document.title = 'The Human Brain — Interactive Study Atlas';
    }
  } catch (e) {
    console.error(e);
    app.append(h('div', { class: 'warn' }, h('p', {}, 'Something went wrong while loading this page: ' + e.message)));
  }
  markActive();
  app.focus({ preventScroll: true });
}

$('#menuBtn').addEventListener('click', () => document.body.classList.toggle('sidebar-open'));
document.addEventListener('click', e => { if (document.body.classList.contains('sidebar-open') && !e.target.closest('#sidebar') && !e.target.closest('#menuBtn')) document.body.classList.remove('sidebar-open'); });
buildSearch($('#search'), $('#searchResults'));
buildSidebar();
window.addEventListener('hashchange', route);
route();
