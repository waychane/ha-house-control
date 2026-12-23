/**
 * Floor plan normalization & single-source-of-truth wall graph derivation.
 *
 * Design principle (Section 5 & Section 8):
 * - Room `polygon` vertices are the canonical geometry for room boundaries.
 * - Coincident/overlapping room edges (including non-orthogonal/angled walls) are
 *   automatically merged into deduplicated shared `interior` walls, eliminating
 *   duplicate geometry and Z-fighting.
 * - Explicit entries in `floor.walls` either:
 *   (a) override properties (id, thickness, height, kind, material, metadata) of a
 *       room-boundary wall they match, OR
 *   (b) represent freestanding partitions / railings not derived from room boundaries.
 * - Openings (`floor.openings`) attach to their host wall (by `wallId` or by geometric
 *   projection from `from`/`to`), storing canonical `wallId`, `offset`, `width`, `from`, `to`.
 */

import {
  SCHEMA_VERSION,
  getFurnitureSpec,
  resolveFurnitureType,
} from './constants.js';
import {
  EPS,
  canonicalLine,
  dist2D,
  normalizePolygonWinding,
  pointInPolygon,
  pointOnCanonicalLine,
  polygonArea,
  polygonBounds,
  polygonCentroid,
  projectPointToSegment,
  rectToPolygon,
  roundM,
} from './geometry.js';

const DEFAULT_EXTERIOR_THICKNESS = 0.2;
const DEFAULT_INTERIOR_THICKNESS = 0.12;
const DEFAULT_PARTITION_THICKNESS = 0.10;
const DEFAULT_SLAB_THICKNESS = 0.28;
const DEFAULT_FLOOR_HEIGHT = 2.8;
const LINE_ANGLE_TOL = 0.6; // degrees
const LINE_OFFSET_TOL = 0.03; // 3cm collinearity tolerance
const OPENING_SNAP_TOL = 0.12; // 12cm opening-to-wall snap tolerance

/**
 * Group collinear segments (arbitrary angle) and split into atomic non-overlapping wall segments.
 */
function deriveBoundaryWalls(rooms, floorHeight, interiorWallHeight) {
  const groups = [];

  function findOrCreateGroup(line) {
    for (const g of groups) {
      let angleDiff = Math.abs(g.line.angleDeg - line.angleDeg);
      if (angleDiff > 90) angleDiff = Math.abs(180 - angleDiff);
      if (angleDiff <= LINE_ANGLE_TOL && Math.abs(g.line.d - line.d) <= LINE_OFFSET_TOL) {
        return g;
      }
    }
    const g = { line, edges: [] };
    groups.push(g);
    return g;
  }

  for (const room of rooms) {
    const poly = room.polygon;
    if (!Array.isArray(poly) || poly.length < 3) continue;
    const openSet = new Set(room.openSides || []);
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const len = dist2D(a, b);
      if (len < 0.02) continue;
      const line = canonicalLine(a, b);
      if (!line) continue;
      const g = findOrCreateGroup(line);
      // Outward normal for positive-area XZ polygon edge a -> b:
      // dx = b[0] - a[0], dz = b[1] - a[1], outward = (dz/len, -dx/len).
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const outX = dz / len;
      const outZ = -dx / len;
      g.edges.push({
        roomId: room.id,
        roomType: room.type || 'other',
        edgeIndex: i,
        tMin: line.tMin,
        tMax: line.tMax,
        outX,
        outZ,
        open: openSet.has(i),
        wallMaterial: room.wallMaterial || 'warm_white',
        ceilingHeight: room.ceilingHeight || floorHeight,
      });
    }
  }

  const derived = [];
  let seq = 1;

  for (const g of groups) {
    // Collect & cluster breakpoints along t
    const rawPts = [];
    for (const e of g.edges) rawPts.push(e.tMin, e.tMax);
    rawPts.sort((a, b) => a - b);
    const pts = [];
    for (const p of rawPts) {
      if (!pts.length || p - pts[pts.length - 1] > 0.015) pts.push(p);
    }

    const segments = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const t0 = pts[i];
      const t1 = pts[i + 1];
      if (t1 - t0 < 0.02) continue;
      const mid = (t0 + t1) / 2;
      const covering = g.edges.filter((e) => e.tMin <= mid + 1e-4 && e.tMax >= mid - 1e-4);
      if (!covering.length) continue;

      const uniqueRooms = [...new Set(covering.map((e) => e.roomId))].sort();
      const isShared = uniqueRooms.length > 1;
      const allOpen = covering.every((e) => e.open);
      const anyBalconyExt = !isShared && covering[0].roomType === 'balcony';

      let kind = isShared ? 'interior' : 'exterior';
      if (allOpen) kind = 'open';
      else if (anyBalconyExt) kind = 'railing';

      const seg = {
        t0,
        t1,
        rooms: uniqueRooms,
        kind,
        outwardNormal: isShared ? null : [roundM(covering[0].outX, 5), roundM(covering[0].outZ, 5)],
        thickness: kind === 'exterior' ? DEFAULT_EXTERIOR_THICKNESS : kind === 'railing' ? 0.10 : DEFAULT_INTERIOR_THICKNESS,
        height: kind === 'railing' ? 1.05 : isShared ? (interiorWallHeight ?? floorHeight) : floorHeight,
        material: covering[0].wallMaterial || 'warm_white',
      };

      // Merge contiguous identical wall segments along the same line
      const prev = segments[segments.length - 1];
      if (
        prev &&
        Math.abs(prev.t1 - seg.t0) < 0.015 &&
        prev.kind === seg.kind &&
        prev.rooms.join(',') === seg.rooms.join(',') &&
        prev.material === seg.material
      ) {
        prev.t1 = seg.t1;
      } else {
        segments.push(seg);
      }
    }

    for (const seg of segments) {
      const start = pointOnCanonicalLine(g.line, seg.t0);
      const end = pointOnCanonicalLine(g.line, seg.t1);
      const roomTag = seg.rooms.join('_');
      const id = `wall_${roomTag}_${seq++}`;
      derived.push({
        id,
        start,
        end,
        length: roundM(dist2D(start, end)),
        thickness: seg.thickness,
        height: seg.height,
        kind: seg.kind,
        material: seg.material,
        rooms: seg.rooms,
        outwardNormal: seg.outwardNormal,
        derived: true,
        line: g.line,
        t0: seg.t0,
        t1: seg.t1,
      });
    }
  }

  return derived;
}

