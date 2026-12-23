import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import {
  FURNITURE_CATALOG,
  applyOperations,
  applyPlanPatch,
  migrateLegacyToV1,
  normalizeFloorPlan,
  repairFloorPlan,
  summarizePlan,
  validateFloorPlan,
} from '../src/model/index.js';
import { validateAgainstJsonSchema } from '../src/model/schema-validator.js';
import { exportPlanJSON, parsePlanJSON } from '../src/importers/json.js';
import { exportPlanYAML, parsePlanAuto, parsePlanYAML } from '../src/importers/yaml.js';
import { CorrectionController } from '../src/editor/correction.js';
import { suggestEntityBindings } from '../src/ai/ha-matching.js';
import { prepare } from '../src/lighting.js';

function loadExample(name) {
  return JSON.parse(readFileSync(new URL(`../examples/plans/${name}.json`, import.meta.url), 'utf8'));
}

test('all 3 benchmark floor plans pass JSON Schema 2020-12 and geometric validation with 0 errors', () => {
  for (const id of ['apt_50m2', 'apt_100m2', 'apt_160m2']) {
    const plan = loadExample(id);
    const schemaRes = validateAgainstJsonSchema(plan);
    assert.equal(schemaRes.valid, true, `${id} schema errors: ${JSON.stringify(schemaRes.errors)}`);
    const geomRes = validateFloorPlan(plan);
    assert.equal(geomRes.valid, true, `${id} geom errors: ${JSON.stringify(geomRes.errors)}`);
    assert.equal(geomRes.warningCount, 0, `${id} unexpected warnings: ${JSON.stringify(geomRes.warnings)}`);
    assert.ok(geomRes.stats.sharedWalls > 0, `${id} should merge shared interior walls`);
  }
});

test('catalog covers at least 30 parametric furniture types across all required rooms', () => {
  const required = [
    'sofa', 'coffee_table', 'tv', 'tv_stand', 'sideboard', 'rug', 'floor_lamp',
    'double_bed', 'single_bed', 'nightstand', 'wardrobe', 'desk', 'chair',
    'dining_table', 'dining_chair', 'kitchen_cabinet', 'fridge', 'dishwasher', 'stove', 'sink',
    'toilet', 'vanity', 'shower', 'bathtub',
    'washing_machine', 'dryer', 'air_conditioner', 'robot_vacuum', 'curtain', 'storage_cabinet',
  ];
  for (const type of required) {
    assert.ok(Object.hasOwn(FURNITURE_CATALOG, type), `Missing required furniture type: ${type}`);
  }
  assert.ok(Object.keys(FURNITURE_CATALOG).length >= 30);
});

test('detects invalid polygons (self-intersecting, degenerate area, overlapping rooms)', () => {
  const bowtie = {
    schemaVersion: '1.0', id: 'bad_poly', name: 'Bad', units: 'm',
    floors: [{
      id: 'f1', name: '1F', height: 2.8,
      rooms: [{ id: 'r1', name: 'Bowtie', polygon: [[0, 0], [4, 4], [4, 0], [0, 4]] }],
    }],
  };
  const v1 = validateFloorPlan(bowtie);
  assert.equal(v1.valid, false);
  assert.ok(v1.errors.some((e) => e.code === 'SELF_INTERSECTING_POLYGON'));

  const tiny = {
    schemaVersion: '1.0', id: 'tiny', name: 'Tiny', units: 'm',
    floors: [{
      id: 'f1', name: '1F', height: 2.8,
      rooms: [{ id: 'r1', name: 'Tiny', polygon: [[0, 0], [0.2, 0], [0.2, 0.2], [0, 0.2]] }],
    }],
  };
  assert.ok(validateFloorPlan(tiny).errors.some((e) => e.code === 'DEGENERATE_AREA'));

  const overlap = {
    schemaVersion: '1.0', id: 'ov', name: 'Overlap', units: 'm',
    floors: [{
      id: 'f1', name: '1F', height: 2.8,
      rooms: [
        { id: 'r1', name: 'A', polygon: [[0, 0], [4, 0], [4, 4], [0, 4]] },
        { id: 'r2', name: 'B', polygon: [[2, 1], [6, 1], [6, 5], [2, 5]] },
      ],
    }],
  };
  assert.ok(validateFloorPlan(overlap).errors.some((e) => e.code === 'OVERLAPPING_ROOMS'));
});

