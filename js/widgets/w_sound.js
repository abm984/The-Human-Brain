import { h, slider, button, canvas, canvasPoint, rng, gauss, corr, clamp } from '../util.js';

const erf = x => { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); };
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));

/* ------------------------------------------------------------------ L13: Weber's law */
export const weber = {
  title: 'Weber’s law and the approximate number system',
  caption: 'Accuracy depends on the ratio of the two numbers, not on their difference. A smaller Weber fraction w means a sharper “number sense” (adults ≈ 0.15–0.25; young infants are much coarser). Dot size and spacing are not controlled here — real experiments control them.',
  build(body) {
    const W = 620, H = 330;
    const n1 = slider('Dots on the left', { min: 8, max: 40, step: 1, value: 16, fmt: v => v, onInput: () => trial() });
    const ratio = slider('Ratio (right ÷ left)', { min: 1.05, max: 2, step: 0.05, value: 1.5, fmt: v => v.toFixed(2), onInput: () => trial() });
    const w = slider('Weber fraction w', { min: 0.08, max: 0.6, step: 0.01, value: 0.2, fmt: v => v.toFixed(2), onInput: () => c.redraw() });
    let left = [], right = [], n2 = 24, sideMore = 'right', score = [0, 0]; const msg = h('div', { class: 'stat', style: { marginTop: '.5rem' } }, 'Which side has more dots? Click a button (no counting!).');
    const P = (a, b, ww) => Phi(Math.abs(a - b) / (ww * Math.sqrt(a * a + b * b)));
    function scatter(n, r) { const pts = []; let guard = 0; while (pts.length < n && guard++ < 4000) { const p = [r() * 250 + 10, r() * 150 + 10]; if (pts.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 11)) pts.push(p); } return pts; }
    let seed = 1;
    function trial() { const r = rng(seed++); const a = n1.get(); const b = Math.round(a * ratio.get()); sideMore = r() < 0.5 ? 'left' : 'right'; const [nl, nr] = sideMore === 'left' ? [b, a] : [a, b]; left = scatter(nl, r); right = scatter(nr, r); n2 = b; c.redraw(); }
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H);
      [[left, 10], [right, 330]].forEach(([pts, ox]) => { g.fillStyle = '#05080f'; g.fillRect(ox, 10, 270, 170); g.fillStyle = '#e6ebf7'; pts.forEach(p => { g.beginPath(); g.arc(ox + p[0], 10 + p[1], 4, 0, 7); g.fill(); }); });
      // psychometric curve
      const X0 = 50, X1 = 590, Y0 = 205, Y1 = 310, X = r => X0 + (r - 1) / 1 * (X1 - X0), Y = p => Y1 - (p - 0.5) / 0.5 * (Y1 - Y0);
      g.strokeStyle = '#25314f'; g.strokeRect(X0, Y0, X1 - X0, Y1 - Y0); g.fillStyle = '#97a3c0'; g.font = '11px system-ui'; g.textAlign = 'center';
      [1, 1.25, 1.5, 1.75, 2].forEach(r => g.fillText(r.toFixed(2), X(r), Y1 + 13)); g.fillText('Ratio of the two numbers →', (X0 + X1) / 2, H - 2); g.textAlign = 'right'; [0.5, 0.75, 1].forEach(p => g.fillText(Math.round(p * 100) + '%', X0 - 4, Y(p) + 4));
      g.strokeStyle = '#a78bfa'; g.lineWidth = 2.5; g.beginPath(); for (let r = 1.01; r <= 2; r += 0.01) { const y = Y(P(16, 16 * r, w.get())); r < 1.02 ? g.moveTo(X(r), y) : g.lineTo(X(r), y); } g.stroke();
      const rr = n2 / n1.get(), pc = P(n1.get(), n2, w.get()); g.fillStyle = '#5eead4'; g.beginPath(); g.arc(X(clamp(rr, 1, 2)), Y(pc), 6, 0, 7); g.fill(); g.textAlign = 'left'; g.fillStyle = '#e6ebf7'; g.fillText(`Predicted accuracy at this ratio: ${(pc * 100).toFixed(0)}%`, X0 + 8, Y0 + 16);
    });
    const answer = side => { const ok = side === sideMore; score[ok ? 0 : 1]++; msg.innerHTML = `${ok ? '✅ Correct' : '❌ Wrong'} — ${sideMore} had more (${Math.max(left.length, right.length)} vs ${Math.min(left.length, right.length)}). Score: <b>${score[0]}</b> / ${score[0] + score[1]}`; trial(); };
    body.append(c, h('div', { class: 'row', style: { margin: '.4rem 0' } }, button('◀ Left has more', () => answer('left')), button('Right has more ▶', () => answer('right'))), msg, n1.el, ratio.el, w.el);
    trial();
  },
};

