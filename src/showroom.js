import * as THREE from 'three';
import { TIME_PRESETS } from './busData.js';
import { SkyDome } from './sky.js';

/* A premium 3D showroom for choosing one of the 16 buses. */

const SHOW_LIGHTS = {
  day: { hemiSky: '#ffe2bf', hemiGround: '#262c42', hemi: 1.0, key: '#ffe0b6', keyI: 3.3, rim: '#83a8ff', rimI: 2.3, fill: '#ffb45e', fillI: 38, env: 0.8, exposure: 1.03, rimPos: [-7, 5, -9], pool: 0.35 },
  sunset: { hemiSky: '#ffcfa4', hemiGround: '#2a1c49', hemi: 0.72, key: '#ff9b5c', keyI: 3.1, rim: '#7578ff', rimI: 2.6, fill: '#ffb05e', fillI: 34, env: 0.62, exposure: 1.04, rimPos: [-8, 4, -7], pool: 0.65 },
  night: { hemiSky: '#5a6ab4', hemiGround: '#070a15', hemi: 0.5, key: '#a9b8ff', keyI: 1.55, rim: '#8a4dff', rimI: 3.3, fill: '#39d9ff', fillI: 26, env: 0.45, exposure: 1.12, rimPos: [-7, 4.5, -8], pool: 1.0 },
};

function makeFloorTexture(THREE) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(512, 530, 40, 512, 512, 520);
  g.addColorStop(0, '#2a3040'); g.addColorStop(0.22, '#1a1f2d'); g.addColorStop(0.6, '#0e121c'); g.addColorStop(1, '#080b12');
  x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
  // faint concentric guidance rings painted on the showroom floor
  for (const [r, a, w] of [[270, 0.24, 2], [360, 0.13, 2], [420, 0.18, 1.5], [486, 0.09, 1.5]]) {
    x.strokeStyle = `rgba(210,220,240,${a})`; x.lineWidth = w;
    x.beginPath(); x.arc(512, 512, r, 0, Math.PI * 2); x.stroke();
  }
  x.strokeStyle = 'rgba(255,200,70,0.28)'; x.lineWidth = 3; x.setLineDash([34, 26]);
  x.beginPath(); x.arc(512, 512, 395, 0, Math.PI * 2); x.stroke(); x.setLineDash([]);
  // tick marks
  for (let i = 0; i < 72; i++) {
    const a = i / 72 * Math.PI * 2, r0 = 440, r1 = i % 6 === 0 ? 462 : 451;
    x.strokeStyle = `rgba(225,232,246,${i % 6 === 0 ? 0.3 : 0.14})`; x.lineWidth = 2;
    x.beginPath(); x.moveTo(512 + Math.cos(a) * r0, 512 + Math.sin(a) * r0); x.lineTo(512 + Math.cos(a) * r1, 512 + Math.sin(a) * r1); x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function makePadTexture(THREE, accent = '#FFC83D') {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 1024, 1024);
  const g = x.createRadialGradient(512, 512, 40, 512, 512, 512);
  g.addColorStop(0, '#262c3a'); g.addColorStop(0.72, '#191e2a'); g.addColorStop(0.93, '#141822'); g.addColorStop(1, '#0c0f16');
  x.fillStyle = g; x.beginPath(); x.arc(512, 512, 508, 0, 6.3); x.fill();
  // brushed concentric rings
  for (let r = 60; r < 500; r += 14) {
    x.strokeStyle = `rgba(255,255,255,${r % 28 === 0 ? 0.035 : 0.018})`; x.lineWidth = 1.5;
    x.beginPath(); x.arc(512, 512, r, 0, 6.3); x.stroke();
  }
  x.strokeStyle = 'rgba(255,255,255,0.16)'; x.lineWidth = 3; x.beginPath(); x.arc(512, 512, 472, 0, 6.3); x.stroke();
  x.strokeStyle = accent; x.lineWidth = 12; x.beginPath(); x.arc(512, 512, 452, 0.18, 1.22); x.stroke();
  x.beginPath(); x.arc(512, 512, 452, 3.32, 4.36); x.stroke();
  for (let i = 0; i < 48; i++) {
    const a = i / 48 * Math.PI * 2, r0 = 426, r1 = i % 4 === 0 ? 444 : 436;
    x.strokeStyle = i % 4 === 0 ? 'rgba(255,200,61,0.85)' : 'rgba(255,255,255,0.28)'; x.lineWidth = i % 4 === 0 ? 5 : 3;
    x.beginPath(); x.moveTo(512 + Math.cos(a) * r0, 512 + Math.sin(a) * r0); x.lineTo(512 + Math.cos(a) * r1, 512 + Math.sin(a) * r1); x.stroke();
  }
  // route badge painted on the pad
  x.save(); x.translate(512, 512); x.rotate(-0.04);
  x.strokeStyle = 'rgba(255,255,255,0.1)'; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 190, 0, 6.3); x.stroke();
  x.strokeStyle = 'rgba(255,200,61,0.22)'; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, 150, 0, 6.3); x.stroke();
  x.fillStyle = 'rgba(255,255,255,0.075)'; x.font = '900 210px "Unbounded", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('16', 0, 8);
  x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function makeTower(THREE, w, h, d, palette, seed, litChance) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const x = c.getContext('2d');
  let s = seed >>> 0; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  x.fillStyle = palette.wall; x.fillRect(0, 0, 128, 256);
  // subtle vertical tone
  const grad = x.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, 'rgba(255,255,255,0.09)'); grad.addColorStop(1, 'rgba(0,0,0,0.24)');
  x.fillStyle = grad; x.fillRect(0, 0, 128, 256);
  const cols = Math.max(3, Math.round(w / 1.5));
  const rows = Math.max(4, Math.round(h / 1.9));
  const cw = 128 / cols, ch = 256 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const lit = rnd() < litChance;
      x.fillStyle = lit ? (rnd() < 0.25 ? 'rgba(140,205,255,0.92)' : 'rgba(255,214,138,0.95)') : 'rgba(8,12,24,0.72)';
      const wx = col * cw + cw * 0.22, wy = r * ch + ch * 0.2;
      x.fillRect(wx, wy, cw * 0.56, ch * 0.52);
      if (lit) { x.fillStyle = 'rgba(255,255,255,0.34)'; x.fillRect(wx, wy, cw * 0.56, ch * 0.12); }
    }
  }
  // crown
  x.fillStyle = palette.crown || '#0b0f1a'; x.fillRect(0, 0, 128, 6);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.MeshBasicMaterial({ map: tex, fog: true });
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
}

