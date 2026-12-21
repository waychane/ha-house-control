import { normalize } from '../vendor/house-control/web/src/config.js';
import studio from '../vendor/house-control/web/public/plans/studio.json' with { type: 'json' };

const defaultPlan = { ...studio, lights: studio.lights.filter(l => !l.seasonal) };

export function prepare(config) {
  const { plan = defaultPlan, bindings = {} } = config;
  if (!plan || typeof plan !== 'object' || Array.isArray(plan)) throw Error('Expected a floor plan object');
  if (!bindings || typeof bindings !== 'object' || Array.isArray(bindings)) throw Error('Expected a bindings map');
  // Links in imported plans must never authorize service calls.
  const model = normalize(structuredClone({ ...plan, acs: [], tvs: [], cameras: [], vacuums: [], scenes: [] }));
  const links = new Map(Object.entries(bindings));
  const ids = new Set(model.lights.map(l => l.id));
  for (const [id, entity] of links) {
    if (!ids.has(id)) throw Error('Unknown lamp in bindings: ' + id);
    if (typeof entity !== 'string' || !/^(light|switch)\.[a-z0-9_]+$/.test(entity)) {
      throw Error('Expected a light or switch entity for ' + id);
    }
  }
  return { model, links, demo: links.size === 0, builtin: !config.plan };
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
      color: lamp.color ?? null, brightness: 0.8, dimmable: demo,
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
