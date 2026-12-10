import { h } from '../util.js';
import { LECTURES, REGIONS } from '../state.js';
import { allTerms } from './glossary.js';

export function buildSearch(input, box) {
  const items = [];
  for (const l of LECTURES) items.push({ type: 'Lecture', title: `${l.n}. ${l.title}`, sub: l.tagline, href: `#/lecture/${l.n}`, hay: (l.title + ' ' + l.tagline + ' ' + l.big).toLowerCase() });
  for (const [id, r] of Object.entries(REGIONS)) items.push({ type: 'Region', title: r.name, sub: r.what.slice(0, 90) + '…', href: `#/brain/${id}`, hay: (r.name + ' ' + r.areas.map(a => a[0] + ' ' + a[1]).join(' ')).toLowerCase() });
  for (const t of allTerms()) items.push({ type: 'Term', title: t.term, sub: t.def, href: `#/lecture/${t.lectures[0]}`, hay: (t.term + ' ' + t.def).toLowerCase() });
  const run = () => {
    const q = input.value.trim().toLowerCase();
    box.innerHTML = '';
    if (q.length < 2) { box.hidden = true; return; }
    const scored = items.map(it => ({ it, s: it.title.toLowerCase().includes(q) ? 2 : it.hay.includes(q) ? 1 : 0 })).filter(x => x.s).sort((a, b) => b.s - a.s).slice(0, 12);
    if (!scored.length) box.append(h('a', { href: 'javascript:void 0' }, 'No matches'));
    for (const { it } of scored) box.append(h('a', { href: it.href, onclick: () => { box.hidden = true; input.value = ''; } }, h('span', { class: 'badge', style: { marginRight: '.4rem' } }, it.type), it.title, h('small', {}, it.sub.slice(0, 110))));
    box.hidden = false;
  };
  input.addEventListener('input', run);
  input.addEventListener('keydown', e => { if (e.key === 'Escape') { box.hidden = true; input.blur(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.searchbox')) box.hidden = true; });
}
