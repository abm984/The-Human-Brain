// Small DOM helpers shared by all views and widgets.
export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(kid));
  }
  return el;
}
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Labelled range slider. Returns {el, get, set}. */
export function slider(label, { min = 0, max = 1, step = 0.01, value = 0, fmt = v => (+v).toFixed(2), onInput } = {}) {
  const out = h('output', {}, fmt(value));
  const input = h('input', { type: 'range', min, max, step, value });
  input.addEventListener('input', () => { out.textContent = fmt(+input.value); onInput && onInput(+input.value); });
  const el = h('div', { class: 'ctl' }, h('label', {}, label), input, out);
  return { el, get: () => +input.value, set: v => { input.value = v; out.textContent = fmt(+v); }, input };
}
export function button(label, onClick, cls = 'btn small') { return h('button', { class: cls, onclick: onClick }, label); }

/** HiDPI canvas that redraws itself on resize. */
export function canvas(width, height, draw) {
  const c = h('canvas');
  const ctx = c.getContext('2d');
  let w = width, hh = height;
  const render = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.min(width, c.parentElement ? c.parentElement.clientWidth || width : width);
    w = cw; hh = Math.round(height * (cw / width));
    c.width = Math.round(w * dpr); c.height = Math.round(hh * dpr);
    c.style.width = w + 'px'; c.style.height = hh + 'px';
    ctx.setTransform(dpr * (w / width), 0, 0, dpr * (hh / height), 0, 0);
    ctx.clearRect(0, 0, width, height);
    draw(ctx, width, height);
  };
  c.redraw = render;
  new ResizeObserver(() => { if (c.isConnected) render(); }).observe(document.body);
  requestAnimationFrame(render);
  return c;
}
/** Convert a mouse event to canvas logical coordinates. */
export function canvasPoint(c, e, width, height) {
  const r = c.getBoundingClientRect();
  return [(e.clientX - r.left) * (width / r.width), (e.clientY - r.top) * (height / r.height)];
}
// seeded RNG so demos are reproducible
export function rng(seed = 1) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
export function gauss(r) { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export function corr(a, b) {
  const n = a.length; const ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n;
  let sab = 0, saa = 0, sbb = 0;
  for (let i = 0; i < n; i++) { const x = a[i] - ma, y = b[i] - mb; sab += x * y; saa += x * x; sbb += y * y; }
  return sab / Math.sqrt(saa * sbb || 1);
}

/* ---- iOS-style helpers ---- */
const ICONS = {
  cube: '<path d="M12 2.5 3.5 7.2v9.6l8.5 4.7 8.5-4.7V7.2z"/><path d="m3.5 7.2 8.5 4.7 8.5-4.7M12 11.9v9.6"/>',
  wave: '<path d="M2.5 12h4l2.2-7 4.2 14 3-10 1.8 3h4.3"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  list: '<path d="M8.5 6H21M8.5 12H21M8.5 18H21"/><circle cx="4" cy="6" r=".6"/><circle cx="4" cy="12" r=".6"/><circle cx="4" cy="18" r=".6"/>',
  brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 2.8A3 3 0 0 0 5 13a3 3 0 0 0 1 4.2A3 3 0 0 0 9 20a3 3 0 0 0 3-2V6a2 2 0 0 0-3-2Z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 2.8A3 3 0 0 1 19 13a3 3 0 0 1-1 4.2 3 3 0 0 1-3 2.8 3 3 0 0 1-3-2V6a2 2 0 0 1 3-2Z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
};
export function icon(name) { const s = document.createElement('span'); s.className = 'ico'; s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`; return s; }
export function iconHTML(name) { return `<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg></span>`; }
let toastTimer;
export function toast(msg) {
  const el = document.getElementById('toast'); if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  if (navigator.vibrate) try { navigator.vibrate(8); } catch {}
}
/** Paint the filled part of range sliders (CSS var --p). */
export function paintRange(input) { const mn = +input.min || 0, mx = input.max === '' ? 100 : +input.max; input.style.setProperty('--p', ((+input.value - mn) / (mx - mn || 1) * 100) + '%'); }
