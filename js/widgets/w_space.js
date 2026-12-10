import { h, slider, button, canvas, canvasPoint, rng, gauss, clamp, lerp } from '../util.js';
import { loopWhile } from './w_basics.js';

/* ------------------------------------------------------------------ L8: ant path integration */
export const pathIntegration = {
  title: 'Dead reckoning: how does the ant know the way home?',
  caption: 'The ant integrates its own steps (direction × distance) into a running “home vector” — no landmarks needed. Errors in heading accumulate; and if the ant is displaced, it runs the same vector from the wrong place, exactly as in the experiment.',
  build(body) {
    const W = 620, H = 330, home = [W / 2, H / 2];
    let path = [home.slice()], steps = [], seed = 5, est = null, displaced = false;
    const noise = slider('Heading error per step (σ)', { min: 0, max: 40, step: 1, value: 6, fmt: v => v + '°' });
    const info = h('div', { class: 'stat', style: { marginTop: '.5rem' } }, 'Press “Forage” to send the ant out on a random walk.');
    function forage() {
      const r = rng(seed++); path = [home.slice()]; steps = []; let a = r() * 6.28, p = home.slice();
      for (let i = 0; i < 60; i++) { a += (r() - .5) * 1.4; const L = 9 + r() * 5; let q = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L];
        if (q[0] < 20 || q[0] > W - 20) { a = Math.PI - a; q = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L]; }
        if (q[1] < 20 || q[1] > H - 20) { a = -a; q = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L]; }
        steps.push([a, L]); path.push(q); p = q; }
      displaced = false; compute(); c.redraw();
    }
    function compute() {
      const r = rng(seed * 31); let vx = 0, vy = 0;
      for (const [a, L] of steps) { const e = a + gauss(r) * noise.get() * Math.PI / 180; vx += Math.cos(e) * L; vy += Math.sin(e) * L; }
      est = [vx, vy];
      const end = path[path.length - 1], start = displaced ? [clamp(end[0] + 160, 30, W - 30), clamp(end[1] - 90, 30, H - 30)] : end;
      est.start = start; est.end = [start[0] - vx, start[1] - vy];
      const trueEnd = displaced ? [home[0] + (start[0] - end[0]), home[1] + (start[1] - end[1])] : home;
      const err = Math.hypot(est.end[0] - (displaced ? est.end[0] : home[0]), 0);
      const dist = Math.hypot(est.end[0] - home[0], est.end[1] - home[1]);
      info.innerHTML = displaced ? `Displaced ant runs the <b>same vector</b> from the wrong place — it ends <b>${dist.toFixed(0)} px</b> from the nest and starts searching there.` : `After a ${steps.length}-step outbound path the ant ends its homeward run <b>${dist.toFixed(0)} px</b> from the nest (error from heading noise).`;
    }
    const c = canvas(W, H, g => {
      g.fillStyle = '#c9b38a'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 180; i++) { g.fillRect((i * 97) % W, (i * 53) % H, 2, 2); }
      g.strokeStyle = '#4b3a1f'; g.lineWidth = 2; g.beginPath(); path.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke();
      g.fillStyle = '#1f1500'; g.beginPath(); g.arc(...home, 9, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '12px system-ui'; g.fillText('nest', home[0] - 12, home[1] - 14);
      if (est && steps.length) {
        const end = path[path.length - 1]; g.fillStyle = '#16a34a'; g.beginPath(); g.arc(...end, 6, 0, 7); g.fill(); g.fillText('food', end[0] + 8, end[1] - 6);
        if (displaced) { g.setLineDash([4, 4]); g.strokeStyle = '#6b7280'; g.beginPath(); g.moveTo(...end); g.lineTo(...est.start); g.stroke(); g.setLineDash([]); g.fillStyle = '#6b7280'; g.fillText('picked up & moved', (end[0] + est.start[0]) / 2, (end[1] + est.start[1]) / 2 - 6); }
        g.setLineDash([7, 5]); g.strokeStyle = '#dc2626'; g.lineWidth = 3; g.beginPath(); g.moveTo(...est.start); g.lineTo(...est.end); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#dc2626'; g.beginPath(); g.arc(...est.end, 5, 0, 7); g.fill(); g.fillText('ant ends here', est.end[0] + 8, est.end[1] + 14);
      }
    });
    noise.input.addEventListener('input', () => { if (steps.length) { compute(); c.redraw(); } });
    body.append(h('div', { class: 'row', style: { marginBottom: '.4rem' } }, button('Forage (random outbound path)', forage, 'btn small primary'), button('Pick up & displace the ant', () => { if (steps.length) { displaced = !displaced; compute(); c.redraw(); } })), noise.el, c, info);
    forage();
  },
};

