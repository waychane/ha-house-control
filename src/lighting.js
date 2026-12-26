import { normalize } from '../vendor/house-control/web/src/config.js';
import studio from '../vendor/house-control/web/public/plans/studio.json' with { type: 'json' };
import { isV1FloorPlan } from './model/migration.js';
import { normalizeFloorPlan } from './model/normalization.js';
import { validateFloorPlan } from './model/validation.js';

const defaultPlan = {
  ...studio,
  camera: { azimuth: 27, elevation: 49 },
  rooms: studio.rooms.map(room => room.id === 'main' ? { ...room, floor: 'oak' } : room),
  openings: studio.openings.map(o => o.type === 'window' ? { ...o, sill: 0.38, head: 2.43 } : o),
  furniture: [
    { type: 'bed', pos: [1.22, 1.27], width: 1.66 },
    { type: 'nightstand', pos: [2.45, 0.41] },
    { type: 'desk', pos: [4.9, 0.5], width: 1.68 },
    { type: 'rug', pos: [2.04, 3.52], size: [2.80, 1.92] },
    { type: 'sofa', pos: [2.04, 4.16], rot: 180, width: 2.35 },
    { type: 'coffeeTable', pos: [2.04, 3.1], width: 0.86 },
    { type: 'bookshelf', pos: [0.28, 4.11], rot: 90 },
    { type: 'kitchen', pos: [4.73, 4.38], rot: 180, width: 2.49, upper: false },
    { type: 'vanity', pos: [6.95, 0.41], width: 1.14, wallMirror: false },
    { type: 'shower', pos: [7.91, 0.7] },
    { type: 'toilet', pos: [6.67, 1.92], rot: 90 },
    { type: 'sideboard', pos: [8.08, 3.73], rot: -90, width: 1.62 },
  ],
  lights: studio.lights.filter(l => !l.seasonal).map(l => l.id === 'main.shelf'
    ? { ...l, color: '#ffad70', intensity: 0.52 }
    : { ...l, capabilities: ['brightness'] }),
};

function adaptV1ModelForLighting(v1Plan) {
  const validation = validateFloorPlan(v1Plan);
  if (!validation.valid) {
    throw Error('Invalid v1 floor plan: ' + validation.errors.map((e) => e.message).join('; '));
  }
  const norm = validation.normalized || normalizeFloorPlan(v1Plan);
  const levels = norm.floors.map((f) => ({
    id: f.id,
    name: f.name,
    wallHeight: f.height,
    elevation: f.elevation,
    bounds: f.bounds,
  }));
  const rooms = norm.floors.flatMap((f) =>
    f.rooms.map((r) => ({
      id: r.id,
      name: r.name,
      level: f.id,
      x: r.bounds.minX,
      z: r.bounds.minZ,
      w: r.bounds.width,
      d: r.bounds.depth,
      floor: r.floorMaterial,
    }))
  );
  const lights = norm.floors.flatMap((f) =>
    (f.deviceAnchors || [])
      .filter((a) => a.kind === 'light')
      .map((a) => ({
        id: a.id,
        name: a.name || a.id,
        room: a.roomId,
        type: a.subtype || 'ceiling',
        pos: a.position,
        y: a.elevation,
        rot: a.rotation ?? 0,
        level: f.id,
        outlet: false,
        capabilities: a.capabilities?.length ? [...a.capabilities] : ['brightness'],
      }))
  );
  return {
    name: norm.name,
    levels,
    rooms,
    lights,
    furniture: norm.floors.flatMap((f) => f.furniture),
    bounds: norm.bounds,
    v1: norm,
  };
}

