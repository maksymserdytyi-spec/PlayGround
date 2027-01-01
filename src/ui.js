import * as THREE from 'three';
import { BUILDING_DEFS, BOUND, ROAD_HALF, WALL_T } from './world/constants.js';

const $ = (id) => document.getElementById(id);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();

const fmtTime = (s) => {
  s = Math.max(0, Math.ceil(s));
  const m = Math.floor(s / 60), r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
};

export class Hud {
  constructor() {
    this.el = {
      hud: $('hud'), menu: $('menu'), pause: $('pause'), result: $('result'), lockHint: $('lockHint'),
      missionTag: $('missionTag'), missionTitle: $('missionTitle'), missionSub: $('missionSub'),
      timerLabel: $('timerLabel'), timer: $('timer'), timerFill: $('timerFill'), timerBox: document.querySelector('.timer-box'),
      statusChip: $('statusChip'), statusText: $('statusText'), toast: $('toast'),
      teleLabel: $('teleLabel'), teleIcon: $('teleIcon'), teleFill: $('teleFill'), teleTrack: document.querySelector('.tele-track'),
      speedVal: $('speedVal'), distVal: $('distVal'), hintBar: $('hintBar'), hintAction: $('hintAction'),
      fpvCoords: $('fpvCoords'), fpvBatt: $('fpvBatt'), fpvAlt: $('fpvAlt'), fpvSpd: $('fpvSpd'), fpvFov: $('fpvFov'), fpvHead: $('fpvHead'),
      worldMarker: $('worldMarker'), worldMarkerTag: $('worldMarkerTag'), worldMarkerDist: $('worldMarkerDist'),
      edgeMarker: $('edgeMarker'), edgeMarkerDist: $('edgeMarkerDist'),
      flash: $('flash'), minimap: $('minimap'),
      resultPanel: document.querySelector('.result-panel'), resultKicker: $('resultKicker'), resultTitle: $('resultTitle'), resultSub: $('resultSub'),
      rs1Label: $('rs1Label'), rs1Val: $('rs1Val'), rs2Label: $('rs2Label'), rs2Val: $('rs2Val'), rs3Label: $('rs3Label'), rs3Val: $('rs3Val'),
      actionLabel: $('actionLabel'), actionBtn: $('actionBtn'),
      loaderFill: $('loaderFill'), loaderTip: $('loaderTip')
    };
    this._cache = {};
    this._toastT = 0;
    this._mmSize = 420;
    this._mmBase = null;
    this._buildMinimapBase();
  }

  /* ---------- cached writers ---------- */
  text(el, value) {
    if (!el) return;
    if (el.__txt !== value) { el.__txt = value; el.textContent = value; }
  }
  html(el, value) {
    if (!el) return;
    if (el.__html !== value) { el.__html = value; el.innerHTML = value; }
  }
  width(el, pct) {
    if (!el) return;
    const v = pct.toFixed(1) + '%';
    if (el.__w !== v) { el.__w = v; el.style.width = v; }
  }
  cls(el, name, on) {
    if (!el) return;
    if (el.classList.contains(name) !== on) el.classList.toggle(name, on);
  }

  setLoading(p, tip) {
    this.width(this.el.loaderFill, p * 100);
    if (tip) this.text(this.el.loaderTip, tip);
  }
  loadingError(message) {
    if (this.el.loaderTip) this.el.loaderTip.textContent = message;
    const sub = document.querySelector('.loader-sub'); if (sub) sub.textContent = 'ПОМИЛКА ЗАВАНТАЖЕННЯ';
  }

  /* ---------- screens ---------- */
  setScreen(name) {
    const b = document.body;
    b.classList.toggle('playing', name === 'play' || name === 'pause' || name === 'result');
    b.classList.toggle('result-open', name === 'result');
    this.el.hud.classList.toggle('active', name !== 'menu');
    this.cls(this.el.pause, 'show', name === 'pause');
    this.cls(this.el.result, 'show', name === 'result');
  }

