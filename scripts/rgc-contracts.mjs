// Which bundled backend RGC schema describes a signed RGC contract, and does it conform.
//
// Repository-level audit evidence. This module is not part of the connector:
// measure_execution imposes no RGC schema and emits no RGC contract.
//
// The schema is selected by the contract's own `identity.schema_version`, and
// only among the backend copies pinned in schemas/provenance.json. A version
// with no bundled copy is reported as `unknown` and is never validated against
// a neighbouring version: legacy or unknown versions are never promoted.
// 0.2.0 is deliberately absent: that string names a different public schema
// (schemas/runtime-contract-v0.2.schema.json), not a backend RGC contract.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { compileSchema } from '../runtime/schema-validation.mjs';

const root = new URL('../', import.meta.url);
const BACKEND_RGC_COPY = /^schemas\/backend-v2-rgc-(\d+\.\d+\.\d+)\.schema\.json$/;

const registry = new Map();
const provenance = JSON.parse(readFileSync(new URL('schemas/provenance.json', root), 'utf8').replace(/^﻿/, ''));
for (const item of provenance) {
  const match = BACKEND_RGC_COPY.exec(item.copy);
  if (!match) continue;
  const bytes = readFileSync(new URL(item.copy, root));
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  // Fail closed: a copy that drifted from its recorded pin is not a schema we hold.
  if (sha256 !== item.sha256) throw Error(`rgc_schema_pin_mismatch: ${item.copy}`);
  const schema = JSON.parse(bytes);
  if (schema.$defs?.RgcIdentity?.properties?.schema_version?.const !== match[1]) {
    throw Error(`rgc_schema_version_mismatch: ${item.copy}`);
  }
  registry.set(match[1], { schema_id: schema.$id, schema_sha256: sha256, copy: item.copy, validate: compileSchema(schema) });
}

/** Backend RGC schema versions this repository can validate, in provenance order. */
export const RGC_SCHEMA_VERSIONS = Object.freeze([...registry.keys()]);

/**
 * status:
 *   not_identified  no string identity.schema_version
 *   unknown         a version with no bundled backend schema; not validated
 *   validated       conforms to the schema of exactly that version
 *   invalid         does not conform to the schema of that version
 * The contract is never mutated, and no version is inferred from content.
 */
export function rgcContract(contract) {
  const empty = { status: 'not_identified', schema_version: null, schema_id: null, schema_sha256: null, issues: [] };
  const version = contract?.identity?.schema_version;
  if (typeof version !== 'string' || !version.trim()) return empty;
  const found = registry.get(version);
  if (!found) return { ...empty, status: 'unknown', schema_version: version };
  const result = found.validate(contract);
  return { status: result.valid ? 'validated' : 'invalid', schema_version: version,
    schema_id: found.schema_id, schema_sha256: found.schema_sha256, issues: result.issues };
}
