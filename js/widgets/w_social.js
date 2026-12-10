import { h, slider, button, canvas, canvasPoint, rng, gauss, corr, clamp } from '../util.js';
import { REGIONS } from '../../data/regions.js';
import { LECTURES } from '../../data/lectures.js';
import { stage } from '../stage.js';

/* ------------------------------------------------------------------ L18: garden path sentences (self-paced reading) */
export const gardenPath = {
  title: 'Self-paced reading: garden-path sentences',
  caption: 'Press the button (or Space) to reveal each next word. Your times are recorded: the “critical word” is where the structure you built turns out to be wrong — people typically slow down there. Language processing is incremental and builds syntax on the fly.',
  build(body) {
    const S = [
      { w: 'The horse raced past the barn fell'.split(' '), crit: 6, ex: '“raced past the barn” is a reduced relative clause: “The horse (that was) raced past the barn fell.” Most readers parse “raced” as the main verb, then hit “fell”.' },
      { w: 'While Anna dressed the baby slept'.split(' '), crit: 5, ex: '“While Anna dressed, the baby slept.” We tend to read “the baby” as what Anna dressed, so “slept” has no subject.' },
      { w: 'The old man the boats'.split(' '), crit: 3, ex: '“old” is a noun (the old = elderly people) and “man” is a verb: the old crew the boats.' },
      { w: 'The cat that the dog chased ran away'.split(' '), crit: 4, ex: 'Not a garden path, but harder than “The dog chased the cat”: an object-relative clause stores “the cat” until its verb arrives.' },
    ];
    let si = 0, wi = -1, times = [], tprev = 0;
    const stage = h('div', { style: { fontSize: '1.6rem', minHeight: '3.2rem', margin: '.8rem 0', letterSpacing: '.01em' } });
    const bars = h('div'); const expl = h('div', { class: 'stat', hidden: true });
    const nextBtn = button('Next word ▶', next, 'btn small primary');
    function start() { wi = -1; times = []; stage.textContent = 'Press “Next word” to begin.'; bars.innerHTML = ''; expl.hidden = true; nextBtn.disabled = false; nextBtn.textContent = 'Next word ▶'; }
    function next() {
      const now = performance.now(), s = S[si];
      if (wi >= 0) times.push(now - tprev); wi++; tprev = now;
      if (wi >= s.w.length) { stage.textContent = s.w.join(' '); nextBtn.disabled = true; showResult(); return; }
      stage.innerHTML = s.w.slice(0, wi).map(w => `<span style="color:var(--muted)">${w}</span>`).join(' ') + ' <b style="color:var(--accent)">' + s.w[wi] + '</b>';
    }
    function showResult() {
      const s = S[si]; const mx = Math.max(...times, 1);
      bars.innerHTML = '<div style="font-size:.8rem;color:var(--muted);margin:.3rem 0">Your reading time per word (ms):</div>';
      const row = h('div', { style: { display: 'flex', gap: '.35rem', alignItems: 'flex-end', height: '80px' } });
      times.forEach((t, i) => row.append(h('div', { style: { textAlign: 'center', fontSize: '.75rem', color: 'var(--muted)' } }, h('div', { style: { width: '44px', height: Math.max(4, t / mx * 60) + 'px', background: i + 1 === s.crit - 1 || i === s.crit - 2 ? 'var(--rose)' : 'var(--accent2)', borderRadius: '4px 4px 0 0', margin: '0 auto' } }), s.w[i + 0] ? s.w[i] : '')));
      bars.append(row); expl.hidden = false; expl.innerHTML = `<b>Why?</b> ${s.ex}`;
    }
    const sel = S.map((s, i) => button(s.w.join(' ').slice(0, 24) + '…', () => { si = i; sel.forEach((b, j) => b.classList.toggle('on', i === j)); start(); }));
    sel[0].classList.add('on'); start();
    const key = e => { if (e.code === 'Space' && body.isConnected && !nextBtn.disabled && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); next(); } };
    document.addEventListener('keydown', key);
    body.append(h('div', { class: 'row' }, sel), stage, h('div', { class: 'row' }, nextBtn, button('Restart', start)), bars, expl);
    return () => document.removeEventListener('keydown', key);
  },
};

