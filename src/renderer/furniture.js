/**
 * Parametric Scandinavian-minimalist 3D furniture library covering all 30+ catalog types
 * (Living room, Bedroom, Dining & Kitchen, Bathroom, Appliances & Other).
 *
 * Conventions:
 *  - Every piece stands on y = 0, centered on X/Z, with its front facing +Z.
 *  - Respects item.dimensions { width, depth, height }, item.color, item.subtype.
 *  - Clean geometry, soft bevels, matte neutral palette, grounded contact shadows.
 *  - No clutter, plants, books, or people by default (Section 10).
 */

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { getFurnitureSpec, resolveFurnitureType } from '../model/constants.js';

const PALETTE = {
  ivory: '#f4ede0',
  linen: '#efe7d8',
  oat: '#d6c3aa',
  oak: '#c4a27d',
  walnut: '#7f5d47',
  cocoa: '#5e4434',
  ink: '#313337',
  steel: '#b7bcc2',
  ceramic: '#f7f5f1',
  brass: '#c59e62',
};

function box(w, h, d, material, r = 0.015) {
  const cw = Math.max(0.008, w);
  const ch = Math.max(0.008, h);
  const cd = Math.max(0.008, d);
  const radius = Math.max(0, Math.min(r, Math.min(cw, ch, cd) / 2 - 0.001));
  const geo = radius > 0.003 ? new RoundedBoxGeometry(cw, ch, cd, 2, radius) : new THREE.BoxGeometry(cw, ch, cd);
  geo.translate(0, ch / 2, 0);
  return new THREE.Mesh(geo, material);
}

function cyl(rTop, rBottom, h, material, seg = 24) {
  const geo = new THREE.CylinderGeometry(Math.max(0.005, rTop), Math.max(0.005, rBottom), Math.max(0.008, h), seg);
  geo.translate(0, Math.max(0.008, h) / 2, 0);
  return new THREE.Mesh(geo, material);
}

function at(obj, x = 0, y = 0, z = 0) {
  obj.position.set(x, y, z);
  return obj;
}

function grp(...parts) {
  const g = new THREE.Group();
  for (const p of parts.flat()) if (p) g.add(p);
  return g;
}

function fourLegs(w, d, h, mat, inset = 0.06, r = 0.018) {
  const out = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      out.push(at(cyl(r, r * 0.85, h, mat, 10), sx * (w / 2 - inset), 0, sz * (d / 2 - inset)));
    }
  }
  return out;
}

function panelSeams(w, h, y, z, count, mat) {
  const out = [];
  for (let i = 1; i < count; i++) {
    out.push(at(box(0.007, h, 0.008, mat, 0), -w / 2 + (w / count) * i, y, z));
  }
  return out;
}

function contactShadow(w, d, mats) {
  const tex = mats.contactShadowTexture();
  if (!tex) return null;
  const geo = new THREE.PlaneGeometry(w * 1.28, d * 1.28);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: mats.theme.id === 'night' ? 0.52 : 0.34,
    depthWrite: false,
  });
  const m = new THREE.Mesh(geo, mat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.006;
  m.userData.isContactShadow = true;
  return m;
}

// Keep the seams pinned while the centre of each cushion rises gently.
function padded(w, h, d, material, lowQuality) {
  const mesh = box(w, h, d, material, Math.min(.085, h * .46));
  if (lowQuality || w < .1 || d < .1) return mesh;
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = 2 * pos.getX(i) / w, v = 2 * pos.getZ(i) / d;
    const y = pos.getY(i) / h;
    const bulge = (1 - u * u) * (1 - v * v);
    pos.setY(i, h * y + h * .17 * bulge * y);
  }
  // Retain the smooth bevel normals of the non-indexed rounded box.
  geo.computeBoundingSphere();
  return mesh;
}

