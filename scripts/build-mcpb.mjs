/**
 * Build the directory of an MCPB bundle (https://github.com/modelcontextprotocol/mcpb).
 *
 * The bundle is the local plugin, file for file: it reuses the audited
 * allow-list of `build-plugin.mjs` (no captured responses, tests, credentials
 * or archives), and adds the MCPB `manifest.json` at its root.
 *
 * Packing the directory into a `.mcpb` archive is `mcpb pack`'s job, so the
 * archive is produced by the official tool and validated against its schema:
 *
 *   node scripts/build-mcpb.mjs dist/mcpb
 *   npx --yes @anthropic-ai/mcpb@2.1.2 pack dist/mcpb dist/neomundi-measurement-mcp-<version>.mcpb
 *
 * 🔴 The bundle carries NO credential. The user's NeoMundi key is asked for at
 * install time (`user_config`, `sensitive: true`), stored by the client, and
 * passed to the server through its environment -- never through a tool
 * argument. Access is offered: a free trial account includes 100 measurement
 * requests, and further test credits are granted on request.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildPlugin } from './build-plugin.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export const SIGNUP_URL = 'https://controltower.neomundi.io/welcome';

export function mcpbManifest() {
  const { version } = JSON.parse(readFileSync(join(root, 'runtime/package.json'), 'utf8'));
  return {
    manifest_version: '0.3',
    name: 'neomundi-measurement',
    display_name: 'NeoMundi Measurement',
    version,
    description: 'Measure an AI execution with NeoMundi and see what was measured, and what was not.',
    long_description:
      'Submit one existing AI execution -- its prompt, its response, its token count and its latency -- '
      + 'to the NeoMundi measurement API, and read the result: the decision and the basis it was taken on, '
      + 'every measured signal, and every unmeasured signal with the cause of its absence. No value is '
      + 'computed, rescaled or rounded, and a missing measurement is never shown as a favourable one.\n\n'
      + `Access is offered by Neomundi Recherche: create a free trial account at ${SIGNUP_URL} `
      + '(100 measurement requests included, no card), and further test credits are granted on request.\n\n'
      + 'A measurement grants no execution permission, is not a compliance verdict, and proves neither '
      + 'truthfulness nor the absence of hallucination.',
    author: { name: 'Neomundi Recherche', email: 'contact@neomundi.org', url: 'https://github.com/neomundi-io' },
    repository: { type: 'git', url: 'https://github.com/neomundi-io/neomundi-measurement-mcp.git' },
    license: 'MIT',
    homepage: 'https://neomundi.org',
    documentation: 'https://github.com/neomundi-io/neomundi-measurement-mcp#readme',
    support: 'https://neomundi.org/contact',
    icon: 'assets/icon-512.png',
    server: {
      type: 'node',
      entry_point: 'runtime/stdio.mjs',
      mcp_config: {
        command: 'node',
        args: ['${__dirname}/runtime/stdio.mjs'],
        env: {
          NEOMUNDI_API_KEY: '${user_config.neomundi_api_key}',
          NEOMUNDI_API_BASE_URL: 'https://api.neomundi.io',
        },
      },
    },
    user_config: {
      neomundi_api_key: {
        type: 'string',
        title: 'NeoMundi API key',
        description: `Your NeoMundi key. Free trial account (100 measurements included): ${SIGNUP_URL}`,
        sensitive: true,
        required: true,
      },
    },
    tools: [
      {
        name: 'measure_execution',
        description: 'Send one existing AI execution, or a generation request, to NeoMundi and return the measurement.',
      },
    ],
    keywords: ['measurement', 'llm', 'observability', 'ai-governance', 'neomundi'],
    // Node 24 is required, not preferred: the adapter uses JSON.rawJSON to keep
    // API numbers byte-exact, and fails outright on an older runtime.
    compatibility: { platforms: ['darwin', 'win32', 'linux'], runtimes: { node: '>=24.0.0' } },
    privacy_policies: ['https://neomundi.org/en/privacy-policy', 'https://neomundi.org/politique-de-confidentialite'],
  };
}

export function buildMcpb(destination) {
  const built = buildPlugin(resolve(destination));
  writeFileSync(join(built.destination, 'manifest.json'), JSON.stringify(mcpbManifest(), null, 2) + '\n');
  return { ...built, manifest: 'manifest.json' };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(buildMcpb(process.argv[2] ?? join(root, 'dist/mcpb'))));
}
