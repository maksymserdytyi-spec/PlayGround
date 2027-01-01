import * as THREE from 'three';
import { createTextures, mulberry32 } from '../textures.js';
import { createWorldMaterials } from './materials.js';
import { createInteriorMaterials } from './furniture.js';
import { BUILDING_DEFS } from './constants.js';
import { buildCity } from './city.js';
import { buildBuildings } from './buildings.js';
import { CollisionWorld } from './nav.js';
import { addInstances } from './geom.js';

const yieldFrame = () => new Promise((resolve) => {
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => setTimeout(resolve, 0));
  else setTimeout(resolve, 0);
});

export async function buildWorld(scene, renderer, setProgress) {
  const rng = mulberry32(20270101);

  setProgress(0.12, 'Генеруємо текстури асфальту та фасадів…');
  await yieldFrame();
  const T = createTextures(renderer);
  setProgress(0.34, 'Змішуємо матеріали бетону, цегли й скла…');
  await yieldFrame();

  const M = createWorldMaterials(T);
  const IM = createInteriorMaterials(T, M);

  // Sky + image-based lighting
  scene.background = T.sky;
  scene.backgroundIntensity = 1.0;
  scene.fog = new THREE.FogExp2(0xd2b696, 0.0042);
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const rt = pmrem.fromEquirectangular(T.sky);
    scene.environment = rt.texture;
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.62;
    pmrem.dispose();
  } catch (e) { /* environment reflections are optional */ }
  setProgress(0.42, 'Прокладаємо вулиці, тротуари й розмітку…');
  await yieldFrame();

  const ctx = {
    scene, renderer, T, M, IM, rng,
    buildings: BUILDING_DEFS,
    obstacles: [], losBlockers: [], interiorLights: [],
    signMaterials: [], accentMats: [],
    buckets: {
      entGlass: [], solidGlass: [], frame: [], product: [], litWin: [], darkWin: [], sill: [],
      balconySlab: [], balconyGlass: [], balconyRail: []
    }
  };

  buildCity(ctx);
  setProgress(0.58, 'Зводимо будинки, магазини й фасади…');
  await yieldFrame();

  buildBuildings(ctx);
  setProgress(0.76, 'Розставляємо меблі, полиці й вітрини…');
  await yieldFrame();

  // Flush every instanced bucket into a handful of draw calls.
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const B = ctx.buckets;
  addInstances(scene, unit, B.entGlass, M.entGlass, { cast: false, receive: false, renderOrder: 3 });
  addInstances(scene, unit, B.solidGlass, M.solidGlass, { cast: false, receive: false });
  addInstances(scene, unit, B.frame, M.frame, { cast: false, receive: true });
  addInstances(scene, unit, B.product, M.productMat, { cast: false, receive: true });
  addInstances(scene, unit, B.litWin, M.litWindow, { cast: false, receive: false });
  addInstances(scene, unit, B.darkWin, M.darkWindow, { cast: false, receive: false });
  addInstances(scene, unit, B.sill, M.sill, { cast: true, receive: true });
  addInstances(scene, unit, B.balconySlab, M.trim, { cast: true, receive: true });
  addInstances(scene, unit, B.balconyGlass, M.railGlass, { cast: false, receive: false, renderOrder: 3 });
  addInstances(scene, unit, B.balconyRail, M.rail, { cast: true, receive: true });

  setProgress(0.88, 'Прокладаємо навігаційну сітку для дрона…');
  await yieldFrame();
  ctx.nav = new CollisionWorld(ctx.obstacles, ctx.losBlockers, BUILDING_DEFS.filter((b) => b.enterable));

  // Interior lights: enabled only for the one or two spaces nearest the camera.
  ctx.updateInteriorLights = (camX, camZ) => {
    let best = null, bestD = 17 * 17;
    for (const it of ctx.interiorLights) {
      const d = (it.x - camX) ** 2 + (it.z - camZ) ** 2;
      if (d < bestD) { bestD = d; best = it; }
    }
    for (const it of ctx.interiorLights) {
      const on = it === best;
      if (it.light.visible !== on) it.light.visible = on;
    }
  };

  return ctx;
}
