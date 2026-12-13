// Tests of local audit evidence only. No MCP server or API call is simulated.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const bytes = (path) => readFileSync(new URL(path, root));
const json = (path) => JSON.parse(bytes(path).toString('utf8').replace(/^\uFEFF/, ''));
const b = json('schemas/backend-v2-rgc-0.1.0.schema.json');
const b3 = json('schemas/backend-v2-rgc-0.3.0.schema.json');
const r1 = json('schemas/runtime-contract-v0.1.schema.json');
const r2 = json('schemas/runtime-contract-v0.2.schema.json');
const defs = (schema) => schema.$defs;

test('source schema copies retain their recorded SHA-256', () => {
  const provenance = json('schemas/provenance.json');
  assert.equal(provenance.length, 4);
  for (const item of provenance) {
    assert.equal(createHash('sha256').update(bytes(item.copy)).digest('hex'), item.sha256);
  }
});

test('0.1.0 does not identify a unique contract', () => {
  assert.equal(defs(b).RgcIdentity.properties.schema_version.const, '0.1.0');
  assert.equal(defs(r1).RgcIdentity.properties.schema_version.default, '0.1.0');
  assert.notDeepEqual(b, r1);
  assert.ok(defs(b).RgcObservedSignals.properties.signal_status);
  assert.equal(defs(r1).RgcObservedSignals.properties.signal_status, undefined);
});

test('backend RGC 0.3.0 differs from 0.1.0 only by version, its description and the undeclared-model literal', () => {
  // API-MODEL-IDENTITE-01: an undeclared model is "undeclared", no longer "local".
  // No key added or removed, no measured value changed.
  const model = (schema) => defs(schema).RgcIdentity.properties.model;
  assert.equal(model(b).pattern, '^(local|model-[0-9a-f]{12})$');
  assert.equal(model(b3).pattern, '^(undeclared|model-[0-9a-f]{12})$');
  assert.equal(defs(b3).RgcIdentity.properties.schema_version.const, '0.3.0');
  assert.equal(b3.$id, 'https://schemas.neomundi.io/rgc/0.3.0/contract.schema.json');
  const normalized = structuredClone(b3);
  normalized.$id = b.$id;
  normalized.version = b.version;
  // 0.3.0 also stops calling itself "RGC v0.1" in its top-level description.
  assert.equal(b3.description, 'Full RGC contract -- its version is `identity.schema_version`.');
  normalized.description = b.description;
  defs(normalized).RgcIdentity.properties.schema_version.const = '0.1.0';
  defs(normalized).RgcIdentity.properties.model = model(b);
  assert.deepEqual(normalized, b);
});

test('nullability differs between the two 0.1.0 source schemas', () => {
  for (const name of ['stability_score', 'coherence_score', 'factual_hallucination_score', 'semantic_instability_score', 'semantic_risk']) {
    assert.ok(defs(b).RgcObservedSignals.properties[name].anyOf.some((s) => s.type === 'null'));
    assert.equal(defs(r1).RgcObservedSignals.properties[name].type, 'number');
    assert.ok(defs(r2).RgcObservedSignals.properties[name].anyOf.some((s) => s.type === 'null'));
  }
});

test('classification vocabularies remain different, without mapping', () => {
  assert.deepEqual(defs(b).RgcObservedSignals.properties.observation_class.enum,
    ['within_bounds', 'flagged', 'not_determinable']);
  assert.deepEqual(defs(r2).RgcObservedSignals.properties.observation_class.enum,
    ['within_bounds', 'flagged', 'not_assessed']);
});

test('backend evidence preserves all three per-signal states', () => {
  for (const field of Object.values(defs(b).RgcSignalStatus.properties)) {
    assert.deepEqual(field.enum, ['measured', 'not_measured', 'insufficient_coverage']);
  }
});

test('all source schemas retain the no-execution-permission invariant', () => {
  for (const schema of [b, b3, r1, r2]) {
    assert.equal(defs(schema).RgcGovernanceBoundary.properties.execution_permission_changed.const, false);
  }
});

test('agent example is marked synthetic and not executable', () => {
  const example = json('examples/measure-execution.proposed.json');
  assert.equal(example.status, 'proposal_only_no_server_implemented');
  assert.equal(example.proposed_jsonrpc_request.params.name, 'measure_execution');
  assert.equal(example.proposed_jsonrpc_request.params.arguments.provider_api_key, undefined);
});