/* ------------------------------------------------------------------ L9: space cells */
export const spatialCells = {
  title: 'Place, grid, head-direction and border cells',
  caption: 'A virtual rat explores a box. Red dots are the spikes of one recorded neuron. Pick a cell type and watch its firing pattern emerge over time — or turn on “show field” to reveal the ideal pattern.',
  build(body) {
    const S = 300, W = 640, H = 330;
    const type = h('select', {}, ...[['place', 'Place cell (hippocampus)'], ['grid', 'Grid cell (entorhinal cortex)'], ['hd', 'Head-direction cell'], ['border', 'Border cell']].map(([v, l]) => h('option', { value: v }, l)));
    const spacing = slider('Grid spacing', { min: 0.25, max: 0.7, step: 0.01, value: 0.4, fmt: v => v.toFixed(2) });
    const orient = slider('Grid orientation', { min: 0, max: 59, step: 1, value: 15, fmt: v => v + '°' });
    const speed = slider('Simulation speed', { min: 1, max: 12, step: 1, value: 5, fmt: v => v + '×' });
    let showField = false;
    const rate = (x, y, th) => {
      const t = type.value;
      if (t === 'place') return 25 * Math.exp(-((x - 0.65) ** 2 + (y - 0.35) ** 2) / (2 * 0.1 ** 2));
      if (t === 'grid') { const k = 4 * Math.PI / (Math.sqrt(3) * spacing.get()), p = orient.get() * Math.PI / 180; let s = 0; for (let i = 0; i < 3; i++) { const a = p + i * Math.PI / 3; s += Math.cos(k * (Math.cos(a) * (x - .13) + Math.sin(a) * (y - .21))); } return 25 * Math.pow(clamp((s + 1.5) / 4.5, 0, 1), 2.2); }
      if (t === 'hd') return 25 * Math.exp(2.5 * (Math.cos(th - 1.0) - 1));
      return 25 * Math.exp(-x / 0.06);
    };
    let st, spikes, hdHist;
    const reset = () => { st = { x: 0.5, y: 0.5, th: 0.5, v: 0.22 }; spikes = []; hdHist = new Array(24).fill(0); };
    reset();
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H);
      const ox = 20, oy = 15;
      g.fillStyle = '#05080f'; g.fillRect(ox, oy, S, S);
      if (showField) { const n = 60, img = g.createImageData(1, 1); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const r = rate((i + .5) / n, (j + .5) / n, 1.0) / 25; g.fillStyle = `rgba(94,234,212,${(0.55 * r).toFixed(3)})`; g.fillRect(ox + i * S / n, oy + j * S / n, S / n + 1, S / n + 1); } }
      g.strokeStyle = '#25314f'; g.lineWidth = 2; g.strokeRect(ox, oy, S, S);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(ox + st.x * S, oy + st.y * S, 5, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(ox + st.x * S, oy + st.y * S); g.lineTo(ox + st.x * S + Math.cos(st.th) * 16, oy + st.y * S + Math.sin(st.th) * 16); g.stroke();
      g.fillStyle = '#fb7185'; spikes.forEach(([x, y]) => { g.beginPath(); g.arc(ox + x * S, oy + y * S, 2.4, 0, 7); g.fill(); });
      g.fillStyle = '#97a3c0'; g.font = '12px system-ui'; g.fillText(`${spikes.length} spikes`, ox, oy + S + 14);
      // right panel
      const cx = 480, cy = 165;
      if (type.value === 'hd') {
        g.strokeStyle = '#25314f'; g.beginPath(); g.arc(cx, cy, 90, 0, 7); g.stroke();
        const mx = Math.max(1, ...hdHist); g.fillStyle = '#fb7185';
        hdHist.forEach((v, i) => { const a0 = i / 24 * 6.283, a1 = (i + 1) / 24 * 6.283, r = 12 + 78 * v / mx; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, a0, a1); g.closePath(); g.fill(); });
        g.fillStyle = '#97a3c0'; g.textAlign = 'center'; g.fillText('Spikes by heading direction', cx, cy + 112); g.textAlign = 'left';
      } else {
        g.fillStyle = '#97a3c0'; g.fillText('Firing rate map (spikes ÷ time spent)', cx - 100, 22);
        const n = 24, size = 190, ox2 = cx - size / 2, oy2 = 40; const cnt = occ.spk, oc = occ.t;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const t = oc[i * n + j]; const r = t > 0.05 ? cnt[i * n + j] / t : 0; g.fillStyle = t > 0.05 ? `hsl(${260 - clamp(r / 20, 0, 1) * 230},80%,${20 + clamp(r / 20, 0, 1) * 40}%)` : '#0b1226'; g.fillRect(ox2 + i * size / n, oy2 + j * size / n, size / n + 0.5, size / n + 0.5); }
        g.strokeStyle = '#25314f'; g.strokeRect(ox2, oy2, size, size);
        if (type.value === 'grid') { g.fillStyle = '#97a3c0'; g.fillText('Hexagonal lattice of fields', cx - 80, oy2 + size + 18); }
      }
    });
    const occ = { spk: new Float32Array(576), t: new Float32Array(576) };
    const clear = () => { reset(); occ.spk.fill(0); occ.t.fill(0); };
    let last = performance.now();
    const stop = loopWhile(c, (t) => {
      const dt = Math.max(0, Math.min(0.05, (t - last) / 1000)) * speed.get(); last = t;
      st.th += (Math.random() - .5) * 2.2 * Math.sqrt(dt) + 0.0; st.x += Math.cos(st.th) * st.v * dt; st.y += Math.sin(st.th) * st.v * dt;
      if (st.x < 0.02 || st.x > 0.98) { st.th = Math.PI - st.th; st.x = clamp(st.x, 0.02, 0.98); } if (st.y < 0.02 || st.y > 0.98) { st.th = -st.th; st.y = clamp(st.y, 0.02, 0.98); }
      const idx = Math.floor(st.x * 24) * 24 + Math.floor(st.y * 24); occ.t[idx] += dt;
      const lam = rate(st.x, st.y, st.th) * dt; if (Math.random() < lam) { spikes.push([st.x, st.y]); occ.spk[idx] += 1; const a = ((st.th % 6.283) + 6.283) % 6.283; hdHist[Math.floor(a / 6.283 * 24)]++; if (spikes.length > 2500) spikes.shift(); }
      c.redraw();
    });
    type.addEventListener('change', clear); [spacing.input, orient.input].forEach(i => i.addEventListener('input', clear));
    const fld = h('input', { type: 'checkbox' }); fld.addEventListener('change', () => { showField = fld.checked; });
    body.append(h('div', { class: 'ctl' }, h('label', {}, 'Cell type'), type, h('label', { style: { minWidth: 'auto' } }, fld, ' show ideal field'), button('Clear', clear)), spacing.el, orient.el, speed.el, c);
    return stop;
  },
};

