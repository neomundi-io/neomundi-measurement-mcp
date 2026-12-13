// Backend RGC contracts 0.1.0 and 0.3.0, selected by identity.schema_version.
// Synthetic contracts only: the hash and signature below are placeholders, and
// nothing here verifies a signature. No MCP server or API call is involved.
import test from 'node:test';
import assert from 'node:assert/strict';
import { rgcContract, RGC_SCHEMA_VERSIONS } from '../scripts/rgc-contracts.mjs';
import { compileSchema } from '../runtime/schema-validation.mjs';

const UNMEASURED = ['stability_score', 'coherence_score', 'factual_hallucination_score',
  'semantic_instability_score', 'semantic_risk'];

// Shape of a contract in which nothing was measured, for an undeclared model.
function contract(version, model) {
  return {
    identity: { schema_version: version, request_id: 'synthetic-rgc', trace_id: 'synthetic-trace',
      timestamp: '2026-12-14T00:00:00Z', system_id: 'synthetic-system', model, mode: 'OBS' },
    provenance: { measurement_version: '3.8.0', normalizer_version: '1.0.0', checks_emitted: 0,
      source_batch_id: null, canonicalization_method: 'sorted-json-utf8' },
    observation: {
      runtime_scope: 'single_request', observation_window: null,
      measurement_status: 'partial', measurement_coverage: 0.0,
      observed_signals: {
        ...Object.fromEntries(UNMEASURED.map((name) => [name, null])),
        signal_status: Object.fromEntries(UNMEASURED.map((name) => [name, 'not_measured'])),
        observation_class: 'not_determinable', observation_class_scope: 'measured_domain', confidence: null,
      },
      epistemic_principle: 'Absence of evidence is only meaningful over the measured domain.',
      temporal_boundary: { record_scope: 'single_record', establishes: [],
        does_not_establish: ['frequency', 'persistence', 'recurrence', 'drift'],
        inference_requires: 'Any property listed in `does_not_establish` requires a series of records correlated over time; it can never be inferred from this record alone.' },
      limitations: [
        'Measurement reflects a single runtime observation window; it is not a certification of third-party content.',
        'A single_request record establishes no frequency, persistence, recurrence or drift — those properties require a series of records (see observation.temporal_boundary).',
        'The governance signal is advisory only — it does not grant, refuse, suspend, or modify any execution permission.',
        'Provider/model identity is pseudonymized in this contract and cannot be reversed to the original value.',
        'Partial measurement coverage — the following signals were not measured for this request and carry no value: stability_score (not_measured), coherence_score (not_measured), factual_hallucination_score (not_measured), semantic_instability_score (not_measured), semantic_risk (not_measured). Treat this contract as incomplete evidence: no conclusion may be drawn about them from this record.',
        'No signal was measured for this request, so no observation class can be determined; this contract records the absence of measurement, not an absence of risk.',
      ],
      measurement_boundary: 'This contract measures a single observed runtime signal. It does not evaluate ground truth, does not certify third-party data, and carries no execution authority. Every statement it makes is bounded by the measured domain declared in observed_signals.signal_status: absence of evidence is only meaningful over that domain, and this record establishes no temporal property on its own.',
    },
    governance: {
      governance_boundary: { authorization_status: 'not_applicable', execution_permission_changed: false },
      advisory: { review_recommendation: 'required', review_trigger: ['incomplete_observation', 'coverage_limitation'],
        recommended_review_type: ['complete_measurement', 'human_review'],
        interpretation_policy: { policy_id: 'rgc-piste-b-advisory', policy_version: version } },
    },
    integrity: { payload_hash: '0'.repeat(64), hash_algorithm: 'sha256', canonicalization: 'sorted-json-utf8',
      signature: 'synthetic.placeholder.signature', signer_identity: 'synthetic-signer', key_id: 'synthetic-key',
      confidentiality_class: 'controlled', retention_reference: 'governance_logs:synthetic-rgc' },
  };
}

