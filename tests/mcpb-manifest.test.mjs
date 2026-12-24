import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PLUGIN_FILES } from '../scripts/build-plugin.mjs';
import { mcpbManifest, SIGNUP_URL } from '../scripts/build-mcpb.mjs';

const runtimePackage = JSON.parse(readFileSync(new URL('../runtime/package.json', import.meta.url)));
const server = JSON.parse(readFileSync(new URL('../server.json', import.meta.url)));

test('the MCPB manifest declares the fields the MCPB spec requires', () => {
  const m = mcpbManifest();
  for (const field of ['manifest_version', 'name', 'version', 'description', 'author', 'server']) {
    assert.ok(m[field], `missing ${field}`);
  }
  assert.equal(m.author.name, 'Neomundi Recherche');
  assert.equal(m.server.type, 'node');
});

test('the entry point and the icon are files the bundle actually ships', () => {
  const m = mcpbManifest();
  assert.ok(PLUGIN_FILES.includes(m.server.entry_point));
  assert.ok(PLUGIN_FILES.includes(m.icon));
  assert.deepEqual(m.server.mcp_config.args, [`\${__dirname}/${m.server.entry_point}`]);
});

test('the key is asked for at install time, masked, and never shipped', () => {
  const m = mcpbManifest();
  const key = m.user_config.neomundi_api_key;
  assert.equal(key.sensitive, true);
  assert.equal(key.required, true);
  assert.ok(key.description.includes(SIGNUP_URL));
  assert.equal(m.server.mcp_config.env.NEOMUNDI_API_KEY, '${user_config.neomundi_api_key}');
  assert.equal(m.server.mcp_config.env.NEOMUNDI_API_BASE_URL, 'https://api.neomundi.io');
});

test('the bundle ships its licence and declares it', () => {
  assert.equal(mcpbManifest().license, 'MIT');
  assert.ok(PLUGIN_FILES.includes('LICENSE'));
  assert.ok(PLUGIN_FILES.includes('NOTICE'));
  assert.equal(runtimePackage.license, 'MIT');
});

test('the author points at the GitHub organisation, as the Claude Desktop directory requires', () => {
  assert.equal(mcpbManifest().author.url, 'https://github.com/neomundi-io');
});

test('Node 24 is declared, because the adapter fails outright below it', () => {
  assert.equal(mcpbManifest().compatibility.runtimes.node, '>=24.0.0');
});

test('all connector manifests and the release URL carry one version', () => {
  for (const file of ['package.json', 'plugin.json', '.codex-plugin/plugin.json']) {
    const manifest = JSON.parse(readFileSync(new URL('../' + file, import.meta.url)));
    assert.equal(manifest.version, runtimePackage.version, file);
  }
  assert.equal(mcpbManifest().version, runtimePackage.version);
  assert.equal(server.version, runtimePackage.version);
  const expected = `https://github.com/neomundi-io/neomundi-measurement-mcp/releases/download/v${runtimePackage.version}/neomundi-measurement-mcp-${runtimePackage.version}.mcpb`;
  assert.equal(server.packages[0].identifier, expected);
});

test('the registry template never advertises a placeholder or a previous bundle digest', () => {
  // The manual publish job adds this field from the exact packed MCPB.
  assert.ok(!Object.hasOwn(server.packages[0], 'fileSha256'));
});

test('server.json stays inside the registry limits and namespace', () => {
  assert.match(server.name, /^io\.github\.neomundi-io\/[a-zA-Z0-9._-]+$/);
  assert.ok(server.description.length <= 100);
  assert.equal(server.packages[0].registryType, 'mcpb');
  assert.ok(server.packages[0].identifier.includes('mcp'));
  assert.deepEqual(server.packages[0].transport, { type: 'stdio' });
});
