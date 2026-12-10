import { h, slider, button, canvas, rng, gauss, corr, clamp } from '../util.js';

/* ------------------------------------------------------------------ L6: BOLD simulator */
const gammaPdf = (t, k, fact) => (t <= 0 ? 0 : Math.pow(t, k - 1) * Math.exp(-t) / fact);
const hrf = t => gammaPdf(t, 6, 120) - gammaPdf(t, 16, 1307674368000) / 6; // canonical double-gamma, peak ≈ 5 s

export const hrfSim = {
  title: 'BOLD simulator: why timing matters in fMRI design',
  caption: 'Neural events (top) are convolved with a sluggish hemodynamic response (peaks ≈ 5–6 s). Responses to successive events add up almost linearly. Try 1 event, a block, and rapid events — which gives the biggest signal? Which lets you separate events?',
  build(body) {
    const W = 640, H = 300, T = 70, dt = 0.1;
    const mode = h('select', {}, ...[['single', 'One event'], ['block', 'Blocked design (clumped)'], ['rapid', 'Rapid event-related'], ['spaced', 'Slow event-related']].map(([v, l]) => h('option', { value: v }, l)));
    mode.value = 'block';
    const dur = slider('Event duration', { min: 0.5, max: 12, step: 0.5, value: 1, fmt: v => v + ' s' });
    const isi = slider('Time between event onsets', { min: 1, max: 20, step: 0.5, value: 2, fmt: v => v + ' s' });
    const noise = slider('Measurement noise', { min: 0, max: 1, step: 0.05, value: 0, fmt: v => v.toFixed(2) });
    const stats = h('div', { class: 'stat' });
    const r = rng(7); const nz = Array.from({ length: T / dt }, () => gauss(r));
    function events() {
      if (mode.value === 'single') return [[2, dur.get()]];
      if (mode.value === 'block') { const e = []; for (let t = 2; t < 26; t += isi.get()) e.push([t, dur.get()]); return e; }
      if (mode.value === 'rapid') { const e = []; for (let t = 2, i = 0; t < 60; t += 2 + (i++ % 3) * 1.5) e.push([t, 0.5]); return e; }
      const e = []; for (let t = 2; t < 60; t += 14) e.push([t, 1]); return e;
    }
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H);
      const ev = events(), n = T / dt, s = new Float32Array(n), bold = new Float32Array(n);
      ev.forEach(([t0, d]) => { for (let t = t0; t < t0 + d && t < T; t += dt) s[Math.round(t / dt)] = 1; });
      const kern = []; for (let t = 0; t < 32; t += dt) kern.push(hrf(t));
      for (let i = 0; i < n; i++) { let a = 0; for (let j = 0; j < kern.length && j <= i; j++) a += s[i - j] * kern[j]; bold[i] = a * dt; }
      const peak = Math.max(...bold); const single = (() => { let m = 0; for (let t = 0; t < 30; t += dt) { let a = 0; for (let u = 0; u < 0.5; u += dt) a += hrf(t - u) * dt; m = Math.max(m, a); } return m; })();
      const X = t => 40 + t / T * (W - 56);
      // stimulus
      g.fillStyle = '#97a3c0'; g.font = '11px system-ui'; g.fillText('Neural events', 6, 14);
      g.fillStyle = '#a78bfa'; ev.forEach(([t0, d]) => g.fillRect(X(t0), 22, Math.max(2, X(t0 + d) - X(t0)), 26));
      // bold
      const Y0 = 70, Y1 = 270, ymax = Math.max(0.12, peak * 1.15), Y = v => Y1 - (v / ymax) * (Y1 - Y0 - 20);
      g.strokeStyle = '#25314f'; g.beginPath(); g.moveTo(40, Y(0)); g.lineTo(W - 16, Y(0)); g.stroke();
      g.fillStyle = '#97a3c0'; g.fillText('BOLD signal (simulated)', 6, 66);
      const nn = noise.get(); if (nn > 0) { g.strokeStyle = 'rgba(151,163,192,.55)'; g.beginPath(); for (let i = 0; i < n; i++) { const x = X(i * dt), y = Y(bold[i] + nz[i] * nn * 0.03); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      g.strokeStyle = '#5eead4'; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i < n; i++) { const x = X(i * dt), y = Y(bold[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.lineWidth = 1;
      g.fillStyle = '#97a3c0'; for (let t = 0; t <= T; t += 10) g.fillText(t + ' s', X(t) - 8, 290);
      stats.innerHTML = `<b>${(peak / single).toFixed(1)}×</b> the peak of a single brief event · ${ev.length} event(s)`;
    });
    [mode, dur.input, isi.input, noise.input].forEach(el => el.addEventListener('input', () => c.redraw()));
    body.append(h('div', { class: 'ctl' }, h('label', {}, 'Design'), mode), dur.el, isi.el, noise.el, c, stats);
  },
};

/* ------------------------------------------------------------------ L6: 2×2 factorial */
export const factorial = {
  title: 'Main effects and interactions (2 × 2 design)',
  caption: 'Factors: stimulus category (faces/objects) × attention (attended/unattended). The interaction asks whether the effect of one factor depends on the other — look for non-parallel lines.',
  build(body) {
    const W = 520, H = 250;
    const s = { FA: 3, OA: 1, FU: 3, OU: 1 };
    const sl = {
      FA: slider('Faces, attended', { min: 0, max: 4, step: 0.1, value: s.FA, fmt: v => v.toFixed(1), onInput: v => { s.FA = v; c.redraw(); } }),
      OA: slider('Objects, attended', { min: 0, max: 4, step: 0.1, value: s.OA, fmt: v => v.toFixed(1), onInput: v => { s.OA = v; c.redraw(); } }),
      FU: slider('Faces, unattended', { min: 0, max: 4, step: 0.1, value: s.FU, fmt: v => v.toFixed(1), onInput: v => { s.FU = v; c.redraw(); } }),
      OU: slider('Objects, unattended', { min: 0, max: 4, step: 0.1, value: s.OU, fmt: v => v.toFixed(1), onInput: v => { s.OU = v; c.redraw(); } }),
    };
    const out = h('div', { class: 'row' });
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H);
      const x0 = 80, x1 = 400, y0 = 20, y1 = 200, Y = v => y1 - v / 4 * (y1 - y0);
      g.strokeStyle = '#25314f'; g.strokeRect(x0 - 40, y0 - 10, x1 - x0 + 80, y1 - y0 + 20); g.fillStyle = '#97a3c0'; g.font = '11px system-ui'; g.textAlign = 'center';
      g.fillText('Objects', x0, 222); g.fillText('Faces', x1, 222); g.textAlign = 'right'; for (let v = 0; v <= 4; v++) g.fillText(v, x0 - 46, Y(v) + 4);
      const line = (a, b, col, label) => { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, Y(a)); g.lineTo(x1, Y(b)); g.stroke(); [[x0, a], [x1, b]].forEach(([x, v]) => { g.beginPath(); g.arc(x, Y(v), 5, 0, 7); g.fill(); }); g.textAlign = 'left'; g.fillText(label, x1 + 12, Y(b) + 4); };
      line(s.OA, s.FA, '#5eead4', 'Attended'); line(s.OU, s.FU, '#fbbf24', 'Unattended');
      g.fillStyle = '#97a3c0'; g.textAlign = 'left'; g.fillText('FFA response →', 6, 14);
      const cat = ((s.FA + s.FU) - (s.OA + s.OU)) / 2, att = ((s.FA + s.OA) - (s.FU + s.OU)) / 2, inter = (s.FA - s.OA) - (s.FU - s.OU);
      const f = v => Math.abs(v) < 0.25 ? 'none' : v.toFixed(2);
      out.innerHTML = ''; [['Main effect of category', cat], ['Main effect of attention', att], ['Interaction', inter]].forEach(([l, v]) => out.append(h('div', { class: 'stat' }, l, h('b', {}, f(v)))));
    });
    const preset = (name, a) => button(name, () => { Object.assign(s, a); Object.entries(sl).forEach(([k, w]) => w.set(s[k])); c.redraw(); });
    body.append(h('div', { class: 'row', style: { marginBottom: '.5rem' } },
      preset('Category only', { FA: 3, OA: 1, FU: 3, OU: 1 }), preset('Attention only', { FA: 3, OA: 3, FU: 1, OU: 1 }), preset('Both, no interaction', { FA: 3.5, OA: 2, FU: 2, OU: 0.5 }), preset('Interaction', { FA: 3.5, OA: 1, FU: 1, OU: 1 })),
      c, out, ...Object.values(sl).map(w => w.el));
  },
};

