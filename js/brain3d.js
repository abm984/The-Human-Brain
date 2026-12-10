// Interactive 3D brain built from real MRI-derived surfaces (fsaverage + Harvard-Oxford/AAL3 subcortical atlases).
import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';

let dataPromise = null;
export function loadBrain() {
  return (dataPromise ??= fetch('data/brain.json').then(r => { if (!r.ok) throw new Error('brain.json ' + r.status); return r.json(); }));
}

// MNI-ish mm -> world units. world X = right, Y = up, Z = posterior (so anterior is -Z).
const C = [0, -17.7, 15.4], S = 0.01;
function toWorld(q, out) {
  for (let i = 0; i < q.length; i += 3) {
    const x = q[i] / 10, y = q[i + 1] / 10, z = q[i + 2] / 10;
    out[i] = (x - C[0]) * S; out[i + 1] = (z - C[2]) * S; out[i + 2] = -(y - C[1]) * S;
  }
  return out;
}
const BASE = new THREE.Color('#b8a9a8');

export class BrainViewer {
  /**
   * @param {HTMLElement} el container
   * @param {{regions:Object<string,{color:string,name:string}>, onPick?:Function, onHover?:Function, showAll?:boolean, autoRotate?:boolean}} opts
   */
  constructor(el, opts) {
    this.el = el; this.opts = opts; this.regionInfo = opts.regions;
    this.state = { highlight: new Set(), hover: null, showAll: opts.showAll ?? true, inflate: 0, opacity: 1, cut: 1, axis: 'x' };
    this.dirty = true; this.disposed = false; this.tween = null;
    this.loading = el.appendChild(Object.assign(document.createElement('div'), { className: 'loading', textContent: 'Loading 3D brain…' }));
    this.ready = this._init();
  }