/* ------------------------------------------------------------------ L14: number neurons */
export const numberNeurons = {
  title: 'Number neurons: tuning curves on linear vs. logarithmic axes',
  caption: 'Each neuron prefers one numerosity. On a linear axis the curves for larger numbers are broader (like Weber’s law); on a log axis all curves have the same width. Slide the stimulus numerosity to see which neurons respond.',
  build(body) {
    const W = 620, H = 300, prefs = [1, 2, 3, 4, 6, 8, 12, 16], sigma = 0.32;
    let logAxis = false;
    const n = slider('Presented numerosity', { min: 1, max: 20, step: 1, value: 4, fmt: v => v, onInput: () => c.redraw() });
    const resp = (p, x) => Math.exp(-((Math.log(x) - Math.log(p)) ** 2) / (2 * sigma * sigma));
    const read = h('div', { class: 'stat', style: { marginTop: '.5rem' } });
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H); const L = 44, R = 12, T = 12, B = 70;
      const X = x => logAxis ? L + (Math.log(x) - 0) / Math.log(20) * (W - L - R) : L + (x - 1) / 19 * (W - L - R), Y = r => H - B - r * (H - T - B);
      g.strokeStyle = '#1d2744'; g.fillStyle = '#97a3c0'; g.font = '11px system-ui'; g.textAlign = 'center'; [1, 2, 4, 8, 16, 20].forEach(x => { g.beginPath(); g.moveTo(X(x), T); g.lineTo(X(x), H - B); g.stroke(); g.fillText(x, X(x), H - B + 14); }); g.fillText(logAxis ? 'Numerosity (log axis)' : 'Numerosity (linear axis)', W / 2, H - B + 30);
      prefs.forEach((p, i) => { g.strokeStyle = `hsl(${i * 40 + 160},70%,60%)`; g.lineWidth = 2.3; g.beginPath(); for (let x = 1; x <= 20; x += 0.1) { x === 1 ? g.moveTo(X(x), Y(resp(p, x))) : g.lineTo(X(x), Y(resp(p, x))); } g.stroke(); });
      g.strokeStyle = '#fff'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(n.get()), T); g.lineTo(X(n.get()), H - B); g.stroke(); g.setLineDash([]);
      const bw = (W - L - R) / prefs.length; prefs.forEach((p, i) => { const r = resp(p, n.get()); g.fillStyle = `hsl(${i * 40 + 160},70%,60%)`; g.fillRect(L + i * bw + 8, H - 24 - r * 20, bw - 16, r * 20 + 1); g.fillStyle = '#97a3c0'; g.textAlign = 'center'; g.fillText('pref ' + p, L + i * bw + bw / 2, H - 6); });
      const best = prefs.map((p, i) => [resp(p, n.get()), p]).sort((a, b) => b[0] - a[0])[0][1]; read.innerHTML = `Most active neuron prefers <b>${best}</b>. Neighbouring numbers (e.g. ${best === 1 ? '2' : best - 1} and ${best + 1}) also drive it — that overlap is why close numbers are confusable.`;
    });
    const tog = button('Switch to log axis', () => { logAxis = !logAxis; tog.textContent = logAxis ? 'Switch to linear axis' : 'Switch to log axis'; c.redraw(); }, 'btn small primary');
    body.append(tog, c, n.el, read);
  },
};

