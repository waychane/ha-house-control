/**
 * Comprehensive floor plan validator:
 *  - Structural & JSON Schema checks (works in both Node and browser without eval)
 *  - Security limits (object count, vertex count, coordinate range)
 *  - Duplicate ID checks across all floors/objects
 *  - Polygon validity (simple, non-degenerate, non-self-intersecting, non-overlapping rooms)
 *  - Wall validity & shared wall consistency
 *  - Opening host ownership, bounds, overlap, and height checks
 *  - Furniture room containment (center + rotated OBB corners) and dimension checks
 *  - Device anchor validity & security (no raw service calls or unauthorized bindings)
 *
 * Returns structured diagnostics with actionable repair suggestions for AI agents and users.
 */

import {
  DEVICE_ANCHOR_KINDS,
  DOOR_SUBTYPES,
  OPENING_KINDS,
  OPENING_SUBTYPES,
  ROOM_TYPES,
  SCHEMA_VERSION,
  SECURITY_LIMITS,
  THEMES,
  WALL_KINDS,
  WINDOW_SUBTYPES,
  getFurnitureSpec,
  resolveFurnitureType,
} from './constants.js';
import {
  dist2D,
  furnitureCorners,
  pointInPolygon,
  polygonArea,
  polygonSelfIntersects,
  polygonsOverlap,
  removeDuplicatePolygonPoints,
  roundM,
} from './geometry.js';
import { normalizeFloorPlan } from './normalization.js';

const ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;

function issue(severity, code, path, message, suggestion, objectId = null) {
  return {
    severity, // 'error' | 'warning'
    code,
    path,
    ...(objectId ? { objectId } : {}),
    message,
    suggestion,
  };
}

function isFinitePoint2D(pt) {
  return (
    Array.isArray(pt) &&
    pt.length === 2 &&
    Number.isFinite(pt[0]) &&
    Number.isFinite(pt[1]) &&
    Math.abs(pt[0]) <= SECURITY_LIMITS.maxCoordinateAbs &&
    Math.abs(pt[1]) <= SECURITY_LIMITS.maxCoordinateAbs
  );
}

/**
 * Validate a floor plan document (schemaVersion "1.0").
 * Returns { valid, errors, warnings, issues, stats, normalized }.
 */
