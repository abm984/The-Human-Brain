import { h } from '../util.js';
import { LECTURES } from '../state.js';

/** Aggregate every lecture's key terms: [{term, def, lectures:[n]}] */
export function allTerms() {
  const map = new Map();
  for (const l of LECTURES) for (const [t, d] of l.terms || []) {
    const k = t.toLowerCase();
    if (!map.has(k)) map.set(k, { term: t, def: d, lectures: [l.n] });
    else if (!map.get(k).lectures.includes(l.n)) map.get(k).lectures.push(l.n);
  }
  return [...map.values()].sort((a, b) => a.term.localeCompare(b.term));
}

export function renderGlossary(app) {
  const terms = allTerms();
  const list = h('div', { class: 'terms' });
  const q = h('input', { type: 'search', placeholder: `Filter ${terms.length} terms…`, style: { width: 'min(420px,100%)', background: 'var(--panel)', color: 'var(--text)', border: '1px solid var(--line)', borderRadius: '10px', padding: '.55rem .8rem', font: 'inherit' } });
  const draw = () => {
    const f = q.value.trim().toLowerCase();
    list.innerHTML = '';
    const dl = h('dl', {});
    for (const t of terms.filter(t => !f || t.term.toLowerCase().includes(f) || t.def.toLowerCase().includes(f))) {
      dl.append(h('dt', {}, t.term, ' ', ...t.lectures.map(n => h('a', { class: 'badge', style: { marginLeft: '.3rem' }, href: `#/lecture/${n}` }, 'L' + n))), h('dd', {}, t.def));
    }
    list.append(dl);
  };
  q.addEventListener('input', draw); draw();
  app.append(h('div', { style: { maxWidth: '860px' } }, h('h1', {}, 'Glossary'), h('p', { style: { color: 'var(--muted)' } }, 'Key terms from all lectures, collected in one place.'), q, list));
  return null;
}

/** Underline the first occurrence of this lecture's key terms in the article text, with the definition on hover. */
export function glossaryLinker(root, l) {
  const targets = (l.terms || []).map(([t, d]) => ({ t: t.split(/\s*[\/(]\s*/)[0].trim(), d })).filter(x => x.t.length > 3);
  const done = new Set();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement.closest('a,code,h1,h2,h3,button,.term,.widget,.bigidea,.pager,th') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const { t, d } of targets) {
    if (done.has(t)) continue;
    const re = new RegExp('\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    for (const n of nodes) {
      if (!n.isConnected) continue;
      const m = re.exec(n.nodeValue); if (!m) continue;
      const span = h('span', { class: 'term', title: d }, m[0]);
      const after = n.splitText(m.index); after.nodeValue = after.nodeValue.slice(m[0].length);
      n.after(span); done.add(t);
      nodes.push(after); break;
    }
  }
}
