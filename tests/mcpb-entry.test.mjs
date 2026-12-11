// The MCPB entry must answer `initialize` even when process.argv[1] is not
// its own path, as in Claude Desktop's Electron utility process (0.3.0-rc.1
// never answered there). `node -e "await import(...)"` reproduces that:
// argv[1] is absent.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

test('mcpb-main answers initialize without relying on process.argv[1]', async () => {
  const entry = pathToFileURL(resolve('runtime/mcpb-main.mjs')).href;
  const child = spawn(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(entry)})`], {
    env: { PATH: process.env.PATH, SYSTEMROOT: process.env.SYSTEMROOT ?? '', NEOMUNDI_API_KEY: 'test-key-not-used', NEOMUNDI_API_BASE_URL: 'https://api.neomundi.io' },
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let out = '';
  const answered = new Promise((done, fail) => {
    const timer = setTimeout(() => fail(new Error('no answer to initialize within 15 s')), 15000);
    child.stdout.on('data', chunk => {
      out += chunk;
      if (out.includes('\n')) { clearTimeout(timer); done(JSON.parse(out.split('\n')[0])); }
    });
  });
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 0, method: 'initialize',
    params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'entry-test', version: '0' } } }) + '\n');
  try {
    const reply = await answered;
    assert.equal(reply.id, 0);
    assert.equal(reply.result.serverInfo.name, 'neomundi-measurement-mcp');
  } finally {
    child.stdin.end();
    child.kill();
  }
});