test('detects coordinate out-of-range, duplicate IDs, orphaned/overlapping openings, and out-of-bounds furniture', () => {
  const broken = {
    schemaVersion: '1.0', id: 'broken', name: 'Broken', units: 'm',
    floors: [{
      id: 'f1', name: '1F', height: 2.6,
      rooms: [
        { id: 'dup', name: 'Living', polygon: [[0, 0], [5, 0], [5, 4], [0, 4]] },
        { id: 'r2', name: 'Bed', polygon: [[5, 0], [8, 0], [8, 4], [5, 4]] },
      ],
      openings: [
        { id: 'orphan', kind: 'door', from: [2, 2], to: [2.9, 2], height: 2.1 },
        { id: 'op1', kind: 'window', from: [1, 0], to: [2.5, 0], sillHeight: 0.8, height: 2.2 },
        { id: 'op2', kind: 'window', from: [2.0, 0], to: [3.2, 0], sillHeight: 0.8, height: 1.2 },
      ],
      furniture: [
        { id: 'dup', type: 'sofa', roomId: 'dup', position: [20, 20] },
      ],
    }],
  };
  const v = validateFloorPlan(broken);
  assert.equal(v.valid, false);
  const codes = new Set(v.errors.map((e) => e.code));
  assert.ok(codes.has('DUPLICATE_ID'));
  assert.ok(codes.has('OPENING_ORPHANED'));
  assert.ok(codes.has('OPENING_EXCEEDS_WALL_HEIGHT'));
  assert.ok(codes.has('OVERLAPPING_OPENINGS'));
  assert.ok(codes.has('FURNITURE_OUTSIDE_ASSIGNED_ROOM'));
});

test('merges orthogonal and non-orthogonal shared walls without duplicates', () => {
  const angled = {
    schemaVersion: '1.0', id: 'angled', name: 'Angled', units: 'm',
    floors: [{
      id: 'f1', name: '1F', height: 2.8,
      rooms: [
        { id: 'a', name: 'A', polygon: [[0, 0], [4, 0], [2, 4], [0, 4]] },
        { id: 'b', name: 'B', polygon: [[4, 0], [6, 0], [6, 4], [2, 4]] },
      ],
    }],
  };
  const norm = normalizeFloorPlan(angled);
  const shared = norm.floors[0].walls.filter((w) => w.rooms.length === 2);
  assert.equal(shared.length, 1, 'Diagonal edge [4,0]->[2,4] must merge into exactly one shared wall');
  assert.deepEqual(shared[0].rooms, ['a', 'b']);
});

test('repairFloorPlan snaps micro-gaps, deduplicates IDs, snaps openings, and nudges furniture inside', () => {
  const messy = {
    schemaVersion: '1.0', id: 'messy', name: 'Messy', units: 'm',
    floors: [{
      id: 'f1', name: '1F', height: 2.8,
      rooms: [
        { id: 'r1', name: 'Living', polygon: [[0, 0], [0, 4], [5.0, 4], [5.0, 0]] }, // reversed winding
        { id: 'r2', name: 'Bed', polygon: [[5.02, 0], [8.5, 0], [8.5, 4], [5.02, 4]] }, // 2cm micro-gap
      ],
      openings: [
        { id: 'd1', kind: 'door', from: [5.12, 1.5], to: [5.12, 2.4], height: 2.95 }, // 10cm off wall + too tall
      ],
      furniture: [
        { id: 'r1', type: 'sofa', roomId: 'r1', position: [-0.4, 2.0] }, // duplicate id + outside room
      ],
    }],
  };
  const out = repairFloorPlan(messy);
  assert.ok(out.repairCount >= 4);
  assert.equal(out.validation.valid, true, JSON.stringify(out.validation.errors));
  assert.ok(out.validation.stats.sharedWalls >= 1);
});