function makeTotem(THREE) {
  const g = new THREE.Group();
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#FFC83D'; x.beginPath(); x.roundRect(6, 6, 244, 500, 34); x.fill();
  x.fillStyle = '#0E1116';
  x.font = '900 168px "Unbounded", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('16', 128, 168);
  x.fillRect(32, 258, 192, 5);
  x.font = '800 31px "Unbounded", Arial, sans-serif'; x.fillText('МАРШРУТ', 128, 304);
  x.font = '700 26px "Manrope", Arial, sans-serif'; x.fillText('МІСЬКИЙ ЕКСПРЕС', 128, 346);
  // little bus glyph
  x.fillStyle = '#0E1116'; x.beginPath(); x.roundRect(62, 394, 132, 54, 14); x.fill();
  x.fillStyle = '#FFC83D'; x.fillRect(76, 404, 104, 20);
  x.fillStyle = '#0E1116'; x.beginPath(); x.arc(88, 452, 13, 0, 6.3); x.arc(168, 452, 13, 0, 6.3); x.fill();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 2.84), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  panel.position.set(0, 3.25, 0.08); g.add(panel);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.56, 3.0, 0.14), new THREE.MeshStandardMaterial({ color: '#11151c', roughness: 0.42, metalness: 0.55 }));
  back.position.set(0, 3.25, 0); g.add(back);
  const poleMat = new THREE.MeshStandardMaterial({ color: '#1b202b', roughness: 0.35, metalness: 0.8 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.9, 14), poleMat); pole.position.y = 0.95; g.add(pole);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.56, 0.12, 28), poleMat); base.position.y = 0.06; g.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 10, 32), new THREE.MeshBasicMaterial({ color: '#FFC83D', toneMapped: false })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.125; g.add(ring);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export class Showroom {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(31, 1, 0.1, 400);
    this.sky = new SkyDome(190);
    this.scene.add(this.sky.group);
    this.scene.fog = new THREE.Fog('#ffb469', 26, 120);
    this.clock = 0;
    this.rotationOffset = 0;
    this.dragVelocity = 0;
    this.dragging = false;
    this.locked = false;
    this.baseAngle = -0.34;
    this.preset = 'day';
    this.pop = 1;
    this.currentBuilt = null;
    this.width = 1; this.height = 1;

    /* environment reflections */
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envMap = pmrem.fromScene(new RoomEnvironmentLite(), 0.04).texture;
    this.scene.environment = this.envMap;
    pmrem.dispose();

    /* lights */
    this.hemi = new THREE.HemisphereLight('#ffe2bf', '#262c42', 1.0);
    this.scene.add(this.hemi);
    this.key = new THREE.DirectionalLight('#ffe0b6', 3.3);
    this.key.position.set(8, 12, 10);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048);
    this.key.shadow.camera.left = -12; this.key.shadow.camera.right = 12;
    this.key.shadow.camera.top = 11; this.key.shadow.camera.bottom = -8;
    this.key.shadow.camera.near = 1; this.key.shadow.camera.far = 42;
    this.key.shadow.bias = -0.00035; this.key.shadow.normalBias = 0.035;
    this.key.shadow.radius = 3;
    this.scene.add(this.key); this.scene.add(this.key.target);
    this.rim = new THREE.DirectionalLight('#83a8ff', 2.3);
    this.rim.position.set(-7, 5, -9);
    this.scene.add(this.rim);
    this.fill = new THREE.PointLight('#ffb45e', 38, 26, 2);
    this.fill.position.set(5.5, 2.2, 6.5);
    this.scene.add(this.fill);

    /* floor */
    this.floor = new THREE.Mesh(
      new THREE.CircleGeometry(75, 72),
      new THREE.MeshStandardMaterial({ map: makeFloorTexture(THREE), roughness: 0.4, metalness: 0.45, envMapIntensity: 0.55 })
    );
    this.floor.rotation.x = -Math.PI / 2; this.floor.position.y = -0.22; this.floor.receiveShadow = true;
    this.scene.add(this.floor);

    /* stage */
    this.stage = new THREE.Group();
    this.scene.add(this.stage);
    this.padGroup = new THREE.Group();
    this.stage.add(this.padGroup);
    const sideMat = new THREE.MeshStandardMaterial({ color: '#0c0f16', roughness: 0.3, metalness: 0.72, envMapIntensity: 0.8 });
    this.padSide = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.32, 0.24, 96, 1, true), sideMat);
    this.padSide.position.y = -0.12; this.padSide.receiveShadow = true; this.padGroup.add(this.padSide);
    this.padTop = new THREE.Mesh(new THREE.CircleGeometry(5.2, 96), new THREE.MeshStandardMaterial({ map: makePadTexture(THREE), roughness: 0.34, metalness: 0.55, envMapIntensity: 0.65 }));
    this.padTop.rotation.x = -Math.PI / 2; this.padTop.position.y = 0.002; this.padTop.receiveShadow = true; this.padGroup.add(this.padTop);
    this.rimMat = new THREE.MeshStandardMaterial({ color: '#FFC83D', emissive: '#FFC83D', emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.6 });
    this.padRim = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.055, 12, 128), this.rimMat);
    this.padRim.rotation.x = Math.PI / 2; this.padRim.position.y = 0.03; this.padGroup.add(this.padRim);
    this.underRim = new THREE.Mesh(new THREE.TorusGeometry(5.34, 0.035, 8, 128), new THREE.MeshBasicMaterial({ color: '#FFC83D', toneMapped: false, transparent: true, opacity: 0.5 }));
    this.underRim.rotation.x = Math.PI / 2; this.underRim.position.y = -0.235; this.padGroup.add(this.underRim);
    // sweet little floor glow ring
    const glowCanvas = document.createElement('canvas'); glowCanvas.width = 512; glowCanvas.height = 512;
    const gx = glowCanvas.getContext('2d'); const gg = gx.createRadialGradient(256, 256, 100, 256, 256, 256);
    gg.addColorStop(0, 'rgba(255,200,61,0)'); gg.addColorStop(0.78, 'rgba(255,190,70,0.2)'); gg.addColorStop(1, 'rgba(255,170,60,0)');
    gx.fillStyle = gg; gx.fillRect(0, 0, 512, 512);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    this.poolMat = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    this.pool = new THREE.Mesh(new THREE.PlaneGeometry(17, 17), this.poolMat);
    this.pool.rotation.x = -Math.PI / 2; this.pool.position.y = -0.21; this.scene.add(this.pool);

    /* bus mount */
    this.busSlot = new THREE.Group();
    this.busSlot.position.y = 0.025;
    this.stage.add(this.busSlot);

    /* skyline, kept outside the rotating stage */
    this.skyline = new THREE.Group();
    this.scene.add(this.skyline);
    const palettes = [
      { wall: '#182033', crown: '#0b1020' }, { wall: '#1d2740', crown: '#101828' }, { wall: '#22283b', crown: '#0c1120' },
      { wall: '#161d2d', crown: '#080c16' }, { wall: '#252a44', crown: '#11142a' }, { wall: '#1c2435', crown: '#0a0e18' },
    ];
    const rnd = (() => { let s = 9917; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
    const lit = { day: 0.42, sunset: 0.52, night: 0.66 };
    this.towerMats = [];
    const addTower = (x, z, w, h, d, palIdx, litChance) => {
      const pal = palettes[palIdx % palettes.length];
      const t = makeTower(THREE, w, h, d, pal, Math.floor(rnd() * 1e9), litChance);
      t.position.set(x, h / 2 - 0.25, z); this.skyline.add(t);
      if (h > 22) {
        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 3.8, 6), new THREE.MeshBasicMaterial({ color: '#141a2a' }));
        spire.position.set(x, h + 1.65, z); this.skyline.add(spire);
      }
      return t;
    };
    // far row
    for (let i = 0; i < 14; i++) {
      const x = -52 + i * 8 + (rnd() - 0.5) * 3;
      const w = 5 + rnd() * 4, h = 10 + rnd() * 18 + (i === 3 || i === 9 ? 9 : 0);
      addTower(x, -46 - rnd() * 9, w, h, 6, i + 1, lit[this.preset]);
    }
    // mid row
    for (let i = 0; i < 11; i++) {
      const x = -36 + i * 7.3 + (rnd() - 0.5) * 2.5;
      const w = 4 + rnd() * 3.4, h = 6 + rnd() * 11 + (i === 2 || i === 7 ? 6 : 0);
      addTower(x, -27 - rnd() * 6, w, h, 5, i + 3, lit[this.preset]);
    }
    // low silhouettes to stitch the skyline to the horizon
    for (let i = 0; i < 12; i++) {
      const x = -46 + i * 8.4 + (rnd() - 0.5) * 3;
      addTower2(THREE, this.skyline, x, -21 - rnd() * 3, 7 + rnd() * 3, 3.2 + rnd() * 2.6, palettes[(i + 2) % palettes.length]);
    }

    // totem marks the showroom as a transit space
    this.totem = makeTotem(THREE);
    this.totem.position.set(5.9, -0.2, -2.6);
    this.totem.rotation.y = 0.52;
    this.scene.add(this.totem);

    this.setPreset('day');
  }

  setPreset(key) {
    this.preset = TIME_PRESETS[key] ? key : 'day';
    const p = TIME_PRESETS[this.preset], L = SHOW_LIGHTS[this.preset];
    this.sky.setMode(this.preset, 'show');
    this.scene.fog.color.set(p.showHorizon);
    this.scene.fog.near = 24; this.scene.fog.far = this.preset === 'night' ? 108 : 125;
    this.hemi.color.set(L.hemiSky); this.hemi.groundColor.set(L.hemiGround); this.hemi.intensity = L.hemi;
    this.key.color.set(L.key); this.key.intensity = L.keyI;
    this.rim.color.set(L.rim); this.rim.intensity = L.rimI; this.rim.position.set(...L.rimPos);
    this.fill.color.set(L.fill); this.fill.intensity = L.fillI;
    this.scene.environmentIntensity = L.env;
    this.exposure = L.exposure;
    this.rimMat.emissiveIntensity = 0.3 + L.pool * 0.6;
    this.rimMat.color.set(p.showAccent === '#ff9d5c' ? '#FFB15E' : '#FFC83D');
    this.rimMat.emissive.set(this.rimMat.color);
    this.underRim.material.color.set(this.rimMat.color);
    this.poolMat.opacity = 0.25 + L.pool * 0.45;
    this.poolMat.color.set(this.preset === 'night' ? '#705CFF' : '#FFB64D');
  }

  setSize(w, h) {
    this.width = w; this.height = h;
    this.camera.aspect = w / h;
    this.updateCamera();
  }

  updateCamera() {
    const w = this.width, h = this.height;
    const mobile = w < 960;
    const L = this.currentBuilt ? this.currentBuilt.dimensions.length : 11.8;
    const cam = this.camera;
    if (!mobile) {
      // Desktop: hero sits in the open right-hand area, ticket panel is on the left.
      const f = 0.72 + (L - 6) / 28;
      const aspect = w / h;
      const widen = aspect < 1.5 ? 1.08 : 1.0;
      cam.fov = 31;
      cam.position.set(13.6 * f * widen, 2.5 * f + 1.2, 18.8 * f * widen);
      this.lookTarget = new THREE.Vector3(-2.9 * widen, 1.18 * f + 0.25, 0);
      this.camDist = cam.position.length();
    } else {
      // Mobile / tablet: fit the whole bus into the free space above the ticket sheet.
      const aspect = w / h;
      const fov = 32;
      const tanV = Math.tan((fov * Math.PI / 180) / 2);
      const targetW = L * 0.98 + 4.6;
      const D = (targetW / (2 * tanV * aspect)) * 1.02;
      const dir = new THREE.Vector3(0.55, 0.30, 1.0).normalize();
      cam.fov = fov;
      cam.position.copy(dir.multiplyScalar(D));
      const sheet = Math.min(h * 0.46, 420);
      const reservedBottom = sheet + 82;
      const topPad = 60;
      const freeCenter = topPad + Math.max(80, h - reservedBottom - topPad) / 2;
      const offsetFrac = (h / 2 - freeCenter) / h;
      const verticalSpan = 2 * D * tanV;
      const lookY = 1.8 - offsetFrac * verticalSpan;
      this.lookTarget = new THREE.Vector3(0, lookY, 0);
      this.camDist = D;
    }
    cam.updateProjectionMatrix();
    cam.lookAt(this.lookTarget);
  }

  setBus(built) {
    if (this.currentBuilt) this.busSlot.remove(this.currentBuilt.group);
    this.currentBuilt = built;
    this.busSlot.add(built.group);
    const L = built.dimensions.length;
    this.padScale = Math.max(1, (L / 2 + 0.95) / 5.05);
    this.padGroup.scale.set(1, 1, this.padScale);
    this.pool.scale.set(1, 1, this.padScale);
    this.pop = 0;
    this.rotationOffset = 0; this.dragVelocity = 0;
    this.updateCamera();
  }

  setActive(active) {
    this.locked = !active;
    if (active) { this.pop = Math.min(this.pop, 0.35); }
  }

  /* pointer-driven turntable */
  beginDrag() { this.dragging = true; this.dragVelocity = 0; }
  dragBy(dx) {
    const delta = dx * 0.0072;
    this.rotationOffset += delta;
    this.dragVelocity = delta * 55;
  }
  endDrag() { this.dragging = false; }

  update(dt, active) {
    this.clock += dt;
    // Draw calls only need to run for the active scene, but the sky time stays continuous.
    if (this.dragging) this.dragVelocity *= Math.exp(-dt * 12);
    else {
      this.rotationOffset += this.dragVelocity * dt;
      this.dragVelocity *= Math.exp(-dt * 3.4);
      // gently drift the custom angle back toward the composed hero angle
      this.rotationOffset *= Math.exp(-dt * 0.35);
    }
    const sway = active ? Math.sin(this.clock * 0.34) * 0.34 : 0;
    const angle = this.baseAngle + sway + this.rotationOffset;
    this.stage.rotation.y = angle;
    // intro pop
    this.pop = Math.min(1, this.pop + dt * 3.4);
    const e = 1 - (1 - this.pop) ** 3;
    this.busSlot.position.y = 0.025 + (1 - e) * 0.45;
    this.busSlot.scale.setScalar(0.95 + e * 0.05);
    if (this.currentBuilt) {
      // show the front wheels slightly turned for a livelier hero pose
      for (const w of this.currentBuilt.wheels) if (w.front) w.pivot.rotation.y = 0.16;
    }
    this.sky.update(dt, this.camera.position);
    this.underRim.material.opacity = 0.38 + Math.sin(this.clock * 1.6) * 0.1;
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}