/* ------------------------------------------------------------------ audio helper */
let AC = null;
const audio = () => (AC ??= new (window.AudioContext || window.webkitAudioContext)());
function playTones(freqs, dur = 1.2, vol = 0.07) {
  const ac = audio(); ac.resume(); const t = ac.currentTime; const g = ac.createGain(); g.connect(ac.destination);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.04); g.gain.setValueAtTime(vol, t + dur - 0.1); g.gain.linearRampToValueAtTime(0, t + dur);
  freqs.forEach(f => { const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.connect(g); o.start(t); o.stop(t + dur + 0.05); });
}

/* ------------------------------------------------------------------ L15: cochlea tonotopy */
export const cochlea = {
  title: 'Tonotopy: where does a sound frequency land on the cochlea?',
  caption: 'High frequencies vibrate the base of the basilar membrane, low frequencies the apex (Greenwood map). The same low-to-high order is preserved up to primary auditory cortex. Press play (keep the volume low).',
  build(body) {
    const W = 620, H = 190; const f = slider('Frequency', { min: 1.3, max: 4.3, step: 0.01, value: 2.6, fmt: v => Math.round(10 ** v) + ' Hz', onInput: () => c.redraw() });
    const pos = hz => clamp(Math.log10(hz / 165.4 + 0.88) / 2.1, 0, 1); // 0 apex .. 1 base
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H); const x0 = 40, x1 = 580, y = 95;
      const grad = g.createLinearGradient(x0, 0, x1, 0); grad.addColorStop(0, '#fb7185'); grad.addColorStop(1, '#38bdf8');
      g.fillStyle = grad; g.beginPath(); g.moveTo(x0, y - 22); g.lineTo(x1, y - 8); g.lineTo(x1, y + 8); g.lineTo(x0, y + 22); g.closePath(); g.fill();
      g.fillStyle = '#e6ebf7'; g.font = '12px system-ui'; g.textAlign = 'center'; g.fillText('Apex (low frequencies)', x0 + 60, y + 52); g.fillText('Base (high frequencies, near oval window)', x1 - 100, y + 52);
      [[50, 'Hz'], [200, ''], [1000, ''], [4000, ''], [16000, '']].forEach(([hz]) => { const px = x0 + pos(hz) * (x1 - x0); g.strokeStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.moveTo(px, y - 28); g.lineTo(px, y - 36); g.stroke(); g.fillStyle = '#97a3c0'; g.fillText(hz >= 1000 ? hz / 1000 + 'k' : hz, px, y - 40); });
      const hz = 10 ** f.get(), px = x0 + pos(hz) * (x1 - x0);
      g.strokeStyle = '#fbbf24'; g.lineWidth = 2; g.beginPath(); for (let x = x0; x <= x1; x++) { const d = (x - px) / 40, a = 30 * Math.exp(-d * d) * Math.sin((x - px) * 0.45 + 1); const yy = y - 70 + (x < px ? a * Math.min(1, (x - x0) / (px - x0 + 1)) : a * 0.8 * Math.exp(-(x - px) / 20)); x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke();
      g.fillStyle = '#fbbf24'; g.fillText('peak of the travelling wave', px, y - 98 + 40);
      g.fillStyle = '#97a3c0'; g.fillText('Frequency (Hz, log scale)', (x0 + x1) / 2, 18);
    });
    body.append(f.el, button('▶ Play tone', () => playTones([10 ** f.get()]), 'btn small primary'), c);
  },
};