/* ------------------------------------------------------------------ L19: who did what to whom */
export const whoDidWhat = {
  title: 'Syntax vs. meaning: who did what to whom?',
  caption: 'Words alone don’t tell you the roles — structure does (“Shark bites man” ≠ “Man bites shark”). The language network responds most to real sentences, less to “jabberwocky” (structure without meaning) and word lists (meaning without structure). Bars are schematic.',
  build(body) {
    const E = [
      { s: 'Shark bites man', a: 'shark', v: 'bites', p: 'man', k: 'sentence' },
      { s: 'Man bites shark', a: 'man', v: 'bites', p: 'shark', k: 'sentence' },
      { s: 'The cat was chased by the dog', a: 'dog', v: 'chased', p: 'cat', k: 'sentence', n: 'Passive: the first noun is not the agent.' },
      { s: 'The florp glimmed the snabbit', a: 'florp', v: 'glimmed', p: 'snabbit', k: 'jabber', n: 'Jabberwocky: function words and word order give syntax, but content words have no meaning.' },
      { s: 'dog cat chased bite man the', a: '?', v: '?', p: '?', k: 'list', n: 'A word list has word meanings but no structure — no way to assign roles.' },
    ];
    const resp = { sentence: 1, jabber: 0.7, list: 0.45 };
    const card = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.6rem', margin: '.8rem 0' } });
    const info = h('div', { class: 'stat' }); const bar = h('div', { style: { height: '14px', background: 'var(--panel2)', borderRadius: '99px', overflow: 'hidden', marginTop: '.4rem' } }, h('i', { style: { display: 'block', height: '100%', background: 'linear-gradient(90deg,var(--accent2),var(--accent))' } }));
    function show(i) { const e = E[i]; btns.forEach((b, j) => b.classList.toggle('on', i === j));
      card.innerHTML = ''; [['Agent (does it)', e.a, '#5eead4'], ['Action', e.v, '#fbbf24'], ['Patient (receives it)', e.p, '#fb7185']].forEach(([l, v, c]) => card.append(h('div', { class: 'stat', style: { borderColor: c } }, l, h('b', { style: { color: c } }, v))));
      info.innerHTML = (e.n ? e.n + '<br>' : '') + `<span style="color:var(--muted)">Language-network response (schematic):</span>`; info.append(bar); bar.firstChild.style.width = resp[e.k] * 100 + '%'; }
    const btns = E.map((e, i) => button(e.s, () => show(i)));
    body.append(h('div', { class: 'row' }, btns), card, info); show(0);
  },
};