test('exactly the backend RGC versions 0.1.0 and 0.3.0 are bundled', () => {
  assert.deepEqual(RGC_SCHEMA_VERSIONS, ['0.1.0', '0.3.0']);
});

test('a 0.3.0 contract for an undeclared model is validated against the 0.3.0 schema', () => {
  const payload = contract('0.3.0', 'undeclared');
  const before = JSON.stringify(payload);
  const result = rgcContract(payload);
  assert.deepEqual(result.issues, []);
  assert.equal(result.status, 'validated');
  assert.equal(result.schema_version, '0.3.0');
  assert.equal(result.schema_id, 'https://schemas.neomundi.io/rgc/0.3.0/contract.schema.json');
  assert.equal(result.schema_sha256, 'e311168dd1e803996097fa8b535470e4bc1e9cfc7e0f03349d804ee91e95b940');
  assert.equal(JSON.stringify(payload), before);
  assert.equal(rgcContract(contract('0.3.0', 'model-0123456789ab')).status, 'validated');
});

test('a contract signed under 0.1.0 is still validated against the 0.1.0 schema', () => {
  const result = rgcContract(contract('0.1.0', 'local'));
  assert.deepEqual(result.issues, []);
  assert.equal(result.status, 'validated');
  assert.equal(result.schema_id, 'https://schemas.neomundi.io/rgc/0.1.0/contract.schema.json');
  assert.equal(result.schema_sha256, 'f3df447e7b55d20b49c0243d75b96e51b5e6975e9ce86669ad9cbb0b2da960e4');
  assert.equal(rgcContract(contract('0.1.0', 'model-0123456789ab')).status, 'validated');
});

test('each version keeps its own undeclared-model literal; neither is mapped to the other', () => {
  for (const [version, model] of [['0.3.0', 'local'], ['0.1.0', 'undeclared']]) {
    const result = rgcContract(contract(version, model));
    assert.equal(result.status, 'invalid', `${version} with ${model}`);
    assert.deepEqual(result.issues, [{ path: '/identity/model', keyword: 'pattern' }]);
  }
  assert.equal(rgcContract(contract('0.3.0', 'openai/gpt-4o')).status, 'invalid');
});

test('unknown RGC versions are reported as unknown and never promoted', () => {
  // 0.2.0 names a different, never-produced public schema; it is not an RGC version here.
  for (const version of ['0.2.0', '0.4.0', '1.0.0', '0.3', ' 0.3.0']) {
    const result = rgcContract(contract(version, 'undeclared'));
    assert.equal(result.status, 'unknown', version);
    assert.equal(result.schema_version, version);
    assert.equal(result.schema_id, null);
    assert.equal(result.schema_sha256, null);
    assert.deepEqual(result.issues, []);
  }
});

test('a contract without a string schema_version is not identified', () => {
  for (const payload of [null, {}, { identity: {} }, { identity: { schema_version: '' } },
    { identity: { schema_version: 3 } }, { contract_version: '0.3.0' }]) {
    assert.equal(rgcContract(payload).status, 'not_identified');
  }
});

test('the keywords the RGC schemas need are asserted, not ignored', () => {
  const array = compileSchema({ type: 'array', minItems: 1, maxItems: 2, contains: { const: 'x' } });
  assert.equal(array(['x']).valid, true);
  assert.deepEqual(array([]).issues.map((i) => i.keyword), ['minItems', 'contains']);
  assert.deepEqual(array(['x', 'y', 'z']).issues.map((i) => i.keyword), ['maxItems']);
  const negated = compileSchema({ not: { const: 'local' }, title: 't', description: 'd', default: 'x' });
  assert.equal(negated('undeclared').valid, true);
  assert.deepEqual(negated('local').issues, [{ path: '', keyword: 'not' }]);
  assert.throws(() => compileSchema({ not: { minProperties: 1 } }), /unsupported_schema_keyword/);
});