test('supports all natural language local editing scenarios atomically and preserves untouched rooms', () => {
  let plan = loadExample('apt_100m2');
  const origLivingFurn = JSON.stringify(plan.floors[0].furniture.filter((f) => f.roomId === 'living_room'));

  // 1. Expand master bedroom east by 30cm (0.30m)
  let res = applyOperations(plan, [{ op: 'expand_room', roomId: 'master_bedroom', direction: 'east', delta: 0.30 }], { expectedRevision: 1 });
  assert.equal(res.ok, true);
  plan = res.plan;
  const masterMaxX = Math.max(...plan.floors[0].rooms.find((r) => r.id === 'master_bedroom').polygon.map((p) => p[0]));
  assert.equal(masterMaxX, 12.8);

  // 2. Change balcony door, rotate sofa 90 deg, convert study to kids room, all floors -> light_oak
  res = applyOperations(plan, [
    { op: 'update_opening', openingId: 'door_balcony', kind: 'door', subtype: 'balcony_sliding', height: 2.4 },
    { op: 'rotate_furniture', furnitureId: 'living_sofa', delta: 90 },
    { op: 'update_room', roomId: 'study', name: '儿童房', type: 'kids_room' },
    { op: 'clear_furniture', decorativeOnly: true },
    { op: 'set_floor_material', material: 'light_oak' },
  ], { expectedRevision: 2 });
  assert.equal(res.ok, true);
  plan = res.plan;
  assert.equal(plan.floors[0].furniture.find((f) => f.id === 'living_sofa').rotation, 180);
  assert.equal(plan.floors[0].rooms.find((r) => r.id === 'study').name, '儿童房');
  assert.ok(plan.floors[0].rooms.every((r) => r.floorMaterial === 'light_oak'));

  // 3. Rearrange ONLY living room while keeping bedroom furniture untouched
  const masterBefore = JSON.stringify(plan.floors[0].furniture.filter((f) => f.roomId === 'master_bedroom'));
  res = applyOperations(plan, [
    { op: 'clear_furniture', roomId: 'living_room' },
    { op: 'add_furniture', id: 'new_sofa', type: 'sofa', roomId: 'living_room', position: [2.4, 4.5], rotation: 0 },
  ]);
  assert.equal(res.ok, true);
  assert.notEqual(JSON.stringify(res.plan.floors[0].furniture.filter((f) => f.roomId === 'living_room')), origLivingFurn);
  assert.equal(JSON.stringify(res.plan.floors[0].furniture.filter((f) => f.roomId === 'master_bedroom')), masterBefore);
});

test('transactional rollback, dryRun, and expectedRevision concurrency checks work cleanly', () => {
  const plan = loadExample('apt_50m2');
  // Revision conflict
  const conflict = applyOperations(plan, [{ op: 'set_theme', theme: 'night' }], { expectedRevision: 99 });
  assert.equal(conflict.ok, false);
  assert.equal(conflict.error.code, 'REVISION_CONFLICT');

  // Dry run does not increment revision
  const dry = applyOperations(plan, [{ op: 'set_theme', theme: 'architectural' }], { dryRun: true });
  assert.equal(dry.ok, true);
  assert.equal(dry.revision, 1);
  assert.equal(plan.theme, 'natural');

  // Failing 2nd op rolls back 1st op completely
  const rolled = applyOperations(plan, [
    { op: 'set_theme', theme: 'night' },
    { op: 'remove_object', objectId: 'nonexistent_id' },
  ]);
  assert.equal(rolled.ok, false);
  assert.equal(rolled.rolledBack, true);
  assert.equal(plan.theme, 'natural');

  // Patch works incrementally
  const patched = applyPlanPatch(plan, { name: 'Patched Home', theme: 'architectural' });
  assert.equal(patched.ok, true);
  assert.equal(patched.plan.name, 'Patched Home');
  assert.equal(summarizePlan(patched.plan).theme, 'architectural');
});

test('CorrectionController supports undo, redo, scale calibration, and room/furniture edits', () => {
  const ctrl = new CorrectionController(loadExample('apt_50m2'));
  assert.equal(ctrl.canUndo, false);
  ctrl.renameRoom('living_room', '起居厅');
  assert.equal(ctrl.plan.floors[0].rooms.find((r) => r.id === 'living_room').name, '起居厅');
  assert.equal(ctrl.canUndo, true);
  ctrl.undo();
  assert.equal(ctrl.plan.floors[0].rooms.find((r) => r.id === 'living_room').name, '客厅');
  assert.equal(ctrl.canRedo, true);
  ctrl.redo();
  assert.equal(ctrl.plan.floors[0].rooms.find((r) => r.id === 'living_room').name, '起居厅');

  const widthBefore = normalizeFloorPlan(ctrl.plan).bounds.width;
  ctrl.calibrateScale({ factor: 1.1 });
  const widthAfter = normalizeFloorPlan(ctrl.plan).bounds.width;
  assert.ok(Math.abs(widthAfter - widthBefore * 1.1) < 0.02);
  assert.equal(ctrl.plan.metadata.scaleCalibrated, true);
});