/* ------------------------------------------------------------------ L20: Sally–Anne */
export const sallyAnne = {
  title: 'The false-belief task (Sally–Anne) and its false-photo control',
  caption: 'Passing requires representing what Sally believes even though you know it is false. In the false-photo version the “representation” is a photograph — no mind involved. Children with autism typically pass the photo version earlier than the belief version; the rTPJ responds to the belief version.',
  build(body) {
    const steps = [
      { t: 'Sally puts her ball in the basket.', a: ['👧', '🧺⚽', '📦'] },
      { t: 'Sally leaves the room.', a: ['🚪', '🧺⚽', '📦'] },
      { t: 'While she is away, Anne moves the ball into the box.', a: ['👩', '🧺', '📦⚽'] },
      { t: 'Sally comes back and wants her ball.', a: ['👧', '🧺', '📦⚽'] },
    ];
    let mode = 'belief', i = 0, ans = null;
    const scene = h('div', { style: { display: 'flex', gap: '1.5rem', justifyContent: 'center', fontSize: '2.6rem', padding: '1rem', background: 'var(--bg2)', borderRadius: '12px', minHeight: '5.5rem', alignItems: 'center' } });
    const text = h('p', { style: { margin: '.6rem 0', fontSize: '1.05rem' } }); const q = h('div'); const out = h('div', { class: 'stat', style: { marginTop: '.6rem' }, hidden: true });
    function draw() {
      const s = steps[i], photo = mode === 'photo';
      scene.innerHTML = s.a.map(x => `<span>${x}</span>`).join('');
      if (photo && i >= 1) scene.append(h('span', { style: { fontSize: '1rem', border: '2px dashed var(--muted)', padding: '.3rem .6rem', borderRadius: '8px' } }, '📷 photo: ⚽ in basket'));
      text.textContent = photo ? ({ 0: 'A photo of the room is taken: the ball is in the basket.', 1: 'The photo is developed and left on the table.', 2: 'Then Anne moves the ball into the box.', 3: 'Question time.' })[i] : s.t;
      q.innerHTML = ''; out.hidden = true;
      if (i === 3) { q.append(h('p', { style: { margin: '.2rem 0' } }, photo ? 'Where does the photo show the ball?' : 'Where will Sally look for her ball?'), h('div', { class: 'row' }, button('In the basket 🧺', () => reveal('basket')), button('In the box 📦', () => reveal('box')))); }
    }
    function reveal(a) {
      const photo = mode === 'photo', right = 'basket', ok = a === right;
      out.hidden = false; out.innerHTML = (ok ? '✅ ' : '❌ ') + (photo ? 'The photo still shows the ball in the basket — it is an out-of-date representation. Easy for most 3-year-olds.' : 'Sally believes the ball is in the <b>basket</b> (she did not see the move) even though it is really in the box. You must represent her belief, not reality. Typical children pass around age 5; 3-year-olds usually answer “box”.') + ' <div style="color:var(--muted);margin-top:.3rem">Brain: the right TPJ responds more to the belief version than the photo version (Saxe & Kanwisher, 2003).</div>';
    }
    const m = ['belief', 'photo'].map(k => button(k === 'belief' ? 'False belief (Sally–Anne)' : 'False photo (control)', () => { mode = k; i = 0; m.forEach((b, j) => b.classList.toggle('on', ['belief', 'photo'][j] === k)); draw(); }));
    m[0].classList.add('on');
    body.append(h('div', { class: 'row', style: { marginBottom: '.5rem' } }, m), scene, text, q, out, h('div', { class: 'row', style: { marginTop: '.6rem' } }, button('← Back', () => { i = Math.max(0, i - 1); draw(); }), button('Next →', () => { i = Math.min(3, i + 1); draw(); }, 'btn small primary')));
    draw();
  },
};

