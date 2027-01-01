import * as THREE from 'three';

/* ==================================================================== */
/*  Human runner — a stylised pedestrian in a high-visibility jacket.   */
/*  Faces -Z at rotation.y = 0. Feet rest on y = 0.                     */
/* ==================================================================== */
export function createHumanModel() {
  const group = new THREE.Group();
  const mats = {
    jacket: new THREE.MeshStandardMaterial({ color: 0xc8552a, roughness: 0.7 }),
    jacketDark: new THREE.MeshStandardMaterial({ color: 0x8b3517, roughness: 0.75 }),
    jeans: new THREE.MeshStandardMaterial({ color: 0x1c2837, roughness: 0.86 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xd6a17b, roughness: 0.72 }),
    hair: new THREE.MeshStandardMaterial({ color: 0x241b15, roughness: 0.9 }),
    shoe: new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.62 }),
    sole: new THREE.MeshStandardMaterial({ color: 0x1a1b1d, roughness: 0.8 }),
    pack: new THREE.MeshStandardMaterial({ color: 0x2b4b52, roughness: 0.82 }),
    reflective: new THREE.MeshStandardMaterial({ color: 0xf3ead0, roughness: 0.38, emissive: 0x6a5522, emissiveIntensity: 0.35 })
  };

  const body = new THREE.Group();
  group.add(body);

  const add = (geo, mat, x, y, z, parent = body) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  };

  // torso / jacket
  add(new THREE.BoxGeometry(0.44, 0.54, 0.26), mats.jacket, 0, 1.25, 0);
  add(new THREE.BoxGeometry(0.455, 0.065, 0.275), mats.reflective, 0, 1.31, 0);
  add(new THREE.BoxGeometry(0.465, 0.11, 0.285), mats.jacketDark, 0, 0.995, 0);
  add(new THREE.BoxGeometry(0.4, 0.2, 0.25), mats.jeans, 0, 0.9, 0);
  // zip line
  add(new THREE.BoxGeometry(0.02, 0.5, 0.27), mats.jacketDark, 0, 1.25, 0);
  // neck + head
  add(new THREE.CylinderGeometry(0.055, 0.065, 0.1, 10), mats.skin, 0, 1.56, 0);
  const head = add(new THREE.SphereGeometry(0.132, 18, 14), mats.skin, 0, 1.672, 0);
  head.scale.set(0.94, 1.08, 1.0);
  const hair = add(new THREE.SphereGeometry(0.139, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), mats.hair, 0, 1.684, 0.012);
  hair.scale.set(0.98, 1.1, 1.02);
  hair.rotation.x = 0.12;
  // hood resting behind the neck
  const hood = add(new THREE.SphereGeometry(0.125, 12, 10), mats.jacketDark, 0, 1.5, 0.13);
  hood.scale.set(1.25, 0.72, 0.72);
  // backpack
  const pack = add(new THREE.BoxGeometry(0.34, 0.42, 0.17), mats.pack, 0, 1.23, 0.215);
  pack.castShadow = true;
  add(new THREE.BoxGeometry(0.24, 0.13, 0.05), mats.reflective, 0, 1.16, 0.305);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.05, 0.44, 0.3), mats.pack, s * 0.17, 1.32, 0.06);

  // arms
  const makeArm = (side) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.285, 1.48, 0);
    body.add(arm);
    add(new THREE.BoxGeometry(0.125, 0.34, 0.135), mats.jacket, 0, -0.17, 0, arm);
    const fore = new THREE.Group();
    fore.position.set(0, -0.34, 0);
    arm.add(fore);
    add(new THREE.BoxGeometry(0.108, 0.31, 0.118), mats.jacketDark, 0, -0.155, 0, fore);
    add(new THREE.BoxGeometry(0.114, 0.05, 0.124), mats.reflective, 0, -0.26, 0, fore);
    const hand = add(new THREE.SphereGeometry(0.062, 10, 8), mats.skin, 0, -0.35, 0, fore);
    hand.scale.set(0.9, 1.15, 0.95);
    fore.rotation.x = 0.22;
    return { arm, fore };
  };
  const armL = makeArm(-1), armR = makeArm(1);

  // legs
  const makeLeg = (side) => {
    const leg = new THREE.Group();
    leg.position.set(side * 0.115, 0.94, 0);
    body.add(leg);
    add(new THREE.BoxGeometry(0.16, 0.45, 0.185), mats.jeans, 0, -0.225, 0, leg);
    const knee = new THREE.Group();
    knee.position.set(0, -0.45, 0);
    leg.add(knee);
    add(new THREE.BoxGeometry(0.135, 0.44, 0.155), mats.jeans, 0, -0.22, 0, knee);
    add(new THREE.BoxGeometry(0.145, 0.075, 0.295), mats.shoe, 0, -0.425, -0.06, knee);
    add(new THREE.BoxGeometry(0.152, 0.035, 0.3), mats.sole, 0, -0.468, -0.06, knee);
    return { leg, knee };
  };
  const legL = makeLeg(-1), legR = makeLeg(1);

  let curAmp = 0, curPhase = 0;

  /**
   * @param {number} phase  walk cycle phase (radians)
   * @param {number} amp    0..1 movement amplitude (0.55 walk, 1 sprint)
   * @param {number} dt     frame delta (for smoothing)
   */
  function setPose(phase, amp, dt = 0.016) {
    curAmp += (amp - curAmp) * Math.min(1, dt * 12);
    curPhase = phase;
    const a = curAmp, s = Math.sin(phase), c = Math.cos(phase);
    legL.leg.rotation.x = s * 0.82 * a;
    legR.leg.rotation.x = -s * 0.82 * a;
    legL.knee.rotation.x = -Math.max(0, Math.sin(phase + 0.9)) * 1.05 * a;
    legR.knee.rotation.x = -Math.max(0, Math.sin(phase + Math.PI + 0.9)) * 1.05 * a;
    armL.arm.rotation.x = -s * 0.72 * a;
    armR.arm.rotation.x = s * 0.72 * a;
    armL.arm.rotation.z = -0.06 - 0.04 * a;
    armR.arm.rotation.z = 0.06 + 0.04 * a;
    armL.fore.rotation.x = 0.22 + 0.75 * a * (0.55 + 0.45 * Math.max(0, -s));
    armR.fore.rotation.x = 0.22 + 0.75 * a * (0.55 + 0.45 * Math.max(0, s));
    body.position.y = Math.abs(c) * 0.045 * a;
    body.rotation.x = -(0.02 + 0.11 * a);
    body.rotation.z = s * 0.028 * a;
    // idle breathing
    if (a < 0.05) body.position.y = Math.sin(curPhase * 0.0 + performance.now() * 0.0016) * 0.008;
  }

  function setVisible(v) { group.visible = v; }

  return { group, body, mats, setPose, setVisible };
}

