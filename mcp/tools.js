/**
 * Registers all House Control MCP Tools and Resources on an McpServer instance.
 *
 * Covers every required tool group in Section 6:
 *  - Plan management (7): list_plans, get_plan, create_plan, create_draft, duplicate_plan, import_plan, export_plan
 *  - Modeling (12): add_floor, add_room, update_room, add_wall, update_wall, add_door, add_window,
 *                   add_furniture, move_furniture, resize_furniture, rotate_furniture, remove_object
 *  - AI batch & introspection (8): apply_plan_patch, apply_operations, validate_plan, repair_plan,
 *                                  get_plan_summary, get_furniture_catalog, get_schema, get_modeling_guide
 *  - Preview & feedback (4): render_preview, get_top_view, get_isometric_view, get_validation_report
 *  - Drafts & revision control (6): save_draft, publish_plan, list_revisions, restore_revision, discard_draft, undo_draft
 *  - Home Assistant integration (5): list_ha_floors, list_ha_areas, list_ha_entities, suggest_entity_bindings, get_entity_bindings
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import {
  FLOOR_MATERIALS,
  FURNITURE_CATALOG,
  ROOM_TYPES,
  THEMES,
  WALL_MATERIALS,
} from '../src/model/constants.js';
import { applyOperations, applyPlanPatch, summarizePlan } from '../src/model/operations.js';
import { repairFloorPlan } from '../src/model/repair.js';
import { getFloorPlanSchema, validateAgainstJsonSchema } from '../src/model/schema-validator.js';
import { validateFloorPlan } from '../src/model/validation.js';
import { exportPlanJSON } from '../src/importers/json.js';
import { exportPlanYAML, parsePlanAuto } from '../src/importers/yaml.js';
import { suggestEntityBindings } from '../src/ai/ha-matching.js';
import { buildModelingGuide } from '../src/ai/instructions/modeling-guide.js';
import { renderIsometricViewSVG, renderTopViewSVG } from './preview.js';

const Point2D = z.tuple([z.number(), z.number()]);

function jsonResult(payload, isError = false) {
  return {
    ...(isError ? { isError: true } : {}),
    content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
  };
}

function errorResult(code, message, suggestion = null, extra = {}) {
  return jsonResult({
    ok: false,
    error: { code, message, ...(suggestion ? { suggestion } : {}) },
    ...extra,
  }, true);
}

/**
 * Create a fully-configured House Control MCP Server with all tools and resources.
 */