/* ------------------------------------------------------------------ L21: networks on the 3D brain + resting-state correlations */
export const networks = {
  title: 'Brain networks — switch them on in 3D',
  caption: 'Click a network to highlight its regions in the 3D brain beside the text (rotate to see medial regions). Below, simulate resting-state activity: regions in the same network fluctuate together, giving high correlations within networks.',
  build(body, ctx) {
    const N = {
      'Default mode': { ids: ['mpfc', 'precuneus', 'retrosplenial', 'tpj', 'temporal_pole'], d: 'Active at rest and for self-referential, social and memory tasks; anti-correlated with task-positive networks.' },
      'Multiple demand (fronto-parietal)': { ids: ['dlpfc', 'ips', 'acc', 'insula'], d: 'Engaged by many cognitively demanding tasks; source of attention signals (L24).' },
      'Language': { ids: ['broca', 'stg_sts', 'mtg_itg', 'temporal_pole', 'tpj'], d: 'Left-lateralised; selective for language; adjacent to but distinct from the MD network.' },
      'Theory of mind': { ids: ['tpj', 'mpfc', 'precuneus', 'stg_sts', 'temporal_pole'], d: 'Thinking about others’ thoughts; overlaps with parts of the DMN, correlated with but separable from language.' },
      'Scene network': { ids: ['parahippocampal', 'retrosplenial', 'opa', 'hippocampus'], d: 'Perceiving scenes and navigating (L8–9).' },
      'Visual (ventral stream)': { ids: ['early_visual', 'lateral_occipital', 'fusiform', 'mtg_itg'], d: 'From V1 to category-selective regions in ventral temporal cortex.' },
    };
    const info = h('div', { class: 'stat', style: { margin: '.6rem 0' } });
    const btns = Object.entries(N).map(([k, v]) => button(k, () => { btns.forEach(b => b.classList.toggle('on', b.textContent === k)); info.innerHTML = `<b>${k}</b><div style="margin:.2rem 0">${v.d}</div><div class="chips">${v.ids.map(id => `<a class="chip" href="#/brain/${id}"><i style="background:${REGIONS[id].color}"></i>${REGIONS[id].name.split(' (')[0]}</a>`).join('')}</div>`; ctx.viewer.ready.then(() => { if (!ctx.viewer.disposed && !ctx.viewer.failed) { ctx.viewer.setShowAll(true); stage(ctx.viewer, v.ids); } }); }));
    btns[0].click();
    // resting-state simulation
    const regs = [['mPFC', 0], ['PCC', 0], ['TPJ', 0], ['dlPFC', 1], ['IPS', 1], ['ACC', 1]]; const noise = slider('Region-specific noise', { min: 0.2, max: 3, step: 0.1, value: 1, fmt: v => v.toFixed(1), onInput: () => c.redraw() });
    let seed = 2; const c = canvas(420, 275, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, 420, 275); const r = rng(seed), T = 220; const s0 = Array.from({ length: T }, () => gauss(r)), s1 = Array.from({ length: T }, () => gauss(r));
      const ts = regs.map(([, n], i) => Array.from({ length: T }, (_, t) => (n ? s1[t] - 0.5 * s0[t] : s0[t] - 0.2 * s1[t]) + gauss(r) * noise.get()));
      const S = 30, ox = 70, oy = 66; g.font = '11px system-ui'; g.textAlign = 'right';
      regs.forEach(([n], i) => { g.fillStyle = '#97a3c0'; g.fillText(n, ox - 6, oy + i * S + 19); g.save(); g.translate(ox + i * S + 16, oy - 6); g.rotate(-0.7); g.textAlign = 'left'; g.fillText(n, 0, 0); g.restore(); g.textAlign = 'right'; });
      ts.forEach((a, i) => ts.forEach((b, j) => { const v = corr(a, b); g.fillStyle = v >= 0 ? `rgba(251,113,133,${Math.min(1, v * 1.1)})` : `rgba(96,165,250,${Math.min(1, -v * 1.6)})`; g.fillRect(ox + j * S, oy + i * S, S - 1, S - 1); }));
      g.fillStyle = '#97a3c0'; g.textAlign = 'left'; g.fillText('Red = positive correlation, blue = negative', 10, 264);
      g.fillText('DMN (3) + MD (3): blocks of high correlation within networks', 10, 18);
    });
    body.append(h('div', { class: 'row' }, btns), info, noise.el, button('New simulated scan', () => { seed++; c.redraw(); }), c);
  },
};