export function prepare(config) {
  const { plan = defaultPlan, bindings = {} } = config;
  if (!plan || typeof plan !== 'object' || Array.isArray(plan)) throw Error('Expected a floor plan object');
  if (!bindings || typeof bindings !== 'object' || Array.isArray(bindings)) throw Error('Expected a bindings map');

  const isV1 = isV1FloorPlan(plan);
  // Links in imported plans must never authorize service calls.
  const model = isV1
    ? adaptV1ModelForLighting(structuredClone(plan))
    : normalize(structuredClone({ ...plan, acs: [], tvs: [], cameras: [], vacuums: [], scenes: [] }));

  // A plan may omit lamp capabilities. The card learns dimming support
  // from HA and always passes a normalized brightness to the renderer.
  for (const fixture of model.lights) {
    if (!fixture.outlet && !fixture.capabilities.includes('brightness')) {
      fixture.capabilities = [...fixture.capabilities, 'brightness'];
    }
  }
  const links = new Map(Object.entries(bindings));
  const ids = new Set(model.lights.map(l => l.id));
  for (const [id, entity] of links) {
    if (!ids.has(id)) throw Error('Unknown lamp in bindings: ' + id);
    if (typeof entity !== 'string' || !/^(light|switch)\.[a-z0-9_]+$/.test(entity)) {
      throw Error('Expected a light or switch entity for ' + id);
    }
  }
  return { model, links, demo: links.size === 0, builtin: !config.plan, isV1 };
}

export function readLamp(entity) {
  const a = entity?.attributes ?? {};
  const rgb = a.rgb_color;
  const color = a.color_mode !== 'color_temp' && Array.isArray(rgb) && rgb.length === 3 &&
    rgb.every(n => Number.isInteger(n) && n >= 0 && n <= 255)
    ? '#' + rgb.map(n => n.toString(16).padStart(2, '0')).join('') : null;
  return {
    available: entity?.state === 'on' || entity?.state === 'off',
    on: entity?.state === 'on',
    brightness: Number.isFinite(a.brightness) ? Math.max(0, Math.min(1, a.brightness / 255)) : 1,
    temp: Number.isFinite(a.color_temp_kelvin) ? a.color_temp_kelvin : 3000,
    color,
    dimmable: Array.isArray(a.supported_color_modes) &&
      a.supported_color_modes.some(m => ['brightness', 'color_temp', 'hs', 'xy', 'rgb', 'rgbw', 'rgbww', 'white'].includes(m)),
  };
}

// No optimistic writes. Only a subsequent state update can light a real lamp.
export async function command(hass, links, id, percent) {
  const target = links.get(id);
  const state = readLamp(hass?.states?.[target]);
  if (!target || !state.available || hass.connected === false || hass.connection?.connected === false) return;
  const domain = target.split('.')[0];
  if (percent !== undefined) {
    if (domain !== 'light' || !state.dimmable || !Number.isInteger(percent) || percent < 1 || percent > 100) return;
    return hass.callService('light', 'turn_on', { entity_id: target, brightness_pct: percent });
  }
  return hass.callService(domain, state.on ? 'turn_off' : 'turn_on', { entity_id: target });
}

export function makeStore({ model, demo }) {
  const listeners = new Set();
  const lights = Object.create(null);
  for (const lamp of model.lights) {
    lights[lamp.id] = {
      ...readLamp(null), available: demo, on: demo && ['main.ceiling', 'main.shelf', 'main.bed', 'hall.ceiling'].includes(lamp.id),
      color: lamp.color ?? null, brightness: demo ? ({
        'main.ceiling': 0.85, 'main.bed': 0.48, 'main.shelf': 0.65, 'hall.ceiling': 0.72,
      }[lamp.id] ?? 0.8) : 0.8, dimmable: demo,
    };
  }
  return {
    state: { lights, festive: false },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    update(id, patch) {
      Object.assign(lights[id], patch);
      for (const fn of listeners) fn({ type: 'light', id });
    },
  };
}

// Filter first so a shared fixture remains accessible in each room.
// Keep all anchors in the model for state updates and 3D picking.
export function visibleLamps({ model, links, demo }, floor, room) {
  const seen = new Set();
  return model.lights.filter(lamp => {
    if (floor && lamp.level && lamp.level !== floor) return false;
    if (room && lamp.room !== room) return false;
    if (demo) return true;
    const entity = links.get(lamp.id);
    if (!entity || seen.has(entity)) return false;
    seen.add(entity);
    return true;
  });
}