function buildSofa({ width: w, depth: d, height: h }, item, mats) {
  const fab = mats.finish(item.color || PALETTE.linen, 'fabric');
  const base = mats.standard(PALETTE.cocoa, { roughness: 0.8 });
  const armW = Math.min(0.22, w * 0.14);
  const backD = Math.min(0.26, d * 0.3);
  const seatH = Math.min(0.42, h * 0.52);

  const g = grp(
    at(box(w - 0.16, 0.09, d - 0.16, base, 0.03), 0, 0, 0),
    at(box(w, seatH - 0.12, d, fab, 0.08), 0, 0.08, 0),
    at(box(w, h - 0.16, backD, fab, 0.09), 0, 0.16, -d / 2 + backD / 2),
    at(box(armW, h * 0.68, d, fab, 0.08), -w / 2 + armW / 2, 0.14, 0),
    at(box(armW, h * 0.68, d, fab, 0.08), w / 2 - armW / 2, 0.14, 0),
  );

  const innerW = Math.max(0.4, w - armW * 2);
  const cushions = w > 2.4 ? 3 : w > 1.35 ? 2 : 1;
  const cw = innerW / cushions;
  for (let i = 0; i < cushions; i++) {
    const cx = -innerW / 2 + cw * (i + 0.5);
    g.add(at(padded(cw - 0.015, 0.16, d - backD - 0.04, fab, mats.lowQuality), cx, seatH - 0.14, backD / 2));
    const backCush = at(box(cw - 0.02, h - seatH + 0.04, 0.18, fab, 0.075), cx, seatH - 0.02, -d / 2 + backD + 0.05);
    backCush.rotation.x = -0.16;
    g.add(backCush);
  }

  // L-shaped chaise extension when subtype is l_shaped or sectional
  if (item.subtype === 'l_shaped' || item.subtype === 'sectional') {
    const chaiseW = Math.min(0.95, w * 0.36);
    const chaiseD = Math.min(0.85, d * 0.85);
    g.add(
      at(box(chaiseW, 0.09, chaiseD, base, 0.03), w / 2 - chaiseW / 2, 0, d / 2 + chaiseD / 2 - 0.08),
      at(box(chaiseW, seatH - 0.06, chaiseD, fab, 0.08), w / 2 - chaiseW / 2, 0.08, d / 2 + chaiseD / 2 - 0.08),
    );
  }
  return g;
}

function buildBed({ width: w, depth: d, height: h }, item, mats, isSingle = false) {
  const frame = mats.standard(PALETTE.oak, { roughness: 0.78 });
  const base = mats.standard(PALETTE.cocoa, { roughness: 0.82 });
  const headboard = mats.standard(PALETTE.oat, { roughness: 0.92 });
  const sheet = mats.finish(PALETTE.ivory, 'fabric');
  const duvet = mats.finish(item.color || PALETTE.oat, 'fabric');
  const pillowMat = mats.finish('#fbf7f0', 'fabric');

  const g = grp(
    at(box(w - 0.08, 0.12, d - 0.14, base, 0.02), 0, 0, 0),
    at(box(w + 0.08, 0.18, d + 0.04, frame, 0.04), 0, 0.10, 0),
    at(box(w + 0.10, h, 0.12, headboard, 0.05), 0, 0, -d / 2 + 0.04),
    at(box(w, 0.22, d - 0.10, sheet, 0.08), 0, 0.24, 0.04),
    at(box(w + 0.04, 0.18, d * 0.64, duvet, 0.09), 0, 0.34, d * 0.16),
  );

  if (!mats.lowQuality) {
    const fold = at(box(w + .045, .075, d * .13, sheet, .035), 0, .485, -d * .12);
    fold.rotation.x = -.04;
    g.add(fold);
  }
  const pillowCount = isSingle || w < 1.35 ? 1 : 2;
  const pw = pillowCount === 1 ? Math.min(0.62, w * 0.65) : w * 0.42;
  for (let i = 0; i < pillowCount; i++) {
    const px = pillowCount === 1 ? 0 : (i === 0 ? -w * 0.23 : w * 0.23);
    const p = at(padded(pw, 0.16, 0.40, pillowMat, mats.lowQuality), px, 0.44, -d / 2 + 0.34);
    p.rotation.x = 0.16;
    g.add(p);
  }
  return g;
}

