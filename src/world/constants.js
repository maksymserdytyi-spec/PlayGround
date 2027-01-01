/* Shared world constants + hand-authored district layout. */
export const BOUND = 54.0;
export const ACTOR_Y = 0.1;
export const FLOOR_Y = 0.1;
export const SIDEWALK_Y = 0.08;
export const WALL_BASE = 0.04;
export const DOOR_W = 2.8;
export const DOOR_H = 2.72;
export const INTERIOR_H = 3.2;
export const WALL_T = 0.32;
export const ROAD_HALF = 5.5;
export const GRID_MIN = -55;
export const GRID_N = 110;
export const GRID_CELL = 1;

export const heightForFloors = (floors) => 4.2 + floors * 3.1 + 0.5;

/** 16 buildings, 7 of them enterable. x = east, z = south, north is -z. */
export const BUILDING_DEFS = [
  // ---------------- North-East quadrant ----------------
  {
    id: 'A', name: 'AURORA', short: 'AURORA', x0: 12, x1: 31, z0: -31, z1: -10.5, floors: 2, wall: 'concrete',
    enterable: true, interior: 'market', floor: 'tileMarket', hideSpots: [[25.0, -24.6], [13.5, -13.8]],
    doors: [{ side: 'S', pos: 18.5 }, { side: 'E', pos: -21.5 }],
    sign: { text: 'AURORA', sub: 'SUPERMARKET · 24/7', bg: '#0d3a2b', fg: '#f6f2e8', accent: '#f4b63f', mark: true }, signSides: ['S', 'E']
  },
  {
    id: 'B', name: 'NOVA KAVA', short: 'NOVA KAVA', x0: 36, x1: 51, z0: -27, z1: -10.5, floors: 1, wall: 'brickRed',
    enterable: true, interior: 'cafe', floor: 'wood', hideSpots: [[49.4, -24.6], [49.4, -12.6]],
    doors: [{ side: 'S', pos: 43.5 }],
    sign: { text: 'NOVA KAVA', sub: 'SPECIALTY COFFEE', bg: '#21140e', fg: '#f4dbb2', accent: '#d99a55' }, signSides: ['S']
  },
  {
    id: 'C', name: 'MERIDIAN', short: 'MERIDIAN', x0: 12, x1: 27, z0: -51, z1: -35, floors: 8, wall: 'darkPanel',
    enterable: false, accentStrips: true,
    sign: { text: 'MERIDIAN', sub: 'BUSINESS TOWER', bg: '#0b1620', fg: '#e8f1f5', accent: '#45b6d6', mark: true }, signSides: ['S', 'W']
  },
  {
    id: 'D', name: 'АПТЕКА 24', short: 'АПТЕКА', x0: 31, x1: 51, z0: -50, z1: -35, floors: 3, wall: 'plasterWarm',
    enterable: false,
    sign: { text: 'АПТЕКА 24', sub: "ЗДОРОВ'Я ПОРУЧ", bg: '#0c3a2a', fg: '#eafaf2', accent: '#5bd68b', mark: true }, signSides: ['S']
  },
  // ---------------- North-West quadrant ----------------
  {
    id: 'E', name: 'GRAND HOTEL', short: 'GRAND HOTEL', x0: -35, x1: -12, z0: -31, z1: -10.5, floors: 4, wall: 'stone',
    enterable: true, interior: 'hotel', floor: 'marble', hideSpots: [[-19.0, -28.6], [-30.0, -14.0]],
    doors: [{ side: 'S', pos: -26 }, { side: 'E', pos: -22 }],
    sign: { text: 'GRAND HOTEL', sub: 'SINCE 1924', bg: '#17120c', fg: '#f5d896', accent: '#c9a153', mark: true }, signSides: ['S', 'E']
  },
  {
    id: 'F', name: 'TECHNO HUB', short: 'TECHNO HUB', x0: -51, x1: -39, z0: -28, z1: -10.5, floors: 1, wall: 'darkPanel',
    enterable: false,
    sign: { text: 'TECHNO HUB', sub: 'ELECTRONICS · GADGETS', bg: '#080b10', fg: '#e9f7ff', accent: '#2bd1ff', mark: true }, signSides: ['S']
  },
  {
    id: 'G', name: 'OBSIDIAN', short: 'OBSIDIAN', x0: -52, x1: -38, z0: -51, z1: -33, floors: 9, wall: 'darkPanel',
    enterable: false, accentStrips: true,
    sign: { text: 'OBSIDIAN', sub: 'BUSINESS CENTER', bg: '#090a0c', fg: '#ece7dd', accent: '#c7a568', mark: true }, signSides: ['S', 'E']
  },
  {
    id: 'H', name: 'КНИГАРНЯ', short: 'КНИГАРНЯ', x0: -34, x1: -12, z0: -50, z1: -34, floors: 3, wall: 'brickDark',
    enterable: false,
    sign: { text: 'КНИГАРНЯ', sub: 'BOOK HOUSE · КАВА', bg: '#2b1b12', fg: '#f5e6cf', accent: '#e0a55b' }, signSides: ['S']
  },
  // ---------------- South-East quadrant ----------------
  {
    id: 'I', name: 'GALERIA', short: 'GALERIA', x0: 12, x1: 34, z0: 10.5, z1: 32, floors: 2, wall: 'concreteLight',
    enterable: true, interior: 'mall', floor: 'tileCream', hideSpots: [[13.6, 29.6], [30.9, 13.3], [23.0, 29.5]],
    doors: [{ side: 'N', pos: 21 }, { side: 'E', pos: 21.5 }],
    sign: { text: 'GALERIA', sub: 'SHOPPING & LIFE', bg: '#1a1410', fg: '#fff0da', accent: '#ff8a3d', mark: true }, signSides: ['N', 'E']
  },
  {
    id: 'J', name: 'PIZZA ROMA', short: 'PIZZA ROMA', x0: 38, x1: 51, z0: 10.5, z1: 26, floors: 1, wall: 'brickBrown',
    enterable: true, interior: 'pizza', floor: 'wood', hideSpots: [[49.5, 24.0], [39.4, 23.8]],
    doors: [{ side: 'N', pos: 44.5 }],
    sign: { text: 'PIZZA ROMA', sub: 'PIZZERIA · FORNO A LEGNA', bg: '#5a1210', fg: '#fff3dd', accent: '#2e9b5f', mark: true }, signSides: ['N']
  },
  {
    id: 'K', name: 'CREDO BANK', short: 'CREDO BANK', x0: 12, x1: 29, z0: 37, z1: 51, floors: 4, wall: 'stone',
    enterable: false,
    sign: { text: 'CREDO BANK', sub: 'FINANCIAL PARTNER', bg: '#0c1a2e', fg: '#e8eef7', accent: '#d1ab5e', mark: true }, signSides: ['N', 'W']
  },
  {
    id: 'L', name: 'SONIA', short: 'SONIA', x0: 33, x1: 51, z0: 35, z1: 51, floors: 6, wall: 'plaster', balconies: true,
    enterable: false,
    sign: { text: 'SONIA', sub: 'RESIDENCE', bg: '#1a1d21', fg: '#f1ede4', accent: '#a7b5c4' }, signSides: ['N']
  },
  // ---------------- South-West quadrant ----------------
  {
    id: 'M', name: 'МІСЬКА КЛІНІКА', short: 'КЛІНІКА', x0: -35, x1: -12, z0: 10.5, z1: 33, floors: 4, wall: 'concreteLight',
    enterable: true, interior: 'clinic', floor: 'tileClinic', hideSpots: [[-33.2, 29.3], [-15.0, 29.9], [-16.0, 15.0]],
    doors: [{ side: 'N', pos: -27 }, { side: 'E', pos: 21.5 }],
    sign: { text: 'МІСЬКА КЛІНІКА', sub: 'ЦІЛОДОБОВО · 24/7', bg: '#eef4f4', fg: '#123b4a', accent: '#d63b3b', mark: true }, signSides: ['N', 'E']
  },
  {
    id: 'N', name: 'ХЛІБ & ВИНО', short: 'ХЛІБ & ВИНО', x0: -51, x1: -39, z0: 10.5, z1: 25, floors: 1, wall: 'brickRed',
    enterable: true, interior: 'bakery', floor: 'tileCafe', hideSpots: [[-40.4, 22.3], [-47.5, 12.3]],
    doors: [{ side: 'N', pos: -45 }],
    sign: { text: 'ХЛІБ & ВИНО', sub: 'BAKERY · CAFE', bg: '#24150d', fg: '#f3dcb6', accent: '#e0a44e' }, signSides: ['N']
  },
  {
    id: 'O', name: 'ОПЕРА', short: 'ОПЕРА', x0: -51, x1: -35, z0: 36, z1: 52, floors: 4, wall: 'stone',
    enterable: false, columns: true,
    sign: { text: 'ОПЕРА', sub: 'NATIONAL OPERA HOUSE', bg: '#1e1710', fg: '#f4dfae', accent: '#c8a253', mark: true }, signSides: ['N']
  },
  {
    id: 'P', name: 'LOFT 12', short: 'LOFT 12', x0: -31, x1: -12, z0: 38, z1: 52, floors: 5, wall: 'brickDark', balconies: true,
    enterable: false,
    sign: { text: 'LOFT 12', sub: 'LIVE · WORK · CREATE', bg: '#181a1c', fg: '#f2ede4', accent: '#e27a4a' }, signSides: ['N']
  }
];