/* ------------------------------------------------------------------ L7: MVPA */
export const mvpa = {
  title: 'MVPA: does the pattern across voxels distinguish categories?',
  caption: 'Haxby’s correlation method: if r(within category) > r(between categories), the region contains information about the categories — even when the average response is the same. Increase noise to see why you need many trials/voxels.',
  build(body) {
    const NV = 20;
    const sig = slider('Category information (pattern difference)', { min: 0, max: 1.5, step: 0.05, value: 0.8, fmt: v => v.toFixed(2) });
    const noi = slider('Noise', { min: 0.2, max: 3, step: 0.1, value: 1, fmt: v => v.toFixed(1) });
    let seed = 3;
    const sim = (rand) => {
      const a = Array.from({ length: NV }, () => gauss(rand)), b = Array.from({ length: NV }, () => gauss(rand)), base = Array.from({ length: NV }, () => gauss(rand) * 0.8);
      const mk = pat => pat.map((v, i) => base[i] + v * sig.get() + gauss(rand) * noi.get());
      const AE = mk(a), AO = mk(a), BE = mk(b), BO = mk(b);
      return { AE, AO, BE, BO, within: (corr(AE, AO) + corr(BE, BO)) / 2, between: (corr(AE, BO) + corr(BE, AO)) / 2, r: [corr(AE, AO), corr(BE, BO), corr(AE, BO), corr(BE, AO)] };
    };
    const strips = h('div', { style: { display: 'grid', gap: '.35rem', marginTop: '.6rem' } });
    const res = h('div', { class: 'row', style: { marginTop: '.6rem' } });
    const acc = h('div', { class: 'stat', style: { marginTop: '.6rem' } });
    const strip = (label, v) => {
      const cv = h('canvas', { width: NV * 18, height: 18, style: { width: '100%', maxWidth: NV * 18 + 'px', height: '18px', borderRadius: '4px' } }); const g = cv.getContext('2d');
      v.forEach((x, i) => { const t = clamp((x + 3) / 6, 0, 1); g.fillStyle = `rgb(${Math.round(30 + 225 * t)},${Math.round(40 + 120 * (1 - Math.abs(t - .5) * 2))},${Math.round(255 - 225 * t)})`; g.fillRect(i * 18, 0, 18, 18); });
      return h('div', { style: { display: 'grid', gridTemplateColumns: '9rem 1fr', alignItems: 'center', gap: '.5rem', fontSize: '.82rem', color: 'var(--muted)' } }, label, cv);
    };
    function run() {
      const d = sim(rng(seed));
      strips.innerHTML = ''; strips.append(strip('Chairs · even runs', d.AE), strip('Chairs · odd runs', d.AO), strip('Cars · even runs', d.BE), strip('Cars · odd runs', d.BO));
      res.innerHTML = '';
      const f = v => v.toFixed(2);
      res.append(h('div', { class: 'stat' }, 'r(within)', h('b', {}, f(d.within))), h('div', { class: 'stat' }, 'r(between)', h('b', {}, f(d.between))),
        h('div', { class: 'stat', style: { borderColor: d.within > d.between ? 'var(--accent)' : 'var(--rose)' } }, 'Verdict', h('b', {}, d.within > d.between ? 'Can discriminate' : 'No evidence')));
      let ok = 0; const R = rng(99); for (let i = 0; i < 300; i++) { const s = sim(R); if (s.within > s.between) ok++; }
      acc.innerHTML = `Across 300 simulated experiments with these settings, <b>r(within) &gt; r(between) in ${(ok / 3).toFixed(0)}%</b> (chance = 50%).`;
    }
    [sig.input, noi.input].forEach(el => el.addEventListener('input', run));
    body.append(sig.el, noi.el, button('New random experiment', () => { seed++; run(); }, 'btn small primary'), strips, res, acc);
    run();
  },
};
