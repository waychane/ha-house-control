import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { buildFloorArchitecture } from '../src/renderer/architecture.js';
import { buildFurnitureItem } from '../src/renderer/furniture.js';
import { MaterialLibrary } from '../src/renderer/materials.js';
import { AnchorLightFixture } from '../src/renderer/lighting.js';

const polygon = [[1, 2], [5, 2], [5, 4], [3, 4], [3, 6], [1, 6]];
const floor = {
  rooms: [{ id: 'room', polygon }], walls: [], openings: [], height: 2.7,
  bounds: { minX: 1, minZ: 2, maxX: 5, maxZ: 6 },
};

test('ground and upper slabs follow an L footprint without reflecting the Z axis', () => {
  for (const isGroundFloor of [true, false]) {
    const { group } = buildFloorArchitecture(floor, new MaterialLibrary(), { isGroundFloor });
    const slab = group.children.find(c => c.geometry?.type === 'ExtrudeGeometry');
    group.updateMatrixWorld();
    const hit = (x, z) => new THREE.Raycaster(new THREE.Vector3(x, 1, z),
      new THREE.Vector3(0, -1, 0)).intersectObject(slab).length;
    assert.ok(hit(2, 5));
    assert.ok(hit(4, 3));
    assert.equal(hit(4, 5), 0);
    assert.ok(new THREE.Box3().setFromObject(slab).max.y < 0);
  }
});

test('glass partition uses a transparent pane with four frame rails', () => {
  const wall = { kind: 'partition', material: 'glass', start: [1, 2], end: [3, 2], length: 2 };
  const { group } = buildFloorArchitecture({ ...floor, walls: [wall] }, new MaterialLibrary());
  const parts = [];
  group.traverse(o => { if (o.isMesh && o.geometry.type === 'BoxGeometry') parts.push(o); });
  assert.equal(parts.length, 5);
  const glass = parts.filter(o => o.material.transparent);
  assert.equal(glass.length, 1);
  assert.equal(glass[0].castShadow, false);
  assert.equal(glass[0].material.depthWrite, false);
});

test('unspecified strip lengths fit the nearest wall while explicit lengths are retained', () => {
  const length = (options) => new AnchorLightFixture({ subtype: 'strip', position: [2.7, 5], ...options },
    2.7, { polygon }).group.children[0].geometry.parameters.width;
  assert.ok(Math.abs(length({}) - .4) < .001);
  assert.equal(length({rotation: 90}), 1.2);
  assert.equal(length({length: .9}), .9);
});

test('cabinet fronts respect the bounding box in normal and low quality modes', () => {
  for (const low of [false, true]) {
    const cabinet = buildFurnitureItem({type:'storage_cabinet', position:[0,0],
      dimensions:{width:2, height:2.1, depth:.45}}, new MaterialLibrary('natural', [], low));
    const size = new THREE.Box3().setFromObject(cabinet).getSize(new THREE.Vector3());
    assert.ok(Math.abs(size.x - 2) < .01 && Math.abs(size.y - 2.1) < .01 && Math.abs(size.z - .45) < .01);
  }
});

test('low orbit cuts only the near interior and restores walls for top view', () => {
  const walls = [2, 6].map(z => ({
    kind: 'interior', start: [1, z], end: [5, z], length: 4,
  }));
  const arch = buildFloorArchitecture({ ...floor, walls }, new MaterialLibrary());
  const anchors = arch.group.children.filter(c => c.isGroup && c.children.length === 2);
  const tall = () => anchors.map(a => a.children[0].visible);
  arch.setViewDirection(0, 1, true, 24);
  assert.deepEqual(tall(), [true, false]);
  arch.setViewDirection(0, -1, false, 24);
  arch.update(1);
  assert.deepEqual(tall(), [false, true]);
  arch.setCutawayEnabled(false);
  assert.deepEqual(tall(), [true, true]);
  arch.setViewDirection(0, -1, true, 48);
  assert.deepEqual(tall(), [true, true]);
});
