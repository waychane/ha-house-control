/**
 * Transactional floor plan modeling engine (`applyOperations`, `applyPlanPatch`, `summarizePlan`).
 *
 * Supports:
 *  - Atomic batch execution (all-or-nothing rollback on failure)
 *  - dry_run preview without mutating saved state
 *  - Optimistic concurrency control (`expectedRevision`)
 *  - Granular local edits without regenerating the whole plan (Section 5 & Section 7 scenarios):
 *      * expand_room (e.g. "把主卧向右扩大 30 厘米")
 *      * update_opening / add_door / add_window (e.g. "客厅和阳台之间改成落地推拉门")
 *      * rotate_furniture / move_furniture / resize_furniture (e.g. "沙发旋转 90 度")
 *      * update_room (e.g. "把书房改成儿童房")
 *      * clear_furniture with filters (e.g. "删除所有装饰物" / "清空客厅家具")
 *      * set_floor_material (single room or all rooms: "地板全部换成浅橡木")
 *      * calibrate_scale (known wall length calibration)
 *      * remove_object (any floor/room/wall/opening/furniture/anchor by ID)
 */

import { DECORATIVE_TYPES, SCHEMA_VERSION, getFurnitureSpec, resolveFurnitureType } from './constants.js';
import { dist2D, polygonBounds, rectToPolygon, roundM, scalePoint } from './geometry.js';
import { normalizeFloorPlan } from './normalization.js';
import { validateFloorPlan } from './validation.js';

function getFloor(plan, floorId) {
  if (!plan.floors?.length) throw new Error('Plan has no floors. Call add_floor first.');
  if (!floorId) return plan.floors[0];
  const floor = plan.floors.find((f) => f.id === floorId);
  if (!floor) throw new Error(`Unknown floorId "${floorId}". Available floors: ${plan.floors.map((f) => f.id).join(', ')}`);
  return floor;
}

function findObjectById(plan, objectId) {
  for (let fi = 0; fi < plan.floors.length; fi++) {
    const f = plan.floors[fi];
    if (f.id === objectId) return { kind: 'floor', floor: f, floorIndex: fi, item: f };
    for (const [key, kind] of [
      ['rooms', 'room'],
      ['walls', 'wall'],
      ['openings', 'opening'],
      ['furniture', 'furniture'],
      ['deviceAnchors', 'deviceAnchor'],
    ]) {
      const list = f[key] || [];
      const idx = list.findIndex((x) => x.id === objectId);
      if (idx !== -1) return { kind, floor: f, floorIndex: fi, list, index: idx, item: list[idx] };
    }
  }
  return null;
}

function ensureFloorArrays(floor) {
  floor.rooms ||= [];
  floor.walls ||= [];
  floor.openings ||= [];
  floor.furniture ||= [];
  floor.deviceAnchors ||= [];
  return floor;
}

function makeUniqueId(plan, prefix) {
  const existing = new Set([plan.id]);
  for (const f of plan.floors || []) {
    existing.add(f.id);
    for (const k of ['rooms', 'walls', 'openings', 'furniture', 'deviceAnchors']) {
      for (const x of f[k] || []) existing.add(x.id);
    }
  }
  if (!existing.has(prefix)) return prefix;
  let i = 2;
  while (existing.has(`${prefix}_${i}`)) i++;
  return `${prefix}_${i}`;
}

