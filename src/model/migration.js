/**
 * Format detection and bidirectional migration between:
 *   - Legacy ha-house-control v1 format ({ rooms: [{ rect }], openings, furniture, lights })
 *   - Standardized schemaVersion "1.0" AI-Floorplan format ({ schemaVersion: "1.0", floors: [...] })
 *
 * Security invariant: imported plans NEVER transfer live HA device links into bindings.
 */

import { SCHEMA_VERSION, getFurnitureSpec, resolveFurnitureType } from './constants.js';
import { rectToPolygon, roundM } from './geometry.js';

export function isV1FloorPlan(plan) {
  return Boolean(plan && typeof plan === 'object' && plan.schemaVersion === SCHEMA_VERSION && Array.isArray(plan.floors));
}

export function isLegacyFloorPlan(plan) {
  return Boolean(plan && typeof plan === 'object' && !plan.schemaVersion && Array.isArray(plan.rooms));
}

const LEGACY_FLOOR_MAP = {
  oak: 'light_oak',
  walnut: 'walnut',
  tile: 'tile',
  stone: 'stone',
};

function inferRoomType(id = '', name = '') {
  const s = `${id} ${name}`.toLowerCase();
  if (/master|主卧|主人房/.test(s)) return 'master_bedroom';
  if (/kid|child|儿童/.test(s)) return 'kids_room';
  if (/bed|卧|sleep/.test(s)) return 'bedroom';
  if (/bath|toilet|wc|卫|浴/.test(s)) return 'bathroom';
  if (/kitchen|厨/.test(s)) return 'kitchen';
  if (/dining|餐/.test(s)) return 'dining_room';
  if (/balcony|terrace|阳/.test(s)) return 'balcony';
  if (/study|office|书房/.test(s)) return 'study';
  if (/hall|entry|foyer|玄关|走廊|过道/.test(s)) return 'hallway';
  if (/living|main|studio|客|起居/.test(s)) return 'living_room';
  if (/storage|closet|储物|衣帽/.test(s)) return 'storage';
  if (/laundry|utility|洗衣/.test(s)) return 'laundry';
  return 'other';
}

/**
 * Migrate a legacy ha-house-control plan object into schemaVersion "1.0".
 * Any embedded device links (link, tuya, sensor, stream) are intentionally stripped.
 */