for (const b of BUILDING_DEFS) {
  b.h = heightForFloors(b.floors);
  b.doors = b.doors || [];
  if (b.enterable) {
    // Axis-aligned interior rectangle (inside the outer wall thickness).
    b.inside = { x0: b.x0 + WALL_T, x1: b.x1 - WALL_T, z0: b.z0 + WALL_T, z1: b.z1 - WALL_T };
  }
}

export const STREET_POINTS = [
  [0, -16], [0, 16], [-18, 0], [18, 0], [-6.8, -24], [6.8, 26], [-34, 7.4], [34, -7.4],
  [6.8, -44], [-6.8, 44], [0, -42], [0, 40], [-40, 0], [40, 0], [-20, -7.6], [22, 7.6],
  [6.8, -14], [-6.8, 14], [2.2, -26], [-2.2, 28], [2.2, 44], [-2.2, -46]
];

/** Parked cars: [x, z, alongZ, paint, type] */
export const PARKED_CARS = [
  [-20.5, -4.1, false, '#26374d', 'sedan'],
  [-33.5, -4.1, false, '#d9d6cf', 'suv'],
  [24.5, -4.1, false, '#7e1f1c', 'sedan'],
  [44.0, -4.1, false, '#1c1e21', 'sedan'],
  [-44.5, 4.1, false, '#c9a641', 'taxi'],
  [32.5, 4.1, false, '#3f4c42', 'suv'],
  [-4.1, -23.5, true, '#8e9499', 'sedan'],
  [-4.1, 30.5, true, '#2a2d31', 'sedan'],
  [4.1, 37.0, true, '#d6d3cb', 'suv'],
  [4.1, -38.0, true, '#293f56', 'sedan']
];