/* ------------------------------------------------------------------ L10: development curves (schematic) */
export const devCurves = {
  title: 'Brain development timeline (schematic)',
  caption: 'Schematic curves summarising the lecture’s points: neurons are mostly present at birth; volume doubles in the first year; synapses overshoot and are pruned; myelination continues into adolescence. Not measured data.',
  build(body) {
    const W = 620, H = 300, AMAX = 20;
    const vol = a => 1 - 0.64 * Math.exp(-a / 1.1), neu = () => 0.97, myl = a => 0.05 + 0.95 * (1 - Math.exp(-a / 5));
    const syn = a => a < 2 ? 0.25 + 1.35 * (1 - Math.exp(-a / 0.7)) / (1 - Math.exp(-2 / 0.7)) : 1 + 0.6 * Math.exp(-(a - 2) / 4);
    const defs = [['Neurons generated (prenatal)', neu, '#97a3c0'], ['Brain volume', vol, '#5eead4'], ['Synapse density', syn, '#fbbf24'], ['Myelination (white matter)', myl, '#a78bfa']];
    const age = slider('Age', { min: 0, max: AMAX, step: 0.1, value: 1, fmt: v => v < 1 ? `${Math.round(v * 12)} mo` : v.toFixed(1) + ' y', onInput: () => c.redraw() });
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H); const L = 46, R = 150, T = 12, B = 34;
      const X = a => L + a / AMAX * (W - L - R), Y = v => H - B - (v / 1.7) * (H - T - B);
      g.strokeStyle = '#1d2744'; g.fillStyle = '#97a3c0'; g.font = '11px system-ui'; g.textAlign = 'center';
      for (let a = 0; a <= AMAX; a += 5) { g.beginPath(); g.moveTo(X(a), T); g.lineTo(X(a), H - B); g.stroke(); g.fillText(a + ' y', X(a), H - B + 14); } g.fillText('Age (years)', (W - R) / 2 + L / 2, H - 6);
      g.textAlign = 'right'; [0, 0.5, 1, 1.5].forEach(v => { g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(W - R, Y(v)); g.stroke(); g.fillText(v === 1 ? 'adult = 1' : v, L - 4, Y(v) + 4); });
      for (const [n, f, col] of defs) { g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); for (let a = 0; a <= AMAX; a += 0.1) { a ? g.lineTo(X(a), Y(f(a))) : g.moveTo(X(a), Y(f(a))); } g.stroke(); g.fillStyle = col; g.textAlign = 'left'; g.fillText(n, W - R + 8, Y(f(AMAX)) + 4 + (n.startsWith('Brain') ? 14 : n.startsWith('Neurons') ? -2 : 0)); g.beginPath(); g.arc(X(age.get()), Y(f(age.get())), 4.5, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(age.get()), T); g.lineTo(X(age.get()), H - B); g.stroke(); g.setLineDash([]);
    });
    body.append(age.el, c);
  },
};