/**
 * Reconcile explicit walls (overrides + standalone partitions) with room-derived walls.
 */
function mergeExplicitWalls(derivedWalls, explicitWalls, floorHeight) {
  const result = derivedWalls.map((w) => ({ ...w }));
  const byId = new Map(result.map((w) => [w.id, w]));

  for (const ew of explicitWalls || []) {
    if (!ew || !Array.isArray(ew.start) || !Array.isArray(ew.end)) continue;
    const len = dist2D(ew.start, ew.end);
    if (len < 0.02) continue;

    // 1. Direct ID match
    if (ew.id && byId.has(ew.id)) {
      const target = byId.get(ew.id);
      if (ew.thickness != null) target.thickness = ew.thickness;
      if (ew.height != null) target.height = ew.height;
      if (ew.kind != null) target.kind = ew.kind;
      if (ew.material != null) target.material = ew.material;
      if (ew.confidence != null) target.confidence = ew.confidence;
      if (ew.estimated != null) target.estimated = ew.estimated;
      if (ew.uncertain != null) target.uncertain = ew.uncertain;
      if (ew.notes != null) target.notes = ew.notes;
      target.overridden = true;
      continue;
    }

    // 2. Geometric collinear overlap match with a derived wall (non-partition overrides)
    const eLine = canonicalLine(ew.start, ew.end);
    let matched = false;
    if (eLine && ew.kind !== 'partition') {
      for (const dw of result) {
        let angleDiff = Math.abs(dw.line.angleDeg - eLine.angleDeg);
        if (angleDiff > 90) angleDiff = Math.abs(180 - angleDiff);
        if (angleDiff > LINE_ANGLE_TOL || Math.abs(dw.line.d - eLine.d) > 0.05) continue;
        const overlapLo = Math.max(dw.t0, eLine.tMin);
        const overlapHi = Math.min(dw.t1, eLine.tMax);
        const overlap = overlapHi - overlapLo;
        if (overlap > 0.15 && overlap >= Math.min(dw.length, len) * 0.5) {
          // Adopt explicit ID if unique and apply overrides
          if (ew.id && !byId.has(ew.id)) {
            byId.delete(dw.id);
            dw.id = ew.id;
            byId.set(dw.id, dw);
          }
          if (ew.thickness != null) dw.thickness = ew.thickness;
          if (ew.height != null) dw.height = ew.height;
          if (ew.kind != null) dw.kind = ew.kind;
          if (ew.material != null) dw.material = ew.material;
          if (ew.confidence != null) dw.confidence = ew.confidence;
          if (ew.estimated != null) dw.estimated = ew.estimated;
          if (ew.uncertain != null) dw.uncertain = ew.uncertain;
          if (ew.notes != null) dw.notes = ew.notes;
          dw.overridden = true;
          matched = true;
        }
      }
    }

    // 3. Standalone partition / freestanding wall
    if (!matched) {
      const id = ew.id || `wall_custom_${result.length + 1}`;
      const kind = ew.kind || 'partition';
      const wall = {
        id,
        start: [roundM(ew.start[0]), roundM(ew.start[1])],
        end: [roundM(ew.end[0]), roundM(ew.end[1])],
        length: roundM(len),
        thickness: ew.thickness ?? (kind === 'exterior' ? DEFAULT_EXTERIOR_THICKNESS : kind === 'load_bearing' ? 0.24 : DEFAULT_PARTITION_THICKNESS),
        height: ew.height ?? (kind === 'railing' ? 1.05 : floorHeight),
        kind,
        material: ew.material || 'warm_white',
        rooms: Array.isArray(ew.rooms) ? [...ew.rooms] : [],
        outwardNormal: null,
        derived: false,
        line: eLine,
        t0: eLine?.tMin ?? 0,
        t1: eLine?.tMax ?? len,
        ...(ew.confidence != null ? { confidence: ew.confidence } : {}),
        ...(ew.estimated != null ? { estimated: ew.estimated } : {}),
        ...(ew.uncertain != null ? { uncertain: ew.uncertain } : {}),
        ...(ew.notes != null ? { notes: ew.notes } : {}),
      };
      result.push(wall);
      byId.set(id, wall);
    }
  }

  return result;
}