/* ==================================================================== */
/*  Hunter / observer quadcopter drone. Front faces -Z.                 */
/* ==================================================================== */
export function createDroneModel(glowTexture) {
  const group = new THREE.Group();
  const dark = new THREE.MeshStandardMaterial({ color: 0x262b31, roughness: 0.42, metalness: 0.68 });
  const carbon = new THREE.MeshStandardMaterial({ color: 0x0f1114, roughness: 0.5, metalness: 0.5 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.4, metalness: 0.25, emissive: 0x8a2f00, emissiveIntensity: 0.8 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa2aa, roughness: 0.3, metalness: 0.85 });
  const lens = new THREE.MeshBasicMaterial({ color: 0xff4a22 });
  const bladeMat = new THREE.MeshBasicMaterial({ color: 0x8d97a2, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  const discMat = new THREE.MeshBasicMaterial({ color: 0xaab4be, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide });

  const add = (geo, mat, x, y, z, parent = group) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); parent.add(m); return m;
  };

  // fuselage
  const body = add(new THREE.BoxGeometry(0.5, 0.17, 0.68), dark, 0, 0, 0);
  body.castShadow = true;
  const top = add(new THREE.BoxGeometry(0.4, 0.085, 0.56), carbon, 0, 0.115, 0.02);
  top.castShadow = true;
  add(new THREE.BoxGeometry(0.14, 0.045, 0.5), orange, 0, 0.17, 0.03);
  add(new THREE.BoxGeometry(0.52, 0.05, 0.2), orange, 0, -0.02, -0.12);
  // nose camera gimbal
  const gimbal = add(new THREE.SphereGeometry(0.125, 16, 12), carbon, 0, -0.1, -0.31);
  gimbal.scale.set(1, 0.95, 1.05);
  const barrel = add(new THREE.CylinderGeometry(0.062, 0.07, 0.1, 14), dark, 0, -0.1, -0.42);
  barrel.rotation.x = Math.PI / 2;
  const glass = add(new THREE.CircleGeometry(0.052, 16), lens, 0, -0.1, -0.472);
  glass.rotation.y = Math.PI;
  if (glowTexture) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture, color: 0xff6a30, transparent: true, opacity: 0.65,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    sprite.position.set(0, -0.1, -0.5); sprite.scale.set(0.55, 0.55, 1); group.add(sprite);
  }
  // arms + motors + rotors
  const rotors = [];
  const motorPos = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  for (const [sx, sz] of motorPos) {
    const ang = Math.atan2(-sz, sx);
    const arm = add(new THREE.BoxGeometry(0.82, 0.045, 0.065), carbon, sx * 0.2, 0.015, sz * 0.2);
    arm.rotation.y = ang; arm.castShadow = true;
    add(new THREE.BoxGeometry(0.3, 0.07, 0.085), orange, sx * 0.16, 0.015, sz * 0.16).rotation.y = ang;
    const motor = add(new THREE.CylinderGeometry(0.068, 0.075, 0.11, 12), steel, sx * 0.515, 0.065, sz * 0.515);
    motor.castShadow = true;
    add(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 8), dark, sx * 0.515, 0.14, sz * 0.515);
    const rotor = new THREE.Group();
    rotor.position.set(sx * 0.515, 0.155, sz * 0.515);
    group.add(rotor);
    add(new THREE.BoxGeometry(0.64, 0.012, 0.05), carbon, 0, 0, 0, rotor);
    add(new THREE.BoxGeometry(0.05, 0.012, 0.64), carbon, 0, 0, 0, rotor);
    const disc = add(new THREE.CircleGeometry(0.31, 20), discMat, 0, 0.004, 0, rotor);
    disc.rotation.x = -Math.PI / 2;
    const ring = add(new THREE.TorusGeometry(0.3, 0.012, 6, 22), dark, 0, 0.002, 0, rotor);
    ring.rotation.x = Math.PI / 2;
    rotors.push(rotor);
  }
  // landing skids
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(0.035, 0.035, 0.62), carbon, s * 0.25, -0.27, 0);
    add(new THREE.BoxGeometry(0.035, 0.2, 0.035), carbon, s * 0.25, -0.18, -0.18);
    add(new THREE.BoxGeometry(0.035, 0.2, 0.035), carbon, s * 0.25, -0.18, 0.18);
  }
  // belly status light
  const beacon = add(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3524 }), 0, -0.1, 0.35);
  group.scale.setScalar(1.12);

  let spinAngle = 0;
  function spin(dt, speed = 1) {
    spinAngle += dt * speed;
    for (let i = 0; i < rotors.length; i++) {
      rotors[i].rotation.y = spinAngle * (i % 2 ? -34 : 34);
    }
    beacon.visible = (performance.now() % 700) < 380;
  }

  return { group, rotors, spin };
}
