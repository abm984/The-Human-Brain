import { h, slider, button, canvas, canvasPoint, clamp, lerp } from '../util.js';
import { REGIONS, GROUPS } from '../../data/regions.js';

/** run fn(t) every frame until el leaves the page or stop() is called */
export function loopWhile(el, fn) {
  let on = true, raf;
  const step = t => { if (!on || !el.isConnected) return; fn(t); raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
  return () => { on = false; cancelAnimationFrame(raf); };
}

/* ------------------------------------------------------------------ L1 */
const LEVELS = [
  { name: 'Molecules & synapses', q: 'How do neurotransmitters and receptors change when we learn?', m: 'Pharmacology, molecular biology', here: false },
  { name: 'Single neurons', q: 'What does one neuron respond to? (receptive fields, tuning)', m: 'Single-unit recording in animals; rare in human patients', here: 'a little' },
  { name: 'Circuits', q: 'How do layers and cell types of cortex transform information?', m: 'Tracers, optogenetics, electron microscopy', here: false },
  { name: 'Brain regions', q: 'What does the FFA / PPA / rTPJ do? Is it specialised?', m: 'fMRI, lesions, TMS, intracranial recording', here: true },
  { name: 'Networks', q: 'How do regions interact? Which are connected?', m: 'Diffusion tractography, resting-state fMRI', here: true },
  { name: 'Mind & behaviour', q: 'What does the mind compute, and why? (Marr’s computational theory)', m: 'Psychophysics, reaction time, illusions, patients', here: true },
];
export const scales = {
  title: 'Levels at which we can study the brain',
  caption: 'This course works mostly at the levels of brain regions, networks and the mind — and keeps asking how they connect to neurons below.',
  build(body) {
    const detail = h('div', { class: 'stat', style: { marginTop: '.8rem', minHeight: '5.5rem' } });
    const btns = LEVELS.map((lv, i) => h('button', { class: 'btn', onclick: () => pick(i) }, (i + 1) + '. ' + lv.name));
    function pick(i) {
      const lv = LEVELS[i]; btns.forEach((b, j) => b.classList.toggle('on', i === j));
      detail.innerHTML = `<b>${lv.name}</b><div style="margin:.2rem 0">❓ ${lv.q}</div><div style="color:var(--muted)">🛠 Methods: ${lv.m}</div><div style="margin-top:.3rem">${lv.here === true ? '<span class="badge ok">a main level of this course</span>' : lv.here ? '<span class="badge warm">touched on</span>' : '<span class="badge">mostly outside this course</span>'}</div>`;
    }
    body.append(h('div', { class: 'row' }, btns), detail); pick(3);
  },
};

/* ------------------------------------------------------------------ L2 */
export const mtTuning = {
  title: 'Direction tuning of an MT neuron',
  caption: 'Move the dots’ direction: the neuron fires most when the motion matches its preferred direction. Nearby MT neurons have similar preferences, so together they form a map of motion direction.',
  build(body) {
    const W = 640, H = 300;
    const dir = slider('Dot motion direction', { min: 0, max: 359, step: 1, value: 40, fmt: v => v + '°' });
    const pref = slider('Neuron’s preferred direction', { min: 0, max: 359, step: 1, value: 40, fmt: v => v + '°' });
    const bw = slider('Tuning width', { min: 15, max: 90, step: 1, value: 40, fmt: v => v + '°' });
    const rate = (d, p, w) => { let dd = Math.abs(((d - p + 540) % 360) - 180); return 5 + 55 * Math.exp(-(dd * dd) / (2 * w * w)); };
    const dots = Array.from({ length: 70 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1 }));
    let spikes = []; let t0 = performance.now();
    const c = canvas(W, H, (g) => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H);
      // aperture with dots
      const cx = 140, cy = 150, R = 110;
      g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = '#05080f'; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      g.fillStyle = '#e6ebf7'; for (const p of dots) { g.beginPath(); g.arc(cx + p.x * R, cy + p.y * R, 2.2, 0, 7); g.fill(); } g.restore();
      g.strokeStyle = '#25314f'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      const a = (-dir.get()) * Math.PI / 180; g.strokeStyle = '#5eead4'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60); g.stroke();
      g.fillStyle = '#97a3c0'; g.font = '12px system-ui'; g.fillText('Stimulus', cx - 24, 285);
      // tuning curve
      const X0 = 300, X1 = 620, Y0 = 20, Y1 = 200;
      g.strokeStyle = '#25314f'; g.lineWidth = 1; g.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
      g.strokeStyle = '#a78bfa'; g.lineWidth = 2.5; g.beginPath();
      for (let d = 0; d <= 360; d += 3) { const x = X0 + (d / 360) * (X1 - X0), y = Y1 - (rate(d, pref.get(), bw.get()) / 70) * (Y1 - Y0); d ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      const cr = rate(dir.get(), pref.get(), bw.get()), px = X0 + (dir.get() / 360) * (X1 - X0), py = Y1 - (cr / 70) * (Y1 - Y0);
      g.fillStyle = '#5eead4'; g.beginPath(); g.arc(px, py, 6, 0, 7); g.fill();
      g.fillStyle = '#97a3c0'; g.fillText('0°', X0, Y1 + 15); g.fillText('180°', (X0 + X1) / 2 - 12, Y1 + 15); g.fillText('360°', X1 - 22, Y1 + 15); g.fillText('Direction of motion →', X0 + 95, Y1 + 32);
      g.save(); g.translate(X0 - 10, 130); g.rotate(-Math.PI / 2); g.fillText('Firing rate (spikes/s)', -50, 0); g.restore();
      g.fillStyle = '#e6ebf7'; g.font = '14px system-ui'; g.fillText(`Firing now: ${cr.toFixed(0)} spikes/s`, X0, 245);
      // spike raster (last 2 s)
      g.strokeStyle = '#25314f'; g.strokeRect(X0, 255, X1 - X0, 32);
      const now = performance.now(); g.strokeStyle = '#fbbf24'; g.lineWidth = 1.5;
      for (const s of spikes) { const x = X1 - ((now - s) / 2000) * (X1 - X0); if (x > X0) { g.beginPath(); g.moveTo(x, 259); g.lineTo(x, 283); g.stroke(); } }
    });
    const stop = loopWhile(c, (t) => {
      const dt = Math.max(0, Math.min(0.05, (t - t0) / 1000)); t0 = t; const a = dir.get() * Math.PI / 180;
      for (const p of dots) { p.x += Math.cos(a) * dt * 0.5; p.y -= Math.sin(a) * dt * 0.5; if (p.x * p.x + p.y * p.y > 1) { p.x *= -0.97; p.y *= -0.97; } }
      if (Math.random() < rate(dir.get(), pref.get(), bw.get()) * dt) spikes.push(t);
      spikes = spikes.filter(s => t - s < 2000);
      c.redraw();
    });
    body.append(c, dir.el, pref.el, bw.el);
    return stop;
  },
};