function applySingleOp(plan, op) {
  if (!op || typeof op !== 'object' || typeof op.op !== 'string') {
    throw new Error('Each operation must be an object with an "op" string.');
  }

  switch (op.op) {
    case 'add_floor': {
      const id = op.id || makeUniqueId(plan, `floor_${(plan.floors?.length || 0) + 1}`);
      if (findObjectById(plan, id)) throw new Error(`Floor id "${id}" already exists.`);
      const floor = {
        id,
        name: op.name || `Floor ${(plan.floors?.length || 0) + 1}`,
        levelIndex: op.levelIndex ?? (plan.floors?.length || 0),
        height: op.height ?? 2.8,
        ...(op.interiorWallHeight != null ? { interiorWallHeight: op.interiorWallHeight } : {}),
        ...(op.haFloorId ? { haFloorId: op.haFloorId } : {}),
        rooms: [],
        walls: [],
        openings: [],
        furniture: [],
        deviceAnchors: [],
      };
      plan.floors.push(floor);
      return { op: op.op, objectId: id };
    }

    case 'add_room': {
      const floor = ensureFloorArrays(getFloor(plan, op.floorId));
      const id = op.id || makeUniqueId(plan, op.type || 'room');
      if (findObjectById(plan, id)) throw new Error(`Object id "${id}" already exists.`);
      const polygon = Array.isArray(op.polygon)
        ? op.polygon
        : Array.isArray(op.rect)
          ? rectToPolygon(op.rect)
          : null;
      if (!polygon || polygon.length < 3) {
        throw new Error(`add_room "${id}" requires polygon (at least 3 [x,z] points) or rect [x,z,w,d].`);
      }
      const room = {
        id,
        name: op.name || id,
        type: op.type || 'other',
        polygon,
        floorMaterial: op.floorMaterial || 'light_oak',
        wallMaterial: op.wallMaterial || 'warm_white',
        ...(op.ceilingHeight != null ? { ceilingHeight: op.ceilingHeight } : {}),
        ...(op.openSides ? { openSides: op.openSides } : {}),
        ...(op.haAreaId ? { haAreaId: op.haAreaId } : {}),
        ...(op.aliases ? { aliases: op.aliases } : {}),
        ...(op.confidence != null ? { confidence: op.confidence } : {}),
        ...(op.estimated != null ? { estimated: op.estimated } : {}),
        ...(op.uncertain != null ? { uncertain: op.uncertain } : {}),
        ...(op.notes ? { notes: op.notes } : {}),
      };
      floor.rooms.push(room);
      return { op: op.op, floorId: floor.id, objectId: id };
    }

    case 'update_room': {
      const hit = findObjectById(plan, op.roomId || op.id);
      if (!hit || hit.kind !== 'room') throw new Error(`Room "${op.roomId || op.id}" not found.`);
      const patch = op.patch || op;
      const room = hit.item;
      for (const field of ['name', 'type', 'floorMaterial', 'wallMaterial', 'ceilingHeight', 'openSides', 'haAreaId', 'aliases', 'confidence', 'estimated', 'uncertain', 'notes']) {
        if (patch[field] !== undefined) room[field] = patch[field];
      }
      if (Array.isArray(patch.polygon)) room.polygon = patch.polygon;
      else if (Array.isArray(patch.rect)) room.polygon = rectToPolygon(patch.rect);
      return { op: op.op, floorId: hit.floor.id, objectId: room.id };
    }

    case 'expand_room': {
      // Natural language editing helper: e.g. expand master_bedroom east (+X) by 0.30m
      const hit = findObjectById(plan, op.roomId || op.id);
      if (!hit || hit.kind !== 'room') throw new Error(`Room "${op.roomId || op.id}" not found.`);
      const room = hit.item;
      const dir = op.direction; // 'east' | 'west' | 'north' | 'south'
      const delta = Number(op.delta ?? op.amount);
      if (!['east', 'west', 'north', 'south'].includes(dir) || !Number.isFinite(delta)) {
        throw new Error('expand_room requires direction (east|west|north|south) and numeric delta (meters).');
      }
      const b = polygonBounds(room.polygon);
      const tol = 0.04;
      const oldEdge = dir === 'east' ? b.maxX : dir === 'west' ? b.minX : dir === 'south' ? b.maxZ : b.minZ;
      const axis = dir === 'east' || dir === 'west' ? 0 : 1;
      const sign = dir === 'east' || dir === 'south' ? 1 : -1;
      const newEdge = roundM(oldEdge + sign * delta);

      const moveVertex = (pt) => {
        if (Math.abs(pt[axis] - oldEdge) <= tol) {
          const next = [...pt];
          next[axis] = newEdge;
          return next;
        }
        return pt;
      };
      room.polygon = room.polygon.map(moveVertex);

      // Optionally shift shared boundary on adjacent rooms & openings on that wall
      if (op.adjustAdjacent !== false) {
        for (const other of hit.floor.rooms) {
          if (other.id === room.id) continue;
          const ob = polygonBounds(other.polygon);
          // Check if the other room touches the moved edge along the perpendicular span
          const perpOverlap = axis === 0
            ? Math.min(b.maxZ, ob.maxZ) - Math.max(b.minZ, ob.minZ) > 0.05
            : Math.min(b.maxX, ob.maxX) - Math.max(b.minX, ob.minX) > 0.05;
          if (!perpOverlap) continue;
          other.polygon = other.polygon.map((pt) => {
            const perp = pt[1 - axis];
            const inSpan = axis === 0 ? (perp >= b.minZ - tol && perp <= b.maxZ + tol) : (perp >= b.minX - tol && perp <= b.maxX + tol);
            if (inSpan && Math.abs(pt[axis] - oldEdge) <= tol) {
              const next = [...pt];
              next[axis] = newEdge;
              return next;
            }
            return pt;
          });
        }
        // Shift openings sitting on the moved edge
        for (const o of hit.floor.openings || []) {
          if (Array.isArray(o.from) && Array.isArray(o.to) &&
              Math.abs(o.from[axis] - oldEdge) <= tol && Math.abs(o.to[axis] - oldEdge) <= tol) {
            o.from = [...o.from];
            o.to = [...o.to];
            o.from[axis] = newEdge;
            o.to[axis] = newEdge;
            delete o.wallId;
            delete o.offset;
          }
        }
      }
      return { op: op.op, floorId: hit.floor.id, objectId: room.id, direction: dir, delta, newEdge };
    }

    case 'add_wall': {
      const floor = ensureFloorArrays(getFloor(plan, op.floorId));
      const id = op.id || makeUniqueId(plan, 'wall');
      if (findObjectById(plan, id)) throw new Error(`Wall id "${id}" already exists.`);
      if (!Array.isArray(op.start) || !Array.isArray(op.end)) {
        throw new Error(`add_wall "${id}" requires start [x,z] and end [x,z].`);
      }
      const wall = {
        id,
        start: op.start,
        end: op.end,
        thickness: op.thickness ?? (op.kind === 'exterior' ? 0.2 : op.kind === 'load_bearing' ? 0.24 : 0.12),
        ...(op.height != null ? { height: op.height } : {}),
        kind: op.kind || 'partition',
        material: op.material || 'warm_white',
        ...(op.rooms ? { rooms: op.rooms } : {}),
        ...(op.confidence != null ? { confidence: op.confidence } : {}),
        ...(op.uncertain != null ? { uncertain: op.uncertain } : {}),
        ...(op.notes ? { notes: op.notes } : {}),
      };
      floor.walls.push(wall);
      return { op: op.op, floorId: floor.id, objectId: id };
    }

    case 'update_wall': {
      const hit = findObjectById(plan, op.wallId || op.id);
      const patch = op.patch || op;
      if (hit && hit.kind === 'wall') {
        const w = hit.item;
        for (const field of ['start', 'end', 'thickness', 'height', 'kind', 'material', 'rooms', 'confidence', 'estimated', 'uncertain', 'notes']) {
          if (patch[field] !== undefined) w[field] = patch[field];
        }
        return { op: op.op, floorId: hit.floor.id, objectId: w.id };
      }
      // Allow updating a derived wall by materializing an explicit override record
      const norm = normalizeFloorPlan(plan);
      for (let fi = 0; fi < norm.floors.length; fi++) {
        const dw = norm.floors[fi].walls.find((w) => w.id === (op.wallId || op.id));
        if (dw) {
          const floor = ensureFloorArrays(plan.floors[fi]);
          const override = {
            id: dw.id,
            start: patch.start || dw.start,
            end: patch.end || dw.end,
            thickness: patch.thickness ?? dw.thickness,
            height: patch.height ?? dw.height,
            kind: patch.kind ?? dw.kind,
            material: patch.material ?? dw.material,
            rooms: dw.rooms,
            ...(patch.confidence != null ? { confidence: patch.confidence } : {}),
            ...(patch.uncertain != null ? { uncertain: patch.uncertain } : {}),
            ...(patch.notes != null ? { notes: patch.notes } : {}),
          };
          floor.walls.push(override);
          return { op: op.op, floorId: floor.id, objectId: override.id };
        }
      }
      throw new Error(`Wall "${op.wallId || op.id}" not found.`);
    }

    case 'add_door':
    case 'add_window':
    case 'add_opening': {
      const floor = ensureFloorArrays(getFloor(plan, op.floorId));
      const kind = op.op === 'add_door' ? 'door' : op.op === 'add_window' ? 'window' : (op.kind || 'opening');
      const id = op.id || makeUniqueId(plan, kind);
      if (findObjectById(plan, id)) throw new Error(`Opening id "${id}" already exists.`);
      const opening = {
        id,
        kind,
        subtype: op.subtype || (kind === 'door' ? 'single' : kind === 'window' ? 'standard' : 'open_passage'),
        ...(op.wallId ? { wallId: op.wallId } : {}),
        ...(op.offset != null ? { offset: op.offset } : {}),
        ...(op.width != null ? { width: op.width } : {}),
        ...(op.from ? { from: op.from } : {}),
        ...(op.to ? { to: op.to } : {}),
        ...(op.sillHeight != null ? { sillHeight: op.sillHeight } : {}),
        ...(op.height != null ? { height: op.height } : {}),
        ...(op.swing ? { swing: op.swing } : {}),
        ...(op.bayDepth != null ? { bayDepth: op.bayDepth } : {}),
        ...(op.material ? { material: op.material } : {}),
        ...(op.confidence != null ? { confidence: op.confidence } : {}),
        ...(op.estimated != null ? { estimated: op.estimated } : {}),
        ...(op.uncertain != null ? { uncertain: op.uncertain } : {}),
        ...(op.notes ? { notes: op.notes } : {}),
      };
      floor.openings.push(opening);
      return { op: op.op, floorId: floor.id, objectId: id };
    }

    case 'update_opening': {
      const hit = findObjectById(plan, op.openingId || op.id);
      if (!hit || hit.kind !== 'opening') throw new Error(`Opening "${op.openingId || op.id}" not found.`);
      const patch = op.patch || op;
      const o = hit.item;
      for (const field of ['kind', 'subtype', 'wallId', 'offset', 'width', 'from', 'to', 'sillHeight', 'height', 'swing', 'bayDepth', 'material', 'confidence', 'estimated', 'uncertain', 'notes']) {
        if (patch[field] !== undefined) o[field] = patch[field];
      }
      return { op: op.op, floorId: hit.floor.id, objectId: o.id };
    }

    case 'add_furniture': {
      const floor = ensureFloorArrays(getFloor(plan, op.floorId));
      const canonical = resolveFurnitureType(op.type) || op.type;
      const spec = getFurnitureSpec(canonical);
      const id = op.id || makeUniqueId(plan, canonical || 'furniture');
      if (findObjectById(plan, id)) throw new Error(`Furniture id "${id}" already exists.`);
      if (!Array.isArray(op.position) || op.position.length !== 2) {
        throw new Error(`add_furniture "${id}" requires position: [x, z].`);
      }
      const item = {
        id,
        type: canonical,
        ...(op.subtype ? { subtype: op.subtype } : spec?.subtypes?.[0] ? { subtype: spec.subtypes[0] } : {}),
        ...(op.name ? { name: op.name } : {}),
        ...(op.roomId ? { roomId: op.roomId } : {}),
        position: [roundM(op.position[0]), roundM(op.position[1])],
        ...(op.elevation != null ? { elevation: op.elevation } : {}),
        rotation: op.rotation ?? 0,
        dimensions: {
          width: op.dimensions?.width ?? op.width ?? spec?.dimensions.width ?? 0.8,
          depth: op.dimensions?.depth ?? op.depth ?? spec?.dimensions.depth ?? 0.6,
          height: op.dimensions?.height ?? op.height ?? spec?.dimensions.height ?? 0.75,
        },
        ...(op.material ? { material: op.material } : {}),
        ...(op.color ? { color: op.color } : {}),
        ...(op.deviceAnchorId ? { deviceAnchorId: op.deviceAnchorId } : {}),
        ...(op.tags ? { tags: op.tags } : {}),
        ...(op.confidence != null ? { confidence: op.confidence } : {}),
        ...(op.estimated != null ? { estimated: op.estimated } : {}),
        ...(op.uncertain != null ? { uncertain: op.uncertain } : {}),
        ...(op.notes ? { notes: op.notes } : {}),
      };
      floor.furniture.push(item);
      return { op: op.op, floorId: floor.id, objectId: id };
    }

    case 'move_furniture': {
      const hit = findObjectById(plan, op.furnitureId || op.id);
      if (!hit || hit.kind !== 'furniture') throw new Error(`Furniture "${op.furnitureId || op.id}" not found.`);
      if (Array.isArray(op.position) && op.position.length === 2) {
        hit.item.position = [roundM(op.position[0]), roundM(op.position[1])];
      } else if (Array.isArray(op.delta) && op.delta.length === 2) {
        hit.item.position = [roundM(hit.item.position[0] + op.delta[0]), roundM(hit.item.position[1] + op.delta[1])];
      } else {
        throw new Error('move_furniture requires position [x,z] or delta [dx,dz].');
      }
      if (op.elevation != null) hit.item.elevation = op.elevation;
      if (op.roomId !== undefined) hit.item.roomId = op.roomId;
      return { op: op.op, floorId: hit.floor.id, objectId: hit.item.id, position: hit.item.position };
    }

    case 'resize_furniture': {
      const hit = findObjectById(plan, op.furnitureId || op.id);
      if (!hit || hit.kind !== 'furniture') throw new Error(`Furniture "${op.furnitureId || op.id}" not found.`);
      hit.item.dimensions ||= {};
      const src = op.dimensions || op;
      for (const dim of ['width', 'depth', 'height']) {
        if (Number.isFinite(src[dim])) hit.item.dimensions[dim] = roundM(src[dim]);
      }
      return { op: op.op, floorId: hit.floor.id, objectId: hit.item.id, dimensions: hit.item.dimensions };
    }

    case 'rotate_furniture': {
      const hit = findObjectById(plan, op.furnitureId || op.id);
      if (!hit || hit.kind !== 'furniture') throw new Error(`Furniture "${op.furnitureId || op.id}" not found.`);
      if (Number.isFinite(op.rotation)) {
        hit.item.rotation = ((op.rotation % 360) + 360) % 360;
      } else if (Number.isFinite(op.delta)) {
        hit.item.rotation = (((hit.item.rotation || 0) + op.delta) % 360 + 360) % 360;
      } else {
        throw new Error('rotate_furniture requires numeric rotation or delta (degrees).');
      }
      return { op: op.op, floorId: hit.floor.id, objectId: hit.item.id, rotation: hit.item.rotation };
    }

    case 'update_furniture': {
      const hit = findObjectById(plan, op.furnitureId || op.id);
      if (!hit || hit.kind !== 'furniture') throw new Error(`Furniture "${op.furnitureId || op.id}" not found.`);
      const patch = op.patch || op;
      for (const field of ['type', 'subtype', 'name', 'roomId', 'position', 'elevation', 'rotation', 'dimensions', 'material', 'color', 'deviceAnchorId', 'tags', 'confidence', 'estimated', 'uncertain', 'notes']) {
        if (patch[field] !== undefined) hit.item[field] = patch[field];
      }
      return { op: op.op, floorId: hit.floor.id, objectId: hit.item.id };
    }

    case 'clear_furniture': {
      // Supports clearing a single room, clearing decorative items, or clearing by tag/type
      let removed = 0;
      const targetFloors = op.floorId ? [getFloor(plan, op.floorId)] : plan.floors;
      for (const floor of targetFloors) {
        const before = (floor.furniture || []).length;
        floor.furniture = (floor.furniture || []).filter((item) => {
          if (op.roomId && item.roomId !== op.roomId) return true;
          if (op.decorativeOnly) {
            const isDecor = DECORATIVE_TYPES.has(item.type) || (Array.isArray(item.tags) && item.tags.includes('decorative'));
            return !isDecor;
          }
          if (Array.isArray(op.types) && op.types.length && !op.types.includes(item.type)) return true;
          return false;
        });
        removed += before - floor.furniture.length;
      }
      return { op: op.op, removedCount: removed };
    }

    case 'add_device_anchor': {
      const floor = ensureFloorArrays(getFloor(plan, op.floorId));
      const id = op.id || makeUniqueId(plan, `${op.roomId || 'dev'}_${op.kind || 'light'}`);
      if (findObjectById(plan, id)) throw new Error(`DeviceAnchor id "${id}" already exists.`);
      const anchor = {
        id,
        name: op.name || id,
        kind: op.kind || 'light',
        subtype: op.subtype || (op.kind === 'light' ? 'ceiling' : 'standard'),
        roomId: op.roomId,
        position: op.position,
        ...(op.elevation != null ? { elevation: op.elevation } : {}),
        ...(op.rotation != null ? { rotation: op.rotation } : {}),
        ...(op.length != null ? { length: op.length } : {}),
        ...(op.capabilities ? { capabilities: op.capabilities } : {}),
        ...(op.suggestedHaEntityId ? { suggestedHaEntityId: op.suggestedHaEntityId } : {}),
        ...(op.notes ? { notes: op.notes } : {}),
      };
      floor.deviceAnchors.push(anchor);
      return { op: op.op, floorId: floor.id, objectId: id };
    }

    case 'set_floor_material': {
      if (!op.material) throw new Error('set_floor_material requires material id.');
      let updated = 0;
      const targetFloors = op.floorId ? [getFloor(plan, op.floorId)] : plan.floors;
      for (const floor of targetFloors) {
        for (const room of floor.rooms || []) {
          if (op.roomId && room.id !== op.roomId) continue;
          if (Array.isArray(op.roomTypes) && op.roomTypes.length && !op.roomTypes.includes(room.type)) continue;
          room.floorMaterial = op.material;
          updated++;
        }
      }
      return { op: op.op, updatedRooms: updated, material: op.material };
    }

    case 'set_theme': {
      plan.theme = op.theme;
      return { op: op.op, theme: op.theme };
    }

    case 'calibrate_scale': {
      // Scale entire plan uniformly based on either explicit factor or known wall length
      let factor = Number(op.factor);
      let refDesc = op.description || 'Manual scale calibration';
      if (!Number.isFinite(factor) && op.wallId && Number.isFinite(op.realLengthMeters)) {
        const norm = normalizeFloorPlan(plan);
        let wall = null;
        for (const f of norm.floors) {
          wall = f.walls.find((w) => w.id === op.wallId);
          if (wall) break;
        }
        if (!wall || wall.length <= 0.01) throw new Error(`Wall "${op.wallId}" not found for calibration.`);
        factor = op.realLengthMeters / wall.length;
        refDesc = `Wall ${op.wallId} calibrated to ${op.realLengthMeters}m`;
      } else if (!Number.isFinite(factor) && Number.isFinite(op.currentLengthMeters) && Number.isFinite(op.realLengthMeters)) {
        factor = op.realLengthMeters / op.currentLengthMeters;
      }
      if (!Number.isFinite(factor) || factor <= 0.05 || factor > 20) {
        throw new Error(`Invalid scale calibration factor: ${factor}.`);
      }
      const origin = [0, 0];
      for (const f of plan.floors) {
        for (const r of f.rooms || []) r.polygon = r.polygon.map((p) => scalePoint(p, factor, origin));
        for (const w of f.walls || []) {
          w.start = scalePoint(w.start, factor, origin);
          w.end = scalePoint(w.end, factor, origin);
        }
        for (const o of f.openings || []) {
          if (Array.isArray(o.from)) o.from = scalePoint(o.from, factor, origin);
          if (Array.isArray(o.to)) o.to = scalePoint(o.to, factor, origin);
          if (Number.isFinite(o.offset)) o.offset = roundM(o.offset * factor);
          if (Number.isFinite(o.width)) o.width = roundM(o.width * factor);
        }
        for (const item of f.furniture || []) {
          item.position = scalePoint(item.position, factor, origin);
        }
        for (const a of f.deviceAnchors || []) {
          a.position = scalePoint(a.position, factor, origin);
        }
      }
      plan.metadata = {
        ...(plan.metadata || {}),
        scaleCalibrated: true,
        estimatedDimensions: false,
        scaleReference: {
          description: refDesc,
          ...(op.wallId ? { wallId: op.wallId } : {}),
          ...(Number.isFinite(op.realLengthMeters) ? { measuredMeters: op.realLengthMeters } : {}),
        },
      };
      return { op: op.op, factor: roundM(factor, 5) };
    }

    case 'remove_object': {
      const id = op.objectId || op.id;
      const hit = findObjectById(plan, id);
      if (!hit) throw new Error(`Object "${id}" not found.`);
      if (hit.kind === 'floor') {
        if (plan.floors.length <= 1) throw new Error('Cannot remove the only floor in the plan.');
        plan.floors.splice(hit.floorIndex, 1);
      } else {
        hit.list.splice(hit.index, 1);
      }
      return { op: op.op, removedKind: hit.kind, objectId: id };
    }

    default:
      throw new Error(`Unsupported operation "${op.op}".`);
  }
}