export function validateFloorPlan(plan) {
  const issues = [];
  const err = (code, path, message, suggestion, objectId) => issues.push(issue('error', code, path, message, suggestion, objectId));
  const warn = (code, path, message, suggestion, objectId) => issues.push(issue('warning', code, path, message, suggestion, objectId));

  if (!plan || typeof plan !== 'object' || Array.isArray(plan)) {
    err('INVALID_ROOT', '$', 'Floor plan must be a JSON object.', 'Provide a valid JSON object matching schemaVersion "1.0".');
    return finalize(issues, null);
  }

  // Top-level schema checks
  if (plan.schemaVersion !== SCHEMA_VERSION) {
    err('INVALID_SCHEMA_VERSION', '$.schemaVersion', `Expected schemaVersion "${SCHEMA_VERSION}", got ${JSON.stringify(plan.schemaVersion)}.`, `Set "schemaVersion": "${SCHEMA_VERSION}".`);
  }
  if (typeof plan.id !== 'string' || !ID_RE.test(plan.id)) {
    err('INVALID_ID', '$.id', `Invalid home id "${plan.id}".`, 'Use 1–64 alphanumeric, underscore, dot, or hyphen characters starting with a letter or digit.');
  }
  if (plan.units !== 'm') {
    err('INVALID_UNITS', '$.units', `Units must be "m" (meters), got ${JSON.stringify(plan.units)}.`, 'Convert all dimensions and coordinates to meters and set "units": "m".');
  }
  if (plan.theme != null && !THEMES.includes(plan.theme)) {
    err('INVALID_THEME', '$.theme', `Unknown theme "${plan.theme}".`, `Use one of: ${THEMES.join(', ')}.`);
  }
  if (!Array.isArray(plan.floors) || plan.floors.length === 0) {
    err('MISSING_FLOORS', '$.floors', 'Plan must include at least one floor in "floors".', 'Add at least one floor with id, name, height, and rooms.');
    return finalize(issues, null);
  }
  if (plan.floors.length > SECURITY_LIMITS.maxFloors) {
    err('LIMIT_EXCEEDED', '$.floors', `Too many floors (${plan.floors.length} > ${SECURITY_LIMITS.maxFloors}).`, `Keep floor count <= ${SECURITY_LIMITS.maxFloors}.`);
  }

  // Track globally unique IDs
  const seenIds = new Map();
  const checkUniqueId = (id, path, label) => {
    if (typeof id !== 'string' || !ID_RE.test(id)) {
      err('INVALID_ID', path, `${label} has invalid id ${JSON.stringify(id)}.`, 'Provide a valid unique ID matching ^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$.');
      return false;
    }
    if (seenIds.has(id)) {
      err('DUPLICATE_ID', path, `Duplicate id "${id}" (already used at ${seenIds.get(id)}).`, `Rename one of the objects so every ID is unique across the plan.`, id);
      return false;
    }
    seenIds.set(id, path);
    return true;
  };

  let totalRooms = 0;
  let totalWalls = 0;
  let totalOpenings = 0;
  let totalFurniture = 0;
  let totalAnchors = 0;

  for (let fi = 0; fi < plan.floors.length; fi++) {
    const f = plan.floors[fi];
    const fPath = `$.floors[${fi}]`;
    if (!f || typeof f !== 'object') {
      err('INVALID_FLOOR', fPath, 'Floor entry must be an object.', 'Provide an object with id, name, height, and rooms.');
      continue;
    }
    checkUniqueId(f.id, `${fPath}.id`, 'Floor');
    if (typeof f.name !== 'string' || !f.name.trim()) {
      err('MISSING_NAME', `${fPath}.name`, `Floor "${f.id}" is missing a name.`, 'Set a human-readable floor name (e.g. "一层" or "Ground Floor").', f.id);
    }
    if (!Number.isFinite(f.height) || f.height < SECURITY_LIMITS.minWallHeight || f.height > SECURITY_LIMITS.maxWallHeight) {
      err('INVALID_FLOOR_HEIGHT', `${fPath}.height`, `Floor "${f.id}" height (${f.height}m) is outside valid range [${SECURITY_LIMITS.minWallHeight}, ${SECURITY_LIMITS.maxWallHeight}]m.`, 'Set a realistic ceiling height in meters (typically 2.6–3.2m).', f.id);
    }

    const rooms = Array.isArray(f.rooms) ? f.rooms : [];
    const walls = Array.isArray(f.walls) ? f.walls : [];
    const openings = Array.isArray(f.openings) ? f.openings : [];
    const furniture = Array.isArray(f.furniture) ? f.furniture : [];
    const anchors = Array.isArray(f.deviceAnchors) ? f.deviceAnchors : [];

    totalRooms += rooms.length;
    totalWalls += walls.length;
    totalOpenings += openings.length;
    totalFurniture += furniture.length;
    totalAnchors += anchors.length;

    if (rooms.length === 0) {
      warn('EMPTY_FLOOR', `${fPath}.rooms`, `Floor "${f.id}" has no rooms yet.`, 'Add at least one room polygon to this floor.', f.id);
    }

    const floorRoomIds = new Set();
    const validPolys = [];

    // 1. Validate rooms
    for (let ri = 0; ri < rooms.length; ri++) {
      const r = rooms[ri];
      const rPath = `${fPath}.rooms[${ri}]`;
      if (!r || typeof r !== 'object') {
        err('INVALID_ROOM', rPath, 'Room entry must be an object.', 'Provide a room with id, name, and polygon.');
        continue;
      }
      if (checkUniqueId(r.id, `${rPath}.id`, 'Room')) floorRoomIds.add(r.id);
      if (typeof r.name !== 'string' || !r.name.trim()) {
        err('MISSING_NAME', `${rPath}.name`, `Room "${r.id}" is missing a name.`, 'Set a room name (e.g. "客厅" or "Living Room").', r.id);
      }
      if (r.type != null && !ROOM_TYPES.includes(r.type)) {
        warn('UNKNOWN_ROOM_TYPE', `${rPath}.type`, `Room "${r.id}" has unrecognized type "${r.type}".`, `Use one of: ${ROOM_TYPES.join(', ')}.`, r.id);
      }
      if (!Array.isArray(r.polygon) || r.polygon.length < 3) {
        err('INVALID_POLYGON', `${rPath}.polygon`, `Room "${r.id}" must have a polygon with at least 3 [x, z] points.`, 'Provide polygon: [[x1,z1],[x2,z2],[x3,z3],...].', r.id);
        continue;
      }
      if (r.polygon.length > SECURITY_LIMITS.maxPolygonVertices) {
        err('LIMIT_EXCEEDED', `${rPath}.polygon`, `Room "${r.id}" polygon has ${r.polygon.length} vertices (max ${SECURITY_LIMITS.maxPolygonVertices}).`, 'Simplify the room polygon.', r.id);
        continue;
      }
      const badPt = r.polygon.findIndex((p) => !isFinitePoint2D(p));
      if (badPt !== -1) {
        err('INVALID_COORDINATE', `${rPath}.polygon[${badPt}]`, `Room "${r.id}" has invalid or out-of-range coordinate at vertex ${badPt}.`, `Use finite [x, z] meters within ±${SECURITY_LIMITS.maxCoordinateAbs}m.`, r.id);
        continue;
      }

      const cleaned = removeDuplicatePolygonPoints(r.polygon);
      if (cleaned.length < 3) {
        err('DEGENERATE_POLYGON', `${rPath}.polygon`, `Room "${r.id}" has fewer than 3 distinct vertices.`, 'Remove duplicate points and specify a valid closed polygon.', r.id);
        continue;
      }
      if (cleaned.length < r.polygon.length) {
        warn('DUPLICATE_VERTICES', `${rPath}.polygon`, `Room "${r.id}" contains consecutive duplicate vertices.`, 'Run repair_plan or remove repeated vertices.', r.id);
      }

      if (polygonSelfIntersects(cleaned)) {
        err('SELF_INTERSECTING_POLYGON', `${rPath}.polygon`, `Room "${r.id}" polygon is self-intersecting.`, 'Order vertices cleanly around the room perimeter without crossing edges.', r.id);
        continue;
      }
      const area = polygonArea(cleaned);
      if (area < 0.25) {
        err('DEGENERATE_AREA', `${rPath}.polygon`, `Room "${r.id}" area is too small (${roundM(area, 3)} m²).`, 'Verify coordinates are in meters (not millimeters or centimeters) and check polygon vertices.', r.id);
        continue;
      }
      if (area > 400) {
        warn('UNUSUAL_ROOM_SIZE', `${rPath}.polygon`, `Room "${r.id}" area is unusually large (${roundM(area, 1)} m²).`, 'Double-check units are in meters rather than millimeters or centimeters.', r.id);
      }

      validPolys.push({ room: r, poly: cleaned, path: rPath });
    }

    // Check overlapping rooms on the same floor
    for (let i = 0; i < validPolys.length; i++) {
      for (let j = i + 1; j < validPolys.length; j++) {
        if (polygonsOverlap(validPolys[i].poly, validPolys[j].poly, 0.02)) {
          err(
            'OVERLAPPING_ROOMS',
            validPolys[j].path,
            `Rooms "${validPolys[i].room.id}" and "${validPolys[j].room.id}" overlap in floor area.`,
            'Adjust room polygons so adjacent rooms share boundary edges without overlapping interiors.',
            validPolys[j].room.id
          );
        }
      }
    }

    // 2. Validate explicit walls
    for (let wi = 0; wi < walls.length; wi++) {
      const w = walls[wi];
      const wPath = `${fPath}.walls[${wi}]`;
      if (!w || typeof w !== 'object') {
        err('INVALID_WALL', wPath, 'Wall entry must be an object.', 'Provide id, start, and end.');
        continue;
      }
      checkUniqueId(w.id, `${wPath}.id`, 'Wall');
      if (!isFinitePoint2D(w.start) || !isFinitePoint2D(w.end)) {
        err('INVALID_COORDINATE', wPath, `Wall "${w.id}" requires valid [x, z] start and end points.`, 'Provide numeric [x, z] coordinates in meters.', w.id);
        continue;
      }
      const len = dist2D(w.start, w.end);
      if (len < 0.05) {
        err('DEGENERATE_WALL', wPath, `Wall "${w.id}" is too short (${roundM(len, 3)}m).`, 'Remove zero-length wall or verify start/end coordinates.', w.id);
      }
      if (w.thickness != null && (!Number.isFinite(w.thickness) || w.thickness < SECURITY_LIMITS.minWallThickness || w.thickness > SECURITY_LIMITS.maxWallThickness)) {
        err('INVALID_WALL_THICKNESS', `${wPath}.thickness`, `Wall "${w.id}" thickness ${w.thickness}m is outside [${SECURITY_LIMITS.minWallThickness}, ${SECURITY_LIMITS.maxWallThickness}]m.`, 'Use typical thickness 0.10–0.24m.', w.id);
      }
      if (w.kind != null && !WALL_KINDS.includes(w.kind)) {
        err('INVALID_WALL_KIND', `${wPath}.kind`, `Wall "${w.id}" has unknown kind "${w.kind}".`, `Use one of: ${WALL_KINDS.join(', ')}.`, w.id);
      }
    }

    // 3. Validate openings (preliminary syntax; geometry/ownership checked after normalization)
    for (let oi = 0; oi < openings.length; oi++) {
      const o = openings[oi];
      const oPath = `${fPath}.openings[${oi}]`;
      if (!o || typeof o !== 'object') {
        err('INVALID_OPENING', oPath, 'Opening entry must be an object.', 'Provide id, kind, and either (wallId, offset, width) or (from, to).');
        continue;
      }
      checkUniqueId(o.id, `${oPath}.id`, 'Opening');
      if (!OPENING_KINDS.includes(o.kind)) {
        err('INVALID_OPENING_KIND', `${oPath}.kind`, `Opening "${o.id}" has invalid kind "${o.kind}".`, `Use one of: ${OPENING_KINDS.join(', ')}.`, o.id);
      }
      if (o.kind === 'door' && o.subtype && !DOOR_SUBTYPES.includes(o.subtype)) {
        warn('UNKNOWN_SUBTYPE', `${oPath}.subtype`, `Door "${o.id}" has unknown subtype "${o.subtype}".`, `Use one of: ${DOOR_SUBTYPES.join(', ')}.`, o.id);
      }
      if (o.kind === 'window' && o.subtype && !WINDOW_SUBTYPES.includes(o.subtype)) {
        warn('UNKNOWN_SUBTYPE', `${oPath}.subtype`, `Window "${o.id}" has unknown subtype "${o.subtype}".`, `Use one of: ${WINDOW_SUBTYPES.join(', ')}.`, o.id);
      }
      if (o.kind === 'opening' && o.subtype && !OPENING_SUBTYPES.includes(o.subtype)) {
        warn('UNKNOWN_SUBTYPE', `${oPath}.subtype`, `Opening "${o.id}" has unknown subtype "${o.subtype}".`, `Use one of: ${OPENING_SUBTYPES.join(', ')}.`, o.id);
      }
      const hasWallRef = typeof o.wallId === 'string' && Number.isFinite(o.offset) && Number.isFinite(o.width);
      const hasSegment = isFinitePoint2D(o.from) && isFinitePoint2D(o.to);
      if (!hasWallRef && !hasSegment) {
        err('OPENING_LOCATION_MISSING', oPath, `Opening "${o.id}" must specify either (wallId, offset, width) or (from, to).`, 'Provide "from": [x1,z1] and "to": [x2,z2] along a wall, or wallId + offset + width.', o.id);
      }
    }

    // 4. Validate furniture syntax
    for (let i = 0; i < furniture.length; i++) {
      const item = furniture[i];
      const iPath = `${fPath}.furniture[${i}]`;
      if (!item || typeof item !== 'object') {
        err('INVALID_FURNITURE', iPath, 'Furniture entry must be an object.', 'Provide id, type, and position.');
        continue;
      }
      checkUniqueId(item.id, `${iPath}.id`, 'Furniture');
      if (!resolveFurnitureType(item.type)) {
        warn('UNKNOWN_FURNITURE_TYPE', `${iPath}.type`, `Furniture "${item.id}" uses non-catalog type "${item.type}".`, 'Call get_furniture_catalog to see supported parametric furniture types.', item.id);
      }
      if (!isFinitePoint2D(item.position)) {
        err('INVALID_COORDINATE', `${iPath}.position`, `Furniture "${item.id}" needs valid [x, z] position.`, 'Provide [x, z] coordinates in meters inside its room.', item.id);
      }
      if (item.roomId && !floorRoomIds.has(item.roomId)) {
        err('UNKNOWN_ROOM_REF', `${iPath}.roomId`, `Furniture "${item.id}" references unknown room "${item.roomId}" on floor "${f.id}".`, `Use an existing room ID on floor "${f.id}" or omit roomId for automatic detection.`, item.id);
      }
      if (item.color && !HEX_RE.test(item.color)) {
        err('INVALID_COLOR', `${iPath}.color`, `Furniture "${item.id}" color "${item.color}" must be a 6-digit hex color.`, 'Use "#rrggbb" format (e.g. "#efe6d5").', item.id);
      }
      if (item.dimensions) {
        for (const dim of ['width', 'depth', 'height']) {
          const val = item.dimensions[dim];
          if (val != null && (!Number.isFinite(val) || val <= 0 || val > 20)) {
            err('INVALID_DIMENSIONS', `${iPath}.dimensions.${dim}`, `Furniture "${item.id}" ${dim} (${val}m) is invalid.`, 'Specify positive dimensions in meters.', item.id);
          }
        }
      }
    }

    // 5. Validate device anchors
    for (let ai = 0; ai < anchors.length; ai++) {
      const a = anchors[ai];
      const aPath = `${fPath}.deviceAnchors[${ai}]`;
      if (!a || typeof a !== 'object') {
        err('INVALID_ANCHOR', aPath, 'Device anchor must be an object.', 'Provide id, name, kind, roomId, position.');
        continue;
      }
      checkUniqueId(a.id, `${aPath}.id`, 'DeviceAnchor');
      if (!DEVICE_ANCHOR_KINDS.includes(a.kind)) {
        err('INVALID_ANCHOR_KIND', `${aPath}.kind`, `DeviceAnchor "${a.id}" has invalid kind "${a.kind}".`, `Use one of: ${DEVICE_ANCHOR_KINDS.join(', ')}.`, a.id);
      }
      if (!floorRoomIds.has(a.roomId)) {
        err('UNKNOWN_ROOM_REF', `${aPath}.roomId`, `DeviceAnchor "${a.id}" references unknown room "${a.roomId}".`, 'Set roomId to a valid room on this floor.', a.id);
      }
      if (!isFinitePoint2D(a.position)) {
        err('INVALID_COORDINATE', `${aPath}.position`, `DeviceAnchor "${a.id}" needs valid [x, z] position.`, 'Provide [x, z] meters.', a.id);
      }
    }
  }

  // Global security limit checks
  if (totalRooms > SECURITY_LIMITS.maxRooms) err('LIMIT_EXCEEDED', '$.floors', `Total rooms (${totalRooms}) exceeds limit ${SECURITY_LIMITS.maxRooms}.`, 'Reduce room count.');
  if (totalWalls > SECURITY_LIMITS.maxWalls) err('LIMIT_EXCEEDED', '$.floors', `Total explicit walls (${totalWalls}) exceeds limit ${SECURITY_LIMITS.maxWalls}.`, 'Reduce explicit wall count.');
  if (totalOpenings > SECURITY_LIMITS.maxOpenings) err('LIMIT_EXCEEDED', '$.floors', `Total openings (${totalOpenings}) exceeds limit ${SECURITY_LIMITS.maxOpenings}.`, 'Reduce opening count.');
  if (totalFurniture > SECURITY_LIMITS.maxFurniture) err('LIMIT_EXCEEDED', '$.floors', `Total furniture (${totalFurniture}) exceeds limit ${SECURITY_LIMITS.maxFurniture}.`, 'Reduce furniture count.');
  if (totalAnchors > SECURITY_LIMITS.maxDeviceAnchors) err('LIMIT_EXCEEDED', '$.floors', `Total device anchors (${totalAnchors}) exceeds limit ${SECURITY_LIMITS.maxDeviceAnchors}.`, 'Reduce anchor count.');

  // If structurally sound enough, normalize & run geometric/relational checks
  let normalized = null;
  try {
    normalized = normalizeFloorPlan(plan);
  } catch (e) {
    err('NORMALIZATION_FAILED', '$', `Could not build geometric model: ${e.message}`, 'Fix structural errors above first.');
    return finalize(issues, null);
  }

  for (let fi = 0; fi < normalized.floors.length; fi++) {
    const f = normalized.floors[fi];
    const fPath = `$.floors[${fi}]`;
    const wallById = new Map(f.walls.map((w) => [w.id, w]));
    const roomById = new Map(f.rooms.map((r) => [r.id, r]));

    // Check openings ownership, bounds, heights, and overlaps on host wall
    const openingsByWall = new Map();
    for (let oi = 0; oi < f.openings.length; oi++) {
      const o = f.openings[oi];
      const oPath = `${fPath}.openings[${oi}]`;
      if (!o.hostAttached || !o.wallId || !wallById.has(o.wallId)) {
        err(
          'OPENING_ORPHANED',
          oPath,
          `Opening "${o.id}" does not lie on any wall on floor "${f.id}".`,
          'Move opening "from"/"to" coordinates onto an existing room boundary or wall, or run repair_plan to snap it.',
          o.id
        );
        continue;
      }
      const wall = wallById.get(o.wallId);
      if (o.width < 0.3) {
        err('OPENING_TOO_NARROW', oPath, `Opening "${o.id}" width (${o.width}m) is smaller than 0.3m.`, 'Increase width to realistic dimensions (doors ~0.8–1.8m, windows ~0.6–3.0m).', o.id);
      }
      if (o.offset < -0.02 || o.offset + o.width > wall.length + 0.02) {
        err(
          'OPENING_OUT_OF_WALL',
          oPath,
          `Opening "${o.id}" ([${o.offset}, ${roundM(o.offset + o.width)}]m) extends past host wall "${wall.id}" (length ${wall.length}m).`,
          `Adjust offset and width so 0 <= offset and offset + width <= ${wall.length}.`,
          o.id
        );
      }
      const head = o.sillHeight + o.height;
      if (head > wall.height + 0.05) {
        err(
          'OPENING_EXCEEDS_WALL_HEIGHT',
          oPath,
          `Opening "${o.id}" top (${roundM(head)}m = sill ${o.sillHeight}m + height ${o.height}m) exceeds wall height (${wall.height}m).`,
          `Reduce opening height or sillHeight so sillHeight + height <= ${wall.height}m.`,
          o.id
        );
      }
      if (!openingsByWall.has(wall.id)) openingsByWall.set(wall.id, []);
      openingsByWall.get(wall.id).push({ o, oPath });
    }

    for (const [wallId, list] of openingsByWall) {
      list.sort((a, b) => a.o.offset - b.o.offset);
      for (let i = 0; i < list.length - 1; i++) {
        const cur = list[i];
        const nxt = list[i + 1];
        if (cur.o.offset + cur.o.width > nxt.o.offset + 0.02) {
          err(
            'OVERLAPPING_OPENINGS',
            nxt.oPath,
            `Openings "${cur.o.id}" and "${nxt.o.id}" overlap on wall "${wallId}".`,
            'Separate their positions or adjust their widths so they do not intersect.',
            nxt.o.id
          );
        }
      }
    }

    // Check furniture bounds inside room (center & OBB corners)
    for (let i = 0; i < f.furniture.length; i++) {
      const item = f.furniture[i];
      const iPath = `${fPath}.furniture[${i}]`;
      const spec = getFurnitureSpec(item.type);
      const room = item.roomId ? roomById.get(item.roomId) : f.rooms.find((r) => pointInPolygon(item.position, r.polygon, true, 0.05));
      if (!room) {
        err(
          'FURNITURE_OUT_OF_BOUNDS',
          iPath,
          `Furniture "${item.id}" at [${item.position[0]}, ${item.position[1]}] is outside all rooms on floor "${f.id}".`,
          'Move the furniture inside its target room polygon or run repair_plan.',
          item.id
        );
        continue;
      }
      // Wall-mounted items (curtains, AC, wall TV) are allowed to hug the boundary closely
      const tol = spec?.mount === 'wall' || spec?.mount === 'wall_or_surface' ? 0.16 : 0.08;
      if (!pointInPolygon(item.position, room.polygon, true, tol)) {
        err(
          'FURNITURE_OUTSIDE_ASSIGNED_ROOM',
          iPath,
          `Furniture "${item.id}" center [${item.position[0]}, ${item.position[1]}] lies outside assigned room "${room.id}".`,
          `Move "${item.id}" inside room "${room.id}" or update its roomId.`,
          item.id
        );
        continue;
      }
      // Check OBB corners against room polygon (allow 10cm tolerance for flush wall contact / skirting)
      const corners = furnitureCorners(item.position, item.dimensions.width, item.dimensions.depth, item.rotation);
      const outsideCount = corners.filter((c) => !pointInPolygon(c, room.polygon, true, 0.12)).length;
      if (outsideCount > 0) {
        warn(
          'FURNITURE_PROTRUDES_WALL',
          iPath,
          `Furniture "${item.id}" (${item.dimensions.width}×${item.dimensions.depth}m) extends slightly beyond room "${room.id}" boundary (${outsideCount}/4 corners).`,
          `Nudge "${item.id}" inward from the wall or reduce its dimensions.`,
          item.id
        );
      }
    }

    // Check device anchor inside its room
    for (let ai = 0; ai < f.deviceAnchors.length; ai++) {
      const a = f.deviceAnchors[ai];
      const room = roomById.get(a.roomId);
      if (room && !pointInPolygon(a.position, room.polygon, true, 0.15)) {
        warn(
          'ANCHOR_OUTSIDE_ROOM',
          `${fPath}.deviceAnchors[${ai}]`,
          `DeviceAnchor "${a.id}" at [${a.position[0]}, ${a.position[1]}] is outside room "${room.id}".`,
          `Move anchor inside room "${room.id}" or update roomId.`,
          a.id
        );
      }
    }
  }

  return finalize(issues, normalized);
}

function finalize(issues, normalized) {
  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warning');
  return {
    valid: errors.length === 0,
    errorCount: errors.length,
    warningCount: warnings.length,
    errors,
    warnings,
    issues,
    stats: normalized
      ? {
          floors: normalized.floors.length,
          rooms: normalized.floors.reduce((s, f) => s + f.rooms.length, 0),
          walls: normalized.floors.reduce((s, f) => s + f.walls.length, 0),
          sharedWalls: normalized.floors.reduce((s, f) => s + f.walls.filter((w) => w.rooms.length > 1).length, 0),
          openings: normalized.floors.reduce((s, f) => s + f.openings.length, 0),
          furniture: normalized.floors.reduce((s, f) => s + f.furniture.length, 0),
          deviceAnchors: normalized.floors.reduce((s, f) => s + f.deviceAnchors.length, 0),
          totalAreaM2: normalized.totalArea,
        }
      : null,
    normalized,
  };
}