/* ------------------------------------------------------------------ L22: design checklist / confound finder */
export const designChecklist = {
  title: 'Experiment design checklist and confound finder',
  caption: 'Write your own research question, then tick off each design decision. Use the confound finder to see what else might differ between your two conditions.',
  build(body) {
    const KEY = 'humanbrain.design.v1'; let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { /* ignore */ }
    const q = h('textarea', { rows: 2, placeholder: 'e.g. Is there a region of the human brain selective for snakes?', style: { width: '100%', background: 'var(--bg2)', color: 'var(--text)', border: '1px solid var(--line)', borderRadius: '10px', padding: '.6rem', font: 'inherit' } }); q.value = saved.q || '';
    const items = [
      ['Prediction stated?', 'If the region is selective for X, response(X) > response(not-X) and does not depend on task.'],
      ['Minimal pair of conditions?', 'Conditions should differ in one mental process, e.g. snakes vs. other animals/curvy objects.'],
      ['Confounds listed & controlled?', 'Low-level features, difficulty, attention, arousal, familiarity.'],
      ['Same task in all conditions?', 'Passive viewing or 1-back; different tasks would be a confound.'],
      ['Baseline chosen & justified?', 'Fixation cross gives minimal visual input; no baseline is perfect.'],
      ['Within-subject, all conditions each run?', 'Run-to-run drift then affects all conditions equally.'],
      ['Blocked or event-related, and why?', 'Blocked = power; event-related = unpredictability / flexibility.'],
      ['Individual functional ROI?', 'Define the region in each subject with an independent localizer, then test new conditions.'],
      ['Alternative hypotheses & causal test?', 'Which outcome would rule out your hypothesis? TMS/patients for causality.'],
    ];
    const meter = h('div', { class: 'progress' }, h('i', { style: { width: '0%' } })); const label = h('div', { style: { fontSize: '.85rem', color: 'var(--muted)' } });
    const checks = (saved.c || []).slice(); const upd = () => { const n = checks.filter(Boolean).length; meter.firstChild.style.width = n / items.length * 100 + '%'; label.textContent = `${n} / ${items.length} decisions considered`; try { localStorage.setItem(KEY, JSON.stringify({ q: q.value, c: checks })); } catch { /* ignore */ } };
    q.addEventListener('input', upd);
    const list = h('div', {}, items.map(([t, d], i) => { const cb = h('input', { type: 'checkbox', checked: !!checks[i] }); cb.addEventListener('change', () => { checks[i] = cb.checked; upd(); }); return h('label', { style: { display: 'flex', gap: '.6rem', padding: '.4rem 0', borderBottom: '1px solid var(--line)', cursor: 'pointer' } }, cb, h('span', {}, h('b', {}, t), h('div', { style: { color: 'var(--muted)', fontSize: '.86rem' } }, d))); }));
    const CONF = {
      'Snakes vs. other animals': ['Elongated, curvy shape (also worms, ropes)', 'Texture (scales, patterns) and colour', 'Fear / arousal / attention capture', 'Familiarity and rarity', 'Image statistics: contrast, spatial frequency, size on screen', 'Eye movements (snakes may attract gaze)'],
      'Faces vs. objects': ['Mean luminance and contrast', 'Animacy, human-ness, expertise', 'Attention (faces draw it)', 'Face has internal symmetric configuration — control with inverted/scrambled faces', 'Familiarity / social meaning'],
      'False belief vs. false photo stories': ['Sentence length and complexity', 'Number of characters mentioned', 'Difficulty / reasoning demands', 'Verbal vs. nonverbal (replicate with movies)', 'Social vs. non-social content (add “external” vs. “thought” stories)'],
      'Words vs. line drawings': ['Visual complexity and size', 'Familiarity', 'Reading-specific vs. general shape processing — test scrambled letters, foreign scripts', 'Phonological/semantic activation'],
    };
    const sel = h('select', {}, Object.keys(CONF).map(k => h('option', {}, k))); const out = h('ul'); const drawC = () => { out.innerHTML = ''; CONF[sel.value].forEach(x => out.append(h('li', {}, x))); }; sel.addEventListener('change', drawC); drawC();
    body.append(q, meter, label, list, h('h3', { style: { margin: '1rem 0 .3rem', color: 'var(--accent)' } }, 'Confound finder'), h('div', { class: 'ctl' }, h('label', {}, 'Contrast'), sel), out); upd();
  },
};