test('JSON and YAML round-trip safely and strip prototype pollution & embedded device links', () => {
  const plan = loadExample('apt_100m2');
  const yamlText = exportPlanYAML(plan);
  const fromYaml = parsePlanYAML(yamlText);
  assert.equal(fromYaml.validation.valid, true);
  assert.deepEqual(fromYaml.plan.floors[0].rooms.length, plan.floors[0].rooms.length);

  const jsonText = exportPlanJSON(fromYaml.plan);
  const fromAuto = parsePlanAuto(jsonText);
  assert.equal(fromAuto.format, 'json');
  assert.equal(fromAuto.validation.valid, true);

  // Security: strip __proto__ and embedded legacy links/bindings
  const malicious = JSON.stringify({
    ...plan,
    bindings: { 'living.ceiling': 'lock.front_door' },
    __proto__: { polluted: true },
  });
  const sanitized = parsePlanJSON(malicious);
  assert.equal(sanitized.plan.bindings, undefined);
  assert.equal(({}).polluted, undefined);

  // Size limit enforcement
  assert.throws(() => parsePlanJSON('x'.repeat(200), { maxBytes: 100 }));
});

test('legacy migration and card lighting prepare() preserve compatibility with v1.0 plans', () => {
  const legacy = {
    name: 'Legacy Studio',
    rooms: [{ id: 'main', name: 'Studio', rect: [0, 0, 5, 4], floor: 'oak' }],
    openings: [{ type: 'window', from: [1, 0], to: [3, 0] }],
    furniture: [{ type: 'sofa', pos: [2.5, 3.0], rot: 180 }],
    lights: [{ id: 'main.ceiling', name: 'Ceiling', room: 'main', type: 'pendant', pos: [2.5, 2.0], link: { service: 'homeassistant', id: 'light.hack' } }],
  };
  const v1 = migrateLegacyToV1(legacy);
  assert.equal(v1.schemaVersion, '1.0');
  assert.equal(validateFloorPlan(v1).valid, true);
  // Ensure embedded link was stripped
  assert.equal(v1.floors[0].deviceAnchors[0].link, undefined);

  // prepare() works directly on schemaVersion 1.0 plans and validates bindings strictly
  const prepDemo = prepare({ plan: v1 });
  assert.equal(prepDemo.isV1, true);
  assert.equal(prepDemo.demo, true);
  assert.equal(prepDemo.model.lights.length, 1);

  const prepBound = prepare({ plan: v1, bindings: { 'main.ceiling': 'light.studio_main' } });
  assert.equal(prepBound.demo, false);
  assert.throws(() => prepare({ plan: v1, bindings: { 'main.ceiling': 'lock.front_door' } }));
});

test('bilingual CN/EN Home Assistant area and entity matcher suggests accurate bindings without auto-activating', () => {
  const plan = loadExample('apt_100m2');
  const haContext = {
    floors: [{ floor_id: 'gf', name: 'Ground Floor', level: 0 }],
    areas: [
      { area_id: 'master_br', name: 'Master Bedroom', aliases: ['主人房'] },
      { area_id: 'living', name: 'Living Room' },
      { area_id: 'kitchen_area', name: '厨房' },
    ],
    entities: [
      { entity_id: 'light.master_ceiling', domain: 'light', name: '主卧吸顶灯', area_id: 'master_br' },
      { entity_id: 'climate.master_ac', domain: 'climate', name: '主卧空调', area_id: 'master_br' },
      { entity_id: 'light.living_pendant', domain: 'light', name: '客厅主灯', area_id: 'living' },
    ],
  };
  const out = suggestEntityBindings(plan, haContext);
  const masterMatch = out.roomMatches.find((r) => r.roomId === 'master_bedroom');
  assert.equal(masterMatch.suggestedHaAreaId, 'master_br');
  assert.ok(masterMatch.confidence >= 0.8);

  const masterLight = out.entitySuggestions.find((e) => e.entityId === 'light.master_ceiling');
  assert.equal(masterLight.anchorId, 'master.ceiling');
  assert.equal(masterLight.requiresConfirmation, true);

  const masterAc = out.entitySuggestions.find((e) => e.entityId === 'climate.master_ac');
  assert.equal(masterAc.status, 'suggested_default_position');
  assert.ok(Array.isArray(masterAc.suggestedPosition));
});