/* ------------------------------------------------------------------ L3 */
export const dissectionTour = {
  title: 'Guided dissection tour (3D)',
  caption: 'The tour drives the 3D brain beside the lecture — you can still rotate it at any time.',
  build(body, ctx) {
    const v = ctx.viewer;
    const lobe = g => Object.entries(REGIONS).filter(([, r]) => r.group === g).map(([k]) => k);
    const steps = [
      { t: '1 · The intact brain', d: 'Two cerebral hemispheres with folded cortex. Ridges are gyri, grooves are sulci. Drag to look around.', fn: () => { reset(); v.setShowAll(true); v.setHighlight([]); v.setView('left'); } },
      { t: '2 · Occipital lobe', d: 'The back of the brain: vision. Primary visual cortex sits in the calcarine sulcus on the medial surface.', fn: () => { reset(); v.setHighlight(lobe('occipital')); v.setView('back'); } },
      { t: '3 · Temporal lobe', d: 'Below the lateral (Sylvian) fissure: hearing, language, object and face recognition, memory.', fn: () => { reset(); v.setHighlight(lobe('temporal')); v.setView('left'); } },
      { t: '4 · Parietal lobe', d: 'Space, number, attention and touch. The central sulcus separates it from the frontal lobe.', fn: () => { reset(); v.setHighlight(lobe('parietal')); v.setView('top'); } },
      { t: '5 · Frontal lobe & the central sulcus', d: 'Planning, language production and movement. The precentral gyrus (motor) lies right in front of the central sulcus, the postcentral gyrus (touch) just behind it.', fn: () => { reset(); v.setHighlight([...lobe('frontal'), 'somatosensory']); v.setView('left'); } },
      { t: '6 · Split the hemispheres', d: 'Hide the right hemisphere to see the medial surface of the left: cingulate cortex, precuneus, medial prefrontal cortex and the retrosplenial region.', fn: () => { reset(); v.setHemisphere('right', false); v.setHighlight(['acc', 'mpfc', 'precuneus', 'retrosplenial']); v.setView('right'); } },
      { t: '7 · A coronal slice', d: 'Cut the cortex and make it translucent: the deep nuclei appear — thalamus (sensory relay), caudate, putamen and pallidum (basal ganglia).', fn: () => { reset(); v.setOpacity(0.18); v.setHighlight(['thalamus', 'caudate', 'putamen', 'pallidum']); v.setView('oblique'); } },
      { t: '8 · Limbic structures in the temporal lobe', d: 'The hippocampus (memory and space) and, in front of it, the amygdala (emotion).', fn: () => { reset(); v.setOpacity(0.18); v.setHighlight(['hippocampus', 'amygdala']); v.setView('oblique'); } },
      { t: '9 · Brainstem & cerebellum', d: 'The brainstem links brain and spinal cord; the cerebellum (“little brain”) sits behind it and coordinates movement.', fn: () => { reset(); v.setOpacity(0.35); v.setHighlight(['brainstem', 'cerebellum']); v.setView('left'); } },
    ];
    function reset() { v.setOpacity(1); v.setCut('x', 1); v.setHemisphere('left', true); v.setHemisphere('right', true); v.setShowAll(true); v.setSubcortical(true); }
    let i = 0;
    const title = h('h3', { style: { margin: 0 } }), text = h('p', { style: { margin: '.3rem 0 .8rem' } });
    const prev = button('← Back', () => go(i - 1)), next = button('Next →', () => go(i + 1), 'btn small primary');
    const dots = h('span', { style: { color: 'var(--muted)', fontSize: '.85rem' } });
    function go(k) { i = clamp(k, 0, steps.length - 1); title.textContent = steps[i].t; text.textContent = steps[i].d; dots.textContent = `${i + 1} / ${steps.length}`; v.ready.then(() => !v.disposed && !v.failed && steps[i].fn()); }
    body.append(title, text, h('div', { class: 'row' }, prev, next, dots)); go(0);
    return () => v.ready.then(() => { if (!v.disposed && !v.failed) reset(); });
  },
};