  async _init() {
    try {
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      this.loading.remove();
      this.el.insertAdjacentHTML('beforeend', '<div class="viewer-fail">WebGL is not available in this browser, so the 3D brain cannot be shown. The lecture text still works.</div>');
      this.failed = true; return;
    }
    const r = this.renderer;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.localClippingEnabled = true;
    this.el.appendChild(r.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.05, 50);
    this.camera.position.set(-3.6, 0.5, 0);
    this.scene.add(this.camera);
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.62));
    const key = new THREE.DirectionalLight(0xffffff, 0.95); key.position.set(1, 1.2, 1.4); this.camera.add(key);
    const rim = new THREE.DirectionalLight(0x9fb4ff, 0.35); rim.position.set(-1, -0.4, -1); this.camera.add(rim);
    this.controls = new OrbitControls(this.camera, r.domElement);
    this.controls.enableDamping = true; this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 0.8; this.controls.maxDistance = 8; this.controls.enablePan = true;
    this.controls.autoRotate = !!this.opts.autoRotate; this.controls.autoRotateSpeed = 1.2;
    this.controls.addEventListener('change', () => { this.dirty = true; });
    this.clip = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 5);

    const data = await loadBrain();
    if (this.disposed) return;
    this.rid = {}; data.regions.forEach((id, i) => { this.rid[id] = i + 1; });
    this.ridName = [null, ...data.regions];
    this.hemis = {}; this.subs = [];
    const group = this.group = new THREE.Group(); this.scene.add(group);
    for (const side of ['left', 'right']) {
      const d = data.cortex[side];
      const n = d.pial.length / 3;
      const pial = toWorld(d.pial, new Float32Array(n * 3)), infl = toWorld(d.inflated, new Float32Array(n * 3));
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pial.slice(), 3));
      g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      g.setIndex(d.faces);
      g.computeVertexNormals();
      const mat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 22, specular: 0x2a2a33, clippingPlanes: [], side: THREE.FrontSide });
      const mesh = new THREE.Mesh(g, mat);
      mesh.userData = { kind: 'cortex' };
      group.add(mesh);
      this.hemis[side] = { mesh, pial, infl, region: Uint8Array.from(d.region), n };
    }
    for (const s of data.sub) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(toWorld(s.v, new Float32Array(s.v.length)), 3));
      g.setIndex(s.f); g.computeVertexNormals();
      const mat = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 35, specular: 0x333344, transparent: true });
      const mesh = new THREE.Mesh(g, mat);
      mesh.userData = { kind: 'sub', region: s.id };
      group.add(mesh); this.subs.push({ mesh, id: s.id, side: s.side });
    }
    this.loading.remove();
    this._bindEvents();
    this.resize();
    new ResizeObserver(() => this.resize()).observe(this.el);
    this.refreshColors();
    this.setView(this.opts.view || 'left', true);
    this._loop();
  }

  /* ---------- appearance ---------- */
  _regionColor(id) { const c = this.regionInfo[id]?.color || '#ffffff'; return new THREE.Color(c); }
  refreshColors() {
    if (!this.hemis) return;
    const { highlight, hover, showAll } = this.state;
    const anyHL = highlight.size > 0;
    const cache = {};
    const colorFor = (rid) => {
      if (cache[rid]) return cache[rid];
      const id = this.ridName[rid]; const col = this._regionColor(id).clone();
      const isH = highlight.has(id), isHover = hover === id;
      let out;
      if (isH) out = col.multiplyScalar(isHover ? 1.2 : 1.05);
      else if (anyHL) out = BASE.clone().lerp(col, isHover ? 0.8 : (showAll ? 0.18 : 0));
      else if (showAll) out = col.multiplyScalar(isHover ? 1.25 : 0.82);
      else out = isHover ? BASE.clone().lerp(col, 0.8) : BASE.clone();
      return (cache[rid] = out);
    };
    for (const hm of Object.values(this.hemis)) {
      const col = hm.mesh.geometry.attributes.color, reg = hm.region;
      const lut = [BASE.clone()]; // region 0
      for (let v = 0; v < hm.n; v++) {
        const c = reg[v] ? colorFor(reg[v]) : lut[0];
        col.setXYZ(v, c.r, c.g, c.b);
      }
      col.needsUpdate = true;
    }
    for (const s of this.subs) {
      const isH = highlight.has(s.id), isHover = hover === s.id;
      const col = this._regionColor(s.id);
      const m = s.mesh.material;
      if (isH || (!anyHL && showAll)) { m.color.copy(col).multiplyScalar(isHover ? 1.25 : 1); m.opacity = 1; }
      else { m.color.copy(BASE).lerp(col, isHover ? 0.7 : 0.15); m.opacity = anyHL ? 0.55 : 1; }
    }
    this.dirty = true;
  }
  setHighlight(ids = []) { this.state.highlight = new Set(ids); this.refreshColors(); }
  setShowAll(v) { this.state.showAll = v; this.refreshColors(); }
  setHover(id) { if (this.state.hover !== id) { this.state.hover = id; this.refreshColors(); } }

  setOpacity(o) {
    this.state.opacity = o;
    for (const hm of Object.values(this.hemis || {})) {
      const m = hm.mesh.material; m.transparent = o < 0.99; m.opacity = o; m.depthWrite = o >= 0.99; m.needsUpdate = true;
    }
    this.dirty = true;
  }
  setInflate(t) {
    this.state.inflate = t;
    for (const hm of Object.values(this.hemis)) {
      const pos = hm.mesh.geometry.attributes.position, a = hm.pial, b = hm.infl;
      for (let i = 0; i < a.length; i++) pos.array[i] = a[i] + (b[i] - a[i]) * t;
      pos.needsUpdate = true; hm.mesh.geometry.computeVertexNormals(); hm.mesh.geometry.computeBoundingSphere();
    }
    this.dirty = true;
  }
  setHemisphere(side, visible) { if (this.hemis[side]) { this.hemis[side].mesh.visible = visible; this.dirty = true; } }
  setSubcortical(visible) { this.subs.forEach(s => (s.mesh.visible = visible)); this.dirty = true; }
  /** Cut away part of the cortex. axis: x (sagittal) | y (axial) | z (coronal); t from 1 (no cut) down to -0.8.
   *  The plane keeps points with n·p + t >= 0, i.e. x<=t, y<=t, or (coronal) z>=-t (removes the front first). */
  setCut(axis, t) {
    this.state.axis = axis; this.state.cut = t;
    const normals = { x: [-1, 0, 0], y: [0, -1, 0], z: [0, 0, 1] };
    this.clip.normal.set(...normals[axis]); this.clip.constant = t;
    const active = t < 0.88;
    for (const hm of Object.values(this.hemis)) {
      hm.mesh.material.clippingPlanes = active ? [this.clip] : [];
      hm.mesh.material.side = active ? THREE.DoubleSide : THREE.FrontSide;
      hm.mesh.material.needsUpdate = true;
    }
    this.dirty = true;
  }
  setAutoRotate(v) { this.controls.autoRotate = v; this.dirty = true; }

  /* ---------- camera ---------- */
  setView(name, instant = false) {
    const d = 3.7;
    const views = {
      left: [-d, 0.15, 0], right: [d, 0.15, 0], top: [0, d, 0.001], bottom: [0, -d, 0.001],
      front: [0, 0.15, -d], back: [0, 0.15, d], medial: [d, 0.15, 0], oblique: [-2.6, 1.3, -2.2], ventral: [-2.7, -2.0, -1.2],
    };
    const p = views[name] || views.left;
    const to = new THREE.Vector3(...p);
    this._flyTo(to, new THREE.Vector3(0, 0, 0), instant);
  }
  _flyTo(pos, target, instant) {
    if (instant) { this.camera.position.copy(pos); this.controls.target.copy(target); this.controls.update(); this.dirty = true; return; }
    this.tween = { t0: performance.now(), dur: 650, fromP: this.camera.position.clone(), toP: pos, fromT: this.controls.target.clone(), toT: target };
  }
  /** Zoom toward the centre of a region (average position of its vertices). */
  focusRegion(id) {
    const c = this.regionCenter(id); if (!c) return;
    const dir = c.clone().setY(c.y * 0.6); const len = dir.length() || 1;
    const pos = dir.clone().multiplyScalar((len + 2.7) / len);
    if (Math.abs(c.x) < 0.12) pos.x = this.camera.position.x < 0 ? -2.4 : 2.4;
    this._flyTo(pos, c.clone().multiplyScalar(0.6), false);
  }
  regionCenter(id) {
    const rid = this.rid[id]; if (!rid) return null;
    const acc = new THREE.Vector3(); let n = 0; const side = [];
    for (const [sname, hm] of Object.entries(this.hemis)) {
      const arr = hm.mesh.geometry.attributes.position.array; let sx = 0, sy = 0, sz = 0, k = 0;
      for (let v = 0; v < hm.n; v++) if (hm.region[v] === rid) { sx += arr[3 * v]; sy += arr[3 * v + 1]; sz += arr[3 * v + 2]; k++; }
      if (k) side.push({ sname, c: new THREE.Vector3(sx / k, sy / k, sz / k), k });
    }
    for (const s of this.subs) if (s.id === id) {
      s.mesh.geometry.computeBoundingBox(); const c = new THREE.Vector3(); s.mesh.geometry.boundingBox.getCenter(c); side.push({ sname: s.side, c, k: 1 });
    }
    if (!side.length) return null;
    // prefer the hemisphere nearest the current camera side so the region faces the viewer
    side.sort((a, b) => Math.abs(this.camera.position.x - a.c.x) - Math.abs(this.camera.position.x - b.c.x));
    return side[0].c;
  }

  /* ---------- picking ---------- */
  _bindEvents() {
    const dom = this.renderer.domElement; const ray = new THREE.Raycaster(); const mouse = new THREE.Vector2();
    this.tip = Object.assign(document.createElement('div'), { className: 'vtip' }); this.tip.hidden = true; this.el.appendChild(this.tip);
    let down = null, lastMove = 0;
    const pick = (e) => {
      const r = dom.getBoundingClientRect();
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(mouse, this.camera);
      const meshes = [...Object.values(this.hemis).map(h => h.mesh), ...this.subs.map(s => s.mesh)].filter(m => m.visible);
      // respect clipping: drop hits that are clipped away
      const hits = ray.intersectObjects(meshes, false);
      for (const hit of hits) {
        const m = hit.object;
        if (m.userData.kind === 'cortex' && m.material.clippingPlanes.length && this.clip.distanceToPoint(hit.point) < 0) continue;
        if (m.userData.kind === 'sub') return m.userData.region;
        const hm = Object.values(this.hemis).find(h => h.mesh === m);
        const rid = hm.region[hit.face.a] || hm.region[hit.face.b] || hm.region[hit.face.c];
        return rid ? this.ridName[rid] : null;
      }
      return null;
    };
    dom.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; this.controls.autoRotate = false; });
    dom.addEventListener('pointerup', e => {
      if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 5) { const id = pick(e); this.opts.onPick && this.opts.onPick(id); }
      down = null;
    });
    dom.addEventListener('pointermove', e => {
      if (e.buttons) return; const now = performance.now(); if (now - lastMove < 40) return; lastMove = now;
      const id = pick(e); dom.style.cursor = id ? 'pointer' : 'grab';
      if (id) { this.tip.hidden = false; const r = this.el.getBoundingClientRect(); this.tip.style.left = (e.clientX - r.left) + 'px'; this.tip.style.top = (e.clientY - r.top) + 'px'; this.tip.textContent = this.regionInfo[id]?.name || id; }
      else this.tip.hidden = true;
      this.setHover(id); this.opts.onHover && this.opts.onHover(id);
    });
    dom.addEventListener('pointerleave', () => { this.tip.hidden = true; this.setHover(null); });
  }

  /* ---------- loop ---------- */
  resize() {
    if (!this.renderer) return;
    const w = this.el.clientWidth || 300, hgt = this.el.clientHeight || 300;
    this.renderer.setSize(w, hgt, false);
    this.camera.aspect = w / hgt;
    this.camera.fov = w / hgt < 0.9 ? 44 : 32;
    this.camera.updateProjectionMatrix(); this.dirty = true;
  }
  _loop = () => {
    if (this.disposed) return;
    this._raf = requestAnimationFrame(this._loop);
    if (this.tween) {
      const k = Math.min(1, (performance.now() - this.tween.t0) / this.tween.dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      this.camera.position.lerpVectors(this.tween.fromP, this.tween.toP, e);
      this.controls.target.lerpVectors(this.tween.fromT, this.tween.toT, e);
      if (k >= 1) this.tween = null; this.dirty = true;
    }
    const moving = this.controls.update();
    if (this.dirty || moving || this.controls.autoRotate) { this.renderer.render(this.scene, this.camera); this.dirty = false; }
  };
  dispose() {
    this.disposed = true; cancelAnimationFrame(this._raf);
    if (this.renderer) {
      this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
      this.renderer.dispose(); this.renderer.forceContextLoss(); this.renderer.domElement.remove();
    }
    this.el.innerHTML = '';
  }
}