export function createHouseControlMcpServer({ store, haClient, version = '0.3.0' }) {
  const server = new McpServer({
    name: 'ha-house-control-mcp',
    version,
  });

  function requirePlan(planId, target = 'auto') {
    const found = store.getPlan(planId, { target });
    if (!found) {
      throw new Error(`Plan "${planId}" not found. Call list_plans to see existing plans or create_plan to create one.`);
    }
    return found;
  }

  function mutateDraft(planId, operations, { dryRun = false, expectedRevision = null, strictValidation = false, reason = 'mcp_edit' } = {}) {
    const found = requirePlan(planId, 'auto');
    const res = applyOperations(found.plan, operations, { dryRun, expectedRevision, strictValidation });
    if (!res.ok) return res;
    if (!dryRun) {
      const saved = store.saveDraft(planId, res.plan, { reason, pushUndo: true });
      return {
        ...res,
        revision: saved.revision,
        revisionId: saved.revisionId,
        target: 'draft',
        summary: summarizePlan(saved.plan),
      };
    }
    return { ...res, target: 'dry_run', summary: summarizePlan(res.plan) };
  }

  // ==================== 1. PLAN MANAGEMENT ====================

  server.registerTool('list_plans', {
    description: 'List all saved and draft floor plans with revision numbers and floor counts.',
    inputSchema: {},
  }, async () => jsonResult({ ok: true, plans: store.listPlans() }));

  server.registerTool('get_plan', {
    description: 'Fetch a floor plan document (draft by default if present, else published) in JSON or YAML format.',
    inputSchema: {
      planId: z.string().describe('Plan ID'),
      target: z.enum(['auto', 'draft', 'published']).optional().describe('Which version to read (default: auto)'),
      format: z.enum(['json', 'yaml']).optional().describe('Output format (default: json)'),
    },
  }, async ({ planId, target = 'auto', format = 'json' }) => {
    try {
      const found = requirePlan(planId, target);
      if (format === 'yaml') {
        return jsonResult({ ok: true, planId, source: found.source, format: 'yaml', yaml: exportPlanYAML(found.plan) });
      }
      return jsonResult({ ok: true, planId, source: found.source, plan: found.plan });
    } catch (err) {
      return errorResult('PLAN_NOT_FOUND', err.message);
    }
  });

  server.registerTool('create_plan', {
    description: 'Create a new empty floor plan (enters draft state by default).',
    inputSchema: {
      planId: z.string().describe('Unique plan identifier (slug)'),
      name: z.string().describe('Human-readable home name'),
      height: z.number().optional().describe('Default floor height in meters (default: 2.8)'),
      floorName: z.string().optional().describe('Initial floor name (default: 一层)'),
      theme: z.enum(['natural', 'architectural', 'night']).optional().describe('Initial visual theme'),
    },
  }, async ({ planId, name, height, floorName, theme }) => {
    try {
      const created = store.createPlan({ id: planId, name, height, floorName, theme, asDraft: true });
      return jsonResult({ ok: true, planId, source: created.source, revision: created.plan.metadata.revision, plan: created.plan });
    } catch (err) {
      return errorResult('CREATE_FAILED', err.message);
    }
  });

  server.registerTool('create_draft', {
    description: 'Create or reset an editable draft from an existing published plan (or create a new blank draft).',
    inputSchema: {
      planId: z.string().describe('Plan ID'),
    },
  }, async ({ planId }) => {
    try {
      const res = store.createDraft(planId);
      return jsonResult({ ok: true, planId, source: res.source, revision: res.plan.metadata.revision, summary: summarizePlan(res.plan) });
    } catch (err) {
      return errorResult('DRAFT_FAILED', err.message);
    }
  });

  server.registerTool('duplicate_plan', {
    description: 'Duplicate an existing floor plan into a new draft under a new planId.',
    inputSchema: {
      sourcePlanId: z.string().describe('Existing plan ID to clone'),
      targetPlanId: z.string().describe('New unique plan ID'),
      name: z.string().optional().describe('Optional new name'),
    },
  }, async ({ sourcePlanId, targetPlanId, name }) => {
    try {
      const res = store.duplicatePlan(sourcePlanId, targetPlanId, { name });
      return jsonResult({ ok: true, planId: targetPlanId, source: res.source, summary: summarizePlan(res.plan) });
    } catch (err) {
      return errorResult('DUPLICATE_FAILED', err.message);
    }
  });

  server.registerTool('import_plan', {
    description: 'Safely import a floor plan from JSON or YAML text into a draft (automatically strips any embedded device links and migrates legacy plans).',
    inputSchema: {
      planId: z.string().describe('Target plan ID'),
      content: z.string().describe('Raw JSON or YAML floor plan text'),
      dryRun: z.boolean().optional().describe('Validate import without saving'),
    },
  }, async ({ planId, content, dryRun = false }) => {
    try {
      const { format, plan, validation } = parsePlanAuto(content);
      plan.id = planId;
      if (dryRun) {
        return jsonResult({ ok: true, dryRun: true, format, planId, validation, summary: summarizePlan(plan) });
      }
      const saved = store.saveDraft(planId, plan, { reason: `import_${format}` });
      return jsonResult({ ok: true, format, planId, revision: saved.revision, validation, summary: summarizePlan(saved.plan) });
    } catch (err) {
      return errorResult('IMPORT_FAILED', err.message, 'Ensure the input is valid JSON or YAML under 2 MiB.');
    }
  });

  server.registerTool('export_plan', {
    description: 'Export a floor plan as formatted JSON or YAML text.',
    inputSchema: {
      planId: z.string().describe('Plan ID'),
      format: z.enum(['json', 'yaml']).optional().describe('Export format (default: yaml)'),
      target: z.enum(['auto', 'draft', 'published']).optional(),
    },
  }, async ({ planId, format = 'yaml', target = 'auto' }) => {
    try {
      const found = requirePlan(planId, target);
      const content = format === 'json' ? exportPlanJSON(found.plan) : exportPlanYAML(found.plan);
      return jsonResult({ ok: true, planId, source: found.source, format, content });
    } catch (err) {
      return errorResult('EXPORT_FAILED', err.message);
    }
  });

  // ==================== 2. GRANULAR MODELING TOOLS ====================

  server.registerTool('add_floor', {
    description: 'Add a new floor/story to the floor plan draft.',
    inputSchema: {
      planId: z.string(),
      id: z.string().optional(),
      name: z.string(),
      height: z.number().optional(),
      levelIndex: z.number().int().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'add_floor', ...op }], { dryRun, expectedRevision, reason: 'add_floor' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('ADD_FLOOR_FAILED', err.message);
    }
  });

  server.registerTool('add_room', {
    description: 'Add a room defined by a polygon [[x,z], ...] or rect [x,z,w,d] in meters.',
    inputSchema: {
      planId: z.string(),
      floorId: z.string().optional(),
      id: z.string().optional(),
      name: z.string(),
      type: z.enum(ROOM_TYPES).optional(),
      polygon: z.array(Point2D).min(3).optional(),
      rect: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional(),
      floorMaterial: z.string().optional(),
      wallMaterial: z.string().optional(),
      openSides: z.array(z.number().int().min(0)).optional(),
      uncertain: z.boolean().optional(),
      notes: z.string().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'add_room', ...op }], { dryRun, expectedRevision, reason: 'add_room' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('ADD_ROOM_FAILED', err.message);
    }
  });

  server.registerTool('update_room', {
    description: 'Update room properties (name, type, polygon, floorMaterial, wallMaterial, haAreaId, uncertain) or expand a room along a cardinal direction.',
    inputSchema: {
      planId: z.string(),
      roomId: z.string(),
      name: z.string().optional(),
      type: z.enum(ROOM_TYPES).optional(),
      polygon: z.array(Point2D).min(3).optional(),
      floorMaterial: z.string().optional(),
      wallMaterial: z.string().optional(),
      haAreaId: z.string().nullable().optional(),
      expandDirection: z.enum(['east', 'west', 'north', 'south']).optional(),
      expandDeltaMeters: z.number().optional(),
      adjustAdjacent: z.boolean().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, roomId, expandDirection, expandDeltaMeters, adjustAdjacent, dryRun, expectedRevision, ...patch }) => {
    try {
      const ops = [];
      if (expandDirection && Number.isFinite(expandDeltaMeters)) {
        ops.push({ op: 'expand_room', roomId, direction: expandDirection, delta: expandDeltaMeters, adjustAdjacent });
      }
      if (Object.values(patch).some((v) => v !== undefined)) {
        ops.push({ op: 'update_room', roomId, ...patch });
      }
      const res = mutateDraft(planId, ops, { dryRun, expectedRevision, reason: 'update_room' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('UPDATE_ROOM_FAILED', err.message);
    }
  });

  server.registerTool('add_wall', {
    description: 'Add a freestanding partition, railing, or explicit wall override (start/end in meters).',
    inputSchema: {
      planId: z.string(),
      floorId: z.string().optional(),
      id: z.string().optional(),
      start: Point2D,
      end: Point2D,
      thickness: z.number().optional(),
      height: z.number().optional(),
      kind: z.enum(['exterior', 'interior', 'load_bearing', 'partition', 'railing', 'open']).optional(),
      material: z.string().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'add_wall', ...op }], { dryRun, expectedRevision, reason: 'add_wall' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('ADD_WALL_FAILED', err.message);
    }
  });

  server.registerTool('update_wall', {
    description: 'Update an explicit or room-derived wall (thickness, height, kind, material, endpoints).',
    inputSchema: {
      planId: z.string(),
      wallId: z.string(),
      start: Point2D.optional(),
      end: Point2D.optional(),
      thickness: z.number().optional(),
      height: z.number().optional(),
      kind: z.enum(['exterior', 'interior', 'load_bearing', 'partition', 'railing', 'open']).optional(),
      material: z.string().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'update_wall', ...op }], { dryRun, expectedRevision, reason: 'update_wall' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('UPDATE_WALL_FAILED', err.message);
    }
  });

  server.registerTool('add_door', {
    description: 'Add a door (single, double, sliding, balcony_sliding, pocket, french) on a wall.',
    inputSchema: {
      planId: z.string(),
      floorId: z.string().optional(),
      id: z.string().optional(),
      subtype: z.enum(['single', 'double', 'sliding', 'balcony_sliding', 'pocket', 'french']).optional(),
      wallId: z.string().optional(),
      offset: z.number().optional(),
      width: z.number().optional(),
      from: Point2D.optional(),
      to: Point2D.optional(),
      height: z.number().optional(),
      swing: z.enum(['inward_left', 'inward_right', 'outward_left', 'outward_right', 'none']).optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'add_door', ...op }], { dryRun, expectedRevision, reason: 'add_door' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('ADD_DOOR_FAILED', err.message);
    }
  });

  server.registerTool('add_window', {
    description: 'Add a window (standard, floor_to_ceiling, bay, casement, fixed) on a wall.',
    inputSchema: {
      planId: z.string(),
      floorId: z.string().optional(),
      id: z.string().optional(),
      subtype: z.enum(['standard', 'floor_to_ceiling', 'bay', 'casement', 'fixed']).optional(),
      wallId: z.string().optional(),
      offset: z.number().optional(),
      width: z.number().optional(),
      from: Point2D.optional(),
      to: Point2D.optional(),
      sillHeight: z.number().optional(),
      height: z.number().optional(),
      bayDepth: z.number().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'add_window', ...op }], { dryRun, expectedRevision, reason: 'add_window' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('ADD_WINDOW_FAILED', err.message);
    }
  });

  server.registerTool('add_furniture', {
    description: 'Place a parametric furniture item from the catalog into a room.',
    inputSchema: {
      planId: z.string(),
      floorId: z.string().optional(),
      id: z.string().optional(),
      type: z.string().describe('Catalog type (call get_furniture_catalog)'),
      subtype: z.string().optional(),
      name: z.string().optional(),
      roomId: z.string().optional(),
      position: Point2D,
      elevation: z.number().optional(),
      rotation: z.number().optional(),
      dimensions: z.object({ width: z.number().optional(), depth: z.number().optional(), height: z.number().optional() }).optional(),
      color: z.string().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'add_furniture', ...op }], { dryRun, expectedRevision, reason: 'add_furniture' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('ADD_FURNITURE_FAILED', err.message);
    }
  });

  server.registerTool('move_furniture', {
    description: 'Move a furniture item to an absolute [x, z] position or by relative [dx, dz] delta.',
    inputSchema: {
      planId: z.string(),
      furnitureId: z.string(),
      position: Point2D.optional(),
      delta: Point2D.optional(),
      elevation: z.number().optional(),
      roomId: z.string().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'move_furniture', ...op }], { dryRun, expectedRevision, reason: 'move_furniture' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('MOVE_FURNITURE_FAILED', err.message);
    }
  });

  server.registerTool('resize_furniture', {
    description: 'Resize a furniture item (width, depth, height in meters).',
    inputSchema: {
      planId: z.string(),
      furnitureId: z.string(),
      width: z.number().optional(),
      depth: z.number().optional(),
      height: z.number().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'resize_furniture', ...op }], { dryRun, expectedRevision, reason: 'resize_furniture' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('RESIZE_FURNITURE_FAILED', err.message);
    }
  });

  server.registerTool('rotate_furniture', {
    description: 'Rotate a furniture item to an absolute angle or by a relative delta in degrees.',
    inputSchema: {
      planId: z.string(),
      furnitureId: z.string(),
      rotation: z.number().optional(),
      delta: z.number().optional(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, dryRun, expectedRevision, ...op }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'rotate_furniture', ...op }], { dryRun, expectedRevision, reason: 'rotate_furniture' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('ROTATE_FURNITURE_FAILED', err.message);
    }
  });

  server.registerTool('remove_object', {
    description: 'Remove any floor, room, wall, opening, furniture, or deviceAnchor by its unique ID.',
    inputSchema: {
      planId: z.string(),
      objectId: z.string(),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, objectId, dryRun, expectedRevision }) => {
    try {
      const res = mutateDraft(planId, [{ op: 'remove_object', objectId }], { dryRun, expectedRevision, reason: 'remove_object' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('REMOVE_FAILED', err.message);
    }
  });

  // ==================== 3. AI BATCH & INTROSPECTION TOOLS ====================

  server.registerTool('apply_operations', {
    description: 'Atomically apply a batch of modeling operations to a floor plan draft (all-or-nothing transaction with dry_run and revision check). Preferred for creating or modifying multiple objects at once.',
    inputSchema: {
      planId: z.string(),
      operations: z.array(z.record(z.string(), z.any())).min(1).describe('Ordered list of operations ({ op: "add_room" | "expand_room" | "add_door" | "add_window" | "update_opening" | "add_furniture" | "move_furniture" | "rotate_furniture" | "resize_furniture" | "clear_furniture" | "set_floor_material" | "calibrate_scale" | "add_device_anchor" | "remove_object", ... })'),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
      strictValidation: z.boolean().optional().describe('Roll back if resulting plan has validation errors'),
    },
  }, async ({ planId, operations, dryRun = false, expectedRevision = null, strictValidation = false }) => {
    try {
      const res = mutateDraft(planId, operations, { dryRun, expectedRevision, strictValidation, reason: 'apply_operations' });
      return jsonResult(res, !res.ok);
    } catch (err) {
      return errorResult('APPLY_OPERATIONS_FAILED', err.message);
    }
  });

  server.registerTool('apply_plan_patch', {
    description: 'Apply an ID-keyed incremental patch object to update metadata, theme, floors, rooms, walls, openings, or furniture with minimal tokens.',
    inputSchema: {
      planId: z.string(),
      patch: z.record(z.string(), z.any()),
      dryRun: z.boolean().optional(),
      expectedRevision: z.number().int().optional(),
      strictValidation: z.boolean().optional(),
    },
  }, async ({ planId, patch, dryRun = false, expectedRevision = null, strictValidation = false }) => {
    try {
      const found = requirePlan(planId, 'auto');
      const res = applyPlanPatch(found.plan, patch, { dryRun, expectedRevision, strictValidation });
      if (!res.ok) return jsonResult(res, true);
      if (!dryRun) {
        const saved = store.saveDraft(planId, res.plan, { reason: 'apply_plan_patch' });
        return jsonResult({ ...res, revision: saved.revision, revisionId: saved.revisionId, summary: summarizePlan(saved.plan) });
      }
      return jsonResult({ ...res, summary: summarizePlan(res.plan) });
    } catch (err) {
      return errorResult('PATCH_FAILED', err.message);
    }
  });

  server.registerTool('validate_plan', {
    description: 'Validate a stored plan (or inline plan object) against both JSON Schema 2020-12 and architectural/geometric rules.',
    inputSchema: {
      planId: z.string().optional(),
      plan: z.record(z.string(), z.any()).optional(),
      target: z.enum(['auto', 'draft', 'published']).optional(),
    },
  }, async ({ planId, plan, target = 'auto' }) => {
    try {
      const doc = plan || requirePlan(planId, target).plan;
      const schemaRes = validateAgainstJsonSchema(doc);
      const semRes = validateFloorPlan(doc);
      return jsonResult({
        ok: true,
        valid: schemaRes.valid && semRes.valid,
        schemaValid: schemaRes.valid,
        geometryValid: semRes.valid,
        schemaErrors: schemaRes.errors,
        errorCount: semRes.errorCount + schemaRes.errors.length,
        warningCount: semRes.warningCount,
        errors: semRes.errors,
        warnings: semRes.warnings,
        stats: semRes.stats,
      });
    } catch (err) {
      return errorResult('VALIDATE_FAILED', err.message);
    }
  });

  server.registerTool('repair_plan', {
    description: 'Safely auto-repair common floor plan issues (winding, duplicate vertices, <=3cm micro-gaps, misaligned openings, out-of-bounds furniture) on a draft.',
    inputSchema: {
      planId: z.string(),
      dryRun: z.boolean().optional(),
      snapTolerance: z.number().optional().describe('Vertex snapping tolerance in meters (default: 0.03)'),
    },
  }, async ({ planId, dryRun = false, snapTolerance }) => {
    try {
      const found = requirePlan(planId, 'auto');
      const out = repairFloorPlan(found.plan, { snapTolerance });
      if (!dryRun && out.repairCount > 0) {
        const saved = store.saveDraft(planId, out.plan, { reason: 'repair_plan' });
        return jsonResult({ ok: true, planId, revision: saved.revision, repairCount: out.repairCount, repairs: out.repairs, validation: { valid: out.validation.valid, errorCount: out.validation.errorCount, warningCount: out.validation.warningCount, issues: out.validation.issues } });
      }
      return jsonResult({ ok: true, dryRun, planId, repairCount: out.repairCount, repairs: out.repairs, validation: { valid: out.validation.valid, errorCount: out.validation.errorCount, warningCount: out.validation.warningCount, issues: out.validation.issues } });
    } catch (err) {
      return errorResult('REPAIR_FAILED', err.message);
    }
  });

  server.registerTool('get_plan_summary', {
    description: 'Get a low-token structured summary of a floor plan (floors, room areas/bounds, wall counts, openings, furniture, uncertain items).',
    inputSchema: {
      planId: z.string(),
      target: z.enum(['auto', 'draft', 'published']).optional(),
    },
  }, async ({ planId, target = 'auto' }) => {
    try {
      const found = requirePlan(planId, target);
      return jsonResult({ ok: true, source: found.source, summary: summarizePlan(found.plan) });
    } catch (err) {
      return errorResult('SUMMARY_FAILED', err.message);
    }
  });

  server.registerTool('get_furniture_catalog', {
    description: 'List all supported parametric furniture types, default dimensions (meters), subtypes, and materials.',
    inputSchema: {
      category: z.string().optional().describe('Optional filter: living_room | bedroom | dining_kitchen | bathroom | other'),
    },
  }, async ({ category }) => {
    const items = Object.values(FURNITURE_CATALOG).filter((x) => !category || x.category === category);
    return jsonResult({
      ok: true,
      count: items.length,
      furniture: items,
      floorMaterials: Object.values(FLOOR_MATERIALS),
      wallMaterials: Object.values(WALL_MATERIALS),
      themes: THEMES,
    });
  });

  server.registerTool('get_schema', {
    description: 'Return the official JSON Schema Draft 2020-12 for House Control floor plans.',
    inputSchema: {},
  }, async () => jsonResult({ ok: true, schema: getFloorPlanSchema() }));

  server.registerTool('get_modeling_guide', {
    description: 'Return the complete AI floor plan modeling guide (coordinate system, workflow, shared-wall rules, natural language editing ops, furniture catalog).',
    inputSchema: {},
  }, async () => ({ content: [{ type: 'text', text: buildModelingGuide() }] }));

  // ==================== 4. PREVIEW & FEEDBACK TOOLS ====================

  function buildPreviewResponse(planId, view, { floorId, theme, target = 'auto' } = {}) {
    const found = requirePlan(planId, target);
    const svg = view === 'top'
      ? renderTopViewSVG(found.plan, { floorId, theme })
      : renderIsometricViewSVG(found.plan, { floorId, theme });
    const filePath = store.savePreviewFile(`${planId}_${view}.svg`, svg);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            ok: true,
            planId,
            source: found.source,
            view,
            theme: theme || found.plan.theme || 'natural',
            previewFile: filePath,
            mimeType: 'image/svg+xml',
            summary: summarizePlan(found.plan),
          }, null, 2),
        },
        {
          type: 'text',
          text: svg,
        },
      ],
    };
  }

  server.registerTool('render_preview', {
    description: 'Render an architectural preview (top or isometric) of a floor plan and save the preview artifact.',
    inputSchema: {
      planId: z.string(),
      view: z.enum(['top', 'isometric']).optional().describe('Preview camera view (default: isometric)'),
      floorId: z.string().optional(),
      theme: z.enum(['natural', 'architectural', 'night']).optional(),
      target: z.enum(['auto', 'draft', 'published']).optional(),
    },
  }, async ({ planId, view = 'isometric', floorId, theme, target }) => {
    try {
      return buildPreviewResponse(planId, view, { floorId, theme, target });
    } catch (err) {
      return errorResult('PREVIEW_FAILED', err.message);
    }
  });

  server.registerTool('get_top_view', {
    description: 'Render a scale-accurate 2D architectural Top View SVG with room dimensions, walls, doors, windows, and furniture for visual comparison against a floor plan image.',
    inputSchema: {
      planId: z.string(),
      floorId: z.string().optional(),
      theme: z.enum(['natural', 'architectural', 'night']).optional(),
      target: z.enum(['auto', 'draft', 'published']).optional(),
    },
  }, async ({ planId, floorId, theme, target }) => {
    try {
      return buildPreviewResponse(planId, 'top', { floorId, theme, target });
    } catch (err) {
      return errorResult('TOP_VIEW_FAILED', err.message);
    }
  });

  server.registerTool('get_isometric_view', {
    description: 'Render an oblique 3D Isometric architectural preview SVG to verify spatial proportions, wall heights, and openings.',
    inputSchema: {
      planId: z.string(),
      floorId: z.string().optional(),
      theme: z.enum(['natural', 'architectural', 'night']).optional(),
      target: z.enum(['auto', 'draft', 'published']).optional(),
    },
  }, async ({ planId, floorId, theme, target }) => {
    try {
      return buildPreviewResponse(planId, 'isometric', { floorId, theme, target });
    } catch (err) {
      return errorResult('ISO_VIEW_FAILED', err.message);
    }
  });

  server.registerTool('get_validation_report', {
    description: 'Generate a comprehensive validation & uncertainty report for user review before publishing.',
    inputSchema: {
      planId: z.string(),
      target: z.enum(['auto', 'draft', 'published']).optional(),
    },
  }, async ({ planId, target = 'auto' }) => {
    try {
      const found = requirePlan(planId, target);
      const schemaRes = validateAgainstJsonSchema(found.plan);
      const semRes = validateFloorPlan(found.plan);
      const uncertainItems = [
        ...(found.plan.metadata?.uncertainItems || []),
        ...found.plan.floors.flatMap((f) => [
          ...(f.rooms || []).filter((r) => r.uncertain).map((r) => ({ objectId: r.id, message: `Room "${r.name}" marked uncertain` })),
          ...(f.openings || []).filter((o) => o.uncertain).map((o) => ({ objectId: o.id, message: `Opening "${o.id}" marked uncertain` })),
          ...(f.furniture || []).filter((x) => x.uncertain).map((x) => ({ objectId: x.id, message: `Furniture "${x.id}" marked uncertain` })),
        ]),
      ];
      return jsonResult({
        ok: true,
        planId,
        source: found.source,
        readyToPublish: schemaRes.valid && semRes.valid,
        scaleCalibrated: Boolean(found.plan.metadata?.scaleCalibrated),
        estimatedDimensions: Boolean(found.plan.metadata?.estimatedDimensions),
        schemaErrors: schemaRes.errors,
        errors: semRes.errors,
        warnings: semRes.warnings,
        uncertainItems,
        stats: semRes.stats,
      });
    } catch (err) {
      return errorResult('REPORT_FAILED', err.message);
    }
  });

  // ==================== 5. DRAFTS & VERSION CONTROL ====================

  server.registerTool('save_draft', {
    description: 'Save a full floor plan JSON into the draft slot and record a revision snapshot.',
    inputSchema: {
      planId: z.string(),
      plan: z.record(z.string(), z.any()),
      reason: z.string().optional(),
    },
  }, async ({ planId, plan, reason = 'save_draft' }) => {
    try {
      const saved = store.saveDraft(planId, plan, { reason });
      const validation = validateFloorPlan(saved.plan);
      return jsonResult({ ok: true, planId, revision: saved.revision, revisionId: saved.revisionId, valid: validation.valid, errorCount: validation.errorCount, warningCount: validation.warningCount });
    } catch (err) {
      return errorResult('SAVE_DRAFT_FAILED', err.message);
    }
  });

  server.registerTool('publish_plan', {
    description: 'Publish a validated draft plan to active storage. Requires explicit confirm: true after user review.',
    inputSchema: {
      planId: z.string(),
      confirm: z.boolean().describe('Must be true only after user has reviewed and confirmed the draft.'),
      expectedRevision: z.number().int().optional(),
    },
  }, async ({ planId, confirm, expectedRevision }) => {
    try {
      const res = store.publishPlan(planId, { confirm, expectedRevision });
      return jsonResult(res, !res.published);
    } catch (err) {
      return errorResult('PUBLISH_FAILED', err.message);
    }
  });

  server.registerTool('list_revisions', {
    description: 'List saved revision history snapshots for a floor plan.',
    inputSchema: { planId: z.string() },
  }, async ({ planId }) => {
    try {
      return jsonResult({ ok: true, planId, revisions: store.listRevisions(planId) });
    } catch (err) {
      return errorResult('LIST_REVISIONS_FAILED', err.message);
    }
  });

  server.registerTool('restore_revision', {
    description: 'Restore a previous revision snapshot into the draft (or published) slot.',
    inputSchema: {
      planId: z.string(),
      revisionId: z.string(),
      toDraft: z.boolean().optional().describe('Restore into draft (default: true)'),
    },
  }, async ({ planId, revisionId, toDraft = true }) => {
    try {
      const res = store.restoreRevision(planId, revisionId, { toDraft });
      return jsonResult({ ok: true, planId, restoredRevisionId: revisionId, revision: res.revision, summary: summarizePlan(res.plan) });
    } catch (err) {
      return errorResult('RESTORE_FAILED', err.message);
    }
  });

  server.registerTool('discard_draft', {
    description: 'Discard the active draft for a plan without modifying the published version.',
    inputSchema: { planId: z.string() },
  }, async ({ planId }) => {
    try {
      return jsonResult({ ok: true, ...store.discardDraft(planId) });
    } catch (err) {
      return errorResult('DISCARD_FAILED', err.message);
    }
  });

  server.registerTool('undo_draft', {
    description: 'Undo the last draft edit and roll back to the previous snapshot.',
    inputSchema: { planId: z.string() },
  }, async ({ planId }) => {
    try {
      const res = store.undoDraft(planId);
      return jsonResult({ ok: true, planId, remainingUndo: res.remainingUndo, summary: summarizePlan(res.plan) });
    } catch (err) {
      return errorResult('UNDO_FAILED', err.message);
    }
  });

  // ==================== 6. HOME ASSISTANT REGISTRY & MATCHING ====================

  server.registerTool('list_ha_floors', {
    description: 'List floors registered in Home Assistant Floor Registry (read-only).',
    inputSchema: {},
  }, async () => {
    try {
      const floors = await haClient.listFloors();
      return jsonResult({ ok: true, configured: haClient.configured, floors });
    } catch (err) {
      return errorResult('HA_FLOORS_FAILED', err.message);
    }
  });

  server.registerTool('list_ha_areas', {
    description: 'List areas registered in Home Assistant Area Registry (read-only).',
    inputSchema: {},
  }, async () => {
    try {
      const areas = await haClient.listAreas();
      return jsonResult({ ok: true, configured: haClient.configured, areas });
    } catch (err) {
      return errorResult('HA_AREAS_FAILED', err.message);
    }
  });

  server.registerTool('list_ha_entities', {
    description: 'List Home Assistant entities (optionally filtered by domain or areaId, read-only).',
    inputSchema: {
      domain: z.string().optional(),
      areaId: z.string().optional(),
    },
  }, async ({ domain, areaId }) => {
    try {
      const entities = await haClient.listEntities({ domain, areaId });
      return jsonResult({ ok: true, configured: haClient.configured, count: entities.length, entities });
    } catch (err) {
      return errorResult('HA_ENTITIES_FAILED', err.message);
    }
  });

  server.registerTool('suggest_entity_bindings', {
    description: 'Match floor plan rooms and device anchors against Home Assistant floors, areas, and entities (bilingual CN/EN). Produces suggestions only; never activates device controls automatically.',
    inputSchema: {
      planId: z.string(),
      haContext: z.object({
        floors: z.array(z.record(z.string(), z.any())).optional(),
        areas: z.array(z.record(z.string(), z.any())).optional(),
        entities: z.array(z.record(z.string(), z.any())).optional(),
      }).optional().describe('Optional explicit HA registry snapshot; defaults to configured HA connection.'),
    },
  }, async ({ planId, haContext }) => {
    try {
      const found = requirePlan(planId, 'auto');
      const ctx = haContext || {
        floors: await haClient.listFloors(),
        areas: await haClient.listAreas(),
        entities: await haClient.listEntities(),
      };
      const suggestions = suggestEntityBindings(found.plan, ctx);
      return jsonResult({ ok: true, planId, ...suggestions });
    } catch (err) {
      return errorResult('SUGGEST_BINDINGS_FAILED', err.message);
    }
  });

  server.registerTool('get_entity_bindings', {
    description: 'Read the separately stored confirmed Home Assistant entity bindings for a plan.',
    inputSchema: { planId: z.string() },
  }, async ({ planId }) => {
    try {
      return jsonResult({ ok: true, ...store.getBindings(planId) });
    } catch (err) {
      return errorResult('GET_BINDINGS_FAILED', err.message);
    }
  });

  // ==================== 7. MCP RESOURCES ====================

  server.registerResource('schema', 'house-control://schema', {
    description: 'House Control Floor Plan JSON Schema Draft 2020-12',
    mimeType: 'application/json',
  }, async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(getFloorPlanSchema(), null, 2) }],
  }));

  server.registerResource('guide', 'house-control://guide', {
    description: 'House Control AI 3D Floor Plan Modeling Guide',
    mimeType: 'text/markdown',
  }, async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'text/markdown', text: buildModelingGuide() }],
  }));

  server.registerResource('catalog', 'house-control://catalog', {
    description: 'House Control Parametric Furniture & Material Catalog',
    mimeType: 'application/json',
  }, async (uri) => ({
    contents: [{
      uri: uri.href,
      mimeType: 'application/json',
      text: JSON.stringify({ furniture: FURNITURE_CATALOG, floorMaterials: FLOOR_MATERIALS, wallMaterials: WALL_MATERIALS, themes: THEMES }, null, 2),
    }],
  }));

  server.registerResource('plans', 'house-control://plans', {
    description: 'List of all floor plans in storage',
    mimeType: 'application/json',
  }, async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(store.listPlans(), null, 2) }],
  }));

  return server;
}