/* ------------------------------------------------------------------ L4 */
export const illuminant = {
  title: 'Why colour constancy is ill-posed: L = R × I',
  caption: 'The light reaching your eye (L) is the product of the surface’s reflectance (R) and the illuminant (I). Different (R, I) pairs can give exactly the same L — so the eye cannot recover R from L alone without assumptions about I.',
  build(body) {
    const rgb = c => `rgb(${c.map(x => Math.round(clamp(x, 0, 1) * 255)).join(',')})`;
    const illum = t => [1 - 0.35 * Math.max(0, t), 1 - 0.18 * Math.abs(t), 1 - 0.55 * Math.max(0, -t)];
    const col = h('input', { type: 'color', value: '#c9a227', style: { width: '3rem', height: '2rem', border: 0, background: 'none' } });
    const i1 = slider('Illuminant 1 (warm ← → cool)', { min: -1, max: 1, step: 0.01, value: -0.6, fmt: v => v.toFixed(2) });
    const i2 = slider('Illuminant 2 (warm ← → cool)', { min: -1, max: 1, step: 0.01, value: 0.7, fmt: v => v.toFixed(2) });
    const out = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1rem', marginTop: '.8rem' } });
    const sw = (label, c, extra) => h('div', { style: { textAlign: 'center', fontSize: '.8rem', color: 'var(--muted)' } }, h('div', { style: { height: '56px', borderRadius: '10px', background: rgb(c), border: '1px solid var(--line)' } }), label, extra || '');
    function draw() {
      const hex = col.value, R = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
      const I1 = illum(i1.get()), L = R.map((r, k) => r * I1[k]), I2 = illum(i2.get());
      const R2 = L.map((l, k) => l / I2[k]); const ok = R2.every(x => x <= 1.0001);
      out.innerHTML = '';
      out.append(
        h('div', {}, h('b', {}, 'World 1'), h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.4rem', marginTop: '.3rem' } }, sw('surface R', R), sw('× light I', I1), sw('= light at eye L', L))),
        h('div', {}, h('b', {}, 'World 2 — same L!'), h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.4rem', marginTop: '.3rem' } }, sw('surface R′', R2.map(x => clamp(x, 0, 1))), sw('× light I′', I2), sw('= light at eye L', L))),
        h('p', { style: { gridColumn: '1/-1', margin: 0, fontSize: '.9rem' } }, ok ? 'The eye receives the same L in both worlds, yet the surfaces (left swatches) are different colours. The visual system must guess which world it is in — using assumptions such as “the illuminant is usually fairly neutral” — and that is why the famous dress can look different to different people.' : 'World 2 would need a reflectance above 100% (physically impossible), so these two lights cannot both explain this L. Try a similar illuminant.'));
    }
    col.addEventListener('input', draw);
    [i1, i2].forEach(s => s.input.addEventListener('input', draw));
    body.append(h('div', { class: 'ctl' }, h('label', {}, 'Surface colour (R)'), col), i1.el, i2.el, out); draw();
  },
};

/* ------------------------------------------------------------------ L5 */
export const methodsMap = {
  title: 'The methods map: space vs. time',
  caption: 'Each method sits somewhere on a trade-off between spatial and temporal resolution. Diamonds can test causality; circles can’t. Hover a point for details.',
  build(body) {
    const M = [
      { n: 'Single neurons (animal / patient)', s: 0.05, t: 0.001, inv: true, causal: false, d: 'Spikes from one neuron. Needs electrodes in the brain — mostly animals; rare in human patients.' },
      { n: 'Intracranial EEG (ECoG)', s: 2, t: 0.003, inv: true, causal: false, d: 'Electrodes on the brain surface in neurosurgery patients: ~2 mm patches, millisecond timing.' },
      { n: 'Electrical stimulation', s: 3, t: 0.01, inv: true, causal: true, d: 'Stimulating a patch of cortex in patients can create or disrupt percepts — direct causal evidence.' },
      { n: 'MEG', s: 10, t: 0.001, inv: false, causal: false, d: 'Magnetic fields of neural currents. Millisecond timing, poor localisation (inverse problem).' },
      { n: 'EEG / ERPs', s: 30, t: 0.001, inv: false, causal: false, d: 'Scalp electrodes sum across huge numbers of neurons: great timing, poor spatial resolution.' },
      { n: 'fMRI', s: 2, t: 3, inv: false, causal: false, d: 'BOLD signal peaks 5–6 s after neural activity. Best spatial resolution in healthy people (~1 mm at best).' },
      { n: 'TMS', s: 15, t: 0.02, inv: false, causal: true, d: 'A magnetic pulse transiently disrupts cortex under the coil (~1–2 cm). Causal; can’t reach deep regions.' },
      { n: 'Lesion patients', s: 25, t: 200, inv: false, causal: true, d: 'Natural experiments: damage is large and permanent; causal but coarse.' },
      { n: 'Diffusion tractography', s: 2, t: 200, inv: false, causal: false, d: 'Structural connectivity from water diffusion in white matter — a static map (no timing).' },
    ];
    const W = 640, H = 330, L = 60, B = 40, T = 12, Rr = 14;
    const fx = t => L + (Math.log10(t) + 3) / 6 * (W - L - Rr), fy = s => T + (1 - (Math.log10(s) + 1.7) / 4.1) * (H - T - B);
    let hover = null, onlyNon = false, onlyCausal = false;
    const tip = h('div', { class: 'stat', style: { marginTop: '.5rem', minHeight: '3.6rem' } }, 'Hover a point.');
    const vis = () => M.filter(m => (!onlyNon || !m.inv) && (!onlyCausal || m.causal));
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H); g.font = '11px system-ui'; g.textAlign = 'center';
      g.strokeStyle = '#1d2744'; g.fillStyle = '#97a3c0';
      [[1e-3, '1 ms'], [1e-2, '10 ms'], [0.1, '0.1 s'], [1, '1 s'], [10, '10 s'], [100, '100 s+']].forEach(([t, l]) => { g.beginPath(); g.moveTo(fx(t), T); g.lineTo(fx(t), H - B); g.stroke(); g.fillText(l, fx(t), H - B + 14); });
      g.textAlign = 'right';
      [[0.1, '0.1 mm'], [1, '1 mm'], [10, '1 cm'], [100, '10 cm']].forEach(([s, l]) => { g.beginPath(); g.moveTo(L, fy(s)); g.lineTo(W - Rr, fy(s)); g.stroke(); g.fillText(l, L - 6, fy(s) + 4); });
      g.textAlign = 'center'; g.fillText('Temporal resolution (time scale of what you can resolve) →', (W + L) / 2, H - 6);
      g.save(); g.translate(12, H / 2); g.rotate(-Math.PI / 2); g.fillText('← finer      Spatial resolution      coarser →', 0, 0); g.restore();
      for (const m of vis()) {
        const x = fx(m.t), y = fy(m.s), col = m.inv ? '#fb7185' : '#5eead4';
        g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = m === hover ? 2.5 : 0; g.beginPath();
        if (m.causal) { g.moveTo(x, y - 9); g.lineTo(x + 9, y); g.lineTo(x, y + 9); g.lineTo(x - 9, y); g.closePath(); } else g.arc(x, y, 7, 0, 7);
        g.fill(); if (m === hover) g.stroke();
        g.fillStyle = '#e6ebf7'; g.textAlign = x > W - 150 ? 'right' : 'left'; g.fillText(m.n, x + (x > W - 150 ? -12 : 12), y + 4);
      }
    });
    c.addEventListener('pointermove', e => {
      const [px, py] = canvasPoint(c, e, W, H);
      const hit = vis().find(m => Math.hypot(fx(m.t) - px, fy(m.s) - py) < 12);
      if (hit !== hover) { hover = hit || null; c.redraw(); tip.innerHTML = hover ? `<b>${hover.n}</b><div style="color:var(--muted)">${hover.d}</div><div style="margin-top:.2rem">${hover.inv ? 'Invasive' : 'Non-invasive'} · ${hover.causal ? 'can test causality' : 'correlational'}</div>` : 'Hover a point.'; }
    });
    const mk = (l, fn) => { const i = h('input', { type: 'checkbox' }); i.addEventListener('change', () => { fn(i.checked); c.redraw(); }); return h('label', { style: { fontSize: '.88rem' } }, i, ' ', l); };
    body.append(h('div', { class: 'row', style: { marginBottom: '.5rem' } }, mk('Non-invasive only', v => (onlyNon = v)), mk('Can test causality only', v => (onlyCausal = v))), c, tip);
  },
};