/**
 * Execute a batch of operations atomically against a plan.
 * Fails cleanly without mutating the caller's original plan if any operation errors
 * or if `strictValidation` is true and validation fails.
 */
export function applyOperations(inputPlan, operations, options = {}) {
  const {
    dryRun = false,
    expectedRevision = null,
    strictValidation = false,
  } = options;

  const currentRev = inputPlan?.metadata?.revision ?? 0;
  if (expectedRevision !== null && expectedRevision !== undefined && currentRev !== expectedRevision) {
    return {
      ok: false,
      error: {
        code: 'REVISION_CONFLICT',
        message: `Expected revision ${expectedRevision}, but current revision is ${currentRev}.`,
        suggestion: 'Fetch the latest plan with get_plan or get_plan_summary and retry with the updated revision.',
      },
      currentRevision: currentRev,
    };
  }

  if (!Array.isArray(operations) || operations.length === 0) {
    return {
      ok: false,
      error: {
        code: 'EMPTY_OPERATIONS',
        message: 'operations must be a non-empty array.',
        suggestion: 'Provide one or more modeling operations.',
      },
    };
  }

  const working = structuredClone(inputPlan);
  const results = [];

  try {
    for (let i = 0; i < operations.length; i++) {
      results.push(applySingleOp(working, operations[i]));
    }
  } catch (err) {
    return {
      ok: false,
      rolledBack: true,
      failedOperationIndex: results.length,
      error: {
        code: 'OPERATION_FAILED',
        message: err.message,
        suggestion: 'Inspect the failing operation parameters and retry; no partial changes were applied.',
      },
    };
  }

  const validation = validateFloorPlan(working);
  if (strictValidation && !validation.valid) {
    return {
      ok: false,
      rolledBack: true,
      error: {
        code: 'VALIDATION_FAILED',
        message: `Transaction produced ${validation.errorCount} validation error(s).`,
        suggestion: 'Fix the reported validation issues or run with strictValidation: false on a draft and call repair_plan.',
      },
      validation,
    };
  }

  if (!dryRun) {
    working.metadata = {
      ...(working.metadata || {}),
      revision: currentRev + 1,
      updatedAt: new Date().toISOString(),
    };
  }

  return {
    ok: true,
    dryRun,
    revision: dryRun ? currentRev : working.metadata.revision,
    appliedCount: results.length,
    results,
    plan: working,
    validation,
  };
}