/* ------------------------------------------------------------------ L15: vowels */
export const vowel = {
  title: 'Vowels = a source (harmonics) shaped by formants',
  caption: 'Your vocal folds make a harmonic series (pitch = F0); the vocal tract’s resonances (formants F1, F2) boost some harmonics — which defines the vowel. Change the pitch: the formant peaks stay put, so the vowel stays the same.',
  build(body) {
    const V = { 'ah (father)': [730, 1090], 'ee (see)': [270, 2290], 'oo (boot)': [300, 870], 'eh (bed)': [530, 1840], 'ae (cat)': [660, 1720] };
    let cur = 'ah (father)'; let nodes = null;
    const f0 = slider('Pitch (F0)', { min: 80, max: 300, step: 1, value: 120, fmt: v => v + ' Hz', onInput: () => { c.redraw(); if (nodes) nodes.osc.frequency.value = f0.get(); } });
    const env = (f, F, Q = 6) => 1 / Math.sqrt(1 + (Q * (f / F - F / f)) ** 2);
    const c = canvas(620, 260, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, 620, 260); const [F1, F2] = V[cur], L = 40, R = 600, B = 220, T = 20, X = f => L + f / 4000 * (R - L);
      g.strokeStyle = '#1d2744'; g.fillStyle = '#97a3c0'; g.font = '11px system-ui'; g.textAlign = 'center'; [0, 1000, 2000, 3000, 4000].forEach(f => { g.beginPath(); g.moveTo(X(f), T); g.lineTo(X(f), B); g.stroke(); g.fillText(f, X(f), B + 14); }); g.fillText('Frequency (Hz)', (L + R) / 2, B + 32);
      g.strokeStyle = '#a78bfa'; g.lineWidth = 2; g.beginPath(); for (let f = 40; f <= 4000; f += 10) { const a = (env(f, F1, 5) + env(f, F2, 6) * 0.7); const y = B - a * (B - T) * 0.8; f === 40 ? g.moveTo(X(f), y) : g.lineTo(X(f), y); } g.stroke();
      g.strokeStyle = '#5eead4'; g.lineWidth = 2; for (let k = 1; k * f0.get() <= 4000; k++) { const f = k * f0.get(), a = (env(f, F1, 5) + env(f, F2, 6) * 0.7) * (1 / Math.sqrt(k)) * 1.6; g.beginPath(); g.moveTo(X(f), B); g.lineTo(X(f), B - Math.min(a, 1) * (B - T) * 0.8); g.stroke(); }
      g.fillStyle = '#a78bfa'; g.textAlign = 'center'; g.fillText('F1', X(F1), T + 8); g.fillText('F2', X(F2), T + 8); g.fillStyle = '#5eead4'; g.textAlign = 'left'; g.fillText('harmonics (spikes) × vocal-tract filter (purple)', L + 6, 14);
    });
    const play = () => { stop(); const ac = audio(); ac.resume(); const [F1, F2] = V[cur]; const osc = ac.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = f0.get(); const out = ac.createGain(); out.gain.value = 0.0; out.connect(ac.destination);
      [[F1, 1], [F2, 0.6]].forEach(([F, a]) => { const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = F; bp.Q.value = 7; const gg = ac.createGain(); gg.gain.value = a * 1.2; osc.connect(bp); bp.connect(gg); gg.connect(out); });
      out.gain.linearRampToValueAtTime(0.5, ac.currentTime + 0.05); osc.start(); nodes = { osc, out }; setTimeout(stop, 2000); };
    const stop = () => { if (nodes) { try { nodes.out.gain.linearRampToValueAtTime(0, audio().currentTime + 0.05); nodes.osc.stop(audio().currentTime + 0.08); } catch { /* already stopped */ } nodes = null; } };
    const btns = Object.keys(V).map(k => button(k, () => { cur = k; btns.forEach(b => b.classList.toggle('on', b.textContent === k)); c.redraw(); if (nodes) play(); }));
    btns[0].classList.add('on');
    body.append(h('div', { class: 'row' }, btns, button('▶ Play', play, 'btn small primary'), button('■ Stop', stop)), f0.el, c);
    return stop;
  },
};