export function migrateLegacyToV1(legacy, options = {}) {
  if (isV1FloorPlan(legacy)) return structuredClone(legacy);
  if (!isLegacyFloorPlan(legacy)) {
    throw new Error('Unsupported floor plan format for migration');
  }

  const defaultWallHeight = Number.isFinite(legacy.wallHeight) ? legacy.wallHeight : 2.7;
  const levels = Array.isArray(legacy.levels) && legacy.levels.length
    ? legacy.levels
    : [{ id: 'floor_1', name: options.defaultFloorName || '一层', wallHeight: defaultWallHeight }];
  const defaultLevelId = levels[0].id;

  const floors = levels.map((lvl, idx) => {
    const height = Number.isFinite(lvl.wallHeight) ? lvl.wallHeight : defaultWallHeight;
    const lvlRooms = (legacy.rooms || [])
      .filter((r) => (r.level ?? defaultLevelId) === lvl.id)
      .map((r) => ({
        id: r.id,
        name: r.name || r.id,
        type: inferRoomType(r.id, r.name),
        polygon: Array.isArray(r.polygon) ? r.polygon : rectToPolygon(r.rect),
        floorMaterial: LEGACY_FLOOR_MAP[r.floor] || r.floor || 'light_oak',
        wallMaterial: 'warm_white',
      }));

    const roomIds = new Set(lvlRooms.map((r) => r.id));

    const lvlOpenings = (legacy.openings || [])
      .filter((o) => (o.level ?? defaultLevelId) === lvl.id)
      .map((o, oIdx) => {
        const kind = o.type === 'window' ? 'window' : o.type === 'open' ? 'opening' : 'door';
        const sillHeight = kind === 'window' ? (o.sill ?? 0.85) : 0;
        const head = o.head ?? (kind === 'window' ? 2.1 : 2.1);
        return {
          id: o.id || `${lvl.id}_${kind}_${oIdx + 1}`,
          kind,
          subtype: kind === 'door' ? 'single' : kind === 'window' ? 'standard' : 'open_passage',
          from: o.from,
          to: o.to,
          sillHeight: roundM(sillHeight),
          height: roundM(Math.max(0.4, head - sillHeight)),
        };
      });

    const lvlFurniture = (legacy.furniture || [])
      .filter((f) => (f.level ?? defaultLevelId) === lvl.id && f.type !== 'plant')
      .map((f, fIdx) => {
        const canonical = resolveFurnitureType(f.type) || f.type;
        const spec = getFurnitureSpec(canonical);
        const dims = {
          width: f.width ?? f.size?.[0] ?? spec?.dimensions.width ?? 0.8,
          depth: f.depth ?? f.size?.[1] ?? spec?.dimensions.depth ?? 0.6,
          height: f.height ?? spec?.dimensions.height ?? 0.75,
        };
        return {
          id: f.id || `${lvl.id}_${canonical}_${fIdx + 1}`,
          type: canonical,
          subtype: f.upper ? 'with_upper' : (spec?.subtypes?.[0] || 'standard'),
          position: f.pos || f.position || [0, 0],
          elevation: f.y ?? 0,
          rotation: f.rot ?? 0,
          dimensions: dims,
          ...(f.color ? { color: f.color } : {}),
        };
      });

    // Convert lights into non-privileged DeviceAnchors (strictly without link/tuya execution data)
    const lvlAnchors = (legacy.lights || [])
      .filter((l) => !l.seasonal && roomIds.has(l.room))
      .map((l) => ({
        id: l.id,
        name: l.name || l.id,
        kind: 'light',
        subtype: l.type || 'ceiling',
        roomId: l.room,
        position: l.pos,
        elevation: l.y ?? Math.max(1.8, height - 0.12),
        rotation: l.rot ?? 0,
        ...(l.length ? { length: l.length } : {}),
        capabilities: Array.isArray(l.capabilities) ? [...l.capabilities] : ['brightness'],
      }));

    return {
      id: lvl.id,
      name: lvl.name || lvl.id,
      levelIndex: idx,
      height,
      ...(Number.isFinite(legacy.interiorWallHeight) ? { interiorWallHeight: legacy.interiorWallHeight } : {}),
      rooms: lvlRooms,
      walls: [],
      openings: lvlOpenings,
      furniture: lvlFurniture,
      deviceAnchors: lvlAnchors,
    };
  });

  return {
    schemaVersion: SCHEMA_VERSION,
    id: (legacy.id || legacy.name || 'home').toLowerCase().replace(/[^a-z0-9_.-]+/g, '_').replace(/^[^a-z0-9]+/, '') || 'home',
    name: legacy.name || 'Home',
    units: 'm',
    coordinateSystem: {
      origin: 'north_west',
      xAxis: 'east',
      zAxis: 'south',
      yAxis: 'up',
      rotationDirection: 'ccw_from_south',
    },
    theme: options.theme || 'natural',
    camera: {
      azimuth: legacy.camera?.azimuth ?? 30,
      elevation: legacy.camera?.elevation ?? 48,
      mode: 'isometric',
    },
    floors,
    metadata: {
      source: 'migrated_legacy_v1',
      scaleCalibrated: true,
      estimatedDimensions: false,
      revision: 1,
    },
  };
}

/**
 * Migrate any supported plan (legacy or v1.0) into schemaVersion "1.0".
 */
export function ensureV1FloorPlan(plan, options = {}) {
  if (isV1FloorPlan(plan)) return structuredClone(plan);
  if (isLegacyFloorPlan(plan)) return migrateLegacyToV1(plan, options);
  throw new Error('Unrecognized floor plan format: expected schemaVersion "1.0" with floors[] or legacy rooms[]');
}
