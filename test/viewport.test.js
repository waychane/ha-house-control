import test from 'node:test';
import assert from 'node:assert/strict';
import { railCredit } from '../src/editor/viewport.js';

test('reserve only the part of a rail still inside the HA content area', () => {
  const padding = (margin, gap) => Math.max(0, 85 - railCredit(85, margin, gap));
  assert.equal(padding(0, 0), 85);
  assert.equal(padding(56, 0), 29);
  assert.equal(padding(85, 0), 0);
  assert.equal(padding(0, 84), 0);
  assert.equal(padding(0, 400), 85);
});
