import { h, $, $$, paintRange, toast } from './util.js';
import { LECTURES, PARTS, REGIONS, REGION_STYLE, isDone, lectureByNum } from './state.js';
import { renderHome } from './views/home.js';
import { renderLecture } from './views/lecture.js';
import { renderExplorer } from './views/explorer.js';
import { renderGlossary } from './views/glossary.js';
import { buildSearch } from './views/search.js';
import { NEUROWAVE_URL, FLOWFOCUS_URL } from '../data/profile.js';

$('#eegLink').href = NEUROWAVE_URL; $('#eegTab').href = NEUROWAVE_URL; $('#adhdLink').href = FLOWFOCUS_URL; $('#adhdTab').href = FLOWFOCUS_URL;

const app = $('#app');
let cleanup = null;

function buildSidebar() {
  const side = $('#sidebar'); side.innerHTML = '';
  side.append(h('a', { class: 'lec', href: '#/' }, h('span', { class: 'num' }, '•'), h('span', {}, 'Course overview')));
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
  const on = k => (k === 'home' && (hash === '#/' || hash.startsWith('#/lecture'))) || (k === 'brain' && hash.startsWith('#/brain')) || (k === 'glossary' && hash.startsWith('#/glossary'));
  $$('.topnav a, .tabbar a').forEach(a => { const k = a.dataset.nav; if (k) a.classList.toggle('active', on(k)); });
  moveThumb();
}
function moveThumb() {
  const nav = $('.topnav'), th = $('.topnav .thumb'), a = $('.topnav a.active');
  if (!nav || !th) return;
  if (!a || !nav.offsetWidth) { nav.classList.remove('ready'); return; }
  th.style.width = a.offsetWidth + 'px'; th.style.transform = `translateX(${a.offsetLeft}px)`; nav.classList.add('ready');
}
window.addEventListener('resize', moveThumb);

/* fade-in on scroll + filled sliders */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' }) : null;
function decorate(root) {
  $$('input[type=range]', root).forEach(paintRange);
  if (!io) return;
  $$('.group, .tile, .hero, .widget, .vcard, .side-box, .bigidea, .pager a', root).forEach((el, i) => {
    if (el.dataset.rv) return; el.dataset.rv = 1; el.classList.add('reveal'); el.style.transitionDelay = Math.min(i % 6, 5) * 40 + 'ms'; io.observe(el);
  });
}
document.addEventListener('input', e => { if (e.target.type === 'range') paintRange(e.target); });
let decoQueued = false;
new MutationObserver(() => { if (decoQueued) return; decoQueued = true; requestAnimationFrame(() => { decoQueued = false; $$('input[type=range]', app).forEach(paintRange); }); }).observe(app, { childList: true, subtree: true });

/* keyboard: "/" focuses search, left/right arrows move between lectures */
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  if (e.key === '/' && !typing) { e.preventDefault(); $('#search').focus(); return; }
  const m = !typing && location.hash.match(/^#\/lecture\/(\d+)/);
  if (m && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const t = lectureByNum(+m[1] + (e.key === 'ArrowRight' ? 1 : -1)); if (t) location.hash = '#/lecture/' + t.n;
  }
});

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
  decorate(app);
  app.focus({ preventScroll: true });
}

$('#menuBtn').addEventListener('click', () => document.body.classList.toggle('sidebar-open'));
$('#scrim').addEventListener('click', () => document.body.classList.remove('sidebar-open'));
document.addEventListener('click', e => { if (document.body.classList.contains('sidebar-open') && !e.target.closest('#sidebar') && !e.target.closest('#menuBtn')) document.body.classList.remove('sidebar-open'); });
buildSearch($('#search'), $('#searchResults'));
buildSidebar();
window.addEventListener('hashchange', route);
route();

/* light / dark switch (remembered in localStorage; defaults to dark) */
const themeBtn = $('#themeBtn');
function applyTheme(t, announce) {
  document.documentElement.dataset.theme = t;
  themeBtn.setAttribute('aria-checked', String(t === 'dark'));
  themeBtn.setAttribute('aria-label', t === 'dark' ? 'Dark mode on' : 'Dark mode off');
  try { localStorage.setItem('theme', t); } catch {}
  if (announce) toast(t === 'dark' ? 'Dark mode' : 'Light mode');
}
themeBtn.setAttribute('aria-checked', String(document.documentElement.dataset.theme !== 'light'));
themeBtn.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light', true));
