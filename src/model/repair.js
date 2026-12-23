/**
 * Deterministic safe auto-repair for AI-generated floor plan drafts (`repair_plan`).
 *
 * Fixes common modeling mistakes without inventing nonexistent rooms or furniture:
 *  - Deduplicates object IDs
 *  - Normalizes polygon winding order & removes duplicate consecutive vertices
 *  - Snaps nearly-coincident room vertices within 3cm so shared walls merge cleanly
 *  - Snaps slightly misaligned openings onto their nearest wall & clamps opening bounds/heights
 *  - Auto-assigns missing furniture roomId by point-in-polygon
 *  - Nudges out-of-bounds furniture gently back inside its assigned room
 */

import { SCHEMA_VERSION } from './constants.js';
import {
  dist2D,
  normalizePolygonWinding,
  nudgePointInsidePolygon,
  pointInPolygon,
  polygonCentroid,
  projectPointToSegment,
  removeDuplicatePolygonPoints,
  roundM,
} from './geometry.js';
import { normalizeFloorPlan } from './normalization.js';
import { validateFloorPlan } from './validation.js';

export function repairFloorPlan(inputPlan, options = {}) {
  const plan = structuredClone(inputPlan);
  const repairs = [];
  const snapTol = options.snapTolerance ?? 0.03; // 3cm

  if (!plan.schemaVersion) {
    plan.schemaVersion = SCHEMA_VERSION;
    repairs.push({ action: 'set_schema_version', detail: `Set schemaVersion to "${SCHEMA_VERSION}".` });
  }
  if (!plan.units) {
    plan.units = 'm';
    repairs.push({ action: 'set_units', detail: 'Set units to "m".' });
  }
  if (!plan.id) {
    plan.id = 'home';
    repairs.push({ action: 'set_id', detail: 'Assigned default home id "home".' });
  }

  // Deduplicate IDs globally
  const seen = new Set();
  const ensureUnique = (obj, prefix) => {
    let base = typeof obj.id === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(obj.id) ? obj.id : prefix;
    if (!seen.has(base)) {
      seen.add(base);
      if (obj.id !== base) {
        repairs.push({ action: 'fix_id', from: obj.id, to: base });
        obj.id = base;
      }
      return;
    }
    let n = 2;
    while (seen.has(`${base}_${n}`)) n++;
    const next = `${base}_${n}`;
    seen.add(next);
    repairs.push({ action: 'deduplicate_id', from: obj.id, to: next });
    obj.id = next;
  };

  for (let fi = 0; fi < (plan.floors || []).length; fi++) {
    const f = plan.floors[fi];
    ensureUnique(f, `floor_${fi + 1}`);
    if (!Number.isFinite(f.height) || f.height < 1.5 || f.height > 10) {
      f.height = 2.8;
      repairs.push({ action: 'fix_floor_height', objectId: f.id, detail: 'Reset invalid floor height to 2.8m.' });
    }
    f.rooms = Array.isArray(f.rooms) ? f.rooms : [];
    f.walls = Array.isArray(f.walls) ? f.walls : [];
    f.openings = Array.isArray(f.openings) ? f.openings : [];
    f.furniture = Array.isArray(f.furniture) ? f.furniture : [];
    f.deviceAnchors = Array.isArray(f.deviceAnchors) ? f.deviceAnchors : [];

    // 1. Clean room polygons and snap near-coincident coordinates across rooms on the same floor
    const snapPoolX = [];
    const snapPoolZ = [];
    const snapCoord = (val, pool) => {
      for (const p of pool) {
        if (Math.abs(val - p) <= snapTol) return p;
      }
      const r = roundM(val, 3);
      pool.push(r);
      return r;
    };

    for (let ri = 0; ri < f.rooms.length; ri++) {
      const r = f.rooms[ri];
      ensureUnique(r, `room_${ri + 1}`);
      if (!r.name) {
        r.name = r.id;
        repairs.push({ action: 'set_room_name', objectId: r.id });
      }
      if (Array.isArray(r.polygon) && r.polygon.length >= 3) {
        const before = JSON.stringify(r.polygon);
        const cleaned = removeDuplicatePolygonPoints(r.polygon);
        const snapped = cleaned.map(([x, z]) => [snapCoord(x, snapPoolX), snapCoord(z, snapPoolZ)]);
        const wound = normalizePolygonWinding(snapped);
        if (JSON.stringify(wound) !== before) {
          r.polygon = wound;
          repairs.push({ action: 'normalize_polygon', objectId: r.id, detail: 'Cleaned duplicate vertices, snapped micro-gaps (<=3cm), and normalized winding.' });
        }
      }
    }

    for (let wi = 0; wi < f.walls.length; wi++) {
      ensureUnique(f.walls[wi], `wall_${wi + 1}`);
    }

    // Normalize once to get derived walls for opening snapping
    const norm = normalizeFloorPlan(plan).floors[fi];

    // 2. Snap orphaned openings onto nearest wall within 0.35m and clamp bounds/heights
    for (let oi = 0; oi < f.openings.length; oi++) {
      const o = f.openings[oi];
      ensureUnique(o, `${o.kind || 'opening'}_${oi + 1}`);
      let host = o.wallId ? norm.walls.find((w) => w.id === o.wallId) : null;

      if (!host && Array.isArray(o.from) && Array.isArray(o.to)) {
        const mid = [(o.from[0] + o.to[0]) / 2, (o.from[1] + o.to[1]) / 2];
        let best = null;
        let bestDist = 0.35;
        for (const w of norm.walls) {
          const p = projectPointToSegment(mid, w.start, w.end);
          if (p.distance < bestDist) {
            bestDist = p.distance;
            best = w;
          }
        }
        if (best) {
          host = best;
          const p1 = projectPointToSegment(o.from, best.start, best.end);
          const p2 = projectPointToSegment(o.to, best.start, best.end);
          const a = Math.min(p1.along, p2.along);
          const b = Math.max(p1.along, p2.along);
          const ux = (best.end[0] - best.start[0]) / best.length;
          const uz = (best.end[1] - best.start[1]) / best.length;
          o.wallId = best.id;
          o.offset = roundM(Math.max(0, a));
          o.width = roundM(Math.max(0.4, Math.min(best.length - o.offset, b - a || dist2D(o.from, o.to))));
          o.from = [roundM(best.start[0] + ux * o.offset), roundM(best.start[1] + uz * o.offset)];
          o.to = [roundM(best.start[0] + ux * (o.offset + o.width)), roundM(best.start[1] + uz * (o.offset + o.width))];
          repairs.push({ action: 'snap_opening_to_wall', objectId: o.id, wallId: best.id });
        }
      }

      if (host) {
        const sill = o.sillHeight ?? (o.kind === 'window' ? 0.85 : 0);
        const h = o.height ?? (o.kind === 'window' ? 1.4 : 2.1);
        if (sill + h > host.height) {
          const maxH = roundM(Math.max(0.4, host.height - sill - 0.05));
          o.height = maxH;
          repairs.push({ action: 'clamp_opening_height', objectId: o.id, height: maxH });
        }
        if (Number.isFinite(o.offset) && Number.isFinite(o.width) && o.offset + o.width > host.length) {
          o.offset = roundM(Math.max(0, Math.min(o.offset, host.length - 0.4)));
          o.width = roundM(Math.max(0.4, Math.min(o.width, host.length - o.offset)));
          const ux = (host.end[0] - host.start[0]) / host.length;
          const uz = (host.end[1] - host.start[1]) / host.length;
          o.from = [roundM(host.start[0] + ux * o.offset), roundM(host.start[1] + uz * o.offset)];
          o.to = [roundM(host.start[0] + ux * (o.offset + o.width)), roundM(host.start[1] + uz * (o.offset + o.width))];
          repairs.push({ action: 'clamp_opening_width', objectId: o.id, offset: o.offset, width: o.width });
        }
      }
    }

    // 3. Assign furniture roomId & gently nudge out-of-bounds items inside
    const roomById = new Map(f.rooms.map((r) => [r.id, r]));
    for (let i = 0; i < f.furniture.length; i++) {
      const item = f.furniture[i];
      ensureUnique(item, `furn_${i + 1}`);
      if (!Array.isArray(item.position)) continue;
      let room = item.roomId ? roomById.get(item.roomId) : null;
      if (!room) {
        room = f.rooms.find((r) => pointInPolygon(item.position, r.polygon, true, 0.05));
        if (room) {
          item.roomId = room.id;
          repairs.push({ action: 'assign_furniture_room', objectId: item.id, roomId: room.id });
        }
      }
      if (!room && f.rooms.length) {
        // Assign to nearest room centroid
        room = f.rooms.reduce((best, r) =>
          dist2D(item.position, polygonCentroid(r.polygon)) < dist2D(item.position, polygonCentroid(best.polygon)) ? r : best
        );
        item.roomId = room.id;
        repairs.push({ action: 'assign_nearest_room', objectId: item.id, roomId: room.id });
      }
      if (room && !pointInPolygon(item.position, room.polygon, true, 0.05)) {
        const nextPos = nudgePointInsidePolygon(item.position, room.polygon, 0.25);
        repairs.push({ action: 'nudge_furniture_inside', objectId: item.id, from: item.position, to: nextPos });
        item.position = nextPos;
      }
    }

    for (let ai = 0; ai < f.deviceAnchors.length; ai++) {
      ensureUnique(f.deviceAnchors[ai], `anchor_${ai + 1}`);
    }
  }

  const validation = validateFloorPlan(plan);
  return {
    plan,
    repairs,
    repairCount: repairs.length,
    validation,
  };
}
