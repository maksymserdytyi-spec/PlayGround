import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeMaterials } from './car/materials.js';
import { STYLES } from './car/styles.js';
import { buildBody, buildMirrors } from './car/body.js';
import { buildFrontDetails } from './car/detailsFront.js';
import { buildRearDetails } from './car/detailsRear.js';
import { makeWheel } from './car/wheels.js';
import { roundedBox } from './car/geometry.js';

/**
 * Build a complete, fully procedural premium SUV.
 * Forward is -Z; origin sits on the ground under the centre of the car.
 */
export function buildCar(def, colorIndex = def.defaultColor) {
  const style = STYLES[def.dims.style];
  const colorDef = def.colors[colorIndex] || def.colors[0];
  const mats = makeMaterials(colorDef.hex, colorDef);
  const lights = { head: [], tail: [], tailExtras: [], brakeExtras: [] };

  const group = new THREE.Group();
  group.name = `car-${def.id}`;

  // Body pivot for roll / pitch / suspension heave
  const pivotY = 0.58;
  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = pivotY;
  const content = new THREE.Group();
  content.position.y = -pivotY;
  bodyPivot.add(content);
  group.add(bodyPivot);
  lights.head.push(mats.headLens, mats.drl, mats.drlWarm);
  lights.tail.push(mats.tail, mats.tailDim);

  // Underbody tray
  const tray = roundedBox(style.bodyWidth - 0.34, 0.09, def.dims.wheelbase - 1.0, 0.035, 2, mats.plastic);
  tray.position.set(0, 0.30, 0.02);
  content.add(tray);

  // Shell, glazing, pillars, trims
  content.add(buildBody(def, style, mats));
  content.add(buildMirrors(def, style, mats));
  content.add(buildFrontDetails(def, style, mats));
  content.add(buildRearDetails(def, style, mats, lights));

  // Wheels & steering pivots
  const wheels = [];
  const halfTrack = def.dims.track / 2 + (style.id === 'gle' ? 0.022 : 0);
  const wheelDefs = [
    { name: 'fl', x: -halfTrack, z: def.dims.frontAxleZ, front: true, side: -1 },
    { name: 'fr', x: halfTrack, z: def.dims.frontAxleZ, front: true, side: 1 },
    { name: 'rl', x: -halfTrack, z: def.dims.rearAxleZ, front: false, side: -1 },
    { name: 'rr', x: halfTrack, z: def.dims.rearAxleZ, front: false, side: 1 },
  ];
  for (const wd of wheelDefs) {
    const w = makeWheel(def, mats);
    w.pivot.position.set(wd.x, def.dims.wheelRadius, wd.z);
    group.add(w.pivot);
    wheels.push({
      ...wd, pivot: w.pivot, spinner: w.spinner,
      baseRotY: wd.side < 0 ? Math.PI : 0,
      spinSign: wd.side < 0 ? 1 : -1,
    });
  }

  const car = {
    def, style, materials: mats, lights, group, bodyPivot, content, wheels, colorIndex,
    pivotY,
    setPaint(idx) {
      const c = def.colors[idx] || def.colors[0];
      car.colorIndex = idx;
      mats.paint.color.setHex(c.hex);
      mats.paint.metalness = c.metal ?? 0.75;
      mats.paint.roughness = c.rough ?? 0.3;
      mats.paint.clearcoat = c.matte ? 0.15 : 1.0;
      mats.paint.clearcoatRoughness = c.matte ? 0.5 : 0.055;
      mats.paint.envMapIntensity = c.matte ? 0.9 : 1.35;
      mats.paint.needsUpdate = true;
    },
    setHeadlights(level = 1) {
      // level: 0.35 daylight DRL / 1.0 night
      mats.headLens.emissiveIntensity = 0.9 + level * 1.7;
      mats.drl.emissiveIntensity = 1.5 + level * 2.2;
      mats.drlWarm.emissiveIntensity = 1.6 + level * 2.4;
    },
    setBrake(amount = 0) {
      mats.tail.emissiveIntensity = 1.2 + amount * 3.4;
      mats.tailDim.emissiveIntensity = 0.5 + amount * 2.2;
    },
    setSteer(angle) {
      for (const w of wheels) if (w.front) w.pivot.rotation.y = w.baseRotY + angle;
    },
    setSpin(angle) {
      for (const w of wheels) w.spinner.rotation.x = w.spinSign * angle;
    },
    applyVisual({ roll = 0, pitch = 0, heave = 0 }) {
      bodyPivot.rotation.z = roll;
      bodyPivot.rotation.x = pitch;
      bodyPivot.position.y = pivotY + heave;
    },
  };
  car.setHeadlights(0.45);
  car.setBrake(0);
  optimizeStaticBody(car);
  return car;
}

/**
 * Collapse all static meshes below `root` into one mesh per material. This cuts
 * draw calls dramatically without changing a pixel: paint, lights, glass and
 * trims all keep sharing the original material objects, so setPaint / setBrake /
 * setHeadlights keep working exactly as before.
 */
function mergeDescendants(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const groups = new Map();
  const remove = [];
  root.traverse((o) => {
    if (o === root || !o.isMesh) return;
    const mat = o.material;
    const g = o.geometry;
    if (Array.isArray(mat) || !g || !g.attributes || !g.attributes.position) return;
    let geo = g.index ? g.toNonIndexed() : g.clone();
    for (const name of Object.keys(geo.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') geo.deleteAttribute(name);
    }
    if (!geo.attributes.normal) geo.computeVertexNormals();
    if (!geo.attributes.uv) {
      const n = geo.attributes.position.count;
      geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    }
    geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    let arr = groups.get(mat);
    if (!arr) { arr = []; groups.set(mat, arr); }
    arr.push(geo);
    remove.push(o);
  });
  for (const o of remove) if (o.parent) o.parent.remove(o);
  for (const [mat, arr] of groups) {
    const merged = arr.length === 1 ? arr[0] : mergeGeometries(arr, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
  }
  // prune empty helper groups left behind
  const prune = (node) => {
    for (const child of [...node.children]) {
      if (child === root) continue;
      if (!child.isMesh) {
        prune(child);
        if (child.children.length === 0) node.remove(child);
      }
    }
  };
  prune(root);
}

function optimizeStaticBody(car) {
  mergeDescendants(car.content);
  for (const w of car.wheels) mergeDescendants(w.spinner);
}
