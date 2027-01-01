import * as THREE from 'three';

/* Procedural canvas liveries for the 16 buses. No bitmap assets are shipped. */

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgba(hex, a = 1) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}
function lum(hex) {
  const [r, g, b] = hexToRgb(hex).map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function readable(hex) { return lum(hex) > 0.42 ? '#12151A' : '#FFFFFF'; }
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function glowLine(ctx, x1, y1, x2, y2, color, width, blur = 0) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  if (blur) { ctx.shadowColor = color; ctx.shadowBlur = blur; }
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.restore();
}

function waveBottom(ctx, w, h, color, base, amp, phase = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 16) {
    const t = x / w;
    const y = h * base + Math.sin(t * Math.PI * 2 + phase) * h * amp + Math.sin(t * Math.PI * 5 + phase * 2) * h * amp * 0.25;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
}

function roundel(ctx, cx, cy, r, fill, textColor, text, ring) {
  ctx.save();
  if (ring) {
    ctx.beginPath(); ctx.arc(cx, cy, r + r * 0.13, 0, Math.PI * 2);
    ctx.fillStyle = ring; ctx.fill();
  }
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
  ctx.fillStyle = textColor;
  ctx.font = `900 ${Math.round(r * 1.08)}px "Unbounded", "Arial Black", sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + r * 0.04);
  ctx.restore();
}

function planeIcon(ctx, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(-0.38); ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -s); ctx.lineTo(s * 0.16, -s * 0.42); ctx.lineTo(s * 0.95, s * 0.1);
  ctx.lineTo(s * 0.95, s * 0.26); ctx.lineTo(s * 0.15, s * 0.02); ctx.lineTo(s * 0.12, s * 0.52);
  ctx.lineTo(s * 0.38, s * 0.76); ctx.lineTo(s * 0.35, s * 0.9); ctx.lineTo(0, s * 0.66);
  ctx.lineTo(-s * 0.35, s * 0.9); ctx.lineTo(-s * 0.38, s * 0.76); ctx.lineTo(-s * 0.12, s * 0.52);
  ctx.lineTo(-s * 0.15, s * 0.02); ctx.lineTo(-s * 0.95, s * 0.26); ctx.lineTo(-s * 0.95, s * 0.1);
  ctx.lineTo(-s * 0.16, -s * 0.42); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function star(ctx, x, y, r, color, points = 5, inner = 0.44) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = color; ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / points;
    const rr = i % 2 ? r * inner : r;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

/**
 * Draws a transparent side livery and returns a CanvasTexture.
 * Height is chosen from the real side proportions so type is never stretched.
 */
export function makeSideDecal(bus, THREE, anisotropy = 8) {
  const planeW = bus.length - 0.45;
  const planeH = bus.height - 0.82;
  const w = 1024;
  const h = Math.round(Math.max(196, Math.min(340, 1024 * (planeH / planeW))));
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  const P = bus.primary, S = bus.secondary, A = bus.accent, I = '#12151A';
  const num = bus.num;
  const name = bus.name;
  const random = rng(parseInt(bus.num, 10) * 7919 + 13);
  let nameColor = readable(S);
  let badgeFill = A, badgeText = readable(A), badgeRing = null;
  let nameX = h * 0.34, nameY = h * 0.875, nameSize = h * 0.195;
  let badgeX = w - h * 0.44, badgeY = h * 0.78, badgeR = h * 0.24;
  let nameFont = '"Unbounded", "Arial Black", sans-serif';
  let nameSkew = 0;

  switch (bus.livery) {
    case 'belt': {
      ctx.fillStyle = S; ctx.fillRect(0, h * 0.66, w, h * 0.34);
      ctx.fillStyle = A; ctx.fillRect(0, h * 0.62, w, h * 0.038);
      ctx.fillStyle = rgba(A, 0.16); ctx.fillRect(0, h * 0.66, w, h * 0.035);
      badgeFill = A; badgeText = readable(A);
      nameColor = readable(S);
      break;
    }
    case 'swoosh': {
      ctx.fillStyle = S;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.58);
      ctx.bezierCurveTo(w * 0.28, h * 0.58, w * 0.55, h * 0.48, w, h * 0.24);
      ctx.lineTo(w, h * 0.44);
      ctx.bezierCurveTo(w * 0.62, h * 0.68, w * 0.28, h * 0.76, 0, h * 0.83);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = A; ctx.lineWidth = h * 0.035; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.92);
      ctx.bezierCurveTo(w * 0.35, h * 0.86, w * 0.66, h * 0.74, w, h * 0.52);
      ctx.stroke();
      nameColor = readable(P); nameX = h * 0.34; nameY = h * 0.955; nameSize = h * 0.155;
      badgeFill = S; badgeText = readable(S); badgeRing = P; badgeY = h * 0.64;
      break;
    }
    case 'sight': {
      ctx.fillStyle = S; ctx.fillRect(0, h * 0.73, w, h * 0.27);
      ctx.fillStyle = A; ctx.fillRect(0, h * 0.695, w, h * 0.038);
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = rgba(S, 0.9);
        ctx.beginPath(); ctx.arc(w * 0.08 + i * w * 0.07, h * 0.14 - Math.sin(i * 1.3) * h * 0.06, h * 0.025, 0, 6.3); ctx.fill();
      }
      nameColor = I; badgeFill = I; badgeText = S; badgeRing = A; badgeY = h * 0.76;
      break;
    }
    case 'wave': {
      waveBottom(ctx, w, h, S, 0.74, 0.035, 0.6);
      waveBottom(ctx, w, h, rgba(A, 0.9), 0.84, 0.025, 2.2);
      ctx.strokeStyle = A; ctx.lineWidth = h * 0.02;
      ctx.beginPath(); ctx.moveTo(w * 0.55, h * 0.64); ctx.lineTo(w * 0.64, h * 0.64); ctx.stroke();
      nameColor = I; badgeFill = A; badgeText = I; badgeRing = S; badgeY = h * 0.66;
      break;
    }
    case 'stripe': {
      ctx.fillStyle = S; ctx.fillRect(0, h * 0.76, w, h * 0.24);
      ctx.fillStyle = A; ctx.fillRect(0, h * 0.7, w, h * 0.075);
      ctx.fillStyle = S; ctx.fillRect(0, h * 0.682, w, h * 0.018);
      ctx.fillStyle = S; ctx.fillRect(0, h * 0.775, w, h * 0.018);
      ctx.strokeStyle = rgba(S, 0.65); ctx.lineWidth = h * 0.02;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.moveTo(w * 0.06, h * (0.3 + i * 0.07)); ctx.lineTo(w * 0.3, h * (0.3 + i * 0.07)); ctx.stroke();
      }
      nameColor = '#FFF8E8'; nameSize = h * 0.17; nameY = h * 0.92;
      badgeFill = A; badgeText = I; badgeRing = S; badgeY = h * 0.72;
      break;
    }
    case 'dots': {
      for (let i = 0; i < 36; i++) {
        const x = w * random(), y = h * (0.06 + random() * 0.48), r = h * (0.012 + random() * 0.026);
        ctx.fillStyle = i % 3 === 0 ? rgba(P, 0.75) : (i % 3 === 1 ? rgba(A, 0.85) : rgba(S, 0.45));
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
      }
      waveBottom(ctx, w, h, S, 0.78, 0.025, 1.2);
      ctx.fillStyle = P; ctx.fillRect(0, h * 0.83, w, h * 0.05);
      nameColor = I; nameSize = h * 0.18; nameY = h * 0.85;
      badgeFill = P; badgeText = '#FFFFFF'; badgeRing = S; badgeY = h * 0.7;
      nameX = h * 0.3;
      break;
    }
    case 'neon': {
      const g = ctx.createLinearGradient(0, h * 0.55, w, h);
      g.addColorStop(0, rgba(S, 0.15)); g.addColorStop(0.55, rgba(S, 0.75)); g.addColorStop(1, rgba('#1C5BFF', 0.35));
      waveBottom(ctx, w, h, S, 0.79, 0.03, 0.4);
      ctx.save(); ctx.globalAlpha = 0.4; waveBottom(ctx, w, h, g, 0.77, 0.035, 0.4); ctx.restore();
      glowLine(ctx, w * 0.02, h * 0.6, w * 0.98, h * 0.6, A, h * 0.018, h * 0.08);
      glowLine(ctx, w * 0.36, h * 0.68, w * 0.7, h * 0.68, S, h * 0.028, h * 0.12);
      for (let i = 0; i < 7; i++) {
        const x = w * (0.08 + i * 0.045), y = h * (0.12 + (i % 3) * 0.09);
        glowLine(ctx, x, y, x + h * 0.08, y, A, h * 0.012, h * 0.06);
      }
      ctx.save(); ctx.shadowColor = A; ctx.shadowBlur = h * 0.08;
      nameColor = '#FFFFFF'; badgeFill = 'rgba(8,10,20,0.85)'; badgeText = A; badgeRing = S; badgeY = h * 0.76;
      nameX = h * 0.34; nameY = h * 0.9; nameSize = h * 0.18;
      break;
    }
    case 'school': {
      ctx.fillStyle = S;
      for (let i = 0; i < 3; i++) ctx.fillRect(0, h * (0.615 + i * 0.062), w, h * 0.03);
      ctx.fillStyle = S; ctx.fillRect(0, h * 0.80, w, h * 0.2);
      ctx.fillStyle = A; ctx.fillRect(0, h * 0.785, w, h * 0.018);
      nameColor = '#FFFFFF'; nameSize = h * 0.17; nameY = h * 0.94;
      badgeFill = A; badgeText = I; badgeRing = S; badgeY = h * 0.76;
      break;
    }
    case 'adventure': {
      ctx.fillStyle = S;
      ctx.beginPath();
      ctx.moveTo(0, h); ctx.lineTo(0, h * 0.8); ctx.lineTo(w * 0.12, h * 0.6); ctx.lineTo(w * 0.22, h * 0.73);
      ctx.lineTo(w * 0.36, h * 0.48); ctx.lineTo(w * 0.5, h * 0.72); ctx.lineTo(w * 0.62, h * 0.58);
      ctx.lineTo(w * 0.78, h * 0.78); ctx.lineTo(w * 0.9, h * 0.66); ctx.lineTo(w, h * 0.82); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = A;
      ctx.beginPath(); ctx.moveTo(w * 0.36, h * 0.48); ctx.lineTo(w * 0.43, h * 0.59); ctx.lineTo(w * 0.38, h * 0.56); ctx.lineTo(w * 0.36, h * 0.6); ctx.lineTo(w * 0.32, h * 0.55); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(w * 0.12, h * 0.6); ctx.lineTo(w * 0.165, h * 0.67); ctx.lineTo(w * 0.13, h * 0.65); ctx.lineTo(w * 0.1, h * 0.68); ctx.lineTo(w * 0.08, h * 0.64); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = A; ctx.lineWidth = h * 0.028; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, h * 0.92); ctx.lineTo(w, h * 0.92); ctx.stroke();
      nameColor = '#FFFFFF'; nameY = h * 0.885; nameSize = h * 0.175; nameX = h * 0.3;
      badgeFill = A; badgeText = I; badgeRing = S; badgeY = h * 0.68;
      break;
    }
    case 'airport': {
      ctx.fillStyle = S;
      ctx.beginPath(); ctx.moveTo(0, h * 0.74); ctx.lineTo(w, h * 0.64); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = A; ctx.lineWidth = h * 0.05;
      ctx.beginPath(); ctx.moveTo(0, h * 0.69); ctx.lineTo(w, h * 0.59); ctx.stroke();
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = rgba(A, 0.55);
        ctx.beginPath(); ctx.arc(w * (0.08 + i * 0.055), h * 0.2, h * 0.012, 0, 6.3); ctx.fill();
      }
      planeIcon(ctx, w * 0.8, h * 0.34, h * 0.2, rgba(S, 0.75));
      nameColor = '#FFFFFF'; nameY = h * 0.885; nameSize = h * 0.185; nameX = h * 0.32;
      badgeFill = '#FFFFFF'; badgeText = S; badgeRing = A; badgeY = h * 0.72;
      break;
    }
    case 'sunset': {
      ctx.save();
      const g = ctx.createLinearGradient(0, h * 0.55, w, h);
      g.addColorStop(0, '#FF5B8D'); g.addColorStop(0.48, '#FF8A5B'); g.addColorStop(1, '#FFC65B');
      waveBottom(ctx, w, h, '#3A2475', 0.8, 0.04, 0.3);
      ctx.globalAlpha = 0.85; waveBottom(ctx, w, h, g, 0.73, 0.05, 0.9);
      ctx.restore();
      ctx.fillStyle = rgba('#FFE08A', 0.85);
      ctx.beginPath(); ctx.arc(w * 0.08, h * 0.32, h * 0.11, 0, 6.3); ctx.fill();
      ctx.strokeStyle = rgba('#FFFFFF', 0.55); ctx.lineWidth = h * 0.012; ctx.setLineDash([h * 0.06, h * 0.06]);
      ctx.beginPath(); ctx.moveTo(0, h * 0.29); ctx.lineTo(w * 0.55, h * 0.29); ctx.stroke(); ctx.setLineDash([]);
      nameColor = '#FFFFFF'; nameY = h * 0.915; nameSize = h * 0.185; nameX = h * 0.32;
      badgeFill = '#2B1B5E'; badgeText = '#FFE08A'; badgeRing = '#FF8AD8'; badgeY = h * 0.72;
      break;
    }
    case 'arctic': {
      ctx.fillStyle = S;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.79); ctx.lineTo(w * 0.16, h * 0.64); ctx.lineTo(w * 0.3, h * 0.75); ctx.lineTo(w * 0.46, h * 0.59);
      ctx.lineTo(w * 0.62, h * 0.78); ctx.lineTo(w * 0.82, h * 0.62); ctx.lineTo(w, h * 0.76); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba('#FFFFFF', 0.2);
      ctx.beginPath(); ctx.moveTo(w * 0.4, h); ctx.lineTo(w * 0.58, h * 0.59); ctx.lineTo(w * 0.62, h * 0.67); ctx.lineTo(w * 0.5, h); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = A; ctx.lineWidth = h * 0.035; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(w * 0.68, h * 0.86); ctx.lineTo(w * 0.9, h * 0.72); ctx.stroke();
      nameColor = '#FFFFFF'; nameY = h * 0.9; nameSize = h * 0.175; nameX = h * 0.3;
      badgeFill = '#FFFFFF'; badgeText = S; badgeRing = A; badgeY = h * 0.7;
      break;
    }
    case 'cargo': {
      ctx.fillStyle = S; ctx.fillRect(0, h * 0.7, w, h * 0.3);
      ctx.fillStyle = A; ctx.fillRect(0, h * 0.665, w, h * 0.035);
      ctx.save(); ctx.beginPath(); ctx.rect(0, h * 0.83, w, h * 0.17); ctx.clip();
      for (let x = -h; x < w + h; x += h * 0.16) {
        ctx.fillStyle = A; ctx.beginPath();
        ctx.moveTo(x, h); ctx.lineTo(x + h * 0.08, h); ctx.lineTo(x + h * 0.19, h * 0.83); ctx.lineTo(x + h * 0.11, h * 0.83); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = rgba('#FFFFFF', 0.28);
        ctx.beginPath(); ctx.arc(w * (0.06 + i * 0.08), h * 0.735, h * 0.012, 0, 6.3); ctx.fill();
      }
      nameColor = '#FFFFFF'; nameY = h * 0.81; nameSize = h * 0.17; nameX = h * 0.3;
      badgeFill = A; badgeText = I; badgeRing = S; badgeY = h * 0.72;
      break;
    }
    case 'racing': {
      ctx.fillStyle = S; ctx.fillRect(0, h * 0.78, w, h * 0.22);
      ctx.fillStyle = P;
      ctx.beginPath(); ctx.moveTo(w * 0.42, h); ctx.lineTo(w * 0.52, h * 0.78); ctx.lineTo(w * 0.56, h * 0.78); ctx.lineTo(w * 0.46, h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.moveTo(w * 0.36, h); ctx.lineTo(w * 0.46, h * 0.78); ctx.lineTo(w * 0.475, h * 0.78); ctx.lineTo(w * 0.375, h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = S;
      for (let i = 0; i < 6; i++) ctx.fillRect(w * 0.03 + i * w * 0.022, h * 0.86 + (i % 2) * h * 0.06, w * 0.015, h * 0.06);
      ctx.fillStyle = P; ctx.fillRect(0, h * 0.835, w * 0.38, h * 0.022);
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = h * 0.02;
      ctx.beginPath(); ctx.moveTo(w * 0.57, h * 0.72); ctx.lineTo(w * 0.72, h * 0.72); ctx.stroke();
      nameColor = '#FFFFFF'; nameY = h * 0.965; nameSize = h * 0.17; nameX = h * 0.3; nameSkew = -0.12;
      badgeFill = '#FFFFFF'; badgeText = P; badgeRing = S; badgeY = h * 0.68;
      break;
    }
    case 'galaxy': {
      ctx.save();
      const g = ctx.createLinearGradient(0, h * 0.45, w, h);
      g.addColorStop(0, rgba('#23115C', 0.2)); g.addColorStop(0.35, rgba('#6C2BD9', 0.78)); g.addColorStop(0.7, rgba('#C13AA0', 0.65)); g.addColorStop(1, rgba('#2C5BFF', 0.35));
      waveBottom(ctx, w, h, '#0B1230', 0.8, 0.035, 0.8);
      ctx.globalAlpha = 0.8; waveBottom(ctx, w, h, g, 0.73, 0.055, 0.8);
      ctx.restore();
      for (let i = 0; i < 46; i++) {
        const x = w * random(), y = h * (0.05 + random() * 0.62), r = h * (0.006 + random() * 0.018);
        ctx.fillStyle = rgba(i % 4 === 0 ? '#FFD166' : '#FFFFFF', 0.45 + random() * 0.5);
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
      }
      star(ctx, w * 0.7, h * 0.2, h * 0.075, '#FFD166', 4, 0.28);
      star(ctx, w * 0.13, h * 0.24, h * 0.05, '#FFFFFF', 4, 0.3);
      star(ctx, w * 0.34, h * 0.16, h * 0.032, '#FFD166', 4, 0.3);
      glowLine(ctx, 0, h * 0.745, w, h * 0.745, A, h * 0.02, h * 0.07);
      nameColor = '#FFFFFF'; nameY = h * 0.9; nameSize = h * 0.19; nameX = h * 0.32;
      badgeFill = A; badgeText = I; badgeRing = '#6C2BD9'; badgeY = h * 0.77;
      break;
    }
    default: break;
  }

  // Name plate (auto-fitted inside the available width).
  ctx.save();
  if (nameSkew) ctx.transform(1, 0, nameSkew, 1, -nameSkew * nameY, 0);
  ctx.font = `900 ${Math.round(nameSize)}px ${nameFont}`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = rgba('#000000', lum(P) > 0.5 && lum(S) > 0.35 ? 0 : 0.3);
  ctx.shadowBlur = h * 0.025; ctx.shadowOffsetY = h * 0.012;
  ctx.fillStyle = nameColor;
  let size = nameSize;
  const maxW = (badgeX - badgeR - nameX - h * 0.16);
  while (ctx.measureText(name).width > maxW && size > h * 0.1) {
    size -= 2;
    ctx.font = `900 ${size}px ${nameFont}`;
  }
  ctx.fillText(name, nameX, nameY);
  ctx.restore();

  roundel(ctx, badgeX, badgeY, badgeR, badgeFill, badgeText, num, badgeRing);

  // Subtle lower highlight so the decal sits in the paint.
  const shine = ctx.createLinearGradient(0, h * 0.5, 0, h);
  shine.addColorStop(0, 'rgba(255,255,255,0)'); shine.addColorStop(0.55, 'rgba(255,255,255,0.06)'); shine.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = shine; ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function makeDestinationTexture(text, accent = '#FFB347') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 96;
  const x = c.getContext('2d');
  x.fillStyle = '#07090B'; x.fillRect(0, 0, 512, 96);
  x.strokeStyle = 'rgba(255,255,255,0.12)'; x.lineWidth = 4; x.strokeRect(3, 3, 506, 90);
  // dot matrix hint
  x.fillStyle = 'rgba(255,255,255,0.045)';
  for (let i = 0; i < 512; i += 8) for (let j = 0; j < 96; j += 8) x.fillRect(i, j, 2, 2);
  x.font = '800 54px "Unbounded", "Arial", sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.shadowColor = accent; x.shadowBlur = 16; x.fillStyle = accent;
  let size = 54;
  while (x.measureText(text).width > 460 && size > 28) { size -= 2; x.font = `800 ${size}px "Unbounded", "Arial", sans-serif`; }
  x.fillText(text, 256, 52);
  x.shadowBlur = 0;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

export function makePlateTexture(text) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#F4F4EF'; x.fillRect(0, 0, 256, 64);
  x.fillStyle = '#1B53C9'; x.fillRect(0, 0, 34, 64);
  x.fillStyle = '#FFD500'; x.fillRect(34, 0, 8, 64);
  x.fillStyle = '#14171B'; x.font = '800 40px "Unbounded", Arial, sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 148, 35);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeStopSignTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  x.beginPath();
  for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; const px = 64 + Math.cos(a) * 60, py = 64 + Math.sin(a) * 60; i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.closePath(); x.fillStyle = '#D62828'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#FFFFFF'; x.stroke();
  x.fillStyle = '#FFFFFF'; x.font = '900 32px "Unbounded", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('STOP', 64, 66);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