/**
 * Bind openings to their host wall segments, resolving either (wallId + offset + width) or (from + to).
 */
function resolveOpenings(openings, walls, floorHeight) {
  const wallById = new Map(walls.map((w) => [w.id, w]));
  const resolved = [];

  for (let i = 0; i < (openings || []).length; i++) {
    const o = openings[i];
    if (!o) continue;
    const kind = o.kind || (o.type === 'window' ? 'window' : o.type === 'open' ? 'opening' : 'door');
    const defaultSill = kind === 'window' ? (o.subtype === 'floor_to_ceiling' ? 0.1 : o.subtype === 'bay' ? 0.5 : 0.85) : 0;
    const defaultHeight = kind === 'window'
      ? (o.subtype === 'floor_to_ceiling' ? Math.min(2.45, floorHeight - 0.15) : 1.45)
      : kind === 'door'
        ? (o.subtype === 'balcony_sliding' ? Math.min(2.35, floorHeight - 0.15) : 2.1)
        : Math.min(2.35, floorHeight - 0.1);

    const sillHeight = o.sillHeight ?? o.sill ?? defaultSill;
    const height = o.height ?? (o.head != null ? Math.max(0.3, o.head - sillHeight) : defaultHeight);

    let host = o.wallId ? wallById.get(o.wallId) : null;
    let offset = o.offset;
    let width = o.width;
    let from = o.from;
    let to = o.to;

    // If from/to are provided and no direct wallId match, find closest collinear wall segment
    if (Array.isArray(from) && Array.isArray(to)) {
      const segLen = dist2D(from, to);
      const mid = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
      if (!host) {
        let bestWall = null;
        let bestDist = Infinity;
        for (const w of walls) {
          const pFrom = projectPointToSegment(from, w.start, w.end);
          const pTo = projectPointToSegment(to, w.start, w.end);
          const pMid = projectPointToSegment(mid, w.start, w.end);
          const d = Math.max(pFrom.distance, pTo.distance, pMid.distance);
          const span = Math.abs(pTo.along - pFrom.along);
          if (d <= OPENING_SNAP_TOL && span >= segLen * 0.5 && d < bestDist) {
            bestDist = d;
            bestWall = w;
          }
        }
        host = bestWall;
      }
      if (host) {
        const p1 = projectPointToSegment(from, host.start, host.end);
        const p2 = projectPointToSegment(to, host.start, host.end);
        const a = Math.min(p1.along, p2.along);
        const b = Math.max(p1.along, p2.along);
        offset = roundM(a);
        width = roundM(Math.max(0.05, b - a));
        from = [
          roundM(host.start[0] + ((host.end[0] - host.start[0]) / host.length) * a),
          roundM(host.start[1] + ((host.end[1] - host.start[1]) / host.length) * a),
        ];
        to = [
          roundM(host.start[0] + ((host.end[0] - host.start[0]) / host.length) * b),
          roundM(host.start[1] + ((host.end[1] - host.start[1]) / host.length) * b),
        ];
      }
    } else if (host && Number.isFinite(offset) && Number.isFinite(width) && host.length > EPS) {
      const a = Math.max(0, Math.min(host.length, offset));
      const b = Math.max(a, Math.min(host.length, offset + width));
      const ux = (host.end[0] - host.start[0]) / host.length;
      const uz = (host.end[1] - host.start[1]) / host.length;
      from = [roundM(host.start[0] + ux * a), roundM(host.start[1] + uz * a)];
      to = [roundM(host.start[0] + ux * b), roundM(host.start[1] + uz * b)];
    }

    resolved.push({
      ...o,
      id: o.id || `${kind}_${i + 1}`,
      kind,
      subtype: o.subtype || (kind === 'door' ? 'single' : kind === 'window' ? 'standard' : 'open_passage'),
      wallId: host ? host.id : (o.wallId || null),
      offset: Number.isFinite(offset) ? roundM(offset) : null,
      width: Number.isFinite(width) ? roundM(width) : (Array.isArray(from) && Array.isArray(to) ? roundM(dist2D(from, to)) : 0.9),
      from: Array.isArray(from) ? [roundM(from[0]), roundM(from[1])] : null,
      to: Array.isArray(to) ? [roundM(to[0]), roundM(to[1])] : null,
      sillHeight: roundM(sillHeight),
      height: roundM(height),
      hostAttached: Boolean(host),
    });
  }

  return resolved;
}

