import * as THREE from 'three';

export function makeMaterials(hex, colorDef) {
  const matte = !!colorDef.matte;
  return {
    paint: new THREE.MeshPhysicalMaterial({
      color: hex, metalness: colorDef.metal ?? 0.75, roughness: colorDef.rough ?? 0.3,
      clearcoat: matte ? 0.15 : 1.0, clearcoatRoughness: matte ? 0.5 : 0.055,
      envMapIntensity: matte ? 0.9 : 1.35,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x05080e, metalness: 0.55, roughness: 0.035, clearcoat: 1, clearcoatRoughness: 0.02,
      envMapIntensity: 1.55,
    }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe9edf2, metalness: 1.0, roughness: 0.07, envMapIntensity: 1.5 }),
    darkChrome: new THREE.MeshStandardMaterial({ color: 0x4e535b, metalness: 0.95, roughness: 0.2, envMapIntensity: 1.25 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0a0b0d, metalness: 0.25, roughness: 0.46 }),
    glossBlack: new THREE.MeshPhysicalMaterial({
      color: 0x040507, metalness: 0.45, roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.035, envMapIntensity: 1.3,
    }),
    plastic: new THREE.MeshStandardMaterial({ color: 0x121316, metalness: 0.1, roughness: 0.72 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0b0b0d, metalness: 0.0, roughness: 0.93 }),
    rubberTrim: new THREE.MeshStandardMaterial({ color: 0x17181b, metalness: 0.08, roughness: 0.78 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 1.0, roughness: 0.2, envMapIntensity: 1.5 }),
    rimDark: new THREE.MeshStandardMaterial({ color: 0x2c3036, metalness: 0.95, roughness: 0.26, envMapIntensity: 1.3 }),
    rimLip: new THREE.MeshStandardMaterial({ color: 0xdde2e8, metalness: 1.0, roughness: 0.12, envMapIntensity: 1.6 }),
    brakeDisc: new THREE.MeshStandardMaterial({ color: 0x7e848c, metalness: 0.95, roughness: 0.34, envMapIntensity: 1.1 }),
    caliper: new THREE.MeshStandardMaterial({ color: 0xb3141a, metalness: 0.55, roughness: 0.34 }),
    caliperDark: new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 0.6, roughness: 0.36 }),
    // lights
    headLens: new THREE.MeshStandardMaterial({
      color: 0xd9e4f2, emissive: 0xcfe2ff, emissiveIntensity: 1.6, metalness: 0.55, roughness: 0.08, envMapIntensity: 1.6,
    }),
    drl: new THREE.MeshStandardMaterial({
      color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 3.0, roughness: 0.2, toneMapped: false,
    }),
    drlWarm: new THREE.MeshStandardMaterial({
      color: 0xfff1d8, emissive: 0xffe2b0, emissiveIntensity: 3.0, roughness: 0.2, toneMapped: false,
    }),
    tail: new THREE.MeshStandardMaterial({
      color: 0x5e0710, emissive: 0xff1024, emissiveIntensity: 1.35, metalness: 0.15, roughness: 0.22,
    }),
    tailDim: new THREE.MeshStandardMaterial({
      color: 0x3a050b, emissive: 0xdb0c1c, emissiveIntensity: 0.55, metalness: 0.15, roughness: 0.28,
    }),
    amber: new THREE.MeshStandardMaterial({
      color: 0xff9c1a, emissive: 0xff7a00, emissiveIntensity: 0.8, roughness: 0.3,
    }),
    indicator: new THREE.MeshStandardMaterial({
      color: 0xffe2cc, emissive: 0xffd2b0, emissiveIntensity: 0.5, roughness: 0.3,
    }),
    plateFrame: new THREE.MeshStandardMaterial({ color: 0x111214, metalness: 0.4, roughness: 0.5 }),
  };
}

export function makeTireMaterial() {
  return new THREE.MeshStandardMaterial({ color: 0x0d0d0f, metalness: 0.0, roughness: 0.9 });
}