/* ------------------------------------------------------------------ L16: musical intervals */
export const intervals = {
  title: 'Musical intervals are frequency ratios',
  caption: 'Simple ratios (2:1, 3:2, 4:3) give a regular, periodic combined waveform — what Westerners call consonant. But the Tsimane’ show no preference for consonance: the preference is likely learned, even though the acoustics are universal.',
  build(body) {
    const base = 220; const I = [['Unison', 1, 1], ['Minor 2nd', 16, 15], ['Major 3rd', 5, 4], ['Perfect 4th', 4, 3], ['Tritone', 45, 32], ['Perfect 5th', 3, 2], ['Octave', 2, 1]];
    let cur = 5;
    const c = canvas(620, 220, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, 620, 220); const [, n, d] = I[cur], f2 = base * n / d;
      const T = 0.045, x = t => 20 + t / T * 580; g.strokeStyle = '#1d2744'; g.beginPath(); g.moveTo(20, 110); g.lineTo(600, 110); g.stroke();
      const wave = (f, y, amp, col) => { g.strokeStyle = col; g.lineWidth = 1.5; g.beginPath(); for (let t = 0; t <= T; t += T / 700) { const v = Math.sin(2 * Math.PI * f * t) * amp; t ? g.lineTo(x(t), y - v) : g.moveTo(x(t), y - v); } g.stroke(); };
      wave(base, 40, 25, 'rgba(94,234,212,.8)'); wave(f2, 78, 25, 'rgba(251,191,36,.8)');
      g.strokeStyle = '#a78bfa'; g.lineWidth = 2.5; g.beginPath(); for (let t = 0; t <= T; t += T / 700) { const v = (Math.sin(2 * Math.PI * base * t) + Math.sin(2 * Math.PI * f2 * t)) * 28; t ? g.lineTo(x(t), 160 - v * 0.9) : g.moveTo(x(t), 160 - v * 0.9); } g.stroke();
      g.fillStyle = '#97a3c0'; g.font = '12px system-ui'; g.fillText(`${base} Hz`, 24, 18); g.fillText(`${f2.toFixed(1)} Hz`, 24, 62); g.fillText('sum (what your ear receives) — 45 ms', 24, 205);
    });
    const info = h('div', { class: 'stat' });
    const btns = I.map(([n, a, b], i) => button(`${n} (${a}:${b})`, () => { cur = i; btns.forEach((x, j) => x.classList.toggle('on', i === j)); upd(); }));
    function upd() { const [n, a, b] = I[cur]; info.innerHTML = `<b>${n}</b>: ${a}:${b} → the two waveforms realign every ${(1000 * a / base).toFixed(1)} ms (${a < 6 ? 'short period → regular, “consonant”' : 'long period → irregular, “dissonant”'}).`; c.redraw(); }
    btns[cur].classList.add('on'); upd();
    body.append(h('div', { class: 'row', style: { marginBottom: '.5rem' } }, btns), c, info, h('div', { class: 'row', style: { marginTop: '.5rem' } },
      button('▶ Together', () => playTones([base, base * I[cur][1] / I[cur][2]], 1.5), 'btn small primary'),
      button('▶ One after the other', () => { playTones([base], 0.7); setTimeout(() => playTones([base * I[cur][1] / I[cur][2]], 0.7), 750); })));
  },
};

