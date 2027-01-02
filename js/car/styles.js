import * as THREE from 'three';
import { PI, smooth, makeBodyShape, polygonShape } from './geometry.js';

/* Closed smooth shape helper: smooth top curve + smooth bottom curve. */
function glassShape(topCurve, bottomCurve) {
  const s = new THREE.Shape();
  topCurve(s);
  bottomCurve(s);
  s.closePath();
  return s;
}

function rectRoof(points) {
  return polygonShape(points, 0.035);
}

/* ------------------------------------------------------------------ */
/*  AUDI Q7                                                            */
/* ------------------------------------------------------------------ */
const q7 = {
  id: 'q7',
  bodyWidth: 1.97,
  bevel: 0.07,
  beltY: 1.105,
  bodyTumble: 0.095,
  bodyTumbleY: [0.82, 1.11],
  plan(p) {
    return (1 - 0.17 * smooth(2.53 - 0.58, 2.54, p)) * (1 - 0.14 * smooth(2.53 - 0.5, 2.54, -p));
  },
  bulge() { return 1; },
  shape() {
    const topPts = [
      [2.53, 0.42], [2.535, 0.67], [2.50, 0.855], [2.36, 0.95], [1.88, 1.005],
      [1.30, 1.065], [0.65, 1.098], [-0.25, 1.118], [-1.25, 1.135],
      [-2.20, 1.145], [-2.43, 1.10], [-2.52, 0.96], [-2.535, 0.68], [-2.42, 0.44],
    ];
    return makeBodyShape({
      topPts, pFront: 2.53, pRear: -2.535, rockerY: 0.325, frontBottomY: 0.42, rearBottomY: 0.44,
      wheelPts: { front: 1.6, rear: -1.4 }, archR: 0.525, wheelR: 0.39,
    });
  },
  archR: 0.525,
  cabin: {
    width: 1.80, bevel: 0.055, half: 0.90, tumble: 0.24, y0: 1.07, y1: 1.74,
    shape() {
      const s = new THREE.Shape();
      s.moveTo(1.27, 1.06);
      s.quadraticCurveTo(1.03, 1.48, 0.58, 1.69);
      s.quadraticCurveTo(0.32, 1.735, -0.20, 1.745);
      s.lineTo(-1.18, 1.74);
      s.quadraticCurveTo(-1.82, 1.63, -2.27, 1.15);
      s.lineTo(-2.27, 1.10);
      s.lineTo(1.27, 1.06);
      s.closePath();
      return s;
    },
  },
  roof: {
    width: 1.62, bevel: 0.03, half: 0.81, tumble: 0.12, y0: 1.69, y1: 1.78,
    shape() {
      const s = new THREE.Shape();
      s.moveTo(0.72, 1.675);
      s.quadraticCurveTo(0.48, 1.735, 0.22, 1.755);
      s.lineTo(-1.10, 1.765);
      s.quadraticCurveTo(-1.20, 1.75, -1.26, 1.70);
      s.lineTo(-1.24, 1.66);
      s.lineTo(-0.30, 1.69);
      s.quadraticCurveTo(0.30, 1.68, 0.72, 1.675);
      s.closePath();
      return s;
    },
  },
  pillars: [
    { z0: -1.21, y0: 1.085, z1: -0.56, y1: 1.69, w: 0.105, mat: 'paint' },
    { z0: 0.02, y0: 1.10, z1: 0.02, y1: 1.735, w: 0.10, mat: 'glossBlack' },
    { z0: 1.08, y0: 1.118, z1: 0.88, y1: 1.73, w: 0.09, mat: 'glossBlack' },
    { z0: 2.20, y0: 1.12, z1: 1.22, y1: 1.72, w: 0.16, mat: 'paint' },
  ],
  beltTrim: { z0: -1.24, z1: 2.23, y: 1.105, w: 0.03, mat: 'chrome' },
  roofRails: { x: 0.56, y: 1.79, z0: -0.95, z1: 1.05, len: 1.92, mat: 'chrome', h: 0.036, w: 0.045 },
  mirrors: { z: -0.97, y: 1.165, x: 1.02, style: 'suv' },
  spoiler: { z: 1.20, y: 1.755, w: 1.36, d: 0.24, mat: 'paint' },
  flare: { radius: 0.527, tube: 0.045, mat: 'paint', xInset: 0.018 },
  skirt: { z0: -0.93, z1: 0.91, y: 0.335, mat: 'plastic', h: 0.13, d: 0.07 },
  handles: [{ z: -0.12, y: 1.01 }, { z: 0.78, y: 1.015 }],
  sideStrip: { y: 0.60, z0: -0.9, z1: 0.9, h: 0.028, mat: 'chrome' },
  exhaust: 'dualTrapezoid',
  emblem: 'audi',
  emblemRear: 'audi',
  plateText: 'AURA Q7',
};