/* ------------------------------------------------------------------ L11: rewired ferrets */
export const rewired = {
  title: 'The rewired ferret experiment',
  caption: 'If a region’s function were fixed by genes, A1 would stay auditory. Instead it develops visual properties — input instructs cortex.',
  build(body) {
    let rewiredOn = false, guess = null;
    const svgNS = 'http://www.w3.org/2000/svg';
    const out = h('div', { class: 'stat', style: { marginTop: '.6rem', minHeight: '4rem' } });
    const holder = h('div');
    const box = (x, y, w, t, col, active) => `<rect x="${x}" y="${y}" width="${w}" height="44" rx="8" fill="${active ? col : '#1a2441'}" stroke="${col}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 27}" text-anchor="middle" fill="#fff" font-size="13" font-family="system-ui">${t}</text>`;
    const arrow = (x1, y1, x2, y2, col) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="3" fill="none" marker-end="url(#ah)"/>`;
    function draw() {
      const vis = '#38bdf8', aud = '#fbbf24';
      holder.innerHTML = `<svg viewBox="0 0 620 220" style="width:100%;max-width:640px"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#97a3c0"/></marker></defs>
        ${box(20, 20, 110, 'Eyes (retina)', vis, true)}${box(20, 150, 110, 'Ears (cochlea)', aud, true)}
        ${box(250, 20, 110, 'LGN (visual thal.)', vis, !rewiredOn)}${box(250, 150, 110, 'MGN (auditory thal.)', aud, true)}
        ${box(480, 20, 110, 'V1', vis, true)}${box(480, 150, 110, rewiredOn ? 'A1 → sees!' : 'A1', rewiredOn ? vis : aud, true)}
        ${arrow(130, 42, 250, 42, rewiredOn ? '#3b4a6b' : vis)}${arrow(360, 42, 480, 42, vis)}${arrow(130, 172, 250, 172, aud)}${arrow(360, 172, 480, 172, aud)}
        ${rewiredOn ? arrow(130, 52, 250, 150, vis) : ''}
        <text x="305" y="105" text-anchor="middle" fill="#97a3c0" font-size="12" font-family="system-ui">${rewiredOn ? 'Surgery at birth: retina → MGN → A1' : 'Normal wiring'}</text></svg>`;
    }
    function reveal() {
      out.innerHTML = rewiredOn ? `${guess === 'v1' ? '✅ ' : ''}<b>A1 became visual:</b> its neurons respond to visual stimuli, it developed orientation columns like V1, and the ferret behaves as if it sees when these neurons are active (Sur, Roe, von Melchner). Input — through its connections — instructs the cortex. But it is still partly auditory-like in other respects, and a ferret isn’t a human…` : 'Press “Rewire at birth” and make a prediction first.';
    }
    const toggle = button('Rewire at birth', () => { rewiredOn = !rewiredOn; toggle.textContent = rewiredOn ? 'Restore normal wiring' : 'Rewire at birth'; draw(); reveal(); }, 'btn small primary');
    const q = h('div', { class: 'row', style: { marginBottom: '.5rem' } }, h('span', { style: { color: 'var(--muted)', fontSize: '.88rem' } }, 'Predict: after rewiring, A1 will…'),
      ...[['aud', 'stay auditory'], ['v1', 'become V1-like'], ['none', 'be silent']].map(([k, l]) => button(l, () => { guess = k; out.innerHTML = '<span style="color:var(--muted)">Your guess is saved — now rewire!</span>'; })));
    body.append(q, toggle, holder, out); draw(); reveal();
  },
};

/* ------------------------------------------------------------------ L12: population vector */
export const popVector = {
  title: 'Decoding movement direction from a neural population',
  caption: 'Each motor-cortex neuron is broadly tuned to a preferred direction (thin arrows, length = firing rate). Summing them gives the population vector (thick). Click or drag in the circle to choose the intended direction.',
  build(body) {
    const W = 520, H = 300, cx = 150, cy = 150, R = 120;
    const nN = slider('Number of neurons', { min: 3, max: 200, step: 1, value: 30, fmt: v => v, onInput: () => regen() });
    const nz = slider('Spiking noise', { min: 0, max: 1, step: 0.05, value: 0.4, fmt: v => v.toFixed(2), onInput: () => regen() });
    let target = 0.6, pds = [], rates = [], pv = [0, 0], seed = 1; const stats = h('div', { class: 'stat' });
    function regen() {
      const r = rng(seed); const N = nN.get(); pds = Array.from({ length: N }, () => r() * 6.283);
      const sim = () => { const rr = pds.map(p => Math.max(0, 10 + 8 * Math.cos(target - p) + gauss(r) * nz.get() * 10)); let x = 0, y = 0; rr.forEach((v, i) => { x += (v - 10) * Math.cos(pds[i]); y += (v - 10) * Math.sin(pds[i]); }); return [rr, x, y]; };
      [rates, pv[0], pv[1]] = sim();
      let err = 0; for (let k = 0; k < 150; k++) { const [, x, y] = sim(); let d = Math.abs(Math.atan2(y, x) - target); d = Math.min(d, 6.283 - d); err += d; }
      const e = ((Math.atan2(pv[1], pv[0]) - target + 9.4248) % 6.2832) - 3.1416;
      stats.innerHTML = `This trial: error <b>${(Math.abs(e) * 180 / Math.PI).toFixed(0)}°</b> · mean error with ${N} neurons: <b>${(err / 150 * 180 / Math.PI).toFixed(0)}°</b>`; c.redraw();
    }
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H); g.strokeStyle = '#25314f'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      pds.forEach((p, i) => { const L = rates[i] * 3.2; g.strokeStyle = 'rgba(167,139,250,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(p) * L, cy - Math.sin(p) * L); g.stroke(); });
      g.strokeStyle = '#5eead4'; g.lineWidth = 3; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(target) * R, cy - Math.sin(target) * R); g.stroke(); g.setLineDash([]);
      const m = Math.hypot(pv[0], pv[1]) || 1, L = Math.min(R, 0.9 * R); g.strokeStyle = '#fbbf24'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + pv[0] / m * L, cy - pv[1] / m * L); g.stroke();
      g.fillStyle = '#97a3c0'; g.font = '12px system-ui'; g.fillText('Intended direction', 300, 40); g.fillStyle = '#5eead4'; g.fillRect(300, 48, 30, 3);
      g.fillStyle = '#97a3c0'; g.fillText('Population vector (decoded)', 300, 80); g.fillStyle = '#fbbf24'; g.fillRect(300, 88, 30, 4);
      g.fillStyle = '#97a3c0'; g.fillText('Single-neuron tuning (preferred dir.)', 300, 120); g.fillStyle = '#a78bfa'; g.fillRect(300, 128, 30, 2);
    });
    const set = e => { if (e.buttons === 1 || e.type === 'pointerdown') { const [x, y] = canvasPoint(c, e, W, H); target = Math.atan2(cy - y, x - cx); regen(); } };
    c.addEventListener('pointerdown', set); c.addEventListener('pointermove', set); c.style.cursor = 'crosshair';
    body.append(nN.el, nz.el, button('Re-draw noise', () => { seed++; regen(); }), c, stats); regen();
  },
};