/**
 * Apply a structured JSON Merge / Patch object (RFC 7396-like + ID-keyed array updates)
 * for low-token incremental edits.
 */
export function applyPlanPatch(inputPlan, patch, options = {}) {
  const { dryRun = false, expectedRevision = null, strictValidation = false } = options;
  const currentRev = inputPlan?.metadata?.revision ?? 0;
  if (expectedRevision !== null && expectedRevision !== undefined && currentRev !== expectedRevision) {
    return {
      ok: false,
      error: {
        code: 'REVISION_CONFLICT',
        message: `Expected revision ${expectedRevision}, but current revision is ${currentRev}.`,
        suggestion: 'Refresh the plan revision before patching.',
      },
    };
  }

  const working = structuredClone(inputPlan);
  try {
    if (patch.name !== undefined) working.name = patch.name;
    if (patch.theme !== undefined) working.theme = patch.theme;
    if (patch.camera !== undefined) working.camera = { ...(working.camera || {}), ...patch.camera };
    if (patch.metadata !== undefined) working.metadata = { ...(working.metadata || {}), ...patch.metadata };
    if (Array.isArray(patch.materials)) working.materials = patch.materials;

    if (Array.isArray(patch.floors)) {
      for (const fp of patch.floors) {
        if (!fp?.id) throw new Error('Each floor patch must specify "id".');
        let floor = working.floors.find((f) => f.id === fp.id);
        if (!floor) {
          floor = { id: fp.id, name: fp.name || fp.id, height: fp.height ?? 2.8, rooms: [], walls: [], openings: [], furniture: [], deviceAnchors: [] };
          working.floors.push(floor);
        }
        for (const k of ['name', 'height', 'levelIndex', 'elevation', 'interiorWallHeight', 'slabThickness', 'haFloorId']) {
          if (fp[k] !== undefined) floor[k] = fp[k];
        }
        for (const coll of ['rooms', 'walls', 'openings', 'furniture', 'deviceAnchors']) {
          if (!Array.isArray(fp[coll])) continue;
          floor[coll] ||= [];
          for (const entry of fp[coll]) {
            if (!entry?.id) throw new Error(`Each item in floor.${coll} patch must specify "id".`);
            const idx = floor[coll].findIndex((x) => x.id === entry.id);
            if (entry._delete === true) {
              if (idx !== -1) floor[coll].splice(idx, 1);
            } else if (idx !== -1) {
              floor[coll][idx] = { ...floor[coll][idx], ...entry };
            } else {
              floor[coll].push(entry);
            }
          }
        }
      }
    }
  } catch (err) {
    return {
      ok: false,
      rolledBack: true,
      error: { code: 'PATCH_FAILED', message: err.message, suggestion: 'Ensure each patched floor and child entity includes a valid "id".' },
    };
  }

  const validation = validateFloorPlan(working);
  if (strictValidation && !validation.valid) {
    return {
      ok: false,
      rolledBack: true,
      error: { code: 'VALIDATION_FAILED', message: `Patch produced ${validation.errorCount} validation error(s).` },
      validation,
    };
  }

  if (!dryRun) {
    working.metadata = { ...(working.metadata || {}), revision: currentRev + 1, updatedAt: new Date().toISOString() };
  }

  return {
    ok: true,
    dryRun,
    revision: dryRun ? currentRev : working.metadata.revision,
    plan: working,
    validation,
  };
}