function buildChair({ width: w, depth: d, height: h }, item, mats) {
  const wood = mats.finish(item.color || PALETTE.oak, 'wood');
  const seatH = h * 0.53;
  const back = at(box(w * 0.92, h - seatH, 0.045, wood, 0.02), 0, seatH, -d / 2 + 0.04);
  back.rotation.x = -0.1;
  return grp(
    ...fourLegs(w * 0.9, d * 0.9, seatH, wood, 0.04, 0.015),
    at(box(w * 0.95, 0.045, d * 0.92, wood, 0.02), 0, seatH - 0.02, 0),
    back,
  );
}

const BUILDERS = {
  sofa: (dims, item, mats) => buildSofa(dims, item, mats),
  armchair: (dims, item, mats) => buildSofa(dims, item, mats),

  coffee_table: ({ width: w, depth: d, height: h }, item, mats) => {
    const topMat = mats.standard(item.color || PALETTE.oak, { roughness: 0.72 });
    const legMat = mats.standard(PALETTE.walnut, { roughness: 0.76 });
    if (item.subtype === 'round' || Math.abs(w - d) < 0.12) {
      const r = Math.min(w, d) / 2;
      return grp(
        at(cyl(r * 0.34, r * 0.42, h - 0.05, legMat, 28), 0, 0, 0),
        at(cyl(r, r, 0.05, topMat, 32), 0, h - 0.05, 0),
      );
    }
    return grp(
      ...fourLegs(w, d, h - 0.045, legMat, 0.07, 0.018),
      at(box(w, 0.045, d, topMat, 0.018), 0, h - 0.045, 0),
      at(box(w - 0.14, 0.02, d - 0.14, legMat, 0.008), 0, h * 0.35, 0),
    );
  },

  tv: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(PALETTE.ink, { roughness: 0.45 });
    const screen = mats.standard('#1a1d24', {
      roughness: 0.22,
      emissive: mats.theme.id === 'night' ? '#2c4166' : null,
      emissiveIntensity: 0.25,
    });
    const g = grp(
      at(box(w, h, Math.max(0.035, d), body, 0.01), 0, 0.04, 0),
      at(box(w - 0.04, h - 0.04, 0.01, screen, 0), 0, 0.06, Math.max(0.035, d) / 2 + 0.002),
    );
    if (item.subtype !== 'wall_mounted') {
      g.add(
        at(box(w * 0.36, 0.02, 0.22, body, 0.008), 0, 0, 0),
        at(box(0.06, 0.06, 0.04, body, 0.008), 0, 0.01, -0.02),
      );
    }
    return g;
  },

  tv_stand: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || PALETTE.oak, { roughness: 0.76 });
    const top = mats.standard(PALETTE.ivory, { roughness: 0.72 });
    const leg = mats.standard(PALETTE.cocoa, { roughness: 0.78 });
    const legH = item.subtype === 'floating' ? 0.12 : 0.10;
    const doors = Math.max(2, Math.round(w / 0.55));
    return grp(
      ...(item.subtype === 'floating' ? [] : fourLegs(w, d, legH, leg, 0.08, 0.016)),
      at(box(w, h - legH - 0.03, d, body, 0.015), 0, legH, 0),
      at(box(w + 0.02, 0.03, d + 0.02, top, 0.01), 0, h - 0.03, 0),
      ...panelSeams(w, h - legH - 0.08, legH + 0.02, d / 2 + 0.002, doors, leg),
    );
  },

  sideboard: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || PALETTE.oak, { roughness: 0.76 });
    const top = mats.standard(PALETTE.ivory, { roughness: 0.7 });
    const leg = mats.standard(PALETTE.cocoa, { roughness: 0.8 });
    const doors = Math.max(2, Math.round(w / 0.45));
    return grp(
      ...fourLegs(w, d, 0.14, leg, 0.07, 0.016),
      at(box(w, h - 0.18, d, body, 0.015), 0, 0.14, 0),
      at(box(w + 0.02, 0.04, d + 0.02, top, 0.01), 0, h - 0.04, 0),
      ...panelSeams(w, h - 0.24, 0.17, d / 2 + 0.002, doors, leg),
    );
  },

  rug: ({ width: w, depth: d, height: h }, item, mats) => {
    const m = mats.finish(item.color || '#dfd6c8', 'fabric');
    if (item.subtype === 'round') {
      return grp(at(cyl(Math.min(w, d) / 2, Math.min(w, d) / 2, Math.max(0.012, h), m, 36), 0, 0, 0));
    }
    return grp(at(box(w, Math.max(0.012, h), d, m, 0.006), 0, 0, 0));
  },

  floor_lamp: ({ width: w, height: h }, item, mats) => {
    const metal = mats.standard(PALETTE.brass, { roughness: 0.45, metalness: 0.4 });
    const shade = mats.standard(item.color || PALETTE.ivory, {
      roughness: 0.88,
      emissive: mats.theme.id === 'night' ? '#ffe0b3' : null,
      emissiveIntensity: 0.35,
    });
    const r = Math.min(0.24, w / 2);
    return grp(
      at(cyl(r * 0.75, r * 0.85, 0.025, metal, 24), 0, 0, 0),
      at(cyl(0.014, 0.016, h - 0.34, metal, 12), 0, 0.02, 0),
      at(cyl(r * 0.72, r, 0.34, shade, 24), 0, h - 0.34, 0),
    );
  },

  bookshelf: ({ width: w, depth: d, height: h }, item, mats) => {
    const wood = mats.finish(item.color || PALETTE.oak, 'wood');
    const g = grp(
      at(box(w, h, 0.025, wood, 0.004), 0, 0, -d / 2 + 0.015),
      at(box(0.032, h, d, wood, 0.006), -w / 2 + 0.016, 0, 0),
      at(box(0.032, h, d, wood, 0.006), w / 2 - 0.016, 0, 0),
    );
    const shelves = Math.max(3, Math.round(h / 0.38));
    for (let i = 0; i <= shelves; i++) {
      g.add(at(box(w, 0.03, d, wood, 0.005), 0, (h - 0.03) * (i / shelves), 0));
    }
    return g;
  },

  double_bed: (dims, item, mats) => buildBed(dims, item, mats, false),
  single_bed: (dims, item, mats) => buildBed(dims, item, mats, true),

  nightstand: ({ width: w, depth: d, height: h }, item, mats) => {
    const wood = mats.finish(item.color || PALETTE.oak, 'wood');
    const base = mats.standard(PALETTE.cocoa, { roughness: 0.8 });
    if (item.subtype === 'round') {
      const r = Math.min(w, d) / 2;
      return grp(at(cyl(r * 0.78, r * 0.78, h - 0.04, base, 24), 0, 0, 0), at(cyl(r, r, 0.04, wood, 24), 0, h - 0.04, 0));
    }
    return grp(
      ...fourLegs(w, d, 0.08, base, 0.05, 0.014),
      at(box(w, h - 0.08, d, wood, 0.015), 0, 0.08, 0),
      at(box(w - 0.04, 0.007, 0.008, base, 0), 0, h * 0.55, d / 2 + 0.002),
    );
  },

  wardrobe: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || '#eee9e0', { roughness: 0.84 });
    const seam = mats.standard('#c9c2b6', { roughness: 0.85 });
    const doors = Math.max(2, Math.round(w / 0.55));
    return grp(
      at(box(w, h, d, body, 0.015), 0, 0, 0),
      ...panelSeams(w, h - 0.06, 0.03, d / 2 + 0.002, doors, seam),
    );
  },

  desk: ({ width: w, depth: d, height: h }, item, mats) => {
    const top = mats.standard(item.color || PALETTE.oak, { roughness: 0.75 });
    const leg = mats.standard(PALETTE.ink, { roughness: 0.65 });
    return grp(
      at(box(w, 0.045, d, top, 0.014), 0, h - 0.045, 0),
      at(box(0.36, h - 0.045, d - 0.08, top, 0.012), -w / 2 + 0.22, 0, 0),
      at(box(0.04, h - 0.045, d - 0.1, leg, 0.008), w / 2 - 0.08, 0, 0),
    );
  },

  chair: (dims, item, mats) => buildChair(dims, item, mats),
  dining_chair: (dims, item, mats) => buildChair(dims, item, mats),

  dresser: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || '#ede8df', { roughness: 0.82 });
    const seam = mats.standard('#c6bfb3', { roughness: 0.85 });
    const g = grp(
      ...fourLegs(w, d, 0.09, mats.standard(PALETTE.oak, { roughness: 0.78 }), 0.06, 0.016),
      at(box(w, h - 0.09, d, body, 0.015), 0, 0.09, 0),
    );
    for (let i = 1; i < 3; i++) {
      g.add(at(box(w - 0.06, 0.008, 0.008, seam, 0), 0, 0.09 + ((h - 0.09) / 3) * i, d / 2 + 0.002));
    }
    return g;
  },

  dining_table: ({ width: w, depth: d, height: h }, item, mats) => {
    const top = mats.standard(item.color || PALETTE.oak, { roughness: 0.72 });
    const leg = mats.standard(PALETTE.walnut, { roughness: 0.76 });
    if (item.subtype === 'round') {
      const r = Math.min(w, d) / 2;
      return grp(
        at(cyl(r * 0.2, r * 0.32, h - 0.045, leg, 24), 0, 0, 0),
        at(cyl(r, r, 0.045, top, 32), 0, h - 0.045, 0),
      );
    }
    return grp(
      at(box(w, 0.045, d, top, 0.018), 0, h - 0.045, 0),
      ...fourLegs(w, d, h - 0.045, leg, 0.09, 0.024),
    );
  },

  dining_set: ({ width: w, depth: d, height: h }, item, mats) => {
    const tableD = Math.min(1.0, d * 0.56);
    const table = BUILDERS.dining_table({ width: w, depth: tableD, height: Math.min(0.76, h) }, item, mats);
    const g = grp(table);
    const chairs = item.subtype === '6_seat' || w >= 1.75 ? 6 : 4;
    const perSide = Math.ceil(chairs / 2);
    for (let i = 0; i < chairs; i++) {
      const side = i < perSide ? 1 : -1;
      const k = i < perSide ? i : i - perSide;
      const n = i < perSide ? perSide : chairs - perSide;
      const c = buildChair({ width: 0.44, depth: 0.44, height: 0.80 }, { color: PALETTE.oak }, mats);
      c.position.set(-w / 2 + (w / n) * (k + 0.5), 0, side * (tableD / 2 + 0.16));
      c.rotation.y = side > 0 ? Math.PI : 0;
      g.add(c);
    }
    return g;
  },

  kitchen_cabinet: ({ width: w, depth: d, height: h }, item, mats) => {
    const front = mats.standard(item.color || '#eae5dc', { roughness: 0.78 });
    const top = mats.standard('#f4f0e8', { roughness: 0.48 });
    const plinth = mats.standard(PALETTE.cocoa, { roughness: 0.85 });
    const seam = mats.standard('#c8c1b6', { roughness: 0.85 });
    const n = Math.max(2, Math.round(w / 0.6));
    const g = grp(
      at(box(w - 0.06, 0.10, d - 0.08, plinth, 0.005), 0, 0, -0.02),
      at(box(w, h - 0.14, d, front, 0.01), 0, 0.10, 0),
      at(box(w + 0.02, 0.04, d + 0.03, top, 0.008), 0, h - 0.04, 0.005),
      ...panelSeams(w, h - 0.18, 0.12, d / 2 + 0.002, n, seam),
    );
    if (item.subtype === 'with_upper') {
      g.add(
        at(box(w, 0.72, 0.34, front, 0.01), 0, 1.48, -d / 2 + 0.17),
        ...panelSeams(w, 0.68, 1.50, -d / 2 + 0.342, n, seam),
      );
    }
    return g;
  },

  fridge: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || '#dcdbd7', { roughness: 0.42, metalness: 0.25 });
    const seam = mats.standard('#9a9ca0', { roughness: 0.5 });
    const g = grp(at(box(w, h, d, body, 0.024), 0, 0, 0));
    if (item.subtype === 'double_door' || w >= 0.82) {
      g.add(at(box(0.008, h - 0.06, 0.008, seam, 0), 0, 0.03, d / 2 + 0.002));
    } else {
      g.add(at(box(w - 0.04, 0.008, 0.008, seam, 0), 0, h * 0.62, d / 2 + 0.002));
    }
    return g;
  },

  dishwasher: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || '#e3e0da', { roughness: 0.48, metalness: 0.15 });
    const trim = mats.standard('#a8a6a0', { roughness: 0.5 });
    return grp(
      at(box(w, h, d, body, 0.012), 0, 0, 0),
      at(box(w - 0.06, 0.08, 0.012, trim, 0.004), 0, h - 0.12, d / 2 + 0.002),
    );
  },

  stove: ({ width: w, depth: d, height: h }, item, mats) => {
    const cab = mats.standard('#eae5dc', { roughness: 0.78 });
    const top = mats.standard(PALETTE.ink, { roughness: 0.3 });
    const ring = mats.standard('#5e6168', { roughness: 0.4 });
    return grp(
      at(box(w, h - 0.03, d, cab, 0.01), 0, 0, 0),
      at(box(w - 0.04, 0.028, d - 0.06, top, 0.006), 0, h - 0.028, 0),
      at(cyl(0.11, 0.11, 0.008, ring, 20), -w * 0.22, h, -0.05),
      at(cyl(0.11, 0.11, 0.008, ring, 20), w * 0.22, h, 0.05),
    );
  },

  sink: ({ width: w, depth: d, height: h }, item, mats) => {
    const cab = mats.standard('#eae5dc', { roughness: 0.78 });
    const basin = mats.standard(PALETTE.steel, { roughness: 0.35, metalness: 0.45 });
    const faucet = mats.standard('#8b8e94', { roughness: 0.3, metalness: 0.6 });
    return grp(
      at(box(w, h - 0.03, d, cab, 0.01), 0, 0, 0),
      at(box(w + 0.02, 0.03, d + 0.02, mats.standard('#f4f0e8', { roughness: 0.5 }), 0.006), 0, h - 0.03, 0),
      at(box(w * 0.72, 0.02, d * 0.62, basin, 0.006), 0, h - 0.01, 0.03),
      at(cyl(0.015, 0.018, 0.24, faucet, 12), 0, h, -d * 0.32),
      at(box(0.028, 0.028, 0.16, faucet, 0.008), 0, h + 0.22, -d * 0.24),
    );
  },

  toilet: ({ width: w, depth: d, height: h }, item, mats) => {
    const cer = mats.standard(item.color || PALETTE.ceramic, { roughness: 0.35 });
    const bowl = at(cyl(w * 0.46, w * 0.34, h * 0.52, cer, 24), 0, 0, d * 0.14);
    bowl.scale.z = 1.2;
    const lid = at(cyl(w * 0.48, w * 0.48, 0.03, cer, 24), 0, h * 0.52, d * 0.14);
    lid.scale.z = 1.2;
    return grp(
      at(box(w * 0.94, h, d * 0.28, cer, 0.03), 0, 0, -d * 0.34),
      bowl,
      lid,
    );
  },

  vanity: ({ width: w, depth: d, height: h }, item, mats) => {
    const wood = mats.standard(item.color || PALETTE.oak, { roughness: 0.76 });
    const top = mats.standard(PALETTE.ceramic, { roughness: 0.38 });
    const brass = mats.standard(PALETTE.brass, { roughness: 0.35, metalness: 0.5 });
    const mirror = at(cyl(Math.min(0.38, w * 0.36), Math.min(0.38, w * 0.36), 0.02, mats.standard('#c6d5d6', { roughness: 0.15, metalness: 0.5 }), 28), 0, h + 0.65, -d / 2 + 0.02);
    mirror.rotation.x = Math.PI / 2;
    return grp(
      at(box(w, h * 0.55, d, wood, 0.014), 0, h * 0.40, 0),
      at(box(w + 0.03, 0.04, d + 0.03, top, 0.01), 0, h - 0.04, 0),
      at(cyl(0.18, 0.14, 0.08, top, 24), 0, h, 0.02),
      at(cyl(0.014, 0.014, 0.20, brass, 12), 0, h, -d * 0.32),
      mirror,
    );
  },

  shower: ({ width: w, depth: d, height: h }, item, mats) => {
    const tray = mats.standard('#e5e1d8', { roughness: 0.65 });
    const glass = mats.glass();
    const frame = mats.frame();
    const brass = mats.standard(PALETTE.brass, { roughness: 0.35, metalness: 0.55 });
    return grp(
      at(box(w, 0.055, d, tray, 0.012), 0, 0, 0),
      at(box(0.016, h - 0.06, d, glass, 0), -w / 2 + 0.01, 0.055, 0),
      at(box(w, h - 0.06, 0.016, glass, 0), 0, 0.055, d / 2 - 0.01),
      at(box(0.024, 0.024, d, frame, 0), -w / 2 + 0.01, h - 0.01, 0),
      at(box(w, 0.024, 0.024, frame, 0), 0, h - 0.01, d / 2 - 0.01),
      at(cyl(0.014, 0.014, h * 0.62, brass, 12), 0, h * 0.35, -d / 2 + 0.08),
      at(cyl(0.12, 0.12, 0.025, brass, 20), 0, h * 0.96, -d / 2 + 0.28),
    );
  },

  bathtub: ({ width: w, depth: d, height: h }, item, mats) => {
    const cer = mats.standard(item.color || PALETTE.ceramic, { roughness: 0.32 });
    const basin = mats.standard('#dce8ea', { roughness: 0.18 });
    return grp(
      at(box(w, h, d, cer, 0.10), 0, 0, 0),
      at(box(w - 0.18, 0.02, d - 0.18, basin, 0.04), 0, h - 0.015, 0),
    );
  },

  washing_machine: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || '#f1efea', { roughness: 0.55 });
    const drum = mats.standard('#4a4e56', { roughness: 0.3, metalness: 0.25 });
    const door = at(cyl(Math.min(w, h) * 0.28, Math.min(w, h) * 0.28, 0.04, drum, 24), 0, h * 0.48, d / 2 + 0.005);
    door.rotation.x = Math.PI / 2;
    return grp(at(box(w, h, d, body, 0.02), 0, 0, 0), door);
  },

  dryer: (dims, item, mats) => BUILDERS.washing_machine(dims, { ...item, color: item.color || '#eae7e0' }, mats),

  air_conditioner: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || '#f5f3ef', { roughness: 0.55 });
    const vent = mats.standard('#62656c', { roughness: 0.6 });
    if (item.subtype === 'floor_standing') {
      return grp(
        at(box(Math.min(0.45, w), Math.max(1.65, h), Math.min(0.42, d), body, 0.06), 0, 0, 0),
        at(box(Math.min(0.32, w * 0.7), 0.36, 0.015, vent, 0.01), 0, 1.15, Math.min(0.42, d) / 2 + 0.003),
      );
    }
    return grp(
      at(box(w, h, d, body, 0.04), 0, 0, 0),
      at(box(w - 0.10, 0.03, 0.012, vent, 0.004), 0, 0.05, d / 2 + 0.002),
    );
  },

  robot_vacuum: ({ width: w, depth: d, height: h }, item, mats) => {
    const body = mats.standard(item.color || '#f0eee9', { roughness: 0.5 });
    const dark = mats.standard(PALETTE.ink, { roughness: 0.4 });
    return grp(
      at(box(w * 0.9, h, d * 0.42, body, 0.03), 0, 0, -d * 0.26),
      at(cyl(w * 0.42, w * 0.42, 0.09, body, 24), 0, 0, d * 0.14),
      at(cyl(0.05, 0.05, 0.02, dark, 16), 0, 0.09, d * 0.14),
    );
  },

  curtain: ({ width: w, depth: d, height: h }, item, mats) => {
    const rod = mats.standard(PALETTE.walnut, { roughness: 0.6 });
    const fabricA = mats.standard(item.color || '#ebe3d5', { roughness: 0.95 });
    const fabricB = mats.standard('#ddd3c2', { roughness: 0.95 });
    const g = grp(at(box(w + 0.24, 0.03, 0.035, rod, 0.008), 0, h - 0.03, 0));
    const folds = 5;
    for (const side of [-1, 1]) {
      for (let i = 0; i < folds; i++) {
        const px = side * (w / 2 - i * 0.055);
        g.add(at(cyl(0.038, 0.046, h - 0.08, i % 2 ? fabricA : fabricB, 14), px, 0.04, (i % 2) * 0.022));
      }
    }
    return g;
  },

  storage_cabinet: ({ width: w, depth: d, height: h }, item, mats) => {
    const color = item.color || '#ede8df';
    const thin = Math.min(h, d) <= .10 || item.subtype === 'panel';
    const body = thin || item.material === 'wood' ? mats.finish(color, 'wood') : mats.standard(color, { roughness: .72 });
    if (thin) return grp(box(w, h, d, body, .005));
    const doors = Math.min(16, Math.max(1, Math.round(w / .51)));
    const seamColor = new THREE.Color(color).multiplyScalar(.38).getHexString();
    const recess = mats.standard('#' + seamColor, { roughness: .88 });
    if (mats.lowQuality || doors === 1) {
      return grp(box(w, h, d, body, .008), ...panelSeams(w, h - .035, .015, d / 2, doors, recess));
    }
    const g = grp(at(box(w, h, d - .023, recess, .005), 0, 0, -.0115));
    for (let i = 0; i < doors; i++) {
      g.add(at(box(w / doors - .006, h - .008, .023, body, .004),
        w * ((i + .5) / doors - .5), .004, d / 2 - .0115));
    }
    return g;
  },

  stairs: ({ width: w, depth: d, height: h }, item, mats) => {
    const steps = Math.max(4, Math.round(h / 0.18));
    const rise = h / steps;
    const run = d / steps;
    const body = mats.standard('#ded8ce', { roughness: 0.9 });
    const tread = mats.standard(PALETTE.oak, { roughness: 0.74 });
    const g = new THREE.Group();
    for (let i = 0; i < steps; i++) {
      const z = d / 2 - run * (i + 0.5);
      g.add(
        at(box(w, rise * (i + 1) - 0.025, run, body, 0.002), 0, 0, z),
        at(box(w + 0.02, 0.028, run + 0.02, tread, 0.006), 0, rise * (i + 1) - 0.028, z),
      );
    }
    return g;
  },
};