  configure(mode) {
    const human = mode === 'human';
    document.body.classList.toggle('mode-drone', !human);
    this.text(this.el.missionTag, human ? 'РОЛЬ 01 · ЛЮДИНА' : 'РОЛЬ 02 · ДРОН');
    this.text(this.el.missionTitle, human ? 'НЕ ДАЙ СЕБЕ НАЗДОГНАТИ' : 'ЗНАЙДИ Й ЗНЕШКОДЬ ЦІЛЬ');
    this.text(this.el.missionSub, human
      ? 'Біжи вулицями, заплутуй слід і ховайся в будівлях. Протримайся 90 секунд.'
      : 'Керуй дроном від першої особи. Скануй квартал, заганяй людину в кут і підривай її.');
    this.text(this.el.timerLabel, human ? 'ВИЖИТИ' : 'ДО КІНЦЯ');
    this.text(this.el.teleLabel, human ? 'ВИТРИВАЛІСТЬ' : 'ЗАРЯД БАТАРЕЇ');
    this.text(this.el.teleIcon, human ? 'БІГ' : 'ДРН');
    this.html(this.el.hintBar, human
      ? '<span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> рух</span><span><kbd>SHIFT</kbd> <b id="hintAction">біг</b></span><span><kbd>МИША</kbd> огляд</span><span><kbd>ESC</kbd> пауза</span>'
      : '<span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> політ</span><span><kbd>SPACE</kbd>/<kbd>C</kbd> висота</span><span><kbd>SHIFT</kbd> <b id="hintAction">форсаж</b></span><span><kbd>ЛКМ</kbd>/<kbd>F</kbd> вибух</span><span><kbd>ESC</kbd> пауза</span>');
    this.el.hintAction = $('hintAction');
    this.text(this.el.actionLabel, human ? 'БІГТИ' : 'ВИБУХ');
    this.text(this.el.fpvFov, human ? '78°' : '82°');
    this._cache = {};
    this._setStatus('', '');
    this.hideMarkers();
  }

  hideMarkers() {
    this.cls(this.el.worldMarker, 'show', false);
    this.cls(this.el.edgeMarker, 'show', false);
  }

  _setStatus(text, cls) {
    this.text(this.el.statusText, text);
    const chip = this.el.statusChip;
    chip.classList.toggle('good', cls === 'good');
    chip.classList.toggle('warn', cls === 'warn');
    chip.classList.toggle('bad', cls === 'bad');
  }
  setStatus(text, cls = '') {
    const key = text + '|' + cls;
    if (this._cache.status === key) return;
    this._cache.status = key;
    this._setStatus(text, cls);
  }

  setTimer(remain, total) {
    const s = fmtTime(remain);
    this.text(this.el.timer, s);
    this.width(this.el.timerFill, Math.max(0, Math.min(1, remain / total)) * 100);
    this.cls(this.el.timerBox, 'urgent', remain <= 10 && remain > 0);
  }

  setTelemetry({ value, low = false, speed, dist }) {
    this.width(this.el.teleFill, Math.max(0, Math.min(1, value)) * 100);
    this.cls(this.el.teleTrack, 'low', low);
    this.text(this.el.speedVal, speed.toFixed(1));
    this.text(this.el.distVal, String(Math.round(dist)));
  }

  setFpv({ x, z, batt, alt, spd, fov, head }) {
    this.text(this.el.fpvCoords, `X ${x.toFixed(1)} · Z ${z.toFixed(1)}`);
    this.text(this.el.fpvBatt, `${Math.round(batt)}%`);
    this.text(this.el.fpvAlt, `${alt.toFixed(2)} М`);
    this.text(this.el.fpvSpd, `${spd.toFixed(1)} М/С`);
    this.text(this.el.fpvFov, `${Math.round(fov)}°`);
    this.text(this.el.fpvHead, `${String(Math.round(head)).padStart(3, '0')}°`);
  }

