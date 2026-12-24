// Handwritten examples, not captured observations. The same REST and SSE
// schema hashes were checked against backend 45dca02. No upstream network.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { measureExecution } from '../adapter.mjs';
import { matches, outputSchema } from '../contract.mjs';
import { apiMock, execution, generation, jsonReply, sseReply, testConfig, view } from './helpers.mjs';

const audit = () => ({ measurement_version: '3.8.0', normalizer_version: '1.0.0', trace_id: 'synthetic' });
const measurement = complete => ({
  status: complete ? 'complete' : 'not_attempted',
  checks_attempted: complete ? 3 : 0, checks_succeeded: complete ? 3 : 0,
  coverage: 1, confidence_basis: complete ? 'measurement_coverage' : 'no_server_check',
  degraded_g_inputs: [], failed_checks: {}, aggregates_publishable: complete,
  missing_required_signals: complete ? [] : ['semantic_risk', 'coherence_score', 'hallucination_score'],
});

function rest(complete) {
  return {
    contract_version: 'neomundi.govern.rest/1.0', token_count_source: 'caller_declared',
    token_count_scope: 'caller_declared', token_count_unit: 'tokens',
    request_id: 'synthetic-rest', mode: 'OBS', audit: audit(), measurement: measurement(complete),
    governance: { decision: 'FLAG', decision_basis: complete ? 'measured_thresholds' : 'no_check_attempted',
      confidence: 1, reasons: [] },
    metrics: { energy_score: null, e_token: null, cost_proxy: 0, latency_proxy: 0,
      stability_score: complete ? 0.25 : null },
    baseline: { reference_energy: null, observed_energy: null, delta_E: null },
    future: [null, 0, false],
  };
}

const event = (name, data) => 'event: ' + name + '\ndata: ' + JSON.stringify(data) + '\n\n';
function stream(long) {
  const chunks = long ? Array(41).fill('é') : ['é'];
  const text = chunks.join('');
  const finalPoint = { token_position: 100, stability_score: 0.75, delta_g: 0 };
  const series = long ? [
    { token_position: 20, stability_score: 1, delta_g: 0 },
    { token_position: 40, stability_score: 1, delta_g: 0 },
    { ...finalPoint, delta_g: -0.25 },
  ] : [finalPoint];
  const done = {
    contract_version: 'neomundi.govern.sse/1.0', token_count_source: 'provider_usage',
    token_count_scope: 'normalized_provider_total', token_count_unit: 'tokens',
    request_id: 'synthetic-sse', timestamp: '2026-01-01T00:00:00Z', mode: 'OBS',
    provider: 'synthetic', model: 'synthetic', audit: audit(), measurement: measurement(true),
    decision: 'FLAG', decision_basis: 'measured_thresholds', reasons: [], confidence: 1,
    stability_score: 0.75, r_score: 0.5, regime: 'STABLE', checks_emitted: 3,
    total_tokens: 100, counter_units: { total_tokens: 'tokens' }, latency_ms: 1, cost: 0,
    stream_interrupted: false, response_text: text, response_length: text.length,
    response_bytes: Buffer.byteLength(text), response_sha256: createHash('sha256').update(text).digest('hex'),
    is_long_form_safe: false, measured_signals: [], unmeasured_signals: {}, evaluators: {},
    trajectory_points: series.length,
    delta_g: { series, profile: long ? 'DROP' : 'FLAT', measured_series: [finalPoint], measured_points: 1,
      decision_readings: 1, decision_windows_published: 0, decision_profile: 'FLAT', decision_total_variation: 0 },
  };
  const prefix = chunks.map((content, i) => event('chunk', { content }) +
    ((i + 1) % 20 ? '' : event('governance_check', {
      value_kind: 'provisional', final_stability_score: null, aggregate_withheld: true,
    }))).join('');
  return { prefix, done };
}

async function replay(response, prefix = null) {
  const mock = apiMock(prefix === null ? jsonReply(JSON.stringify(response)) : sseReply(prefix + event('done', response)));
  const output = await measureExecution(prefix === null ? execution() : generation(),
    { config: testConfig(), fetchImpl: mock.fetch });
  assert.equal(mock.calls.length, 1);
  assert.equal(output.adapter_error, null);
  assert.equal(output.raw_response, JSON.stringify(response));
  assert.deepEqual(view(output.response), response);
  assert.ok(matches(outputSchema, output));
  return output;
}

function checkScope(output, hash) {
  assert.equal(output.contract_validation.status, 'validated');
  assert.equal(output.contract_validation.schema_sha256, hash);
  const ref = output.measurement_reference;
  assert.equal(ref.expected_measurement_version, '3.3.0');
  assert.equal(ref.received_measurement_version, '3.8.0');
  assert.equal(ref.agreement, 'divergent');
  assert.equal(ref.divergence_scope.rest, 'may_differ');
  assert.equal(ref.divergence_scope.sse, 'may_differ');
  assert.match(ref.divergence_scope.evidence, /68d6057\.\.45dca02/);
  assert.deepEqual(output.presentation.version_scope, ref.divergence_scope);
}

for (const complete of [true, false]) {
  test('3.8.0 REST preserves ' + (complete ? 'complete' : 'not_attempted and withheld values'), async () => {
    const output = await replay(rest(complete));
    checkScope(output, '8e27a9110298a9b9ff31d6379daefddb1f068fa0b17452ed7b65e341e16d84c3');
    assert.equal(output.presentation.decision_is_measured, complete);
  });
}
for (const long of [true, false]) {
  test('3.8.0 SSE preserves ' + (long ? 'provisional windows and distinct trajectories' : 'a single final reading'), async () => {
    const { prefix, done } = stream(long);
    const output = await replay(done, prefix);
    checkScope(output, 'd05caa8d48c6f64f0124a53f8977914e9e5fe0558ff6172031d3131d36c4c165');
    assert.equal(output.integrity.status, 'verified');
    const windows = output.sse.events.filter(e => e.event === 'governance_check');
    assert.equal(windows.length, long ? 2 : 0);
    for (const window of windows) assert.equal(window.data.final_stability_score, null);
  });
}

test('a declared measurement version cannot validate a mismatched contract', async () => {
  const output = await replay({ ...rest(true), contract_version: 'neomundi.govern.sse/1.0' });
  assert.equal(output.contract_validation.status, 'invalid');
  assert.equal(output.measurement_reference.agreement, 'divergent');
});

test('an intermediate 3.8.0 declaration cannot fill an absent or null final version', async () => {
  for (const value of [undefined, null]) {
    const { prefix, done } = stream(false);
    if (value === undefined) delete done.audit.measurement_version;
    else done.audit.measurement_version = value;
    const output = await replay(done, event('provider_info', { audit: audit() }) + prefix);
    assert.equal(output.contract_validation.status, 'invalid');
    assert.equal(output.measurement_reference.agreement, value === null ? 'declared_unusable' : 'not_declared');
    assert.equal(output.measurement_reference.divergence_scope, null);
  }
});
