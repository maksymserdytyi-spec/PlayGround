import * as THREE from 'three';

/** BoxGeometry whose UVs are scaled in world units by `tile` (metres per texture repeat). */
export function gridBoxGeometry(w, h, d, tile = 2.4) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const face = Math.floor(i / 4);
    const u = uv.getX(i), v = uv.getY(i);
    let su, sv;
    if (face < 2) { su = d / tile; sv = h / tile; }         // +x / -x
    else if (face < 4) { su = w / tile; sv = d / tile; }   // +y / -y
    else { su = w / tile; sv = h / tile; }                  // +z / -z
    uv.setXY(i, u * su, v * sv);
  }
  return geo;
}

/** Horizontal plane lying on XZ (normal +Y) with world-scaled UVs. */
export function groundGeometry(w, d, tile = 2.4) {
  const geo = new THREE.PlaneGeometry(w, d);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / tile), uv.getY(i) * (d / tile));
  geo.rotateX(-Math.PI / 2);
  return geo;
}

/**
 * Flush an array of {x,y,z,sx,sy,sz,ry,rx,rz,color} into a single InstancedMesh.
 */
export function addInstances(scene, unitBox, bucket, material, { cast = false, receive = true, renderOrder = 0 } = {}) {
  if (!bucket || !bucket.length) return null;
  const mesh = new THREE.InstancedMesh(unitBox, material, bucket.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  let hasColor = false;
  for (let i = 0; i < bucket.length; i++) {
    const it = bucket[i];
    dummy.position.set(it.x, it.y, it.z);
    dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
    dummy.scale.set(it.sx, it.sy, it.sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    if (it.color) { mesh.setColorAt(i, color.set(it.color)); hasColor = true; }
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (hasColor && mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  mesh.frustumCulled = false;
  mesh.renderOrder = renderOrder;
  scene.add(mesh);
  return mesh;
}
