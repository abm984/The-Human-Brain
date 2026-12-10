import { h, slider } from '../util.js';
import { REGIONS, GROUPS, REGION_STYLE, REGION_LECTURES, lectureByNum } from '../state.js';
import { BrainViewer } from '../brain3d.js';

export async function renderExplorer(app, initialId) {
  const slot = h('div', { class: 'viewer-slot' });
  let current = null;
  const card = h('div', { class: 'region-card' });
  const listEl = h('div', { class: 'region-list' });
  const buttons = {};

  const viewer = new BrainViewer(slot, {
    regions: REGION_STYLE, showAll: true,
    onPick: id => select(id),
  });

  /* ---- selection ---- */
  function select(id, { focus = true } = {}) {
    current = id && id === current ? null : id; // click again to clear
    if (id && !current) id = null;
    viewer.setHighlight(current ? [current] : []);
    Object.entries(buttons).forEach(([k, b]) => b.classList.toggle('active', k === current));
    if (current && focus) viewer.focusRegion(current);
    drawCard(current);
    history.replaceState(null, '', '#/brain' + (current ? '/' + current : ''));
  }
  function drawCard(id) {
    card.innerHTML = '';
    if (!id) {
      card.append(h('h4', {}, 'Selected region'), h('p', { style: { color: 'var(--muted)' } }, 'Click any part of the brain — or pick a region from the list — to see what it does and which lectures cover it.'),
        h('h4', {}, 'Try this'), h('ul', { style: { paddingLeft: '1.1rem', color: 'var(--muted)', fontSize: '.9rem' } },
          h('li', {}, 'Click ', h('a', { href: 'javascript:void 0', onclick: () => select('fusiform') }, 'Fusiform gyrus'), ' to find the face area.'),
          h('li', {}, 'Lower the cortex opacity to see the hippocampus and thalamus inside.'),
          h('li', {}, 'Drag “Inflate” to unfold the sulci and reveal hidden cortex.'),
          h('li', {}, 'Use the cut slider to slice the brain like a dissection.')));
      return;
    }
    const r = REGIONS[id];
    card.append(h('div', { class: 'grp' }, GROUPS[r.group]),
      h('h2', {}, h('span', { style: { display: 'inline-block', width: '.7em', height: '.7em', borderRadius: '3px', background: r.color, marginRight: '.4rem' } }), r.name),
      h('p', {}, r.what));
    if (r.areas.length) {
      card.append(h('h4', {}, 'Functional areas inside'));
      card.append(h('ul', {}, r.areas.map(([n, d, lec]) => h('li', {}, h('b', {}, n), ' — ', d, ' ', lec ? h('a', { class: 'badge', href: `#/lecture/${lec}` }, 'L' + lec) : null))));
    }
    const lecs = REGION_LECTURES[id];
    card.append(h('h4', {}, `Lectures that discuss this region (${lecs.length})`));
    if (!lecs.length) card.append(h('p', { style: { color: 'var(--muted)', fontSize: '.88rem' } }, 'Not a focus of any lecture — shown for anatomical context.'));
    lecs.forEach(n => { const l = lectureByNum(n); card.append(h('a', { class: 'lecchip', href: `#/lecture/${n}` }, `Lecture ${n}: ${l.title}`, h('small', {}, l.tagline))); });
    card.append(h('div', { class: 'row', style: { marginTop: '.8rem' } },
      h('button', { class: 'btn small', onclick: () => viewer.focusRegion(id) }, 'Zoom to region'),
      h('button', { class: 'btn small', onclick: () => select(id) }, 'Clear selection')));
  }

  /* ---- left: searchable list ---- */
  const q = h('input', { type: 'search', placeholder: 'Filter regions (e.g. face, hippocampus)…', style: { width: '100%', background: 'var(--panel)', color: 'var(--text)', border: '1px solid var(--line)', borderRadius: '10px', padding: '.45rem .7rem', font: 'inherit', fontSize: '.88rem' } });
  const drawList = () => {
    const f = q.value.trim().toLowerCase(); listEl.innerHTML = '';
    for (const [gid, gname] of Object.entries(GROUPS)) {
      const ids = Object.entries(REGIONS).filter(([, r]) => r.group === gid && (!f || (r.name + ' ' + r.areas.map(a => a[0]).join(' ')).toLowerCase().includes(f)));
      if (!ids.length) continue;
      listEl.append(h('h4', {}, gname));
      for (const [id, r] of ids) {
        const b = h('button', { class: id === current ? 'active' : '', onclick: () => select(id), onmouseenter: () => viewer.setHover(id), onmouseleave: () => viewer.setHover(null) }, h('i', { style: { background: r.color } }), r.name);
        buttons[id] = b; listEl.append(b);
      }
    }
  };
  q.addEventListener('input', drawList); drawList();

  /* ---- right: controls ---- */
  const chk = (label, on, fn) => { const c = h('input', { type: 'checkbox', checked: on }); c.addEventListener('change', () => fn(c.checked)); return h('label', { style: { display: 'flex', gap: '.4rem', alignItems: 'center', fontSize: '.88rem', margin: '.2rem 0' } }, c, label); };
  const opacity = slider('Cortex opacity', { min: 0.1, max: 1, step: 0.01, value: 1, fmt: v => Math.round(v * 100) + '%', onInput: v => viewer.setOpacity(v) });
  const inflate = slider('Inflate', { min: 0, max: 1, step: 0.01, value: 0, fmt: v => Math.round(v * 100) + '%', onInput: v => viewer.setInflate(v) });
  let axis = 'x';
  const cut = slider('Cut', { min: -0.7, max: 1, step: 0.01, value: 1, fmt: v => (v >= 0.88 ? 'off' : v.toFixed(2)), onInput: v => viewer.setCut(axis, v) });
  const axisSel = h('select', {}, h('option', { value: 'x' }, 'Sagittal (left–right)'), h('option', { value: 'z' }, 'Coronal (front–back)'), h('option', { value: 'y' }, 'Axial (top–bottom)'));
  axisSel.addEventListener('change', () => { axis = axisSel.value; viewer.setCut(axis, cut.get()); });
  const controls = h('div', {},
    h('h4', {}, 'Layers'),
    chk('Left hemisphere', true, v => viewer.setHemisphere('left', v)),
    chk('Right hemisphere', true, v => viewer.setHemisphere('right', v)),
    chk('Deep structures', true, v => viewer.setSubcortical(v)),
    chk('Colour regions', true, v => viewer.setShowAll(v)),
    chk('Auto-rotate', false, v => viewer.setAutoRotate(v)),
    opacity.el, inflate.el, h('div', { class: 'ctl' }, h('label', {}, 'Cut plane'), axisSel), cut.el,
    h('button', { class: 'btn small', onclick: () => { opacity.set(1); inflate.set(0); cut.set(1); viewer.setOpacity(1); viewer.setInflate(0); viewer.setCut(axis, 1); viewer.setView('left'); } }, 'Reset view'));

  const left = h('div', { class: 'ex-left' }, h('h4', { style: { marginTop: 0 } }, 'Regions'), q, listEl);
  const right = h('div', { class: 'ex-right' }, controls, h('hr', { style: { border: 0, borderTop: '1px solid var(--line)', margin: '1rem 0' } }), card);
  const overlay = h('div', { class: 'overlay' }, ['left', 'right', 'top', 'bottom', 'front', 'back'].map(v => h('button', { class: 'btn small', onclick: () => viewer.setView(v) }, v[0].toUpperCase() + v.slice(1))));
  const center = h('div', { class: 'ex-center' }, slot, overlay, h('div', { class: 'hint' }, 'Drag: rotate · Scroll: zoom · Right-drag: pan · Click: select'));
  app.append(h('div', { class: 'explorer' }, left, center, right));
  drawCard(null);

  viewer.ready.then(() => { if (initialId && REGIONS[initialId] && !viewer.disposed) select(initialId); });
  return () => viewer.dispose();
}
