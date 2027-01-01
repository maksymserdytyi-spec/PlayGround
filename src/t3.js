import * as THREE from 'three';
const t0 = performance.now();
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: false });
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene();
const cv = document.createElement('canvas'); cv.width=512; cv.height=256;
const cx = cv.getContext('2d'); const g = cx.createLinearGradient(0,0,0,256); g.addColorStop(0,'#88bbee'); g.addColorStop(0.5,'#ffeecc'); g.addColorStop(1,'#223311'); cx.fillStyle=g; cx.fillRect(0,0,512,256);
const sky = new THREE.CanvasTexture(cv); sky.mapping = THREE.EquirectangularReflectionMapping; sky.colorSpace = THREE.SRGBColorSpace;
scene.background = sky; scene.environment = sky;
const camera = new THREE.PerspectiveCamera(50, innerWidth/innerHeight, 0.1, 100); camera.position.set(0,2,6); camera.lookAt(0,0,0);
const geo = new THREE.SphereGeometry(1.5, 48, 32);
const mat = new THREE.MeshPhysicalMaterial({ color: 0x3f9af0, roughness: 0.3, metalness: 0.2, clearcoat: 0.6 });
const mesh = new THREE.Mesh(geo, mat); scene.add(mesh);
const texs = [];
for (let i=0;i<40;i++){ const c=document.createElement('canvas'); c.width=1024;c.height=1024; const x=c.getContext('2d'); x.fillStyle=`hsl(${i*30},60%,50%)`; x.fillRect(0,0,1024,1024); const tx=new THREE.CanvasTexture(c); tx.wrapS=tx.wrapT=THREE.RepeatWrapping; tx.colorSpace=THREE.SRGBColorSpace; texs.push(tx); const m=new THREE.MeshPhysicalMaterial({map:tx, roughness:0.4, metalness:0.3, clearcoat:0.4, envMapIntensity:1.2}); const s=new THREE.Mesh(geo,m); s.position.set((i%8-4)*2, 0, Math.floor(i/8)*-2.5-4); scene.add(s); }
scene.add(new THREE.HemisphereLight(0xffffff, 0x223311, 1.2));
const dl = new THREE.DirectionalLight(0xffeedd, 2); dl.position.set(3,5,2); scene.add(dl);
window.__t = { built: performance.now()-t0 };
try {
  renderer.render(scene, camera);
  window.__t.rendered = performance.now()-t0;
  window.__t.err = renderer.getContext().getError();
  window.__t.lost = renderer.getContext().isContextLost();
  window.__t.info = renderer.info.render;
} catch(e) { window.__t.error = String(e); }