/**
 * Normalize a schemaVersion 1.0 floor plan into a geometry-resolved runtime model
 * while preserving all original authoring metadata.
 */
export function normalizeFloorPlan(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Floor plan must be a JSON object');
  }

  let elevationCursor = 0;
  const floors = (raw.floors || []).map((f, idx) => {
    const height = Number.isFinite(f.height) && f.height > 0 ? f.height : DEFAULT_FLOOR_HEIGHT;
    const slabThickness = Number.isFinite(f.slabThickness) && f.slabThickness > 0 ? f.slabThickness : DEFAULT_SLAB_THICKNESS;
    const elevation = Number.isFinite(f.elevation) ? f.elevation : elevationCursor;
    elevationCursor = elevation + height + slabThickness;

    const rooms = (f.rooms || []).map((r) => {
      const rawPoly = Array.isArray(r.polygon) ? r.polygon : (Array.isArray(r.rect) ? rectToPolygon(r.rect) : []);
      const polygon = normalizePolygonWinding(rawPoly);
      const bounds = polygon.length >= 3 ? polygonBounds(polygon) : { minX: 0, minZ: 0, maxX: 0, maxZ: 0, width: 0, depth: 0 };
      const area = roundM(polygonArea(polygon), 2);
      const centroid = polygon.length >= 3 ? polygonCentroid(polygon) : [0, 0];
      return {
        ...r,
        id: r.id,
        name: r.name || r.id,
        type: r.type || 'other',
        polygon,
        floorMaterial: r.floorMaterial || 'light_oak',
        wallMaterial: r.wallMaterial || 'warm_white',
        ceilingHeight: r.ceilingHeight ?? height,
        bounds,
        area,
        centroid,
      };
    });

    const derived = deriveBoundaryWalls(rooms, height, f.interiorWallHeight);
    const walls = mergeExplicitWalls(derived, f.walls, height);
    const openings = resolveOpenings(f.openings, walls, height);

    const furniture = (f.furniture || []).map((item, fIdx) => {
      const canonicalType = resolveFurnitureType(item.type) || item.type;
      const spec = getFurnitureSpec(canonicalType);
      const dims = {
        width: item.dimensions?.width ?? spec?.dimensions.width ?? 0.8,
        depth: item.dimensions?.depth ?? spec?.dimensions.depth ?? 0.6,
        height: item.dimensions?.height ?? spec?.dimensions.height ?? 0.75,
      };
      let roomId = item.roomId || null;
      if (!roomId && Array.isArray(item.position)) {
        const hit = rooms.find((r) => pointInPolygon(item.position, r.polygon, true, 0.02));
        if (hit) roomId = hit.id;
      }
      return {
        ...item,
        id: item.id || `furn_${fIdx + 1}`,
        type: canonicalType,
        subtype: item.subtype || spec?.subtypes?.[0] || 'standard',
        name: item.name || spec?.name || canonicalType,
        roomId,
        position: Array.isArray(item.position) ? [roundM(item.position[0]), roundM(item.position[1])] : [0, 0],
        elevation: item.elevation ?? spec?.defaultElevation ?? 0,
        rotation: Number.isFinite(item.rotation) ? item.rotation : 0,
        dimensions: dims,
        color: item.color || spec?.defaultColor || '#d6cab8',
      };
    });

    const deviceAnchors = (f.deviceAnchors || []).map((a, aIdx) => ({
      ...a,
      id: a.id || `anchor_${aIdx + 1}`,
      name: a.name || a.id || `Device ${aIdx + 1}`,
      kind: a.kind || 'light',
      subtype: a.subtype || (a.kind === 'light' ? 'ceiling' : 'standard'),
      position: Array.isArray(a.position) ? [roundM(a.position[0]), roundM(a.position[1])] : [0, 0],
      elevation: a.elevation ?? (a.kind === 'light' ? Math.max(1.8, height - 0.15) : 1.2),
      rotation: Number.isFinite(a.rotation) ? a.rotation : 0,
      capabilities: Array.isArray(a.capabilities) ? [...a.capabilities] : [],
    }));

    const allPts = [
      ...rooms.flatMap((r) => r.polygon),
      ...walls.flatMap((w) => [w.start, w.end]),
    ];
    const bounds = allPts.length
      ? polygonBounds(allPts)
      : { minX: 0, minZ: 0, maxX: 6, maxZ: 5, width: 6, depth: 5 };
    const totalArea = roundM(rooms.reduce((sum, r) => sum + r.area, 0), 2);

    return {
      ...f,
      id: f.id || `floor_${idx + 1}`,
      name: f.name || `Floor ${idx + 1}`,
      levelIndex: f.levelIndex ?? idx,
      elevation: roundM(elevation),
      height: roundM(height),
      interiorWallHeight: f.interiorWallHeight ?? null,
      slabThickness: roundM(slabThickness),
      rooms,
      walls,
      openings,
      furniture,
      deviceAnchors,
      bounds,
      totalArea,
    };
  });

  const allFloorPts = floors.flatMap((f) => [
    [f.bounds.minX, f.bounds.minZ],
    [f.bounds.maxX, f.bounds.maxZ],
  ]);
  const bounds = allFloorPts.length
    ? polygonBounds(allFloorPts)
    : { minX: 0, minZ: 0, maxX: 6, maxZ: 5, width: 6, depth: 5 };

  return {
    schemaVersion: raw.schemaVersion || SCHEMA_VERSION,
    id: raw.id || 'home',
    name: raw.name || 'Home',
    units: raw.units || 'm',
    coordinateSystem: {
      origin: 'north_west',
      xAxis: 'east',
      zAxis: 'south',
      yAxis: 'up',
      rotationDirection: 'ccw_from_south',
      northAngle: raw.coordinateSystem?.northAngle ?? 0,
      ...(raw.coordinateSystem || {}),
    },
    theme: raw.theme || 'natural',
    camera: {
      azimuth: raw.camera?.azimuth ?? 32,
      elevation: raw.camera?.elevation ?? 48,
      zoom: raw.camera?.zoom ?? 1,
      mode: raw.camera?.mode ?? 'isometric',
      ...(raw.camera?.target ? { target: raw.camera.target } : {}),
    },
    materials: Array.isArray(raw.materials) ? [...raw.materials] : [],
    floors,
    metadata: {
      revision: 0,
      scaleCalibrated: false,
      estimatedDimensions: false,
      uncertainItems: [],
      assumptions: [],
      ...(raw.metadata || {}),
    },
    bounds,
    totalArea: roundM(floors.reduce((s, f) => s + f.totalArea, 0), 2),
  };
}