/* ------------------------------------------------------------------ L23: convolution filters */
export const convFilters = {
  title: 'Edge detectors: the first layer of a deep network (and of V1)',
  caption: 'Paint on the left grid. The right grid shows the response of a 3×3 convolution filter. A CNN’s first layer learns many such filters; later layers combine them into parts and objects — a hierarchy like V1 → IT.',
  build(body) {
    const N = 16, S = 16; const grid = Array.from({ length: N }, () => new Array(N).fill(0));
    const F = { 'Vertical edges': [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], 'Horizontal edges': [[-1, -2, -1], [0, 0, 0], [1, 2, 1]], 'Diagonal ↗': [[0, 1, 2], [-1, 0, 1], [-2, -1, 0]], 'Blur': [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map(r => r.map(x => x / 9)), 'Sharpen': [[0, -1, 0], [-1, 5, -1], [0, -1, 0]] };
    let fk = 'Vertical edges', paint = null;
    const preset = (name) => { grid.forEach(r => r.fill(0)); if (name === 'square') for (let i = 4; i < 12; i++) for (let j = 4; j < 12; j++) grid[i][j] = 1; if (name === 'circle') for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (Math.hypot(i - 7.5, j - 7.5) < 5) grid[i][j] = 1; if (name === 'T') { for (let j = 3; j < 13; j++) { grid[3][j] = 1; grid[4][j] = 1; } for (let i = 5; i < 13; i++) { grid[i][7] = 1; grid[i][8] = 1; } } draw(); };
    const W = 560, H = 270;
    const conv = () => { const k = F[fk]; const out = grid.map(() => new Array(N).fill(0)); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { let s = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < N && y < N) s += grid[x][y] * k[a + 1][b + 1]; } out[i][j] = s; } return out; };
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H); const out = conv(), mx = Math.max(1, ...out.flat().map(Math.abs));
      g.font = '12px system-ui'; g.fillStyle = '#97a3c0'; g.fillText('Input image (click / drag to paint)', 10, 14); g.fillText('Filter response (ReLU: positive = blue, negative = orange)', 300, 14);
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { g.fillStyle = grid[i][j] ? '#e6ebf7' : '#05080f'; g.fillRect(10 + j * S, 24 + i * S, S - 1, S - 1); const v = out[i][j] / mx; g.fillStyle = v >= 0 ? `rgba(56,189,248,${Math.min(1, v)})` : `rgba(251,146,60,${Math.min(1, -v)})`; g.fillRect(300 + j * S, 24 + i * S, S - 1, S - 1); if (v === 0) { g.fillStyle = '#05080f'; g.fillRect(300 + j * S, 24 + i * S, S - 1, S - 1); } }
    });
    const cell = e => { const [x, y] = canvasPoint(c, e, W, H); const j = Math.floor((x - 10) / S), i = Math.floor((y - 24) / S); return (i >= 0 && j >= 0 && i < N && j < N) ? [i, j] : null; };
    c.addEventListener('pointerdown', e => { const p = cell(e); if (p) { paint = grid[p[0]][p[1]] ? 0 : 1; grid[p[0]][p[1]] = paint; c.redraw(); c.setPointerCapture(e.pointerId); } });
    c.addEventListener('pointermove', e => { if (paint === null) return; const p = cell(e); if (p) { grid[p[0]][p[1]] = paint; c.redraw(); } });
    c.addEventListener('pointerup', () => { paint = null; });
    const draw = () => c.redraw();
    const fb = Object.keys(F).map(k => button(k, () => { fk = k; fb.forEach(b => b.classList.toggle('on', b.textContent === k)); draw(); })); fb[0].classList.add('on');
    body.append(h('div', { class: 'row', style: { marginBottom: '.5rem' } }, fb), h('div', { class: 'row', style: { marginBottom: '.5rem' } }, ['square', 'circle', 'T'].map(n => button('Draw ' + n, () => preset(n))), button('Clear', () => preset('none'))), c);
    preset('square');
  },
};