/**
 * Produce a compact, token-efficient summary of a floor plan for AI context windows.
 */
export function summarizePlan(plan) {
  const validation = validateFloorPlan(plan);
  const norm = validation.normalized || normalizeFloorPlan(plan);
  return {
    schemaVersion: norm.schemaVersion || SCHEMA_VERSION,
    id: norm.id,
    name: norm.name,
    units: norm.units,
    theme: norm.theme,
    revision: norm.metadata?.revision ?? 0,
    totalAreaM2: norm.totalArea,
    bounds: {
      width: roundM(norm.bounds.width, 2),
      depth: roundM(norm.bounds.depth, 2),
      minX: roundM(norm.bounds.minX, 2),
      minZ: roundM(norm.bounds.minZ, 2),
      maxX: roundM(norm.bounds.maxX, 2),
      maxZ: roundM(norm.bounds.maxZ, 2),
    },
    scaleCalibrated: Boolean(norm.metadata?.scaleCalibrated),
    estimatedDimensions: Boolean(norm.metadata?.estimatedDimensions),
    valid: validation.valid,
    errorCount: validation.errorCount,
    warningCount: validation.warningCount,
    uncertainItems: norm.metadata?.uncertainItems || [],
    floors: norm.floors.map((f) => ({
      id: f.id,
      name: f.name,
      height: f.height,
      areaM2: f.totalArea,
      haFloorId: f.haFloorId || null,
      rooms: f.rooms.map((r) => ({
        id: r.id,
        name: r.name,
        type: r.type,
        areaM2: r.area,
        floorMaterial: r.floorMaterial,
        haAreaId: r.haAreaId || null,
        bounds: [roundM(r.bounds.minX, 2), roundM(r.bounds.minZ, 2), roundM(r.bounds.width, 2), roundM(r.bounds.depth, 2)],
        ...(r.uncertain ? { uncertain: true } : {}),
      })),
      wallCount: f.walls.length,
      sharedWallCount: f.walls.filter((w) => w.rooms.length > 1).length,
      openings: f.openings.map((o) => ({
        id: o.id,
        kind: o.kind,
        subtype: o.subtype,
        wallId: o.wallId,
        width: o.width,
        from: o.from,
        to: o.to,
      })),
      furniture: f.furniture.map((item) => ({
        id: item.id,
        type: item.type,
        roomId: item.roomId,
        position: item.position,
        rotation: item.rotation,
        size: [item.dimensions.width, item.dimensions.depth, item.dimensions.height],
      })),
      deviceAnchors: f.deviceAnchors.map((a) => ({
        id: a.id,
        name: a.name,
        kind: a.kind,
        roomId: a.roomId,
        position: a.position,
      })),
    })),
  };
}
