import * as THREE from 'three';
import { TIME_PRESETS } from './busData.js';

/* Shared stylised sky dome: gradient, sun/moon halo, drifting fbm clouds and stars. */
export class SkyDome {
  constructor(radius = 1400) {
    this.radius = radius;
    this.uniforms = {
      topColor: { value: new THREE.Color('#2a76d2') },
      horizonColor: { value: new THREE.Color('#c4e3ff') },
      bottomColor: { value: new THREE.Color('#e9f2fa') },
      sunColor: { value: new THREE.Color('#fff3d2') },
      sunDir: { value: new THREE.Vector3(0.4, 0.7, -0.5).normalize() },
      sunPower: { value: 1.0 },
      cloudColor: { value: new THREE.Color('#ffffff') },
      cloudAmount: { value: 0.5 },
      uTime: { value: 0 },
    };
    const geo = new THREE.SphereGeometry(radius, 48, 24);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */`
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 bottomColor;
        uniform vec3 sunColor;
        uniform vec3 sunDir;
        uniform vec3 cloudColor;
        uniform float sunPower;
        uniform float cloudAmount;
        uniform float uTime;
        varying vec3 vDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
          return v;
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.52));
          if (h < 0.0) col = mix(horizonColor, bottomColor, smoothstep(0.0, -0.22, h));

          vec3 sd = normalize(sunDir);
          float s = max(dot(d, sd), 0.0);
          float disc = smoothstep(0.9992, 0.99965, s);
          float halo = pow(s, 90.0) * 0.55 + pow(s, 12.0) * 0.22 + pow(s, 3.0) * 0.06;
          col += sunColor * sunPower * (disc * 2.6 + halo);

          if (cloudAmount > 0.002 && h > -0.02) {
            vec2 uv = d.xz / (max(h, 0.0) + 0.23) * 1.35;
            uv += vec2(uTime * 0.008, uTime * 0.0025);
            float n = fbm(uv) * 0.68 + fbm(uv * 2.15 + 4.7) * 0.32;
            float cover = smoothstep(0.66 - cloudAmount * 0.24, 0.86 - cloudAmount * 0.1, n);
            float faint = smoothstep(0.48, 0.8, n) * 0.25;
            float fade = smoothstep(-0.01, 0.16, h);
            float sunTint = pow(s, 3.0) * 0.7;
            vec3 cbase = mix(cloudColor * 0.72, cloudColor, 0.35 + sunTint);
            vec3 cedge = mix(cloudColor, sunColor, 0.25 + sunTint * 0.6);
            vec3 ccol = mix(cbase, cedge, smoothstep(0.62, 0.82, n));
            col = mix(col, ccol, clamp(cover * 0.62 + faint, 0.0, 0.82) * fade);
          }

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.renderOrder = -100;
    this.mesh.frustumCulled = false;
    this.group = new THREE.Group();
    this.group.add(this.mesh);

    // stars (shown at sunset/night)
    const starCount = 700;
    const pos = new Float32Array(starCount * 3);
    const rnd = (() => { let s = 1234567; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
    for (let i = 0; i < starCount; i++) {
      const az = rnd() * Math.PI * 2;
      const el = Math.asin(0.06 + rnd() * 0.92);
      const r = radius * 0.97;
      pos[i * 3] = Math.cos(el) * Math.cos(az) * r;
      pos[i * 3 + 1] = Math.sin(el) * r;
      pos[i * 3 + 2] = Math.cos(el) * Math.sin(az) * r;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.starMat = new THREE.PointsMaterial({ color: '#dfe8ff', size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false });
    this.stars = new THREE.Points(sg, this.starMat);
    this.stars.renderOrder = -99;
    this.stars.frustumCulled = false;
    this.group.add(this.stars);
  }

  setMode(presetKey, mode = 'city') {
    const p = TIME_PRESETS[presetKey] || TIME_PRESETS.day;
    const u = this.uniforms;
    if (mode === 'show') {
      u.topColor.value.set(p.showTop);
      u.horizonColor.value.set(p.showHorizon);
      u.bottomColor.value.set(p.showBottom);
      u.sunColor.value.set(p.showSun);
      u.sunDir.value.set(...p.showSunPos).normalize();
      u.sunPower.value = presetKey === 'day' ? 0.55 : 1.15;
      u.cloudColor.value.set(presetKey === 'night' ? '#2a3664' : presetKey === 'sunset' ? '#ffc09a' : '#ffe4c4');
      u.cloudAmount.value = presetKey === 'night' ? 0.22 : 0.46;
      this.starMat.opacity = presetKey === 'night' ? 0.95 : presetKey === 'sunset' ? 0.35 : 0.08;
      this.starMat.size = presetKey === 'night' ? 2.0 : 1.5;
    } else {
      u.topColor.value.set(p.skyTop);
      u.horizonColor.value.set(p.skyHorizon);
      u.bottomColor.value.set(p.skyBottom);
      u.sunColor.value.set(p.sunColor);
      u.sunDir.value.set(...p.sunDir).normalize();
      u.sunPower.value = p.sunPower;
      u.cloudColor.value.set(p.cloudColor);
      u.cloudAmount.value = p.cloudAmount;
      this.starMat.opacity = p.stars;
    }
  }

  update(dt, cameraPos) {
    this.uniforms.uTime.value += dt;
    if (cameraPos) this.group.position.copy(cameraPos);
  }
}
