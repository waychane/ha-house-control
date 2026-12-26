/**
 * Theme-aware PBR materials and procedural world-space textures for House Control 3D renderer.
 *
 * Themes:
 *  - natural: Scandinavian minimalist warm white walls, light oak floors, soft daylight shadows.
 *  - architectural: Pure matte white architectural scale model with subtle neutral depth.
 *  - night: Serene minimalist dark studio mode with soft cool moonlight and warm interior accents.
 */

import * as THREE from 'three';
import { FLOOR_MATERIALS, WALL_MATERIALS } from '../model/constants.js';

export const THEME_PRESETS = {
  natural: {
    id: 'natural',
    name: 'Natural',
    zh: '自然原木',
    background: '#f3f1ed',
    cardBackground: '#ece7df',
    plinthColor: '#c9c0b4',
    slabColor: '#d7cfc4',
    wallColor: '#f3eee6',
    wallCapColor: '#ded7cc',
    frameColor: '#5c554c',
    glassColor: '#cde0df',
    glassOpacity: 0.34,
    glassEmissive: '#e6f0ef',
    glassEmissiveIntensity: 0.18,
    doorLeafColor: '#e9e1d4',
    railingColor: '#6f6960',
    selectionColor: '#c58b52',
    skyColor: '#fffbf4',
    groundColor: '#d8c5b0',
    skyIntensity: 1.32,
    keyColor: '#fff6e8',
    keyIntensity: 1.15,
    fillColor: '#dfe9f5',
    fillIntensity: 0.32,
    exposure: 1.13,
    bloomStrength: 0.08,
    monochromeFurniture: false,
  },
  architectural: {
    id: 'architectural',
    name: 'Architectural',
    zh: '纯白建筑模型',
    background: '#e9e8e5',
    cardBackground: '#e9e8e5',
    plinthColor: '#d6d4cf',
    slabColor: '#dfddd8',
    wallColor: '#f7f6f3',
    wallCapColor: '#d9d7d1',
    frameColor: '#9c9a94',
    glassColor: '#dce3e6',
    glassOpacity: 0.28,
    glassEmissive: '#eef2f4',
    glassEmissiveIntensity: 0.12,
    doorLeafColor: '#f0eee9',
    railingColor: '#a6a49e',
    selectionColor: '#4f6d8a',
    skyColor: '#ffffff',
    groundColor: '#dcdad5',
    skyIntensity: 1.12,
    keyColor: '#fffdf9',
    keyIntensity: 1.12,
    fillColor: '#e6ecf2',
    fillIntensity: 0.35,
    exposure: 1.0,
    bloomStrength: 0.04,
    monochromeFurniture: true,
  },
  night: {
    id: 'night',
    name: 'Night',
    zh: '简约夜间',
    background: '#191a1e',
    cardBackground: '#191a1e',
    plinthColor: '#2e2b29',
    slabColor: '#262830',
    wallColor: '#ded8ce',
    wallCapColor: '#56524d',
    frameColor: '#3a3d46',
    glassColor: '#9ec4d0',
    glassOpacity: 0.42,
    glassEmissive: '#6e8ea4',
    glassEmissiveIntensity: 0.38,
    doorLeafColor: '#cfc6b8',
    railingColor: '#5b5e66',
    selectionColor: '#e8b778',
    skyColor: '#cad9f5',
    groundColor: '#3d332c',
    skyIntensity: 0.65,
    keyColor: '#dbe6ff',
    keyIntensity: 0.92,
    fillColor: '#8ea4c9',
    fillIntensity: 0.2,
    exposure: 1.04,
    bloomStrength: 0.18,
    monochromeFurniture: false,
  },
};

function seededRng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shadeHex(hex, deltaL) {
  const c = new THREE.Color(hex);
  const hsl = {};
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.min(1, Math.max(0, hsl.l + deltaL)));
  return `#${c.getHexString()}`;
}

