import assert from 'node:assert/strict';
import test from 'node:test';
import { prepare, readLamp, command, makeStore, visibleLamps } from '../src/lighting.js';

const desk = 'main.desk';
const entity = 'light.example';
const { links } = prepare({ bindings: { [desk]: entity, 'main.bed': 'switch.example' } });
function fixture() {
  const calls = [];
  const hass = {
    states: {
      [entity]: { state: 'off', attributes: { supported_color_modes: ['brightness'] } },
      'switch.example': { state: 'on' },
    },
    callService: async (...args) => { calls.push(args); },
  };
  return { hass, calls };
}

test('studio is isolated until explicitly mapped', async () => {
  const demo = prepare({});
  assert.ok(demo.demo);
  assert.equal(demo.model.lights.length, 6);
  const { hass, calls } = fixture();
  await command(hass, demo.links, desk);
  assert.deepEqual(calls, []);
});

test('custom plan, with ignored native links, stays in demo mode', () => {
  const plan = {
    rooms: [{ id: 'room', rect: [0, 0, 4, 3] }],
    lights: [{ id: 'lamp', type: 'ceiling', room: 'room', pos: [2, 1], link: { service: 'homeassistant', id: entity } }],
  };
  assert.ok(prepare({ plan }).demo);
  assert.equal(prepare({ plan, bindings: { lamp: entity } }).model.rooms.length, 1);
});

test('rejects invalid plans, mismatched ids and arbitrary domains', () => {
  assert.throws(() => prepare({ plan: { rooms: [] } }));
  assert.throws(() => prepare({ bindings: { missing: entity } }));
  for (const value of ['lock.front', 'script.action', 'light.*', 'light.a,light.b', null, ['light.one']]) {
    assert.throws(() => prepare({ bindings: { [desk]: value } }));
  }
});

test('only direct service targets and explicit actions, no optimistic changes', async () => {
  const { hass, calls } = fixture();
  await command(hass, links, desk);
  await command(hass, links, desk, 28);
  await command(hass, links, 'main.bed');
  await command(hass, links, 'main.bed', 80);
  await command(hass, links, desk, 101);
  assert.deepEqual(calls, [
    ['light', 'turn_on', { entity_id: entity }],
    ['light', 'turn_on', { entity_id: entity, brightness_pct: 28 }],
    ['switch', 'turn_off', { entity_id: 'switch.example' }],
  ]);
  assert.equal(hass.states[entity].state, 'off');
});

test('never sends commands for missing, unavailable, unbound or disconnected targets', async () => {
  const { hass, calls } = fixture();
  await command({ ...hass, connected: false }, links, desk);
  await command({ ...hass, connection: { connected: false } }, links, desk);
  await command(hass, links, 'unbound');
  for (const state of ['unknown','unavailable',null]) {
    hass.states[entity] = state && { state };
    await command(hass, links, desk);
  }
  assert.deepEqual(calls, []);
});

test('converts color and brightness, with independent stores per card', () => {
  const plan = prepare({ bindings: { [desk]: entity } });
  const a = makeStore(plan), b = makeStore(plan);
  const changes = [];
  const off = a.on(change => changes.push(change));
  const attributes = { brightness: 153, rgb_color: [9, 170, 254] };
  a.update(desk, readLamp({ state: 'on', attributes }));
  assert.equal(a.state.lights[desk].color, '#09aafe');
  assert.equal(a.state.lights[desk].brightness, 0.6);
  assert.equal(b.state.lights[desk].on, false);
  off();
  a.update(desk, readLamp({ state: 'on', attributes: { ...attributes, color_temp_kelvin: 2700, color_mode: 'color_temp' } }));
  assert.equal(a.state.lights[desk].color, null);
  assert.equal(a.state.lights[desk].temp, 2700);
  assert.deepEqual(changes, [{ type: 'light', id: desk }]);
});

test('the minimal demo preserves the floor plan and all six bindings without decorative plants', () => {
  const ids = ['main.ceiling', 'main.bed', 'main.desk', 'main.shelf', 'bath.ceiling', 'hall.ceiling'];
  const mapped = Object.fromEntries(ids.map((id, i) => [id, 'light.studio_' + i]));
  const { model, demo } = prepare({ bindings: mapped });
  assert.equal(demo, false);
  assert.deepEqual(model.lights.map(lamp => lamp.id), ids);
  assert.ok(!model.furniture.some(item => item.type === 'plant'));
  for (const [side, value] of Object.entries({ minX: 0, minZ: 0, maxX: 8.4, maxZ: 4.8 })) {
    assert.ok(Math.abs(model.bounds[side] - value) < 1e-8);
  }
  assert.ok(model.lights.every(lamp => lamp.capabilities.includes('brightness')));
});

test('custom plans can dim a lamp without embedded capability metadata', () => {
  const plan = {
    rooms: [{ id: 'office', rect: [0, 0, 4, 3] }],
    lights: [{ id: 'lamp', type: 'pendant', room: 'office', pos: [2, 1] }],
  };
  const { model, builtin } = prepare({ plan, bindings: { lamp: entity } });
  assert.equal(builtin, false);
  assert.ok(model.lights[0].capabilities.includes('brightness'));
  assert.equal(model.furniture.length, 0);
  assert.equal(plan.lights[0].capabilities, undefined);
});

test('a shared light counts once but remains available in each room and floor', () => {
  const lights = [
    { id: 'a', room: 'one', level: 'lower' },
    { id: 'b', room: 'two', level: 'lower' },
    { id: 'c', room: 'three', level: 'upper' },
    { id: 'd', room: 'two', level: 'lower' },
  ];
  const plan = { model: { lights }, links: new Map(lights.slice(0, 3).map(l => [l.id, entity])) };
  assert.deepEqual(visibleLamps(plan, 'lower'), [lights[0]]);
  assert.deepEqual(visibleLamps(plan, 'lower', 'two'), [lights[1]]);
  assert.deepEqual(visibleLamps(plan, 'upper'), [lights[2]]);
  assert.equal(visibleLamps({ ...plan, demo: true }, 'lower').length, 3);
});
