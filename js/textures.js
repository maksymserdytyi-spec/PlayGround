import * as THREE from 'three';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.wrapS = opts.wrapS ?? THREE.RepeatWrapping;
  tex.wrapT = opts.wrapT ?? THREE.RepeatWrapping;
  if (opts.repeat) tex.repeat.set(opts.repeat[0], opts.repeat[1]);
  if (opts.anisotropy) tex.anisotropy = opts.anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/* ------------------------------------------------------------------ */
/*  ROAD                                                               */
/* ------------------------------------------------------------------ */

export function makeRoadTexture(theme = 'alpine', anisotropy = 8) {
  const wet = theme === 'neon';
  const desert = theme === 'desert';
  return canvasTexture(512, 1024, (ctx, w, h) => {
    const r = rng(wet ? 73 : desert ? 19 : 11);
    // Base asphalt
    const base = wet ? [38, 42, 56] : desert ? [98, 88, 84] : [86, 88, 96];
    ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
    ctx.fillRect(0, 0, w, h);

    // Large tonal patches (old repairs, oil, tyre rubber)
    for (let i = 0; i < 26; i++) {
      const x = r() * w, y = r() * h, rw = 50 + r() * 190, rh = 80 + r() * 260;
      const g = ctx.createRadialGradient(x, y, 4, x, y, Math.max(rw, rh));
      const tint = wet ? 'rgba(10,12,20,' : r() > 0.5 ? 'rgba(20,20,22,' : 'rgba(96,96,100,';
      g.addColorStop(0, tint + (0.1 + r() * 0.16) + ')');
      g.addColorStop(1, tint + '0)');
      ctx.fillStyle = g;
      ctx.save(); ctx.translate(x, y); ctx.scale(1, rh / rw); ctx.translate(-x, -y);
      ctx.fillRect(x - rw, y - rw, rw * 2, rw * 2);
      ctx.restore();
    }

    // Wheel-track wear (two darker bands)
    for (const cx of [w * 0.27, w * 0.73]) {
      const g = ctx.createLinearGradient(cx - 52, 0, cx + 52, 0);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.5, wet ? 'rgba(2,4,10,0.3)' : 'rgba(8,8,10,0.22)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - 52, 0, 104, h);
    }

    // Aggregate grain
    const grainCount = wet ? 5200 : 9000;
    for (let i = 0; i < grainCount; i++) {
      const v = 20 + Math.floor(r() * 115);
      const a = 0.04 + r() * 0.13;
      ctx.fillStyle = `rgba(${v + (wet ? 20 : 10)},${v + (wet ? 22 : 10)},${v + (wet ? 30 : 12)},${a})`;
      const s = 0.6 + r() * 1.8;
      ctx.fillRect(r() * w, r() * h, s, s);
    }

    // Cracks
    ctx.lineCap = 'round';
    for (let i = 0; i < (wet ? 7 : 12); i++) {
      let x = r() * w, y = r() * h;
      ctx.beginPath(); ctx.moveTo(x, y);
      let ang = r() * Math.PI * 2;
      for (let k = 0; k < 14; k++) {
        ang += (r() - 0.5) * 1.1;
        x += Math.cos(ang) * (6 + r() * 14);
        y += Math.sin(ang) * (6 + r() * 14);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(6,6,8,${0.25 + r() * 0.25})`;
      ctx.lineWidth = 0.8 + r() * 1.4;
      ctx.stroke();
    }

    // Wet sheen bands
    if (wet) {
      for (let i = 0; i < 10; i++) {
        const x = r() * w, rw = 20 + r() * 70, y = r() * h;
        const g = ctx.createLinearGradient(x - rw, 0, x + rw, 0);
        g.addColorStop(0, 'rgba(90,130,190,0)');
        g.addColorStop(0.5, `rgba(110,150,220,${0.045 + r() * 0.06})`);
        g.addColorStop(1, 'rgba(90,130,190,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - rw, y, rw * 2, 100 + r() * 300);
      }
    }

    // Edge lines (solid, slightly worn)
    const lineCol = desert ? 'rgba(236,222,190,' : 'rgba(228,228,222,';
    for (const u of [0.062, 0.938]) {
      ctx.fillStyle = lineCol + '0.82)';
      ctx.fillRect(u * w - 5, 0, 10, h);
      // wear
      for (let i = 0; i < 110; i++) {
        ctx.fillStyle = `rgba(${base[0]},${base[1]},${base[2]},${0.15 + r() * 0.5})`;
        ctx.fillRect(u * w - 5 + r() * 10, r() * h, 1 + r() * 3, 2 + r() * 14);
      }
    }

    // Yellow-ish shoulder line inside edge line
    for (const u of [0.092, 0.908]) {
      ctx.fillStyle = desert ? 'rgba(242,184,86,0.78)' : wet ? 'rgba(80,190,230,0.55)' : 'rgba(238,224,190,0.6)';
      ctx.fillRect(u * w - 2, 0, 4, h);
    }

    // Dashed centre line: two dashes per 1024px (tile repeat along road)
    const dashCol = wet ? 'rgba(240,244,252,' : 'rgba(242,240,232,';
    ctx.fillStyle = dashCol + '0.92)';
    ctx.fillRect(w / 2 - 6, 90, 12, 340);
    ctx.fillRect(w / 2 - 6, 602, 12, 340);
    // worn centre dashes
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = `rgba(${base[0]},${base[1]},${base[2]},${0.2 + r() * 0.45})`;
      const yy = r() > 0.5 ? 90 + r() * 340 : 602 + r() * 340;
      ctx.fillRect(w / 2 - 6 + r() * 12, yy, 1 + r() * 3, 2 + r() * 9);
    }

    // Subtle dark vignette at edges to hide uv seams
    const edge = ctx.createLinearGradient(0, 0, 34, 0);
    edge.addColorStop(0, 'rgba(0,0,0,0.5)'); edge.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = edge; ctx.fillRect(0, 0, 34, h);
    ctx.save(); ctx.translate(w, 0); ctx.scale(-1, 1); ctx.fillStyle = edge; ctx.fillRect(0, 0, 34, h); ctx.restore();
  }, { anisotropy, repeat: [1, 1] });
}

/* ------------------------------------------------------------------ */
/*  TERRAIN                                                            */
/* ------------------------------------------------------------------ */

export function makeGroundTexture(theme = 'alpine') {
  const palette = {
    alpine: ['#5a7a45', '#6f8e4e', '#425f37', '#8ca05a', '#384f30', '#a4a77a'],
    neon: ['#1a1d26', '#15171f', '#222631', '#0f1118', '#2b2f3b', '#343a48'],
    desert: ['#a85d3a', '#bd7048', '#8f4a31', '#c98a5d', '#743a2a', '#d8a070'],
  }[theme] || ['#666'];
  return canvasTexture(512, 512, (ctx, w, h) => {
    const r = rng(theme === 'alpine' ? 101 : theme === 'neon' ? 202 : 303);
    ctx.fillStyle = palette[2]; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) {
      const c = palette[Math.floor(r() * palette.length)];
      const x = r() * w, y = r() * h, rad = 14 + r() * 80;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, c + 'cc'); g.addColorStop(1, c + '00');
      ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 7000; i++) {
      const c = palette[Math.floor(r() * palette.length)];
      ctx.globalAlpha = 0.06 + r() * 0.2;
      ctx.fillStyle = c;
      const s = 1 + r() * 3;
      ctx.fillRect(r() * w, r() * h, s, s);
    }
    ctx.globalAlpha = 1;
    // Fine scratches / grass blades for close-up
    if (theme === 'alpine') {
      for (let i = 0; i < 1800; i++) {
        ctx.strokeStyle = r() > 0.5 ? 'rgba(170,190,110,0.16)' : 'rgba(30,55,25,0.22)';
        ctx.lineWidth = 1;
        const x = r() * w, y = r() * h;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 5, y - 3 - r() * 8); ctx.stroke();
      }
    }
  }, { anisotropy: 4 });
}

export function makeDetailTexture(theme = 'alpine', aniso = 4) {
  // Neutral, tileable fine detail map multiplied by vertex colors.
  return canvasTexture(256, 256, (ctx, w, h) => {
    const r = rng(theme === 'alpine' ? 7 : theme === 'neon' ? 8 : 9);
    ctx.fillStyle = '#c9c9c9'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) {
      const v = 145 + Math.floor(r() * 110);
      ctx.fillStyle = `rgba(${v},${v},${v},${0.25 + r() * 0.5})`;
      const s = 0.6 + r() * 2.2;
      ctx.fillRect(r() * w, r() * h, s, s);
    }
    for (let i = 0; i < 90; i++) {
      const v = 120 + Math.floor(r() * 135);
      ctx.fillStyle = `rgba(${v},${v},${v},0.14)`;
      const x = r() * w, y = r() * h;
      ctx.beginPath(); ctx.ellipse(x, y, 2 + r() * 9, 1 + r() * 3, r() * 6, 0, 7); ctx.fill();
    }
  }, { linear: true, anisotropy: aniso });
}

/* ------------------------------------------------------------------ */
/*  CITY                                                               */
/* ------------------------------------------------------------------ */

export function makeBuildingMaterial(seed = 1, hueShift = 0) {
  const r = rng(seed * 991 + 13);
  const cols = 8 + (seed % 3) * 2;
  const rows = 14 + (seed % 4) * 3;
  const W = 256, H = 512;
  const litP = 0.24 + r() * 0.26;
  const facades = [
    ['#0b101c', '#1d4f86', '#ffcf88', '#67d8ff', '#ffdf9e'],
    ['#101324', '#3a4bb0', '#ffe0a8', '#74f0ff', '#ff7bd5'],
    ['#141220', '#5a2d80', '#ffd58a', '#ffb066', '#7ae7ff'],
    ['#0a141d', '#0c5f7c', '#d8f6ff', '#ffd27d', '#65e7ff'],
  ];
  const [base, frame, warm, cool, extra] = facades[(seed + hueShift) % facades.length];

  // Pre-compute every window once so the diffuse and emissive passes agree.
  const cells = [];
  for (let ry = 0; ry < rows; ry++) {
    const floorLit = r() < 0.16 ? 0.2 : 1; // a few mostly-dark floors
    for (let cx = 0; cx < cols; cx++) {
      const isLit = r() < litP * floorLit;
      const c = r() < 0.6 ? warm : r() < 0.8 ? cool : extra;
      const alpha = 0.35 + r() * 0.6;
      const style = Math.floor(r() * 4);        // 0 clear, 1 blinds, 2 curtain, 3 silhouette
      const cut = 0.3 + r() * 0.45;
      const dim = r();
      cells.push({ cx, ry, lit: isLit, col: c, alpha, style, cut, dim });
    }
  }

  const drawFacade = (emissive) => (ctx, w, h) => {
    if (!emissive) {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      // concrete vertical piers
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.01 + r() * 0.018})`;
        ctx.fillRect(r() * w, 0, 3 + r() * 12, h);
      }
    } else {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, w, h);
    }
    const mx = 10, my = 10;
    const cw = (w - mx * 2) / cols, rh = (h - my * 2) / rows;
    for (const cell of cells) {
      const x = mx + cell.cx * cw + cw * 0.16, y = my + cell.ry * rh + rh * 0.2;
      const ww = cw * 0.68, wh = rh * 0.58;
      if (!emissive) {
        ctx.fillStyle = '#05070f';
        ctx.fillRect(x, y, ww, wh);
        ctx.strokeStyle = frame; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, ww - 1, wh - 1);
        ctx.globalAlpha = 1;
      }
      if (cell.lit) {
        const g = ctx.createLinearGradient(x, y, x, y + wh);
        if (emissive) {
          g.addColorStop(0, cell.col);
          g.addColorStop(1, cell.dim > 0.5 ? warm : cool);
        } else {
          g.addColorStop(0, cell.col); g.addColorStop(1, '#7a5228');
        }
        ctx.globalAlpha = emissive ? cell.alpha : cell.alpha * 0.55;
        ctx.fillStyle = g; ctx.fillRect(x + 1, y + 1, ww - 2, wh - 2);
        ctx.globalAlpha = 1;
        // interior silhouettes: blinds / curtain / furniture
        ctx.fillStyle = emissive ? '#000' : '#05070f';
        if (cell.style === 1) {
          for (let k = 0; k < 4; k++) {
            ctx.globalAlpha = emissive ? 0.55 : 0.7;
            ctx.fillRect(x + 1, y + 1 + (wh - 2) * (k / 4), ww - 2, wh * 0.07);
          }
        } else if (cell.style === 2) {
          ctx.globalAlpha = emissive ? 0.45 : 0.75;
          ctx.fillRect(x + 1, y + 1, (ww - 2) * cell.cut, wh - 2);
        } else if (cell.style === 3) {
          ctx.globalAlpha = emissive ? 0.4 : 0.8;
          ctx.fillRect(x + 1, y + 1 + wh * (0.55 + cell.cut * 0.25), ww - 2, wh * 0.3);
        }
        ctx.globalAlpha = 1;
      }
      // mullions (both passes, so glowing panes are split too)
      ctx.fillStyle = emissive ? '#000' : '#080b14';
      ctx.fillRect(x + ww * 0.5 - 0.6, y, 1.2, wh);
      if (wh > 10) ctx.fillRect(x, y + wh * 0.34, ww, 0.8);
      // spandrel line
      if (!emissive) {
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fillRect(mx + cell.cx * cw, my + cell.ry * rh + rh * 0.88, cw, 2);
      }
    }
    if (!emissive) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(0,0,0,0.4)'); g.addColorStop(0.14, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.42)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
  };
  const map = canvasTexture(W, H, drawFacade(false), { wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping });
  const emissiveMap = canvasTexture(256, 512, drawFacade(true), { wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping });
  const mat = new THREE.MeshStandardMaterial({
    map, emissiveMap, emissive: 0xffffff, emissiveIntensity: 1.9,
    roughness: 0.5, metalness: 0.3, color: 0x9aa6c2,
  });
  mat.userData.frameColor = frame;
  return mat;
}

