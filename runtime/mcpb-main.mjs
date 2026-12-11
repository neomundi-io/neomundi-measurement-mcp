/** MCPB entry point: starts the stdio transport unconditionally.
 *
 * `stdio.mjs` starts only when it is the script named in `process.argv[1]`.
 * Claude Desktop runs extensions in an Electron utility process, where
 * `process.argv[1]` is not the module path: the check failed, stdin was never
 * read, and `initialize` went unanswered until the host timed out (observed
 * 2026-12-11 with 0.3.0-rc.1). This file has no such check.
 */
import { runStdio } from './stdio.mjs';

try { await runStdio(); }
catch { process.stderr.write('NeoMundi MCP stdio stopped: check configuration or input framing.\n'); process.exitCode = 1; }
