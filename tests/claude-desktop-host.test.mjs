// Regression test for DEVREL-MCPB-01 (2026-12-11).
//
// Claude Desktop does not hand an extension a real stdin. Its node host
// (.vite/build/mcp-runtime/nodeHost.js, Claude 18.57950.2.0) intercepts
// process.stdout.write, rebinds a list of process.stdin's methods onto its own
// Readable, rewrites process.argv, imports the entry point, and then pushes
// each JSON-RPC message as a string followed by a newline. Symbol.asyncIterator
// is NOT rebound, so a server reading stdin with `for await` waits forever.
// This test reproduces that host in a child process and requires an answer to
// `initialize`, then to `tools/list`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { mcpbManifest } from '../scripts/build-mcpb.mjs';

const HOST = String.raw`
import { Readable } from 'node:stream';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const entry = process.argv.at(-1);
const send = process.stdout.write.bind(process.stdout);
process.stdout.write = function (e, t, n) {
  send('OUT ' + JSON.stringify(String(e)) + '\n');
  const cb = typeof t === 'function' ? t : n; if (cb) process.nextTick(cb); return true;
};
const a = new Readable({ read() {} });
for (const e of ['read','push','unshift','pause','resume','pipe','unpipe','on','once','removeListener','removeAllListeners','setEncoding','destroy','isPaused','readableLength','readable'])
  if (typeof a[e] === 'function') process.stdin[e] = a[e].bind(a);
Object.defineProperty(process.stdin, 'readableLength', { get: () => a.readableLength, configurable: true });
Object.defineProperty(process.stdin, 'destroyed', { get: () => a.destroyed, configurable: true });
process.argv = [process.platform === 'win32' ? 'node.exe' : 'node', entry];
// Not awaited, as in the host: the entry keeps running for the whole session.
import(pathToFileURL(path.resolve(entry)).toString());
const messages = [
  { jsonrpc: '2.0', id: 0, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'host-test', version: '0' } } },
  { jsonrpc: '2.0', method: 'notifications/initialized' },
  { jsonrpc: '2.0', id: 1, method: 'tools/list' },
];
// Messages arrive after the entry has started, never all at once at load.
setTimeout(() => { for (const m of messages) a.push(JSON.stringify(m) + '\n'); }, 500);
`;

test('the MCPB entry answers through Claude Desktop\'s stdin shim', async () => {
  const entry = resolve(mcpbManifest().server.entry_point);
  const child = spawn(process.execPath, ['--input-type=module', '-e', HOST, '--', entry], {
    env: { PATH: process.env.PATH, SYSTEMROOT: process.env.SYSTEMROOT ?? '', NEOMUNDI_API_KEY: 'test-key-not-used', NEOMUNDI_API_BASE_URL: 'https://api.neomundi.io' },
    // The host forks with stdio 'pipe': a real stdin that stays open and empty.
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let raw = '';
  const replies = new Map();
  try {
    await new Promise((done, fail) => {
      const timer = setTimeout(() => fail(new Error(`no answer within 15 s; got: ${raw.slice(0, 200)}`)), 15000);
      child.stdout.on('data', chunk => {
        raw += chunk;
        for (const line of raw.split('\n')) {
          if (!line.startsWith('OUT ')) continue;
          for (const part of JSON.parse(line.slice(4)).split('\n')) {
            if (part.trim()) { const m = JSON.parse(part); replies.set(m.id, m); }
          }
        }
        if (replies.has(0) && replies.has(1)) { clearTimeout(timer); done(); }
      });
    });
    assert.equal(replies.get(0).result.serverInfo.name, 'neomundi-measurement-mcp');
    assert.deepEqual(replies.get(1).result.tools.map(t => t.name), ['measure_execution']);
  } finally {
    child.kill();
  }
});