function makeCanvasTexture(size, draw) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makePlanksTexture(baseColor) {
  return makeCanvasTexture(512, (g, s) => {
    const rand = seededRng(baseColor.charCodeAt(1) * 131 + baseColor.charCodeAt(3) * 17);
    const rows = 14;
    const rh = s / rows;
    g.fillStyle = baseColor;
    g.fillRect(0, 0, s, s);
    for (let r = 0; r < rows; r++) {
      let x = -rand() * s * 0.45;
      while (x < s) {
        const len = s * (0.34 + rand() * 0.38);
        g.fillStyle = shadeHex(baseColor, (rand() - 0.5) * 0.06);
        g.fillRect(x, r * rh, len, rh);
        g.fillStyle = 'rgba(70,52,36,0.14)';
        g.fillRect(x, r * rh, 1.2, rh);
        g.strokeStyle = 'rgba(80,60,40,0.04)';
        for (let k = 0; k < 17; k++) {
          const y = r * rh + rand() * rh;
          g.beginPath();
          g.moveTo(x, y);
          g.bezierCurveTo(x + len * .3, y - rand() * 4, x + len * .7, y + rand() * 4, x + len, y);
          g.stroke();
        }
        x += len;
      }
      g.fillStyle = 'rgba(70,52,36,0.16)';
      g.fillRect(0, r * rh, s, 1.2);
    }
  });
}

function makeTilesTexture(baseColor, perSide = 4) {
  return makeCanvasTexture(512, (g, s) => {
    const rand = seededRng(baseColor.charCodeAt(2) * 97 + perSide * 31);
    const grout = shadeHex(baseColor, -0.09);
    const t = s / perSide;
    g.fillStyle = grout;
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < perSide; i++) {
      for (let j = 0; j < perSide; j++) {
        g.fillStyle = shadeHex(baseColor, (rand() - 0.5) * 0.035);
        g.fillRect(i * t + 0.65, j * t + 0.65, t - 1.3, t - 1.3);
        for (let k = 0; k < 700; k++) {
          g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,.12)' : 'rgba(53,41,32,.08)';
          g.fillRect(i * t + rand() * t, j * t + rand() * t, 1.5, 1);
        }
      }
    }
  });
}

/**
 * Per-scene material registry with full GPU resource cleanup (`dispose()`).
 */
export class MaterialLibrary {
  constructor(themeName = 'natural', customMaterials = [], lowQuality = false) {
    this.lowQuality = lowQuality;
    this.finishes = new Map();
    this.theme = THEME_PRESETS[themeName] || THEME_PRESETS.natural;
    this.customMap = new Map((customMaterials || []).map((m) => [m.id, m]));
    this.cache = new Map();
    this.textures = [];
    this.shadowTex = null;
  }