export function makeNeonSign(text, colorA = '#ff3ea5', colorB = '#5ff4ff', opts = {}) {
  const vertical = !!opts.vertical;
  const W = vertical ? 160 : 640, H = vertical ? 560 : 200;
  const tex = canvasTexture(W, H, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // dark backing board
    ctx.fillStyle = opts.backing === false ? 'rgba(0,0,0,0)' : 'rgba(4,6,14,0.72)';
    if (opts.backing !== false) {
      ctx.beginPath(); ctx.roundRect(6, 6, w - 12, h - 12, 14); ctx.fill();
      ctx.strokeStyle = colorA; ctx.lineWidth = 3; ctx.shadowColor = colorA; ctx.shadowBlur = 16;
      ctx.stroke();
    }
    const chars = [...text];
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `800 ${vertical ? 88 : Math.min(112, 520 / Math.max(chars.length * 0.64, 1))}px Unbounded, Arial, sans-serif`;
    if (vertical) {
      const step = (h - 50) / chars.length;
      chars.forEach((ch, i) => {
        const y = 30 + step * (i + 0.5);
        ctx.shadowColor = colorA; ctx.shadowBlur = 26; ctx.fillStyle = colorA;
        ctx.fillText(ch, w / 2, y);
        ctx.shadowBlur = 10; ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.82; ctx.fillText(ch, w / 2, y); ctx.globalAlpha = 1;
      });
    } else {
      ctx.shadowColor = colorB; ctx.shadowBlur = 30; ctx.fillStyle = colorA;
      ctx.fillText(text, w / 2, h / 2 + 4);
      ctx.shadowBlur = 12; ctx.fillStyle = colorB;
      ctx.globalAlpha = 0.68; ctx.fillText(text, w / 2, h / 2 + 4); ctx.globalAlpha = 1;
      ctx.shadowBlur = 0; ctx.globalAlpha = 0.85; ctx.fillStyle = '#fff';
      ctx.font = `800 ${Math.min(102, 520 / Math.max(chars.length * 0.64, 1))}px Unbounded, Arial, sans-serif`;
      ctx.fillText(text, w / 2, h / 2 + 4); ctx.globalAlpha = 1;
    }
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
  tex.userData.aspect = W / H;
  return tex;
}

export function makeWindowStripTexture(hex = '#52e5ff') {
  return canvasTexture(64, 256, (ctx, w, h) => {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 ? hex : '#ffffff';
      ctx.globalAlpha = i % 2 ? 0.65 : 0.12;
      ctx.fillRect(8, i * 16 + 2, w - 16, 10);
    }
    ctx.globalAlpha = 1;
  }, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
}

/* ------------------------------------------------------------------ */
/*  SPRITES / UI HELPERS                                               */
/* ------------------------------------------------------------------ */

export function makeGlowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,255,255,0.35)') {
  return canvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, inner); g.addColorStop(0.28, mid); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
}

