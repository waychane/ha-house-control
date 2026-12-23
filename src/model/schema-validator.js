/**
 * Strict JSON Schema Draft 2020-12 validator using Ajv (Node / MCP / tests).
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
export const FLOORPLAN_SCHEMA_PATH = join(__dirname, 'schema', 'floorplan.schema.json');

let cachedSchema = null;
let cachedValidate = null;

export function getFloorPlanSchema() {
  if (!cachedSchema) {
    cachedSchema = JSON.parse(readFileSync(FLOORPLAN_SCHEMA_PATH, 'utf8'));
  }
  return cachedSchema;
}

export function validateAgainstJsonSchema(plan) {
  if (!cachedValidate) {
    const ajv = new Ajv2020({ allErrors: true, strict: false });
    cachedValidate = ajv.compile(getFloorPlanSchema());
  }
  const ok = cachedValidate(plan);
  if (ok) return { valid: true, errors: [] };
  return {
    valid: false,
    errors: (cachedValidate.errors || []).map((e) => ({
      severity: 'error',
      code: 'SCHEMA_VIOLATION',
      path: `$${e.instancePath.replace(/\//g, '.')}`,
      message: `${e.instancePath || '/'} ${e.message}`,
      suggestion: `Fix field at "${e.instancePath || '/'}" to satisfy schema constraint (${e.keyword}).`,
    })),
  };
}