/* ------------------------------------------------------------------ L24: Posner cueing */
export const posner = {
  title: 'Run an attention experiment: the Posner cueing task',
  caption: 'Keep your eyes on the cross. An arrow predicts (80% of the time) where a target will appear. Click the target as fast as you can. Valid cues → faster responses; invalid cues → slower. That is covert, endogenous attention. (Timing is limited by browser/mouse latency — compare conditions, not absolute RTs.)',
  build(body) {
    const W = 560, H = 200; const total = 24; let trials = [], idx = -1, phase = 'idle', t0 = 0, res = { valid: [], invalid: [] }, timer = null;
    const msg = h('div', { class: 'stat', style: { marginTop: '.5rem', minHeight: '3.2rem' } }, 'Press Start. You will do 24 trials.');
    let cur = null;
    const c = canvas(W, H, g => {
      g.fillStyle = '#0b1226'; g.fillRect(0, 0, W, H); g.strokeStyle = '#25314f'; g.lineWidth = 2; [[40, 70], [W - 140, 70]].forEach(([x, y]) => g.strokeRect(x, y, 100, 60));
      g.fillStyle = '#e6ebf7'; g.font = '30px system-ui'; g.textAlign = 'center'; g.fillText('+', W / 2, H / 2 + 10);
      if (cur && cur.cue && phase !== 'idle') { g.fillStyle = '#fbbf24'; g.font = '26px system-ui'; g.fillText(cur.cueSide === 'L' ? '◀' : '▶', W / 2, H / 2 - 30); }
      if (phase === 'target') { g.fillStyle = '#5eead4'; const x = cur.side === 'L' ? 90 : W - 90; g.beginPath(); g.arc(x, 100, 16, 0, 7); g.fill(); }
    });
    function build() { trials = []; for (let i = 0; i < total; i++) { const side = Math.random() < .5 ? 'L' : 'R'; const valid = i < Math.round(total * 0.8); trials.push({ side, cueSide: valid ? side : (side === 'L' ? 'R' : 'L'), valid }); } trials.sort(() => Math.random() - .5); }
    function nextTrial() {
      idx++; if (idx >= total) return finish(); cur = trials[idx]; cur.cue = false; phase = 'fix'; c.redraw(); msg.textContent = `Trial ${idx + 1} / ${total} — eyes on the cross…`;
      timer = setTimeout(() => { cur.cue = true; c.redraw(); timer = setTimeout(() => { phase = 'target'; t0 = performance.now(); c.redraw(); timer = setTimeout(() => { if (phase === 'target') { phase = 'fix'; cur.cue = false; c.redraw(); nextTrial(); } }, 1500); }, 400 + Math.random() * 200); }, 700 + Math.random() * 600);
    }
    c.addEventListener('pointerdown', e => {
      if (phase === 'target') { const rt = performance.now() - t0; const [x, y] = canvasPoint(c, e, W, H); const tx = cur.side === 'L' ? 90 : W - 90; if (Math.hypot(x - tx, y - 100) < 70) { (cur.valid ? res.valid : res.invalid).push(rt); phase = 'fix'; cur.cue = false; c.redraw(); clearTimeout(timer); timer = setTimeout(nextTrial, 300); } }
    });
    function finish() {
      phase = 'idle'; const m = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN; const mv = m(res.valid), mi = m(res.invalid); c.redraw();
      msg.innerHTML = `<b>Valid cue:</b> ${mv.toFixed(0)} ms (n=${res.valid.length}) · <b>Invalid cue:</b> ${mi.toFixed(0)} ms (n=${res.invalid.length}) · <b>Cueing effect: ${(mi - mv).toFixed(0)} ms</b>. ${mi > mv ? 'Attending to the cued side sped up detection there and slowed it at the other side.' : 'No cueing benefit this time — with so few invalid trials the estimate is noisy. Try again!'}`;
    }
    const start = button('Start', () => { clearTimeout(timer); build(); idx = -1; res = { valid: [], invalid: [] }; nextTrial(); }, 'btn small primary');
    body.append(start, c, msg);
    return () => clearTimeout(timer);
  },
};