/** Street trees: [x, z, scale] */
export const TREES = [
  [27.5, -7.5, 1.0], [33.0, -7.6, .9], [52.5, -7.7, 1.05], [10.4, -7.5, .85],
  [-34.0, -7.5, 1.0], [-15.5, -7.6, .95], [-39.5, -7.5, .9], [-53.0, -7.4, 1.0],
  [11.8, 7.5, .9], [30.5, 7.6, 1.0], [36.2, 7.6, .85], [52.5, 7.4, 1.0],
  [-36.2, 7.6, .9], [-18.5, 7.5, .9], [-52.0, 7.5, 1.0], [-12.4, 7.6, .8],
  [7.5, -36.5, .9], [7.4, -48.5, 1.0], [-7.5, -36.0, .95], [-7.4, -49.5, .9],
  [7.5, 44.5, .95], [-7.4, 47.0, .95], [-7.5, 36.0, .85], [7.4, 32.5, .8],
  [-8.1, -8.3, .8], [8.1, 8.3, .8]
];

/** Street lamps: [x, z, direction dx, dz] arm points over the road. */
export const STREET_LAMPS = [
  [-30, -6.2, 0, 1], [30, -6.2, 0, 1], [-30, 6.2, 0, -1], [30, 6.2, 0, -1],
  [-6.2, -32, 1, 0], [-6.2, 32, 1, 0], [6.2, -32, -1, 0], [6.2, 32, -1, 0],
  [-48, -6.2, 0, 1], [48, 6.2, 0, -1], [-6.2, -48, 1, 0], [6.2, 48, -1, 0]
];

/** Planters / hedges at shop fronts: [x, z, width, depth] */
export const PLANTERS = [
  [-33.4, -9.15, 2.6, .9], [-14.6, -9.15, 2.6, .9],
  [37.0, -9.15, 2.6, .9], [49.0, -9.15, 2.4, .9],
  [-20.7, 9.15, 2.4, .9], [-13.4, 9.15, 1.8, .9],
  [25.6, 9.15, 2.6, .9], [49.4, 9.15, 2.0, .9]
];

/** Benches: [x, z, rotY] */
export const BENCHES = [
  [-23.7, -8.1, Math.PI], [23.8, 8.1, 0], [-36.8, 8.2, 0], [37.8, -8.2, Math.PI]
];