/* ------------------------------------------------------------------ L17: RSA */
export const rsa = {
  title: 'Build a representational dissimilarity matrix (RDM)',
  caption: 'Dark = patterns are similar; bright = dissimilar. Choose a simulated “brain region”, add noise, and compare its RDM to model RDMs. RSA compares these matrices — not voxels — so regions, species and models can be compared.',
  build(body) {
    const items = [['Face A', [1, .2, 0, 0]], ['Face B', [1, .2, 0, 0]], ['Hand', [.1, 1, 0, .2]], ['Torso', [.2, 1, 0, 0]], ['House', [0, 0, 1, .2]], ['Beach', [0, 0, 1, 0]], ['Car', [0, 0, .2, 1]], ['Chair', [0, 0, .1, 1]]];
    const regions = { 'FFA-like': [3, .4, .3, .4], 'EBA-like': [.5, 3, .3, .4], 'PPA-like': [.3, .3, 3, .4], 'IT-like (mixed)': [1.5, 1.5, 1.5, 1.5], 'V1-like (no categories)': [0, 0, 0, 0] };
    let region = 'FFA-like'; const NV = 60; const rr = rng(11); const Wm = Array.from({ length: NV }, () => [gauss(rr), gauss(rr), gauss(rr), gauss(rr)]);
    const noise = slider('Noise', { min: 0, max: 2, step: 0.05, value: 0.5, fmt: v => v.toFixed(2), onInput: () => draw() });
    const models = { 'Category model (face/body/place/object)': (i, j) => [0, 0, 1, 1, 2, 2, 3, 3][i] === [0, 0, 1, 1, 2, 2, 3, 3][j] ? 0 : 1, 'Animacy model (faces+bodies vs. rest)': (i, j) => (i < 4) === (j < 4) ? 0 : 1 };
    const out = h('div', { class: 'row', style: { marginTop: '.5rem' } });
    const c = canvas(620, 290, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, 620, 290); const r = rng(5), w = regions[region], pats = items.map(([, f]) => Wm.map(row => row.reduce((s, wv, k) => s + wv * f[k] * w[k], 0) + gauss(r) * noise.get() * 1.2 + (region.startsWith('V1') ? gauss(r) * 0.0 : 0)));
      if (region.startsWith('V1')) items.forEach((it, i) => { const base = rng(100 + (i < 2 ? 0 : i)); pats[i] = Wm.map((_, v) => gauss(base) * 0.8 + gauss(r) * noise.get()); });
      const D = items.map((_, i) => items.map((_, j) => 1 - corr(pats[i], pats[j])));
      const mx = Math.max(...D.flat()), S = 26, ox = 90, oy = 72; g.font = '11px system-ui'; g.textAlign = 'right';
      items.forEach(([n], i) => { g.fillStyle = '#97a3c0'; g.fillText(n, ox - 6, oy + i * S + 17); g.save(); g.translate(ox + i * S + 15, oy - 6); g.rotate(-0.8); g.textAlign = 'left'; g.fillText(n, 0, 0); g.restore(); g.textAlign = 'right'; });
      D.forEach((row, i) => row.forEach((d, j) => { const t = d / mx; g.fillStyle = `hsl(${280 - t * 250},75%,${12 + t * 48}%)`; g.fillRect(ox + j * S, oy + i * S, S - 1, S - 1); }));
      // model correlations
      const tri = (fn) => { const a = []; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) a.push(fn(i, j)); return a; };
      const neural = tri((i, j) => D[i][j]); out.innerHTML = '';
      Object.entries(models).forEach(([n, fn]) => { const rv = corr(neural, tri(fn)); out.append(h('div', { class: 'stat' }, n, h('b', {}, 'r = ' + (isFinite(rv) ? rv.toFixed(2) : '–')))); });
      // model RDM drawn small
      g.fillStyle = '#97a3c0'; g.textAlign = 'left'; g.fillText('Category model RDM', 360, 62); const m = models['Category model (face/body/place/object)'];
      items.forEach((_, i) => items.forEach((_, j) => { g.fillStyle = m(i, j) ? '#fbbf24' : '#1a2441'; g.fillRect(360 + j * 14, 72 + i * 14, 13, 13); }));
      g.fillStyle = '#97a3c0'; g.fillText('Neural RDM for: ' + region, ox, 16);
    });
    const draw = () => c.redraw();
    const btns = Object.keys(regions).map(k => button(k, () => { region = k; btns.forEach(b => b.classList.toggle('on', b.textContent === k)); draw(); }));
    btns[0].classList.add('on');
    body.append(h('div', { class: 'row', style: { marginBottom: '.5rem' } }, btns), c, noise.el, out);
  },
};