/* ------------------------------------------------------------------ */
/*  MERCEDES-BENZ GLE 450 COUPE                                        */
/* ------------------------------------------------------------------ */
const gle = {
  id: 'gle',
  bodyWidth: 1.97,
  bevel: 0.07,
  beltY: 1.11,
  bodyTumble: 0.10,
  bodyTumbleY: [0.82, 1.12],
  plan(p) {
    return (1 - 0.18 * smooth(2.47 - 0.58, 2.49, p)) * (1 - 0.17 * smooth(2.47 - 0.52, 2.50, -p));
  },
  bulge(p) {
    return 1 + 0.04 * Math.exp(-Math.pow((p + 1.415) / 0.58, 2)) + 0.025 * Math.exp(-Math.pow((p - 1.58) / 0.52, 2));
  },
  shape() {
    const topPts = [
      [2.47, 0.42], [2.485, 0.66], [2.45, 0.86], [2.30, 0.955], [1.78, 1.015],
      [1.30, 1.075], [0.70, 1.108], [-0.20, 1.132], [-1.15, 1.152],
      [-2.08, 1.158], [-2.37, 1.11], [-2.48, 0.97], [-2.495, 0.68], [-2.38, 0.45],
    ];
    return makeBodyShape({
      topPts, pFront: 2.47, pRear: -2.495, rockerY: 0.33, frontBottomY: 0.42, rearBottomY: 0.45,
      wheelPts: { front: 1.58, rear: -1.415 }, archR: 0.55, wheelR: 0.4,
    });
  },
  archR: 0.55,
  cabin: {
    width: 1.81, bevel: 0.055, half: 0.905, tumble: 0.25, y0: 1.07, y1: 1.735,
    shape() {
      const s = new THREE.Shape();
      s.moveTo(1.25, 1.055);
      s.quadraticCurveTo(0.94, 1.42, 0.44, 1.665);
      s.quadraticCurveTo(0.12, 1.725, -0.22, 1.735);
      s.quadraticCurveTo(-0.75, 1.71, -1.28, 1.53);
      s.quadraticCurveTo(-1.90, 1.33, -2.29, 1.125);
      s.lineTo(-2.29, 1.09);
      s.lineTo(1.25, 1.055);
      s.closePath();
      return s;
    },
  },
  roof: {
    width: 1.62, bevel: 0.03, half: 0.81, tumble: 0.14, y0: 1.48, y1: 1.76,
    shape() {
      const s = new THREE.Shape();
      s.moveTo(0.60, 1.665);
      s.quadraticCurveTo(0.34, 1.72, 0.06, 1.742);
      s.quadraticCurveTo(-0.45, 1.762, -0.92, 1.668);
      s.quadraticCurveTo(-1.22, 1.60, -1.42, 1.505);
      s.lineTo(-1.36, 1.43);
      s.quadraticCurveTo(-1.15, 1.53, -0.86, 1.585);
      s.quadraticCurveTo(-0.4, 1.69, 0.02, 1.69);
      s.quadraticCurveTo(0.32, 1.69, 0.60, 1.665);
      s.closePath();
      return s;
    },
  },
  pillars: [
    { z0: -1.19, y0: 1.085, z1: -0.46, y1: 1.665, w: 0.095, mat: 'paint' },
    { z0: 0.0, y0: 1.10, z1: 0.0, y1: 1.705, w: 0.095, mat: 'glossBlack' },
    { z0: 0.96, y0: 1.125, z1: 0.56, y1: 1.645, w: 0.085, mat: 'glossBlack' },
    { z0: 2.06, y0: 1.12, z1: 1.27, y1: 1.54, w: 0.16, mat: 'paint' },
  ],
  beltTrim: { z0: -1.23, z1: 2.08, y: 1.105, w: 0.03, mat: 'chrome' },
  roofRails: null,
  mirrors: { z: -0.95, y: 1.165, x: 1.035, style: 'coupe' },
  spoiler: { z: 1.40, y: 1.505, w: 1.34, d: 0.22, mat: 'paint', tilt: 0.08 },
  flare: { radius: 0.552, tube: 0.048, mat: 'paint', xInset: 0.018 },
  skirt: { z0: -0.91, z1: 0.91, y: 0.34, mat: 'glossBlack', h: 0.12, d: 0.065 },
  handles: [{ z: -0.12, y: 1.0 }, { z: 0.78, y: 1.01 }],
  sideStrip: { y: 0.60, z0: -0.88, z1: 0.88, h: 0.025, mat: 'chrome' },
  exhaust: 'quadRound',
  emblem: 'merc',
  emblemRear: 'merc',
  plateText: 'AURA GLE',
};

