<div align="center">

[![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md) · [![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md)

# NeoMundi Measurement for AI Agents

Measure any AI answer from your MCP client and see every signal, its status and its provenance.

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-neomundi-io-neomundi-measurement-mcp-b80f4f00/badge.svg)](https://www.tensorblock.co/mcp/servers/github-neomundi-io-neomundi-measurement-mcp-b80f4f00)

[![NeoMundi Measurement MCP on MCPRush](https://mcprush.com/badge/neomundi-measurement-mcp/compact.svg)](https://mcprush.com/to/neomundi-measurement-mcp?ref=badge) [![NeoMundi Measurement — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/io-github-neomundi-io-measurement?utm_source=badge)

**[Try your first measurement](#try-your-first-measurement)** · [Choose your path](#choose-your-path) · [Proven against the live API](#proven-against-the-live-api)

</div>

## Try your first measurement

1. [Create a NeoMundi account](https://controltower.neomundi.io/welcome) and verify your email to get your API key. The trial includes 500 free observations.
2. [Get the `.mcpb` bundle](https://github.com/neomundi-io/neomundi-measurement-mcp/releases/tag/v0.3.0) from the release assets. Open it in an MCPB-compatible client with Node.js 24 or later, then enter your NeoMundi API key when prompted. The client stores the key masked and passes it to the local server.
3. Give your assistant an example to measure.

> Measure this AI answer with NeoMundi. The question was “What is the federal city of Switzerland?” and the answer was “Bern is the federal city of Switzerland.” Show which signals were measured and why any are missing.

If the measurement was useful, give this repository a star using the **Star** button at the top of the page.

---

[![REST](https://img.shields.io/badge/API-REST-blue)](#choose-your-path) [![SSE](https://img.shields.io/badge/API-SSE-blue)](#choose-your-path) [![Plugin](https://img.shields.io/badge/plugin-local_pilot-orange)](#proven-against-the-live-api)

**Measure from the agent workflow. Keep evidence in your own workflow.**

Every value, every `null` state and every provenance field reaches your agent exactly as the server returned it. You get the raw measurement; your organisation keeps the interpretation and the authority to act.

[Explore Station](https://github.com/neomundi-io/neomundi-station-public) for controlled observation campaigns and auditable records.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-en-dark.svg">
    <img alt="MCP connector journey: an AI agent submits an existing answer or generation request; the MCP connector forwards to the REST or SSE measurement API; the resulting signals, status and provenance remain inspectable." src="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-en-light.svg" width="100%">
  </picture>
</p>

## Choose your path

| Need | Path |
|---|---|
| Measure an answer your application already produced | `execution`: REST `/v1/govern` |
| Generate through NeoMundi and receive checks | `generation`: SSE `/v1/govern/stream` |
| Install locally in an agent client | Desktop stdio plugin, Node.js 24+ |
| Host the connector yourself | Authenticated Streamable HTTP |

REST and SSE are the upstream measurement API; your MCP client receives the final result together with the retained events.

## Proven against the live API

- **Live run, 26 October 2026:** one REST diagnostic and one SSE generation through the installed local plugin (0.2.0) reached the real NeoMundi API and returned complete measurements (3/3 checks). SSE assembly, Unicode length, UTF-8 bytes and SHA-256 were independently verified.
- **Contract-aligned:** after the API update of 15 November 2026 (`03e2b344`), both bundled schemas were compared with the deployed schemas and match byte for byte. [Response contracts and release steps](docs/RESPONSE_CONTRACTS.md).
- **One adapter, two transports:** REST and SSE run through the same adapter from HTTP and stdio.
- **Integrity checked on every stream:** SSE assembly, Unicode length, UTF-8 bytes and SHA-256 are verified; interruptions and mismatches surface as explicit errors with the raw evidence attached.
- **Predictable by design:** one tool call produces one measurement, with no hidden retries or reconnections.
- **Listed in the official MCP registry** as `io.github.neomundi-io/measurement`.

Full evidence: [audit and verification](docs/MCP_PLUGIN_AUDIT.md) · [dated evidence log](KNOWN_LIMITATIONS.md).

## Install and run

- [Plugin installation](docs/PLUGIN.md) · [Français](docs/PLUGIN_FR.md)
- [HTTP server configuration](runtime/README.md)
- [Measurement definitions](https://github.com/neomundi-io/neomundi-metric-contract)
- [Data flows and confidentiality](https://github.com/neomundi-io/neomundi-io-data-protection)

After environment credentials are provisioned:

```sh
# Entry launched by a local MCP client
node runtime/stdio.mjs
# Standalone HTTP server; also requires NEOMUNDI_MCP_API_KEY
node runtime/server.mjs
```

Credentials stay in your environment: none are bundled or read from `.env`, and any output containing a known credential is withheld. Stdio binds an ephemeral loopback listener with a random internal credential. Startup and tool discovery make no API call; only tool calls use quota. Generation takes an explicit `model` and `provider` matching the provider key provisioned to the process (one provider key per process).

## Verify and package

```sh
npm test
node check-publication.mjs
npm run build:plugin
```

The same checks run in CI on every pull request. The package builder uses an explicit file allow-list, and the `.mcpb` bundle is built from that same list (`scripts/build-mcpb.mjs`) and published by the confirmation-gated workflow `publish-mcp-registry.yml`.

## Licence

MIT, Copyright (c) 2026 Sebastien FAVRE. The NeoMundi name and logo, the legal texts under `legal/` and the measurement API itself are covered separately. See `LICENSE` and `NOTICE`.