/* ------------------------------------------------------------------ L25: big map */
const ROWS = [
  ['Visual motion', ['lateral_occipital'], 'Single neurons, microstimulation, lesions (akinetopsia), fMRI', 'MT neurons are direction-tuned and causally needed for motion perception.', [2]],
  ['Colour vision', ['early_visual', 'fusiform'], 'Psychophysics, fMRI; computational theory', 'Inferring reflectance from L = R × I is ill-posed; colour-biased regions exist.', [4]],
  ['Face perception', ['fusiform', 'lateral_occipital'], 'fMRI localizer, ERP/MEG (N170/M170), intracranial, patients, stimulation, TMS', 'FFA & OFA: selective, fast (~170 ms) and causally involved.', [4, 5, 6, 7]],
  ['Place / scene perception', ['parahippocampal', 'opa', 'retrosplenial'], 'fMRI (layout manipulations), TMS, patients', 'PPA & OPA code scene layout; RSC gives bearings.', [8, 9]],
  ['Navigation & cognitive maps', ['hippocampus', 'retrosplenial'], 'Single-neuron recording, reorientation tasks', 'Place, grid, head-direction and border cells; geometric module.', [8, 9]],
  ['Bodies', ['lateral_occipital'], 'fMRI, MVPA', 'EBA & body-selective regions.', [7]],
  ['Reading / words', ['fusiform'], 'fMRI, diffusion connectivity across development', 'VWFA arises in a place predicted by prior connectivity.', [11]],
  ['Number', ['ips'], 'Behaviour (Weber), fMRI, patients, neurons', 'Approximate number system in the IPS; predicts later maths.', [13, 14]],
  ['Hearing & speech', ['auditory', 'stg_sts', 'thalamus'], 'Computational theory, fMRI, STRF models', 'Tonotopic A1; speech-selective cortex.', [15]],
  ['Music', ['auditory', 'stg_sts'], 'Infant studies, cross-cultural work, amusia, fMRI components', 'Music-selective populations; consonance preference is learned.', [16]],
  ['Language', ['broca', 'stg_sts', 'mtg_itg'], 'Aphasia patients, individual fMRI localizers', 'A selective left-lateralised network; thought without language.', [18, 19]],
  ['Theory of mind', ['tpj', 'mpfc', 'precuneus'], 'fMRI (false belief vs. photo), TMS, MVPA, development', 'rTPJ is selective for thinking about thoughts.', [20]],
  ['Large-scale networks', ['dlpfc', 'ips', 'mpfc', 'precuneus'], 'Tractography, resting-state fMRI', 'Default, multiple-demand, language, ToM networks.', [21]],
  ['Attention', ['ips', 'dlpfc'], 'Behaviour (cueing, blindness), fMRI modulation', 'Fronto-parietal network sends selection signals to sensory cortex.', [24]],
  ['Motor control & BMIs', ['motor', 'somatosensory'], 'Population recording and decoding', 'Population vectors read out intended movement.', [12]],
  ['Nature vs. nurture', ['fusiform', 'thalamus', 'auditory'], 'Newborn studies, rewired ferrets, connectivity fingerprints', 'Innate connectivity + experience → specialised regions.', [10, 11]],
  ['Object recognition models', ['early_visual', 'lateral_occipital', 'mtg_itg'], 'Deep nets, RSA', 'CNN layers resemble the ventral hierarchy but generalise worse.', [23, 17]],
];
export const bigMap = {
  title: 'Course concept map: function → region → methods → evidence',
  caption: 'Filter, then click a brain-region chip to open it in 3D or a lecture chip to revisit it.',
  build(body) {
    const q = h('input', { type: 'search', placeholder: 'Filter (e.g. TMS, face, hippocampus, patients)…', style: { width: '100%', background: 'var(--bg2)', color: 'var(--text)', border: '1px solid var(--line)', borderRadius: '10px', padding: '.5rem .8rem', font: 'inherit', marginBottom: '.5rem' } });
    const tbl = h('div', { style: { overflowX: 'auto' } });
    const draw = () => {
      const f = q.value.trim().toLowerCase(); tbl.innerHTML = '';
      const rows = ROWS.filter(r => !f || (r[0] + ' ' + r[1].map(x => REGIONS[x].name).join(' ') + ' ' + r[2] + ' ' + r[3]).toLowerCase().includes(f));
      const t = h('table', { class: 't' }, h('tr', {}, ['Function', 'Brain regions', 'Methods', 'Key finding', 'Lectures'].map(x => h('th', {}, x))));
      rows.forEach(r => t.append(h('tr', {}, h('td', {}, h('b', {}, r[0])), h('td', {}, h('div', { class: 'chips' }, r[1].map(id => h('a', { class: 'chip', href: '#/brain/' + id }, h('i', { style: { background: REGIONS[id].color } }), REGIONS[id].name.split(' (')[0])))), h('td', {}, r[2]), h('td', {}, r[3]), h('td', {}, h('div', { class: 'chips' }, r[4].map(n => h('a', { class: 'chip', href: '#/lecture/' + n, title: LECTURES.find(l => l.n === n)?.title }, 'L' + n)))))));
      if (!rows.length) tbl.append(h('p', { style: { color: 'var(--muted)' } }, 'No matches.')); else tbl.append(t);
    };
    q.addEventListener('input', draw); draw(); body.append(q, tbl);
  },
};
