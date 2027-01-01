import * as THREE from 'three';

export const WALL_TILE = {
  brickRed: 1.8, brickDark: 1.8, brickBrown: 1.8,
  concrete: 2.6, concreteLight: 2.6, concreteDark: 2.6,
  stone: 2.4, plaster: 2.4, plasterWarm: 2.4, darkPanel: 2.4
};

export function createWorldMaterials(T) {
  const wall = {
    brickRed: new THREE.MeshStandardMaterial({ map: T.brickRed.map, bumpMap: T.brickRed.bump, bumpScale: 0.85, roughness: 0.92 }),
    brickDark: new THREE.MeshStandardMaterial({ map: T.brickDark.map, bumpMap: T.brickDark.bump, bumpScale: 0.85, roughness: 0.93 }),
    brickBrown: new THREE.MeshStandardMaterial({ map: T.brickBrown.map, bumpMap: T.brickBrown.bump, bumpScale: 0.85, roughness: 0.92 }),
    concrete: new THREE.MeshStandardMaterial({ map: T.concrete.map, bumpMap: T.concrete.bump, bumpScale: 0.45, roughness: 0.9 }),
    concreteLight: new THREE.MeshStandardMaterial({ map: T.concreteLight.map, bumpMap: T.concreteLight.bump, bumpScale: 0.4, roughness: 0.9 }),
    concreteDark: new THREE.MeshStandardMaterial({ map: T.concreteDark.map, bumpMap: T.concreteDark.bump, bumpScale: 0.5, roughness: 0.86 }),
    stone: new THREE.MeshStandardMaterial({ map: T.stone.map, roughness: 0.88 }),
    plaster: new THREE.MeshStandardMaterial({ map: T.plaster.map, roughness: 0.94 }),
    plasterWarm: new THREE.MeshStandardMaterial({ map: T.plasterWarm.map, roughness: 0.94 }),
    darkPanel: new THREE.MeshStandardMaterial({ map: T.darkPanel.map, roughness: 0.42, metalness: 0.35 })
  };

  const frame = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.42, metalness: 0.62 });
  const frameLight = new THREE.MeshStandardMaterial({ color: 0xd6d2c8, roughness: 0.55, metalness: 0.2 });
  const sill = new THREE.MeshStandardMaterial({ color: 0xc9c3b7, roughness: 0.82 });
  const darkWindow = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.08, metalness: 0.82, envMapIntensity: 1.5 });
  const litWindow = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const entGlass = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.06, metalness: 0.25, transparent: true, opacity: 0.34,
    envMapIntensity: 1.7, depthWrite: false, side: THREE.DoubleSide
  });
  const solidGlass = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.07, metalness: 0.8, envMapIntensity: 1.5 });
  const roof = new THREE.MeshStandardMaterial({ map: T.roof, roughness: 0.95 });
  const roofMetal = new THREE.MeshStandardMaterial({ color: 0x9aa0a4, roughness: 0.5, metalness: 0.6 });
  const roofDark = new THREE.MeshStandardMaterial({ color: 0x2f3337, roughness: 0.6, metalness: 0.4 });
  const trim = new THREE.MeshStandardMaterial({ color: 0xd7d0c3, roughness: 0.85 });
  const trimDark = new THREE.MeshStandardMaterial({ color: 0x40454b, roughness: 0.65, metalness: 0.4 });
  const rail = new THREE.MeshStandardMaterial({ color: 0x24272b, roughness: 0.4, metalness: 0.7 });
  const railGlass = new THREE.MeshPhysicalMaterial({ color: 0x8db3c2, roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.32, envMapIntensity: 1.4, depthWrite: false, side: THREE.DoubleSide });
  const productMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0.02 });
  const paintWhite = new THREE.MeshStandardMaterial({ color: 0xd9d3c3, roughness: 0.82 });
  const paintYellow = new THREE.MeshStandardMaterial({ color: 0xd2a02c, roughness: 0.82 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xb8bdc1, roughness: 0.28, metalness: 0.88, envMapIntensity: 1.25 });
  const steelDark = new THREE.MeshStandardMaterial({ color: 0x3d4248, roughness: 0.38, metalness: 0.75 });
  const blackMetal = new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.4, metalness: 0.68 });
  const woodDark = new THREE.MeshStandardMaterial({ map: T.wood, color: 0x8d7d70, roughness: 0.52 });
  const woodWarm = new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.5 });
  const counterTop = new THREE.MeshStandardMaterial({ color: 0x2b2825, roughness: 0.3, metalness: 0.12 });
  const counterTopLight = new THREE.MeshStandardMaterial({ color: 0xd9d2c3, roughness: 0.34 });
  const counterBody = new THREE.MeshStandardMaterial({ color: 0x3a3e43, roughness: 0.55, metalness: 0.25 });
  const white = new THREE.MeshStandardMaterial({ color: 0xece9e2, roughness: 0.55 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xe2d4bc, roughness: 0.72 });
  const shelfBack = new THREE.MeshStandardMaterial({ color: 0xd8dbdc, roughness: 0.5, metalness: 0.2 });
  const shelfBase = new THREE.MeshStandardMaterial({ color: 0x5b6066, roughness: 0.55, metalness: 0.3 });
  const fabricBlue = new THREE.MeshStandardMaterial({ color: 0x35546c, roughness: 0.92 });
  const fabricSand = new THREE.MeshStandardMaterial({ color: 0xa88f70, roughness: 0.92 });
  const fabricRed = new THREE.MeshStandardMaterial({ color: 0x8c3a32, roughness: 0.92 });
  const leather = new THREE.MeshStandardMaterial({ color: 0x4a2e22, roughness: 0.6 });
  const mattress = new THREE.MeshStandardMaterial({ color: 0xe9e6de, roughness: 0.9 });
  const blanket = new THREE.MeshStandardMaterial({ color: 0x4d7891, roughness: 0.92 });
  const pillow = new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.92 });
  const pot = new THREE.MeshStandardMaterial({ color: 0x5f5750, roughness: 0.8 });
  const plant = new THREE.MeshStandardMaterial({ color: 0x416b39, roughness: 0.9 });
  const plantDark = new THREE.MeshStandardMaterial({ color: 0x2f5531, roughness: 0.9 });
  const trunk = new THREE.MeshStandardMaterial({ color: 0x5a4333, roughness: 0.95 });
  const asphalt = new THREE.MeshStandardMaterial({ map: T.asphalt.map, bumpMap: T.asphalt.bump, bumpScale: 0.6, roughness: 0.93, color: 0xf2f2f2 });
  const paving = new THREE.MeshStandardMaterial({ map: T.paving.map, bumpMap: T.paving.bump, bumpScale: 0.5, roughness: 0.9 });
  const grass = new THREE.MeshStandardMaterial({ map: T.grass, roughness: 0.95 });
  const curb = new THREE.MeshStandardMaterial({ color: 0xb7b1a4, roughness: 0.85 });
  const lampGlow = new THREE.MeshBasicMaterial({ color: 0xfff0d0 });
  const interiorPanel = new THREE.MeshBasicMaterial({ color: 0xfff3de });
  const interiorPanelWarm = new THREE.MeshBasicMaterial({ color: 0xffe0b0 });
  const scorchMat = new THREE.MeshBasicMaterial({ map: T.scorch, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0x1a1714, transparent: true, opacity: 0.5, depthWrite: false });

  const floors = {
    wood: new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.5, metalness: 0.02 }),
    marble: new THREE.MeshStandardMaterial({ map: T.marble, roughness: 0.2, metalness: 0.12, envMapIntensity: 0.9 }),
    tileMarket: new THREE.MeshStandardMaterial({ map: T.tileMarket, roughness: 0.46, metalness: 0.03 }),
    tileCream: new THREE.MeshStandardMaterial({ map: T.tileCream, roughness: 0.5, metalness: 0.03 }),
    tileClinic: new THREE.MeshStandardMaterial({ map: T.tileClinic, roughness: 0.42, metalness: 0.03 }),
    tileCafe: new THREE.MeshStandardMaterial({ map: T.tileCafe, roughness: 0.52, metalness: 0.02 })
  };

  return {
    wall, frame, frameLight, sill, darkWindow, litWindow, entGlass, solidGlass, roof, roofMetal, roofDark, trim, trimDark, rail, railGlass,
    productMat, paintWhite, paintYellow, steel, steelDark, blackMetal, woodDark, woodWarm, counterTop, counterTopLight, counterBody,
    white, cream, shelfBack, shelfBase, fabricBlue, fabricSand, fabricRed, leather, mattress, blanket, pillow, pot, plant, plantDark, trunk,
    asphalt, paving, grass, curb, lampGlow, interiorPanel, interiorPanelWarm, scorchMat, smokeMat, floors
  };
}
