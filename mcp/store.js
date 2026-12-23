/**
 * Atomic, revisioned floor plan store for the standalone House Control MCP Server.
 *
 * Security & Separation of Concerns (Sections 11 & 13):
 *  - Plan IDs are strictly validated against safe slugs (no path traversal).
 *  - AI writes go to `drafts/` by default; `publishPlan` requires explicit `confirm: true`.
 *  - Entity bindings live in a separate `bindings/` directory and are never embedded in plan files.
 *  - Every draft mutation records an undo snapshot; every save/publish creates a numbered revision.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { SCHEMA_VERSION } from '../src/model/constants.js';
import { summarizePlan } from '../src/model/operations.js';
import { validateFloorPlan } from '../src/model/validation.js';

const SAFE_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/;
const MAX_UNDO = 30;

function assertSafeId(id, label = 'planId') {
  if (typeof id !== 'string' || !SAFE_ID_RE.test(id) || id.includes('..')) {
    throw new Error(`Invalid ${label} "${id}". Use 1–64 safe characters (a-z, 0-9, _, -, .).`);
  }
}

function atomicWriteJSON(filePath, data) {
  const tmp = `${filePath}.tmp.${process.pid}.${Date.now()}`;
  writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', 'utf8');
  renameSync(tmp, filePath);
}

function readJSON(filePath) {
  if (!existsSync(filePath)) return null;
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

export class FloorPlanStore {
  constructor(dataDir) {
    this.dataDir = dataDir;
    this.publishedDir = join(dataDir, 'published');
    this.draftsDir = join(dataDir, 'drafts');
    this.revisionsDir = join(dataDir, 'revisions');
    this.undoDir = join(dataDir, 'undo');
    this.bindingsDir = join(dataDir, 'bindings');
    this.previewsDir = join(dataDir, 'previews');
    for (const dir of [this.publishedDir, this.draftsDir, this.revisionsDir, this.undoDir, this.bindingsDir, this.previewsDir]) {
      mkdirSync(dir, { recursive: true });
    }
  }

  _pubPath(id) { assertSafeId(id); return join(this.publishedDir, `${id}.json`); }
  _draftPath(id) { assertSafeId(id); return join(this.draftsDir, `${id}.json`); }
  _undoPath(id) { assertSafeId(id); return join(this.undoDir, `${id}.json`); }
  _bindPath(id) { assertSafeId(id); return join(this.bindingsDir, `${id}.json`); }
  _revDir(id) { assertSafeId(id); return join(this.revisionsDir, id); }

  listPlans() {
    const ids = new Set();
    for (const dir of [this.publishedDir, this.draftsDir]) {
      for (const file of readdirSync(dir)) {
        if (file.endsWith('.json')) ids.add(file.slice(0, -5));
      }
    }
    return [...ids].sort().map((id) => {
      const pub = readJSON(this._pubPath(id));
      const draft = readJSON(this._draftPath(id));
      const active = draft || pub;
      return {
        id,
        name: active?.name || id,
        hasPublished: Boolean(pub),
        hasDraft: Boolean(draft),
        publishedRevision: pub?.metadata?.revision ?? null,
        draftRevision: draft?.metadata?.revision ?? null,
        updatedAt: active?.metadata?.updatedAt || null,
        floorCount: active?.floors?.length ?? 0,
      };
    });
  }

  getPlan(id, { target = 'auto' } = {}) {
    assertSafeId(id);
    const draft = readJSON(this._draftPath(id));
    const pub = readJSON(this._pubPath(id));
    if (target === 'draft') {
      if (!draft) return null;
      return { plan: draft, source: 'draft', hasDraft: true, hasPublished: Boolean(pub) };
    }
    if (target === 'published') {
      if (!pub) return null;
      return { plan: pub, source: 'published', hasDraft: Boolean(draft), hasPublished: true };
    }
    if (draft) return { plan: draft, source: 'draft', hasDraft: true, hasPublished: Boolean(pub) };
    if (pub) return { plan: pub, source: 'published', hasDraft: false, hasPublished: true };
    return null;
  }

  createPlan({ id, name, height = 2.8, floorName = '一层', theme = 'natural', asDraft = true } = {}) {
    assertSafeId(id);
    if (existsSync(this._pubPath(id)) || existsSync(this._draftPath(id))) {
      throw new Error(`Plan "${id}" already exists. Use create_draft or duplicate_plan instead.`);
    }
    const now = new Date().toISOString();
    const plan = {
      schemaVersion: SCHEMA_VERSION,
      id,
      name: name || id,
      units: 'm',
      coordinateSystem: {
        origin: 'north_west',
        xAxis: 'east',
        zAxis: 'south',
        yAxis: 'up',
        rotationDirection: 'ccw_from_south',
      },
      theme,
      camera: { azimuth: 32, elevation: 48, mode: 'isometric' },
      floors: [{
        id: 'floor_1',
        name: floorName,
        levelIndex: 0,
        height,
        rooms: [],
        walls: [],
        openings: [],
        furniture: [],
        deviceAnchors: [],
      }],
      metadata: {
        source: 'ai_mcp',
        scaleCalibrated: false,
        estimatedDimensions: true,
        uncertainItems: [],
        assumptions: [],
        revision: 1,
        createdAt: now,
        updatedAt: now,
      },
    };
    if (asDraft) {
      atomicWriteJSON(this._draftPath(id), plan);
      this._recordRevision(id, plan, 'create_draft');
    } else {
      atomicWriteJSON(this._pubPath(id), plan);
      this._recordRevision(id, plan, 'create_published');
    }
    return { plan, source: asDraft ? 'draft' : 'published' };
  }

  createDraft(id, basePlan = null) {
    assertSafeId(id);
    const existing = basePlan || readJSON(this._draftPath(id)) || readJSON(this._pubPath(id));
    if (!existing) {
      return this.createPlan({ id, name: id, asDraft: true });
    }
    const draft = structuredClone(existing);
    draft.id = id;
    draft.metadata = {
      ...(draft.metadata || {}),
      revision: (draft.metadata?.revision ?? 0) + 1,
      updatedAt: new Date().toISOString(),
    };
    atomicWriteJSON(this._draftPath(id), draft);
    this._recordRevision(id, draft, 'create_draft');
    return { plan: draft, source: 'draft' };
  }

  duplicatePlan(sourceId, targetId, { name } = {}) {
    assertSafeId(sourceId, 'sourceId');
    assertSafeId(targetId, 'targetId');
    const src = this.getPlan(sourceId);
    if (!src) throw new Error(`Source plan "${sourceId}" not found.`);
    if (existsSync(this._pubPath(targetId)) || existsSync(this._draftPath(targetId))) {
      throw new Error(`Target plan "${targetId}" already exists.`);
    }
    const copy = structuredClone(src.plan);
    copy.id = targetId;
    if (name) copy.name = name;
    copy.metadata = {
      ...(copy.metadata || {}),
      revision: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      source: `duplicated_from:${sourceId}`,
    };
    atomicWriteJSON(this._draftPath(targetId), copy);
    this._recordRevision(targetId, copy, `duplicate:${sourceId}`);
    return { plan: copy, source: 'draft' };
  }

  saveDraft(id, plan, { reason = 'save_draft', pushUndo = true } = {}) {
    assertSafeId(id);
    const prev = readJSON(this._draftPath(id)) || readJSON(this._pubPath(id));
    if (pushUndo && prev) {
      const stack = readJSON(this._undoPath(id)) || [];
      stack.push(prev);
      while (stack.length > MAX_UNDO) stack.shift();
      atomicWriteJSON(this._undoPath(id), stack);
    }
    const next = structuredClone(plan);
    next.id = id;
    next.metadata = {
      ...(next.metadata || {}),
      revision: Math.max((prev?.metadata?.revision ?? 0) + 1, next.metadata?.revision ?? 1),
      updatedAt: new Date().toISOString(),
    };
    atomicWriteJSON(this._draftPath(id), next);
    const revEntry = this._recordRevision(id, next, reason);
    return { plan: next, revision: next.metadata.revision, revisionId: revEntry.revisionId };
  }

  undoDraft(id) {
    assertSafeId(id);
    const stack = readJSON(this._undoPath(id)) || [];
    if (!stack.length) {
      throw new Error(`No undo history available for draft "${id}".`);
    }
    const restored = stack.pop();
    atomicWriteJSON(this._undoPath(id), stack);
    atomicWriteJSON(this._draftPath(id), restored);
    return { plan: restored, remainingUndo: stack.length };
  }

  discardDraft(id) {
    assertSafeId(id);
    const p = this._draftPath(id);
    if (!existsSync(p)) return { discarded: false, message: `No active draft for "${id}".` };
    rmSync(p);
    const u = this._undoPath(id);
    if (existsSync(u)) rmSync(u);
    return { discarded: true, planId: id };
  }

  publishPlan(id, { confirm = false, expectedRevision = null } = {}) {
    assertSafeId(id);
    if (confirm !== true) {
      return {
        published: false,
        error: {
          code: 'CONFIRMATION_REQUIRED',
          message: 'Publishing a floor plan requires explicit user confirmation (confirm: true).',
          suggestion: 'Show the validation report, uncertain items, and 3D preview to the user first, then call publish_plan with confirm: true.',
        },
      };
    }
    const draft = readJSON(this._draftPath(id));
    if (!draft) {
      return {
        published: false,
        error: {
          code: 'NO_DRAFT',
          message: `No draft exists for plan "${id}".`,
          suggestion: 'Create or edit a draft first before publishing.',
        },
      };
    }
    const rev = draft.metadata?.revision ?? 0;
    if (expectedRevision !== null && expectedRevision !== undefined && rev !== expectedRevision) {
      return {
        published: false,
        error: {
          code: 'REVISION_CONFLICT',
          message: `Expected draft revision ${expectedRevision}, but current revision is ${rev}.`,
        },
      };
    }
    const validation = validateFloorPlan(draft);
    if (!validation.valid) {
      return {
        published: false,
        error: {
          code: 'VALIDATION_FAILED',
          message: `Cannot publish plan "${id}": ${validation.errorCount} validation error(s) remain.`,
          suggestion: 'Run get_validation_report or repair_plan to fix all errors before publishing.',
        },
        validation,
      };
    }
    const pub = structuredClone(draft);
    pub.metadata = {
      ...(pub.metadata || {}),
      revision: rev + 1,
      updatedAt: new Date().toISOString(),
    };
    atomicWriteJSON(this._pubPath(id), pub);
    rmSync(this._draftPath(id));
    if (existsSync(this._undoPath(id))) rmSync(this._undoPath(id));
    const revEntry = this._recordRevision(id, pub, 'publish');
    return {
      published: true,
      planId: id,
      revision: pub.metadata.revision,
      revisionId: revEntry.revisionId,
      summary: summarizePlan(pub),
    };
  }

  _recordRevision(id, plan, reason) {
    const dir = this._revDir(id);
    mkdirSync(dir, { recursive: true });
    const existing = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
    const seq = existing.length + 1;
    const revId = `rev_${String(seq).padStart(4, '0')}`;
    const record = {
      revisionId: revId,
      planRevision: plan.metadata?.revision ?? seq,
      reason,
      createdAt: new Date().toISOString(),
      plan,
    };
    atomicWriteJSON(join(dir, `${revId}.json`), record);
    return record;
  }

  listRevisions(id) {
    assertSafeId(id);
    const dir = this._revDir(id);
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .sort()
      .reverse()
      .map((f) => {
        const rec = readJSON(join(dir, f));
        return {
          revisionId: rec.revisionId,
          planRevision: rec.planRevision,
          reason: rec.reason,
          createdAt: rec.createdAt,
          roomCount: (rec.plan?.floors || []).reduce((s, fl) => s + (fl.rooms?.length || 0), 0),
        };
      });
  }

  restoreRevision(id, revisionId, { toDraft = true } = {}) {
    assertSafeId(id);
    assertSafeId(revisionId, 'revisionId');
    const rec = readJSON(join(this._revDir(id), `${revisionId}.json`));
    if (!rec?.plan) throw new Error(`Revision "${revisionId}" not found for plan "${id}".`);
    if (toDraft) {
      return this.saveDraft(id, rec.plan, { reason: `restore:${revisionId}`, pushUndo: true });
    }
    atomicWriteJSON(this._pubPath(id), rec.plan);
    this._recordRevision(id, rec.plan, `restore_published:${revisionId}`);
    return { plan: rec.plan, revision: rec.plan.metadata?.revision ?? 0 };
  }

  getBindings(id) {
    assertSafeId(id);
    return readJSON(this._bindPath(id)) || { planId: id, areaBindings: {}, entityBindings: {}, updatedAt: null };
  }

  saveBindings(id, data) {
    assertSafeId(id);
    const record = {
      planId: id,
      areaBindings: data.areaBindings || {},
      entityBindings: data.entityBindings || {},
      updatedAt: new Date().toISOString(),
    };
    atomicWriteJSON(this._bindPath(id), record);
    return record;
  }

  savePreviewFile(filename, content) {
    const safe = filename.replace(/[^a-zA-Z0-9_.-]/g, '_');
    const outPath = join(this.previewsDir, safe);
    writeFileSync(outPath, content);
    return outPath;
  }
}
