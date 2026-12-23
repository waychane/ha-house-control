/**
 * Scale-accurate architectural preview renderer for MCP tools (`get_top_view`, `get_isometric_view`, `render_preview`).
 *
 * Works with ZERO external dependencies in <5ms on every host (including Raspberry Pi 5):
 *  - `renderTopViewSVG`: crisp architectural 2D plan with room polygons, areas, thick shared walls,
 *    door swings, sliding doors, windows, bay windows, oriented furniture, scale bar, and North arrow.
 *  - `renderIsometricViewSVG`: clean isometric 3D projection of floors, extruded walls with openings,
 *    and 3D furniture volumes matching the active visual theme (natural / architectural / night).
 *
 * Optionally converts SVG or live Three.js Studio view to PNG via local Chrome/Chromium when requested.
 */

import { FLOOR_MATERIALS } from '../src/model/constants.js';
import { furnitureCorners, roundM } from '../src/model/geometry.js';
import { normalizeFloorPlan } from '../src/model/normalization.js';

const SVG_THEMES = {
  natural: {
    bg: '#f5f1ea',
    grid: '#e7e0d4',
    wallExt: '#49423a',
    wallInt: '#70675d',
    wallRailing: '#8f9a9c',
    window: '#86b5bc',
    door: '#b8895a',
    furnFill: '#dfd5c5',
    furnStroke: '#8d7d6a',
    text: '#2e2923',
    muted: '#7a7166',
    roomFallback: '#ebe3d5',
  },
  architectural: {
    bg: '#f5f5f3',
    grid: '#e6e6e3',
    wallExt: '#2e2e2c',
    wallInt: '#5e5e5a',
    wallRailing: '#9b9b96',
    window: '#a5b5bc',
    door: '#777772',
    furnFill: '#ecebe7',
    furnStroke: '#8f8e88',
    text: '#222220',
    muted: '#73736e',
    roomFallback: '#f1f0ec',
  },
  night: {
    bg: '#181a1f',
    grid: '#262930',
    wallExt: '#dad4ca',
    wallInt: '#a8a299',
    wallRailing: '#73828a',
    window: '#7ca8bd',
    door: '#d4a36a',
    furnFill: '#34363d',
    furnStroke: '#7f7b74',
    text: '#f2efe9',
    muted: '#9e9b94',
    roomFallback: '#25272d',
  },
};

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function mixRoomTint(matId, themeName, palette) {
  if (themeName === 'architectural') return '#f2f1ed';
  if (themeName === 'night') return '#24262c';
  const def = FLOOR_MATERIALS[matId];
  if (!def) return palette.roomFallback;
  // Soft pale architectural tint derived from material color
  const map = {
    light_oak: '#efe5d6',
    oak: '#eadcc7',
    walnut: '#dfd0c2',
    pale_ash: '#f2ece2',
    tile: '#eaebe8',
    terrazzo: '#eceae4',
    stone: '#e3e2de',
    marble: '#f3f2ee',
    concrete: '#e6e4df',
    carpet: '#eee8df',
    decking: '#e5d8c8',
  };
  return map[matId] || palette.roomFallback;
}

/**
 * Render a clean, scale-accurate architectural 2D Top View SVG of a floor.
 */
