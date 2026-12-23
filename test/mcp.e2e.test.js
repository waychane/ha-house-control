import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { startServer } from '../mcp/server.js';

function parseToolJson(res) {
  assert.ok(res?.content?.length > 0, 'Tool result must contain content');
  return JSON.parse(res.content[0].text);
}

test('End-to-End MCP workflow over real stdio transport: create -> rooms -> openings -> furniture -> validate -> preview -> edit -> publish -> reload -> revisions -> HA suggestions', async () => {
  const dataDir = mkdtempSync(join(tmpdir(), 'hc-mcp-e2e-'));
  const transport = new StdioClientTransport({
    command: 'node',
    args: ['mcp/server.js', '--data-dir', dataDir],
  });
  const client = new Client({ name: 'e2e-test-client', version: '1.0.0' });

  try {
    await client.connect(transport);

    // 1. Enumerate tools & resources
    const { tools } = await client.listTools();
    const names = new Set(tools.map((t) => t.name));
    for (const expected of [
      'list_plans', 'get_plan', 'create_plan', 'create_draft', 'duplicate_plan', 'import_plan', 'export_plan',
      'add_floor', 'add_room', 'update_room', 'add_wall', 'update_wall', 'add_door', 'add_window',
      'add_furniture', 'move_furniture', 'resize_furniture', 'rotate_furniture', 'remove_object',
      'apply_plan_patch', 'apply_operations', 'validate_plan', 'repair_plan',
      'get_plan_summary', 'get_furniture_catalog', 'get_schema', 'get_modeling_guide',
      'render_preview', 'get_top_view', 'get_isometric_view', 'get_validation_report',
      'save_draft', 'publish_plan', 'list_revisions', 'restore_revision', 'discard_draft', 'undo_draft',
      'list_ha_floors', 'list_ha_areas', 'list_ha_entities', 'suggest_entity_bindings', 'get_entity_bindings',
    ]) {
      assert.ok(names.has(expected), `Missing required MCP tool: ${expected}`);
    }

    const { resources } = await client.listResources();
    assert.ok(resources.some((r) => r.uri === 'house-control://schema'));
    assert.ok(resources.some((r) => r.uri === 'house-control://guide'));

    // 2. Create plan draft
    const created = parseToolJson(await client.callTool({
      name: 'create_plan',
      arguments: { planId: 'e2e_home', name: 'E2E Nordic Home', height: 2.8, theme: 'natural' },
    }));
    assert.equal(created.ok, true);
    assert.equal(created.source, 'draft');

    // 3. Add rooms in batch transaction
    const addedRooms = parseToolJson(await client.callTool({
      name: 'apply_operations',
      arguments: {
        planId: 'e2e_home',
        expectedRevision: created.revision,
        operations: [
          { op: 'add_room', id: 'living', name: '客厅', type: 'living_room', polygon: [[0, 0], [5.0, 0], [5.0, 4.2], [0, 4.2]], floorMaterial: 'light_oak' },
          { op: 'add_room', id: 'bedroom', name: '主卧', type: 'master_bedroom', polygon: [[5.0, 0], [8.5, 0], [8.5, 4.2], [5.0, 4.2]], floorMaterial: 'light_oak' },
          { op: 'add_device_anchor', id: 'living.main', name: '客厅主灯', kind: 'light', subtype: 'pendant', roomId: 'living', position: [2.5, 2.1] },
        ],
      },
    }));
    assert.equal(addedRooms.ok, true);
    assert.equal(addedRooms.summary.floors[0].sharedWallCount, 1);

    // 4. Add door & window
    const doorRes = parseToolJson(await client.callTool({
      name: 'add_door',
      arguments: { planId: 'e2e_home', id: 'door_bed', subtype: 'single', from: [5.0, 1.5], to: [5.0, 2.4], height: 2.1 },
    }));
    assert.equal(doorRes.ok, true);

    const winRes = parseToolJson(await client.callTool({
      name: 'add_window',
      arguments: { planId: 'e2e_home', id: 'win_north', subtype: 'floor_to_ceiling', from: [1.0, 0], to: [4.0, 0], sillHeight: 0.15, height: 2.35 },
    }));
    assert.equal(winRes.ok, true);

    // 5. Place furniture
    const sofaRes = parseToolJson(await client.callTool({
      name: 'add_furniture',
      arguments: { planId: 'e2e_home', id: 'sofa_1', type: 'sofa', roomId: 'living', position: [2.5, 3.2], rotation: 180 },
    }));
    assert.equal(sofaRes.ok, true);

    const bedRes = parseToolJson(await client.callTool({
      name: 'add_furniture',
      arguments: { planId: 'e2e_home', id: 'bed_1', type: 'double_bed', roomId: 'bedroom', position: [6.8, 1.6], rotation: 0 },
    }));
    assert.equal(bedRes.ok, true);

    // 6. Validate plan
    const valRes = parseToolJson(await client.callTool({
      name: 'validate_plan',
      arguments: { planId: 'e2e_home' },
    }));
    assert.equal(valRes.valid, true, JSON.stringify(valRes));

    // 7. Generate Top View & Isometric View previews
    const topView = await client.callTool({ name: 'get_top_view', arguments: { planId: 'e2e_home' } });
    const topMeta = JSON.parse(topView.content[0].text);
    assert.equal(topMeta.ok, true);
    assert.ok(existsSync(topMeta.previewFile));
    assert.ok(topView.content[1].text.includes('<svg'));

    const isoView = await client.callTool({ name: 'get_isometric_view', arguments: { planId: 'e2e_home', theme: 'architectural' } });
    const isoMeta = JSON.parse(isoView.content[0].text);
    assert.equal(isoMeta.ok, true);
    assert.ok(isoView.content[1].text.includes('<svg'));

    // 8. Local edits (expand bedroom east 30cm + rotate sofa 90 deg) + undo check
    const expandRes = parseToolJson(await client.callTool({
      name: 'update_room',
      arguments: { planId: 'e2e_home', roomId: 'bedroom', expandDirection: 'east', expandDeltaMeters: 0.30 },
    }));
    assert.equal(expandRes.ok, true);

    const rotRes = parseToolJson(await client.callTool({
      name: 'rotate_furniture',
      arguments: { planId: 'e2e_home', furnitureId: 'sofa_1', delta: 90 },
    }));
    assert.equal(rotRes.ok, true);

    const undoRes = parseToolJson(await client.callTool({ name: 'undo_draft', arguments: { planId: 'e2e_home' } }));
    assert.equal(undoRes.ok, true);
    assert.equal(undoRes.summary.floors[0].furniture.find((f) => f.id === 'sofa_1').rotation, 180);

    // Re-apply rotation
    await client.callTool({ name: 'rotate_furniture', arguments: { planId: 'e2e_home', furnitureId: 'sofa_1', delta: 90 } });

    // 9. Publish requires explicit confirmation
    const refused = parseToolJson(await client.callTool({
      name: 'publish_plan',
      arguments: { planId: 'e2e_home', confirm: false },
    }));
    assert.equal(refused.published, false);
    assert.equal(refused.error.code, 'CONFIRMATION_REQUIRED');

    const published = parseToolJson(await client.callTool({
      name: 'publish_plan',
      arguments: { planId: 'e2e_home', confirm: true },
    }));
    assert.equal(published.published, true);

    // 10. Reload published plan & verify consistency
    const reloaded = parseToolJson(await client.callTool({
      name: 'get_plan',
      arguments: { planId: 'e2e_home', target: 'published' },
    }));
    assert.equal(reloaded.ok, true);
    assert.equal(reloaded.source, 'published');
    assert.equal(reloaded.plan.floors[0].furniture.find((f) => f.id === 'sofa_1').rotation, 270);
    const bedMaxX = Math.max(...reloaded.plan.floors[0].rooms.find((r) => r.id === 'bedroom').polygon.map((p) => p[0]));
    assert.equal(bedMaxX, 8.8);

    // 11. HA bilingual matching suggestion on published plan
    const haMatch = parseToolJson(await client.callTool({
      name: 'suggest_entity_bindings',
      arguments: {
        planId: 'e2e_home',
        haContext: {
          floors: [{ floor_id: 'f1', name: '一层', level: 0 }],
          areas: [{ area_id: 'living_area', name: 'Living Room' }, { area_id: 'master_area', name: '主人房' }],
          entities: [{ entity_id: 'light.living_main', domain: 'light', name: '客厅主灯', area_id: 'living_area' }],
        },
      },
    }));
    assert.equal(haMatch.ok, true);
    assert.ok(haMatch.roomMatches.some((m) => m.suggestedHaAreaId === 'master_area'));

    // 12. List & restore revisions
    const revs = parseToolJson(await client.callTool({ name: 'list_revisions', arguments: { planId: 'e2e_home' } }));
    assert.ok(revs.revisions.length >= 5);
    const restored = parseToolJson(await client.callTool({
      name: 'restore_revision',
      arguments: { planId: 'e2e_home', revisionId: revs.revisions[revs.revisions.length - 1].revisionId },
    }));
    assert.equal(restored.ok, true);
  } finally {
    await client.close();
    rmSync(dataDir, { recursive: true, force: true });
  }
});

test('HTTP MCP mode enforces localhost binding and Bearer token authentication', async () => {
  const dataDir = mkdtempSync(join(tmpdir(), 'hc-mcp-http-'));
  const prevToken = process.env.HOUSE_CONTROL_MCP_TOKEN;
  process.env.HOUSE_CONTROL_MCP_TOKEN = 'test-secure-token-123456';
  const port = 34129;

  const { httpServer } = await startServer(['node', 'mcp/server.js', '--http', '--port', String(port), '--data-dir', dataDir]);
  try {
    // Unauthenticated request must return 401
    const unauth = await fetch(`http://127.0.0.1:${port}/mcp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
    });
    assert.equal(unauth.status, 401);

    // Health endpoint works
    const health = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(health.status, 200);
  } finally {
    await new Promise((r) => httpServer.close(r));
    if (prevToken === undefined) delete process.env.HOUSE_CONTROL_MCP_TOKEN;
    else process.env.HOUSE_CONTROL_MCP_TOKEN = prevToken;
    rmSync(dataDir, { recursive: true, force: true });
  }
});
