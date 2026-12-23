/**
 * Safe JSON floor plan importer/exporter with size limits, prototype-pollution protection,
 * legacy migration support, and validation.
 */

import { SECURITY_LIMITS } from '../model/constants.js';
import { ensureV1FloorPlan } from '../model/migration.js';
import { validateFloorPlan } from '../model/validation.js';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Recursively sanitize an untrusted parsed value to strip prototype-pollution keys
 * and any embedded legacy execution links.
 */
export function sanitizePlanData(value, depth = 0) {
  if (depth > 24) throw new Error('Input nesting depth exceeds maximum allowed limit (24).');
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map((v) => sanitizePlanData(v, depth + 1));
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.has(k)) continue;
    // Security: strip legacy device execution links on import
    if (k === 'link' || k === 'tuya' || k === 'stream' || k === 'bindings') continue;
    out[k] = sanitizePlanData(v, depth + 1);
  }
  return out;
}

export function parsePlanJSON(text, options = {}) {
  if (typeof text !== 'string') throw new Error('JSON input must be a string.');
  const byteLength = new TextEncoder().encode(text).length;
  const maxBytes = options.maxBytes ?? SECURITY_LIMITS.maxFileBytes;
  if (byteLength > maxBytes) {
    throw new Error(`JSON file size (${byteLength} bytes) exceeds limit (${maxBytes} bytes).`);
  }
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (err) {
    throw new Error(`Invalid JSON syntax: ${err.message}`);
  }
  const clean = sanitizePlanData(raw);
  const plan = options.migrateLegacy !== false ? ensureV1FloorPlan(clean) : clean;
  const validation = validateFloorPlan(plan);
  return { plan, validation };
}

export function exportPlanJSON(plan, { indent = 2 } = {}) {
  return JSON.stringify(plan, null, indent) + '\n';
}