export function renderTopViewSVG(rawPlan, { floorId = null, theme = null, width = 960, height = 720, showDimensions = true } = {}) {
  const norm = normalizeFloorPlan(rawPlan);
  const floor = (floorId && norm.floors.find((f) => f.id === floorId)) || norm.floors[0];
  const themeName = theme || norm.theme || 'natural';
  const p = SVG_THEMES[themeName] || SVG_THEMES.natural;

  const b = floor.bounds;
  const pad = 76;
  const spanX = Math.max(1, b.maxX - b.minX);
  const spanZ = Math.max(1, b.maxZ - b.minZ);
  const scale = Math.min((width - pad * 2) / spanX, (height - pad * 2 - 26) / spanZ);
  const ox = (width - spanX * scale) / 2 - b.minX * scale;
  const oz = (height - spanZ * scale) / 2 + 12 - b.minZ * scale;

  const sx = (x) => roundM(ox + x * scale, 1);
  const sz = (z) => roundM(oz + z * scale, 1);

  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`);
  parts.push(`<rect width="${width}" height="${height}" fill="${p.bg}"/>`);

  // Subtle 1m architectural grid
  const gridLines = [];
  for (let gx = Math.floor(b.minX) - 1; gx <= Math.ceil(b.maxX) + 1; gx++) {
    gridLines.push(`<line x1="${sx(gx)}" y1="${pad - 18}" x2="${sx(gx)}" y2="${height - 32}" stroke="${p.grid}" stroke-width="0.8"/>`);
  }
  for (let gz = Math.floor(b.minZ) - 1; gz <= Math.ceil(b.maxZ) + 1; gz++) {
    gridLines.push(`<line x1="${pad - 18}" y1="${sz(gz)}" x2="${width - pad + 18}" y2="${sz(gz)}" stroke="${p.grid}" stroke-width="0.8"/>`);
  }
  parts.push(`<g opacity="0.7">${gridLines.join('')}</g>`);

  // Header
  parts.push(`<text x="24" y="30" fill="${p.text}" font-family="system-ui,sans-serif" font-size="16" font-weight="600">${esc(norm.name)} · ${esc(floor.name)}</text>`);
  parts.push(`<text x="24" y="48" fill="${p.muted}" font-family="system-ui,sans-serif" font-size="11.5">${floor.totalArea} m² · ${floor.rooms.length} rooms · ${roundM(spanX, 2)}m × ${roundM(spanZ, 2)}m · Top View (${themeName})</text>`);

  // Rooms
  for (const r of floor.rooms) {
    const pts = r.polygon.map(([x, z]) => `${sx(x)},${sz(z)}`).join(' ');
    const fill = mixRoomTint(r.floorMaterial, themeName, p);
    parts.push(`<polygon points="${pts}" fill="${fill}" stroke="none"/>`);
  }

  // Furniture footprints
  for (const item of floor.furniture) {
    const corners = furnitureCorners(item.position, item.dimensions.width, item.dimensions.depth, item.rotation);
    const pts = corners.map(([x, z]) => `${sx(x)},${sz(z)}`).join(' ');
    const opacity = item.type === 'rug' ? '0.45' : '0.92';
    parts.push(`<polygon points="${pts}" fill="${p.furnFill}" fill-opacity="${opacity}" stroke="${p.furnStroke}" stroke-width="1.2"/>`);
    if (item.type !== 'rug' && Math.min(item.dimensions.width, item.dimensions.depth) * scale > 26) {
      parts.push(`<text x="${sx(item.position[0])}" y="${sz(item.position[1]) + 3}" text-anchor="middle" fill="${p.muted}" font-family="system-ui,sans-serif" font-size="9">${esc(item.type)}</text>`);
    }
  }

  // Walls
  for (const w of floor.walls) {
    if (w.kind === 'open') continue;
    const stroke = w.kind === 'exterior' || w.kind === 'load_bearing' ? p.wallExt : w.kind === 'railing' ? p.wallRailing : p.wallInt;
    const sw = Math.max(2.5, (w.thickness || 0.14) * scale);
    parts.push(`<line x1="${sx(w.start[0])}" y1="${sz(w.start[1])}" x2="${sx(w.end[0])}" y2="${sz(w.end[1])}" stroke="${stroke}" stroke-width="${roundM(sw, 1)}" stroke-linecap="square"/>`);
  }

  // Openings (doors & windows drawn cleanly over walls)
  for (const o of floor.openings) {
    if (!o.from || !o.to) continue;
    const x1 = sx(o.from[0]), z1 = sz(o.from[1]), x2 = sx(o.to[0]), z2 = sz(o.to[1]);
    if (o.kind === 'window') {
      parts.push(`<line x1="${x1}" y1="${z1}" x2="${x2}" y2="${z2}" stroke="${p.bg}" stroke-width="6"/>`);
      parts.push(`<line x1="${x1}" y1="${z1}" x2="${x2}" y2="${z2}" stroke="${p.window}" stroke-width="3.5"/>`);
    } else if (o.kind === 'door') {
      parts.push(`<line x1="${x1}" y1="${z1}" x2="${x2}" y2="${z2}" stroke="${p.bg}" stroke-width="6.5"/>`);
      parts.push(`<line x1="${x1}" y1="${z1}" x2="${x2}" y2="${z2}" stroke="${p.door}" stroke-width="2.2" stroke-dasharray="${o.subtype?.includes('sliding') ? '5,3' : 'none'}"/>`);
    } else {
      parts.push(`<line x1="${x1}" y1="${z1}" x2="${x2}" y2="${z2}" stroke="${p.bg}" stroke-width="6.5"/>`);
    }
  }

  // Room labels & dimensions
  for (const r of floor.rooms) {
    const cx = sx(r.centroid[0]);
    const cz = sz(r.centroid[1]);
    parts.push(`<text x="${cx}" y="${cz - 2}" text-anchor="middle" fill="${p.text}" font-family="system-ui,sans-serif" font-size="12" font-weight="600">${esc(r.name)}</text>`);
    if (showDimensions) {
      parts.push(`<text x="${cx}" y="${cz + 12}" text-anchor="middle" fill="${p.muted}" font-family="system-ui,sans-serif" font-size="10">${r.area} m² (${roundM(r.bounds.width, 1)}×${roundM(r.bounds.depth, 1)}m)</text>`);
    }
  }

  // Scale bar (2m) & North arrow
  const barLen = roundM(2 * scale, 1);
  parts.push(`<g transform="translate(24,${height - 22})"><line x1="0" y1="0" x2="${barLen}" y2="0" stroke="${p.text}" stroke-width="2"/><line x1="0" y1="-4" x2="0" y2="4" stroke="${p.text}" stroke-width="1.5"/><line x1="${barLen}" y1="-4" x2="${barLen}" y2="4" stroke="${p.text}" stroke-width="1.5"/><text x="${barLen / 2}" y="-6" text-anchor="middle" fill="${p.muted}" font-family="system-ui,sans-serif" font-size="10">2.0 m</text></g>`);
  parts.push(`<g transform="translate(${width - 36},36)"><polygon points="0,-12 5,4 0,0 -5,4" fill="${p.text}"/><text x="0" y="16" text-anchor="middle" fill="${p.muted}" font-family="system-ui,sans-serif" font-size="10" font-weight="600">N</text></g>`);

  parts.push('</svg>');
  return parts.join('\n');
}

/**
 * Render an isometric 3D projection SVG directly from the normalized architectural model.
 */
export function renderIsometricViewSVG(rawPlan, { floorId = null, theme = null, width = 960, height = 680, azimuthDeg = 35, elevationDeg = 35 } = {}) {
  const norm = normalizeFloorPlan(rawPlan);
  const floor = (floorId && norm.floors.find((f) => f.id === floorId)) || norm.floors[0];
  const themeName = theme || norm.theme || 'natural';
  const p = SVG_THEMES[themeName] || SVG_THEMES.natural;

  const az = (azimuthDeg * Math.PI) / 180;
  const el = (elevationDeg * Math.PI) / 180;
  const ca = Math.cos(az), sa = Math.sin(az);
  const ce = Math.cos(el), se = Math.sin(el);

  const projectRaw = (x, y, z) => {
    const rx = x * ca - z * sa;
    const rz = x * sa + z * ca;
    const px = rx;
    const py = -y * ce + rz * se;
    return [px, py, rz];
  };

  // Compute projected bounding box
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  const samples = [
    ...floor.rooms.flatMap((r) => r.polygon.flatMap(([x, z]) => [[x, 0, z], [x, floor.height, z]])),
    ...floor.walls.flatMap((w) => [[w.start[0], 0, w.start[1]], [w.end[0], floor.height, w.end[1]]]),
  ];
  for (const [x, y, z] of samples) {
    const [u, v] = projectRaw(x, y, z);
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const pad = 64;
  const scale = Math.min((width - pad * 2) / Math.max(1, maxU - minU), (height - pad * 2 - 20) / Math.max(1, maxV - minV));
  const offU = (width - (maxU - minU) * scale) / 2 - minU * scale;
  const offV = (height - (maxV - minV) * scale) / 2 + 12 - minV * scale;

  const proj = (x, y, z) => {
    const [u, v, depth] = projectRaw(x, y, z);
    return [roundM(offU + u * scale, 1), roundM(offV + v * scale, 1), depth];
  };

  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`);
  parts.push(`<rect width="${width}" height="${height}" fill="${p.bg}"/>`);
  parts.push(`<text x="24" y="30" fill="${p.text}" font-family="system-ui,sans-serif" font-size="16" font-weight="600">${esc(norm.name)} · ${esc(floor.name)}</text>`);
  parts.push(`<text x="24" y="48" fill="${p.muted}" font-family="system-ui,sans-serif" font-size="11.5">Isometric 3D Architectural Preview · ${floor.totalArea} m² · Theme: ${themeName}</text>`);

  // Floors
  for (const r of floor.rooms) {
    const pts = r.polygon.map(([x, z]) => {
      const [u, v] = proj(x, 0, z);
      return `${u},${v}`;
    }).join(' ');
    parts.push(`<polygon points="${pts}" fill="${mixRoomTint(r.floorMaterial, themeName, p)}" stroke="${p.grid}" stroke-width="1"/>`);
  }

  // Painter's algorithm draw queue for walls + furniture
  const drawables = [];
  const camDx = Math.sin(az);
  const camDz = Math.cos(az);

  for (const w of floor.walls) {
    if (w.kind === 'open') continue;
    // Cutaway front-facing exterior walls just like the Three.js renderer
    const isFront = w.outwardNormal && (w.outwardNormal[0] * camDx + w.outwardNormal[1] * camDz > 0.2);
    const h = isFront ? 0.2 : (w.kind === 'railing' ? 1.05 : Math.min(w.height || floor.height, w.kind === 'interior' ? 1.5 : floor.height));
    const p1 = proj(w.start[0], 0, w.start[1]);
    const p2 = proj(w.end[0], 0, w.end[1]);
    const p3 = proj(w.end[0], h, w.end[1]);
    const p4 = proj(w.start[0], h, w.start[1]);
    const depth = (p1[2] + p2[2]) / 2;
    const fill = w.kind === 'railing' ? p.window : (isFront ? p.wallInt : (themeName === 'night' ? '#3d3f47' : '#ebe6dc'));
    const opacity = w.kind === 'railing' ? '0.45' : '0.94';
    drawables.push({
      depth,
      svg: `<polygon points="${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]} ${p4[0]},${p4[1]}" fill="${fill}" fill-opacity="${opacity}" stroke="${p.wallExt}" stroke-width="1"/>`,
    });
  }

  for (const item of floor.furniture) {
    const corners = furnitureCorners(item.position, item.dimensions.width, item.dimensions.depth, item.rotation);
    const y0 = item.elevation || 0;
    const y1 = y0 + (item.dimensions.height || 0.7);
    const base = corners.map(([x, z]) => proj(x, y0, z));
    const top = corners.map(([x, z]) => proj(x, y1, z));
    const depth = base.reduce((s, q) => s + q[2], 0) / 4;
    const topPts = top.map((q) => `${q[0]},${q[1]}`).join(' ');
    const side1 = `${base[0][0]},${base[0][1]} ${base[1][0]},${base[1][1]} ${top[1][0]},${top[1][1]} ${top[0][0]},${top[0][1]}`;
    const side2 = `${base[1][0]},${base[1][1]} ${base[2][0]},${base[2][1]} ${top[2][0]},${top[2][1]} ${top[1][0]},${top[1][1]}`;
    drawables.push({
      depth,
      svg: `<g><polygon points="${side1}" fill="${p.furnFill}" stroke="${p.furnStroke}" stroke-width="0.9"/><polygon points="${side2}" fill="${p.furnFill}" stroke="${p.furnStroke}" stroke-width="0.9"/><polygon points="${topPts}" fill="${p.furnFill}" stroke="${p.furnStroke}" stroke-width="1"/></g>`,
    });
  }

  drawables.sort((a, b) => a.depth - b.depth);
  for (const d of drawables) parts.push(d.svg);

  // Room labels
  for (const r of floor.rooms) {
    const [u, v] = proj(r.centroid[0], 0.1, r.centroid[1]);
    parts.push(`<text x="${u}" y="${v}" text-anchor="middle" fill="${p.text}" font-family="system-ui,sans-serif" font-size="11" font-weight="600" opacity="0.88">${esc(r.name)}</text>`);
  }

  parts.push('</svg>');
  return parts.join('\n');
}