/* Small stand-in for RoomEnvironment so the bundle has no extra asset dependency. */
class RoomEnvironmentLite extends THREE.Scene {
  constructor() {
    super();
    const geo = new THREE.BoxGeometry();
    const mk = (color, intensity, x, y, z, sx, sy, sz) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.scale.set(sx, sy, sz); this.add(m);
    };
    // large soft boxes: cool sky, cream key, warm floor bounce, magenta/cyan rim accents
    mk('#dbe9ff', 5.5, 0, 12, 0, 22, 0.2, 22);
    mk('#fff0d8', 7.0, 10, 5, 8, 0.2, 10, 12);
    mk('#ffcf9a', 3.2, 8, 2, -10, 0.2, 8, 10);
    mk('#7f9dff', 4.5, -10, 4, -7, 0.2, 9, 12);
    mk('#ffffff', 3.0, -9, 3, 9, 0.2, 7, 10);
    mk('#ffd28a', 2.2, 0, -9, 0, 22, 0.2, 22);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(9, 0.35, 8, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe0b0').multiplyScalar(4) }));
    ring.rotation.x = Math.PI / 2; this.add(ring);
  }
}

/* low basic silhouettes, no window texture needed */
function addTower2(THREE, parent, x, z, w, h, pal) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 4), new THREE.MeshBasicMaterial({ color: pal.crown }));
  m.position.set(x, h / 2 - 0.25, z); parent.add(m);
}