/* ------------------------------------------------------------------ */
/*  MERCEDES-AMG G 63                                                  */
/* ------------------------------------------------------------------ */
const g63 = {
  id: 'g63',
  bodyWidth: 1.88,
  bevel: 0.05,
  beltY: 1.205,
  bodyTumble: 0.035,
  bodyTumbleY: [0.9, 1.2],
  plan(p) {
    return (1 - 0.05 * smooth(2.26 - 0.25, 2.28, p)) * (1 - 0.045 * smooth(2.12 - 0.22, 2.14, -p));
  },
  bulge() { return 1; },
  shape() {
    const topPts = [
      [2.26, 0.43], [2.272, 0.74], [2.25, 1.06], [2.16, 1.155], [1.35, 1.195],
      [1.10, 1.205], [0.0, 1.215], [-1.10, 1.215], [-1.88, 1.205],
      [-2.10, 1.16], [-2.12, 1.0], [-2.13, 0.64], [-2.03, 0.43],
    ];
    return makeBodyShape({
      topPts, pFront: 2.26, pRear: -2.13, rockerY: 0.40, frontBottomY: 0.43, rearBottomY: 0.43,
      wheelPts: { front: 1.46, rear: -1.43 }, archR: 0.57, wheelR: 0.405,
    });
  },
  archR: 0.57,
  cabin: {
    width: 1.74, bevel: 0.055, half: 0.87, tumble: 0.075, y0: 1.16, y1: 1.9,
    shape() {
      const s = new THREE.Shape();
      s.moveTo(1.12, 1.16);
      s.lineTo(0.67, 1.865);
      s.quadraticCurveTo(0.63, 1.90, 0.57, 1.90);
      s.lineTo(-1.70, 1.90);
      s.quadraticCurveTo(-1.79, 1.90, -1.80, 1.82);
      s.lineTo(-1.83, 1.17);
      s.lineTo(1.12, 1.16);
      s.closePath();
      return s;
    },
  },
  roof: {
    width: 1.74, bevel: 0.03, half: 0.87, tumble: 0.045, y0: 1.82, y1: 1.95,
    shape() {
      return rectRoof([[0.74, 1.845], [0.63, 1.935], [-1.60, 1.935], [-1.77, 1.87], [-1.79, 1.835], [0.72, 1.835]]);
    },
  },
  pillars: [
    { z0: -1.12, y0: 1.18, z1: -0.64, y1: 1.875, w: 0.105, mat: 'paint' },
    { z0: 0.02, y0: 1.18, z1: 0.02, y1: 1.905, w: 0.11, mat: 'glossBlack' },
    { z0: 0.98, y0: 1.18, z1: 0.98, y1: 1.905, w: 0.105, mat: 'glossBlack' },
    { z0: 1.80, y0: 1.18, z1: 1.73, y1: 1.905, w: 0.12, mat: 'paint' },
  ],
  beltTrim: { z0: -1.1, z1: 1.82, y: 1.172, w: 0.036, mat: 'black' },
  roofRails: { x: 0.58, y: 1.982, z0: -1.55, z1: 0.55, len: 2.02, mat: 'black', h: 0.048, w: 0.052 },
  mirrors: { z: -0.86, y: 1.30, x: 1.01, style: 'box' },
  spoiler: null,
  flare: { radius: 0.575, tube: 0.078, mat: 'black', xInset: 0.012 },
  skirt: { z0: -0.98, z1: 0.98, y: 0.375, mat: 'darkChrome', h: 0.075, d: 0.16 },
  handles: [{ z: -0.08, y: 1.08 }, { z: 0.86, y: 1.08 }],
  sideStrip: null,
  exhaust: 'sidePipes',
  emblem: 'merc',
  emblemRear: 'merc',
  plateText: 'AURA G63',
};

export const STYLES = { q7, gle, g63 };