export function makeSmokeTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    const r = rng(55);
    for (let i = 0; i < 16; i++) {
      const x = w * (0.32 + r() * 0.36), y = h * (0.32 + r() * 0.36), rad = 18 + r() * 26;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, 'rgba(255,255,255,0.24)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
}

export function makeLightPoolTexture(color = 'rgba(255,220,170,1)') {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, color); g.addColorStop(0.35, color.replace(/[\d.]+\)$/, '0.4)')); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
}

export function makeTextTexture(text, opts = {}) {
  const W = opts.width || 512, H = opts.height || 128;
  const tex = canvasTexture(W, H, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    if (opts.bg) {
      ctx.fillStyle = opts.bg; ctx.beginPath(); ctx.roundRect(0, 0, w, h, opts.radius ?? 12); ctx.fill();
      if (opts.border) { ctx.strokeStyle = opts.border; ctx.lineWidth = 4; ctx.stroke(); }
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `${opts.weight || 700} ${opts.size || Math.floor(H * 0.55)}px ${opts.font || 'Unbounded, Arial, sans-serif'}`;
    ctx.fillStyle = opts.color || '#e8e8e8';
    if (opts.shadow) { ctx.shadowColor = opts.shadow; ctx.shadowBlur = 8; }
    ctx.fillText(text, w / 2 + (opts.dx || 0), h / 2 + (opts.dy || 0));
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
  return tex;
}

export function makeFlagTexture(text = 'AURA') {
  return canvasTexture(256, 140, (ctx, w, h) => {
    ctx.fillStyle = '#f4f0e6'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ff5a2a'; ctx.fillRect(0, 0, w, 34);
    ctx.fillStyle = '#111'; ctx.font = '800 56px Unbounded, Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 18);
  });
}

/* ------------------------------------------------------------------ */
/*  SOFT ROUNDED RECT HELPER                                           */
/* ------------------------------------------------------------------ */
export function makeSoftDiscTexture(color = '255,255,255') {
  return canvasTexture(64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, `rgba(${color},1)`); g.addColorStop(0.55, `rgba(${color},0.55)`); g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
}