export function buildFurnitureItem(item, mats) {
  const canonical = resolveFurnitureType(item.type) || item.type;
  const spec = getFurnitureSpec(canonical);
  const dims = {
    width: item.dimensions?.width ?? spec?.dimensions.width ?? 0.8,
    depth: item.dimensions?.depth ?? spec?.dimensions.depth ?? 0.6,
    height: item.dimensions?.height ?? spec?.dimensions.height ?? 0.75,
  };
  const make = BUILDERS[canonical];
  const meshGroup = make
    ? make(dims, item, mats)
    : grp(at(box(dims.width, dims.height, dims.depth, mats.standard(item.color || PALETTE.oat, { roughness: 0.88 }), 0.02), 0, 0, 0));

  const isFlat = Boolean(spec?.flat);
  meshGroup.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = !isFlat && !child.material.transparent;
    child.receiveShadow = true;
    child.userData = { kind: 'furniture', id: item.id, furnitureId: item.id, roomId: item.roomId, type: canonical };
  });

  const root = new THREE.Group();
  root.add(meshGroup);
  if (!isFlat && (item.elevation ?? 0) < 0.08) {
    const shade = contactShadow(dims.width, dims.depth, mats);
    if (shade) root.add(shade);
  }
  root.position.set(item.position[0], item.elevation ?? 0, item.position[1]);
  root.rotation.y = THREE.MathUtils.degToRad(item.rotation ?? 0);
  root.userData = { kind: 'furniture', id: item.id, furnitureId: item.id, roomId: item.roomId, type: canonical, dimensions: dims };
  return root;
}

export function buildFloorFurniture(items, mats) {
  const root = new THREE.Group();
  const byId = new Map();
  for (const item of items || []) {
    if (!Array.isArray(item.position)) continue;
    const node = buildFurnitureItem(item, mats);
    root.add(node);
    byId.set(item.id, node);
  }
  return { group: root, byId };
}