  toast(text, ms = 2200) {
    const el = this.el.toast;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => el.classList.remove('show'), ms);
  }

  flash() {
    const f = this.el.flash;
    f.classList.remove('boom');
    void f.offsetWidth;
    f.classList.add('boom');
  }

  setLockHint(show) { this.cls(this.el.lockHint, 'gone', !show); }

  /* ---------- world / edge marker ---------- */
  updateMarkers(camera, marker) {
    const wm = this.el.worldMarker, em = this.el.edgeMarker;
    if (!marker) { this.hideMarkers(); return; }
    const W = window.innerWidth, H = window.innerHeight;
    const local = _v2.set(marker.x, marker.y, marker.z).applyMatrix4(camera.matrixWorldInverse);
    _v.set(marker.x, marker.y, marker.z).project(camera);
    const inFront = local.z < -0.05;
    const inView = inFront && _v.x > -0.92 && _v.x < 0.92 && _v.y > -0.86 && _v.y < 0.9;
    const search = marker.cls === 'search';
    this.text(this.el.worldMarkerTag, marker.tag);
    this.text(this.el.edgeMarkerDist, `${marker.tag} · ${Math.round(marker.dist)} м`);
    this.text(this.el.worldMarkerDist, `${Math.round(marker.dist)} м`);
    if (inView) {
      const sx = (_v.x * 0.5 + 0.5) * W, sy = (-_v.y * 0.5 + 0.5) * H;
      wm.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
      wm.classList.toggle('search', search);
      wm.classList.add('show');
      em.classList.remove('show');
    } else {
      let dx = local.x, dy = local.y;
      if (!inFront) { dx = -local.x; dy = -local.y; }
      let len = Math.hypot(dx, dy);
      if (len < 1e-4) { dx = 0; dy = -1; len = 1; }
      dx /= len; dy /= len; // camera space: +y is up
      const hx = W / 2 - 54, hy = H / 2 - 74;
      const k = Math.min(hx / Math.max(1e-4, Math.abs(dx)), hy / Math.max(1e-4, Math.abs(dy)));
      const px = W / 2 + dx * k, py = H / 2 - dy * k;
      const angle = Math.atan2(dx, dy); // arrow art points up
      em.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%)`;
      const svg = em.querySelector('svg');
      if (svg) svg.style.transform = `rotate(${angle.toFixed(3)}rad)`;
      em.style.color = search ? 'var(--amber)' : 'var(--danger)';
      em.classList.add('show');
      wm.classList.remove('show');
    }
  }

  /* ---------- minimap ---------- */
  _buildMinimapBase() {
    const S = this._mmSize;
    const c = document.createElement('canvas'); c.width = S; c.height = S;
    const x = c.getContext('2d');
    const span = 118; // world metres shown
    this._mmSpan = span;
    const P = (v) => (v + span / 2) / span * S;
    this._mmP = P;
    x.fillStyle = '#10161c'; x.fillRect(0, 0, S, S);
    // pavements
    x.fillStyle = '#19222b';
    x.fillRect(0, P(-ROAD_HALF - 6), S, P(0) - P(-ROAD_HALF - 6));
    // pavements bands (cross shape)
    x.fillStyle = '#18212a';
    x.fillRect(0, 0, P(-ROAD_HALF), S); x.fillRect(P(ROAD_HALF), 0, S - P(ROAD_HALF), S);
    x.fillRect(0, 0, S, P(-ROAD_HALF)); x.fillRect(0, P(ROAD_HALF), S, S - P(ROAD_HALF));
    // roads
    const rw = P(ROAD_HALF) - P(-ROAD_HALF);
    x.fillStyle = '#242e38';
    x.fillRect(0, P(-ROAD_HALF), S, rw);
    x.fillRect(P(-ROAD_HALF), 0, rw, S);
    // lane lines
    x.strokeStyle = 'rgba(230,220,200,.22)'; x.lineWidth = 1.5; x.setLineDash([7, 7]);
    x.beginPath(); x.moveTo(0, P(0)); x.lineTo(S, P(0)); x.moveTo(P(0), 0); x.lineTo(P(0), S); x.stroke();
    x.setLineDash([]);
    // buildings
    for (const b of BUILDING_DEFS) {
      const bx = P(b.x0), bz = P(b.z0), bw = P(b.x1) - bx, bd = P(b.z1) - bz;
      x.fillStyle = b.enterable ? '#33414d' : '#1b242d';
      x.fillRect(bx, bz, bw, bd);
      x.lineWidth = b.enterable ? 2.4 : 1.4;
      x.strokeStyle = b.enterable ? '#ff9a4a' : '#3a4855';
      x.strokeRect(bx + 1, bz + 1, bw - 2, bd - 2);
      if (b.enterable) {
        x.fillStyle = 'rgba(255,154,74,.16)';
        x.fillRect(bx + 2, bz + 2, bw - 4, bd - 4);
        // door notches
        x.fillStyle = '#ffb066';
        for (const d of b.doors) {
          if (d.side === 'N') x.fillRect(P(d.pos) - 4, bz - 2, 8, 4);
          else if (d.side === 'S') x.fillRect(P(d.pos) - 4, bz + bd - 2, 8, 4);
          else if (d.side === 'W') x.fillRect(bx - 2, P(d.pos) - 4, 4, 8);
          else x.fillRect(bx + bw - 2, P(d.pos) - 4, 4, 8);
        }
      }
    }
    // border frame
    x.strokeStyle = 'rgba(242,237,226,.16)'; x.lineWidth = 2; x.strokeRect(1, 1, S - 2, S - 2);
    this._mmBase = c;
  }

  _arrow(x, cx, cy, angle, size, fill, stroke) {
    x.save(); x.translate(cx, cy); x.rotate(angle);
    x.beginPath(); x.moveTo(0, -size); x.lineTo(size * 0.68, size * 0.72); x.lineTo(0, size * 0.36); x.lineTo(-size * 0.68, size * 0.72); x.closePath();
    x.fillStyle = fill; x.fill();
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); }
    x.restore();
  }

  drawMinimap(m) {
    const cv = this.el.minimap; if (!cv) return;
    const S = 420;
    if (cv.width !== S) { cv.width = S; cv.height = S; }
    const x = cv.getContext('2d');
    x.clearRect(0, 0, S, S);
    x.drawImage(this._mmBase, 0, 0);
    const P = this._mmP;
    const t = performance.now() / 1000;

    // target / ping
    if (m.target) {
      const tx = P(m.target.x), tz = P(m.target.z);
      const col = m.target.cls === 'search' ? '#ffbf4a' : '#ff4b36';
      if (m.target.cls === 'search') {
        const r = 12 + ((t * 26) % 22);
        x.strokeStyle = 'rgba(255,191,74,.65)'; x.lineWidth = 2.5;
        x.beginPath(); x.arc(tx, tz, r, 0, Math.PI * 2); x.stroke();
        x.fillStyle = 'rgba(255,191,74,.9)';
        x.beginPath(); x.arc(tx, tz, 5, 0, Math.PI * 2); x.fill();
      } else {
        const r = 16 + Math.sin(t * 6) * 3;
        x.strokeStyle = 'rgba(255,75,54,.85)'; x.lineWidth = 3;
        x.beginPath(); x.arc(tx, tz, r, 0, Math.PI * 2); x.stroke();
        x.fillStyle = '#ff4b36';
        x.beginPath(); x.arc(tx, tz, 6.5, 0, Math.PI * 2); x.fill();
      }
    }
    // drone (AI) with vision wedge
    if (m.aiDrone && m.aiDrone.active) {
      const dx = P(m.aiDrone.x), dz = P(m.aiDrone.z);
      const dir = m.aiDrone.dirX, dirZ = m.aiDrone.dirZ;
      const ang = Math.atan2(dir, -dirZ);
      if (m.mode === 'human') {
        const grad = x.createRadialGradient(dx, dz, 4, dx, dz, 96);
        grad.addColorStop(0, m.aiDrone.alert ? 'rgba(255,75,54,.42)' : 'rgba(255,138,42,.26)');
        grad.addColorStop(1, 'rgba(255,75,54,0)');
        x.fillStyle = grad;
        const fa = ang - Math.PI / 2;
        x.beginPath(); x.moveTo(dx, dz); x.arc(dx, dz, 96, fa - 1.0, fa + 1.0); x.closePath(); x.fill();
        this._arrow(x, dx, dz, ang, 13, m.aiDrone.alert ? '#ff4b36' : '#ff8a2a', '#1a0b07');
      } else {
        this._arrow(x, dx, dz, ang, 11, '#ffbf4a', '#1a0b07');
      }
    }
    // player
    if (m.player) {
      const px = P(m.player.x), pz = P(m.player.z);
      const ang = Math.atan2(-Math.sin(m.player.yaw), Math.cos(m.player.yaw));
      // glow
      const g = x.createRadialGradient(px, pz, 1, px, pz, 22);
      g.addColorStop(0, m.mode === 'human' ? 'rgba(110,231,160,.55)' : 'rgba(255,160,80,.55)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.beginPath(); x.arc(px, pz, 22, 0, Math.PI * 2); x.fill();
      this._arrow(x, px, pz, ang, 14, m.mode === 'human' ? '#7ef0ac' : '#ffb25c', '#0c0e10');
    }
  }

  /* ---------- result ---------- */
  showResult({ win, kicker, title, sub, stats }) {
    this.el.resultPanel.classList.toggle('win', win);
    this.el.resultPanel.classList.toggle('lose', !win);
    this.text(this.el.resultKicker, kicker);
    this.text(this.el.resultTitle, title);
    this.text(this.el.resultSub, sub);
    const s = stats;
    this.text(this.el.rs1Label, s[0].label); this.text(this.el.rs1Val, s[0].value);
    this.text(this.el.rs2Label, s[1].label); this.text(this.el.rs2Val, s[1].value);
    this.text(this.el.rs3Label, s[2].label); this.text(this.el.rs3Val, s[2].value);
  }
}
