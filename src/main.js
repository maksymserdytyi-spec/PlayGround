import * as THREE from 'three';
import { buildWorld } from './world/index.js';
import { createGame } from './game.js';
import { Hud } from './ui.js';
import { AudioSys } from './audio.js';
import { Effects } from './effects.js';

const $ = (id) => document.getElementById(id);
const canvas = $('gl');
const hud = new Hud();

const isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
  (navigator.maxTouchPoints > 0 && 'ontouchstart' in window);
if (isTouch) document.body.classList.add('has-touch');

// Software rasterisers (SwiftShader / llvmpipe) get a lighter preset so the scene stays usable.
function detectSoftwareGL() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(name || ''));
  } catch (e) { return false; }
}
const SOFT_GL = detectSoftwareGL();
const PIXEL_CAP = SOFT_GL ? 0.55 : 2;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !SOFT_GL, powerPreference: 'high-performance' });
} catch (err) {
  hud.loadingError('WebGL недоступний у цьому браузері.');
  throw err;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, PIXEL_CAP));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.shadowMap.enabled = !SOFT_GL;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.06, 420);
camera.rotation.order = 'YXZ';

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, PIXEL_CAP));
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 120));

let selectedMode = 'human';

function setMutedIcon(muted) {
  for (const id of ['menuSoundBtn', 'muteBtn']) {
    const b = $(id);
    if (!b) continue;
    b.classList.toggle('is-muted', muted);
    b.setAttribute('aria-pressed', String(muted));
    b.title = muted ? 'Увімкнути звук' : 'Вимкнути звук';
  }
}

async function boot() {
  try {
    hud.setLoading(0.04, 'Ініціалізуємо рендерер…');
    const ctx = await buildWorld(scene, renderer, (p, tip) => hud.setLoading(p, tip));

    // --- Lighting rig for the district ---
    const hemi = new THREE.HemisphereLight(0xd9e8ff, 0x6f5d49, 0.55);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffe4c0, 2.5);
    sun.position.set(-42, 66, 28);
    sun.castShadow = !SOFT_GL;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -72; sc.right = 72; sc.top = 72; sc.bottom = -72; sc.near = 5; sc.far = 190;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035;
    scene.add(sun);
    scene.add(sun.target);
    const fill = new THREE.DirectionalLight(0x9fc2ff, 0.35);
    fill.position.set(35, 28, -40);
    scene.add(fill);

    const fx = new Effects(scene, ctx.T);
    const audio = new AudioSys();
    hud.setLoading(0.97, 'Запускаємо полювання…');

    const game = createGame({ scene, camera, renderer, ctx, hud, audio, fx, isTouch });
    window.__app = { scene, camera, renderer, game, ctx, hud, audio, fx };

    /* ---------------- menu wiring ---------------- */
    const cards = [document.getElementById('cardHuman'), document.getElementById('cardDrone')];
    const playSub = document.getElementById('playSub');
    function selectMode(m) {
      selectedMode = m === 'drone' ? 'drone' : 'human';
      for (const c of cards) {
        const on = c.dataset.mode === selectedMode;
        c.classList.toggle('selected', on);
        c.setAttribute('aria-checked', String(on));
      }
      if (playSub) playSub.textContent = selectedMode === 'human' ? 'ЗА ЛЮДИНУ' : 'ЗА ДРОНА';
    }
    for (const c of cards) {
      c.addEventListener('click', () => {
        audio.ensure(); audio.click();
        selectMode(c.dataset.mode);
      });
    }
    selectMode('human');

    $('playBtn').addEventListener('click', () => {
      audio.ensure(); audio.click();
      game.start(selectedMode);
    });
    $('pauseBtn').addEventListener('click', (e) => { e.stopPropagation(); audio.click(); game.pause(); });
    $('resumeBtn').addEventListener('click', () => { audio.click(); game.resume(); });
    $('restartBtn').addEventListener('click', () => { audio.click(); game.restart(); });
    $('quitBtn').addEventListener('click', () => { audio.click(); game.toMenu(); });
    $('againBtn').addEventListener('click', () => { audio.click(); game.restart(); });
    $('changeRoleBtn').addEventListener('click', () => { audio.click(); game.toMenu(); });

    let muted = false;
    const toggleSound = () => {
      audio.ensure();
      muted = !muted;
      audio.setMuted(muted);
      setMutedIcon(muted);
      audio.click();
    };
    $('menuSoundBtn').addEventListener('click', toggleSound);
    $('muteBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleSound(); });

    // Keyboard shortcut: Enter starts the selected role from the menu
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Enter' && game.state === 'idle' && document.body.classList.contains('ready')) {
        audio.ensure(); audio.click(); game.start(selectedMode);
      }
    });

    /* ---------------- ready + loop ---------------- */
    hud.setLoading(1, 'Район готовий');
    await new Promise((r) => setTimeout(r, 220));
    document.body.classList.add('ready');
    hud.setScreen('menu');

    let last = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.0001, (now - last) / 1000));
      last = now;

      fx.update(dt);

      if (game.state === 'playing') {
        game.update(dt);
      } else if (game.state === 'idle') {
        const t = now * 0.000042;
        const ang = -0.72 + t;
        camera.position.set(Math.cos(ang) * 24, 23.5 + Math.sin(t * 2.1) * 1.8, Math.sin(ang) * 24);
        camera.lookAt(0, 6.2, 0);
        if (camera.fov !== 50) { camera.fov = 50; camera.updateProjectionMatrix(); }
      }
      if (game.state !== 'playing' || !isTouch) ctx.updateInteriorLights(camera.position.x, camera.position.z);
      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
  } catch (err) {
    console.error(err);
    hud.loadingError('Помилка завантаження: ' + (err && err.message ? err.message : String(err)));
  }
}

boot();