  standard(color, { roughness = 0.85, metalness = 0, emissive = null, emissiveIntensity = 1, opacity = 1, side = THREE.FrontSide } = {}) {
    let resolvedColor = color;
    if (this.theme.monochromeFurniture && opacity >= 0.99 && !emissive) {
      // Soft matte architectural white-model remap preserving subtle luminance hierarchy
      const c = new THREE.Color(color);
      const hsl = {};
      c.getHSL(hsl);
      const l = 0.82 + (hsl.l - 0.5) * 0.16;
      resolvedColor = `#${new THREE.Color().setHSL(0.1, 0.04, Math.min(0.95, Math.max(0.72, l))).getHexString()}`;
    }
    const key = `std|${resolvedColor}|${roughness}|${metalness}|${emissive}|${emissiveIntensity}|${opacity}|${side}`;
    let m = this.cache.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({
        color: resolvedColor,
        roughness,
        metalness,
        side,
      });
      if (emissive) {
        m.emissive = new THREE.Color(emissive);
        m.emissiveIntensity = emissiveIntensity;
      }
      if (opacity < 1) {
        m.transparent = true;
        m.depthWrite = false;
        m.opacity = opacity;
      }
      this.cache.set(key, m);
    }
    return m;
  }

  // One repeatable height field per finish, shared across all furniture colours.
  finish(color, kind) {
    const roughness = kind === 'wood' ? 0.65 : 0.95;
    const base = this.standard(color, { roughness });
    if (this.lowQuality || this.theme.monochromeFurniture || typeof document === 'undefined') return base;
    const key = 'finish|' + kind + '|' + color;
    if (this.cache.has(key)) return this.cache.get(key);
    if (!this.finishes.has(kind)) {
      const tex = makeCanvasTexture(256, (ctx, size) => {
        const rand = seededRng(7153);
        const pixels = ctx.createImageData(size, size);
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const u = x * 2 * Math.PI / size, v = y * 2 * Math.PI / size;
            const grain = u * 32 + 2 * Math.sin(v + 3 * Math.sin(u)) + Math.sin(7 * u + v * 2);
            const value = kind === 'wood'
              ? 125 + 36 * Math.sin(grain) + 20 * Math.sin(3 * grain) + 18 * rand()
              : 110 + 34 * Math.sin(64 * u) * Math.cos(64 * v) + rand() * 62;
            const i = (y * size + x) * 4;
            pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value;
            pixels.data[i + 3] = 255;
          }
        }
        ctx.putImageData(pixels, 0, 0);
      });
      if (!tex) return base;
      tex.colorSpace = THREE.NoColorSpace;
      tex.repeat.set(kind === 'wood' ? 1 : 3, kind === 'wood' ? 1 : 3);
      this.textures.push(tex);
      this.finishes.set(kind, tex);
    }
    const m = base.clone();
    m.bumpMap = this.finishes.get(kind);
    m.bumpScale = kind === 'wood' ? 0.002 : 0.004;
    this.cache.set(key, m);
    return m;
  }

  floor(materialId = 'light_oak') {
    const key = `floor|${this.theme.id}|${materialId}`;
    if (this.cache.has(key)) return this.cache.get(key);

    if (this.theme.id === 'architectural') {
      const m = new THREE.MeshStandardMaterial({
        color: '#efede8',
        roughness: 0.88,
        metalness: 0,
      });
      this.cache.set(key, m);
      return m;
    }

    const custom = this.customMap.get(materialId);
    const def = custom || FLOOR_MATERIALS[materialId] || FLOOR_MATERIALS.light_oak;
    let map = null;
    if (def.pattern === 'planks') {
      map = makePlanksTexture(def.color);
    } else if (def.pattern === 'tiles') {
      map = makeTilesTexture(def.color, materialId === 'stone' ? 3 : 4);
    }
    if (map) this.textures.push(map);
    const m = new THREE.MeshStandardMaterial({
      color: map ? '#ffffff' : def.color,
      map,
      roughness: def.roughness ?? 0.78,
      metalness: def.metalness ?? 0,
    });
    this.cache.set(key, m);
    return m;
  }

  wall(materialId = 'warm_white') {
    const key = `wall|${this.theme.id}|${materialId}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const custom = this.customMap.get(materialId);
    const def = custom || WALL_MATERIALS[materialId] || null;
    const isAccentWall = Boolean(custom) || ['matte_black', 'charcoal', 'oak_slat'].includes(materialId);

    if (this.theme.id === 'architectural' && !isAccentWall) {
      const body = new THREE.MeshStandardMaterial({ color: this.theme.wallColor, roughness: 0.94 });
      const cap = new THREE.MeshStandardMaterial({ color: this.theme.wallCapColor, roughness: 0.88 });
      const mats = [body, body, cap, body, body, body];
      this.cache.set(key, mats);
      return mats;
    }

    const baseColor = def && materialId !== 'warm_white' ? def.color : this.theme.wallColor;
    const capColor = def?.capColor || this.theme.wallCapColor;
    const body = new THREE.MeshStandardMaterial({ color: baseColor, roughness: def?.roughness ?? 0.94 });
    const cap = new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.86 });
    const mats = [body, body, cap, body, body, body];
    this.cache.set(key, mats);
    return mats;
  }

  glass() {
    return this.standard(this.theme.glassColor, {
      roughness: 0.12,
      metalness: 0.05,
      opacity: this.theme.glassOpacity,
      emissive: this.theme.glassEmissive,
      emissiveIntensity: this.theme.glassEmissiveIntensity,
    });
  }

  frame() {
    return this.standard(this.theme.frameColor, { roughness: 0.62, metalness: 0.15 });
  }

  doorLeaf() {
    return this.standard(this.theme.doorLeafColor, { roughness: 0.82 });
  }

  contactShadowTexture() {
    if (this.shadowTex) return this.shadowTex;
    this.shadowTex = makeCanvasTexture(128, (ctx, size) => {
      const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.12, size / 2, size / 2, size * 0.48);
      grad.addColorStop(0, 'rgba(28,20,14,0.34)');
      grad.addColorStop(0.65, 'rgba(28,20,14,0.12)');
      grad.addColorStop(1, 'rgba(28,20,14,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    });
    if (this.shadowTex) this.textures.push(this.shadowTex);
    return this.shadowTex;
  }

  dispose() {
    const disposed = new Set();
    for (const val of this.cache.values()) {
      const list = Array.isArray(val) ? val : [val];
      for (const m of list) {
        if (m && !disposed.has(m)) {
          disposed.add(m);
          m.dispose?.();
        }
      }
    }
    for (const tex of this.textures) tex?.dispose?.();
    this.cache.clear();
    this.finishes.clear();
    this.textures.length = 0;
    this.shadowTex = null;
  }
}
