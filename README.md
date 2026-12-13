<div align="center">

[![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md) · [![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md)

# NeoMundi Measurement for AI Agents

Run a measurement from an MCP client and inspect the available signals and their provenance.

[![NeoMundi Measurement MCP on MCPRush](https://mcprush.com/badge/neomundi-measurement-mcp/compact.svg)](https://mcprush.com/to/neomundi-measurement-mcp?ref=badge) [![NeoMundi Measurement — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/io-github-neomundi-io-measurement?utm_source=badge)

**[Try your first measurement](#try-your-first-measurement)** · [Other installation options](#choose-your-path) · [Verification record](#where-we-stand)

</div>

## Try your first measurement

1. [Create a NeoMundi account](https://controltower.neomundi.io/welcome) and verify your email to get your API key.
2. [Get the `.mcpb` bundle](https://github.com/neomundi-io/neomundi-measurement-mcp/releases/tag/v0.3.0) from the release assets. Open it in an MCPB-compatible client with Node.js 24 or later, then enter your NeoMundi API key when prompted.
3. Give your assistant an example to measure.

> Measure this AI answer with NeoMundi. The question was “What is the federal city of Switzerland?” and the answer was “Bern is the federal city of Switzerland.” Show which signals were measured and why any are missing.

If the measurement was useful, give this repository a star using the **Star** button at the top of the page.

The MCP interface preserves server values, `null` states and provenance as returned; the measurement and its interpretation remain separate.

---

[![REST](https://img.shields.io/badge/API-REST-blue)](#choose-your-path) [![SSE](https://img.shields.io/badge/API-SSE-blue)](#choose-your-path) [![Plugin](https://img.shields.io/badge/plugin-local_pilot-orange)](#where-we-stand)

**Measure from the agent workflow. Keep evidence in your own workflow.**

[Explore Station](https://github.com/neomundi-io/neomundi-station-public) for controlled observation campaigns and auditable records.

## The agent-to-measurement journey

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-en-dark.svg">
    <img alt="MCP connector journey: an AI agent submits an existing answer or generation request; the MCP connector forwards to the REST or SSE measurement API; the resulting signals, status and provenance remain inspectable." src="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-en-light.svg" width="100%">
  </picture>
</p>

The connector does not decide whether an agent may act. Successful transport does not guarantee complete measurement or validated scientific claims. REST and SSE describe upstream API interfaces; MCP transport remains distinct.

---

## Choose your path

| Need | Path |
|---|---|
| Measure an answer your application already produced | `execution`: REST `/v1/govern` |
| Generate through NeoMundi and receive checks | `generation`: SSE `/v1/govern/stream` |
| Install locally in an agent client | Desktop stdio plugin, Node.js 24+ |
| Host the connector yourself | Authenticated Streamable HTTP |

Upstream SSE is separate from MCP transport. The MCP client receives the
terminal result and retained events, not a promise of live token rendering.
Legacy GET SSE MCP transport is not implemented. A successful transport can
carry an incomplete measurement.

## Where we stand

The [published MCPB bundle](https://github.com/neomundi-io/neomundi-measurement-mcp/releases/tag/v0.3.0) is version **0.3.0**. The live qualification below concerns the **0.2.0 local plugin**.

The API update deployed on 15 November 2026 (`03e2b344`) added a recorded-observation field to the REST contract. Both bundled schemas were checked against the deployed schemas and matched byte for byte. [Response contracts and release steps](docs/RESPONSE_CONTRACTS.md).

**Live qualification completed on 26 October 2026:** one REST diagnostic and
one bounded SSE generation through the installed local plugin reached the
real NeoMundi API. Both reported complete measurements (3/3); SSE assembly,
Unicode length, UTF-8 bytes and SHA-256 were independently verified.
Upstream contract conformance remains unvalidated because metadata is missing.
This does not upgrade or qualify the separately hosted MCP server.
 The hosted MCP's
historical status remains `LIVE_TRANSPORT_VALIDATED_CONTRACT_PENDING`.
This source delivery does not update that server or grant `LIVE_API_VALIDATED`.

- REST and SSE use the same adapter from HTTP and stdio.
- SSE assembly and supplied Unicode length, UTF-8 bytes and SHA-256 are checked.
- Interruptions and mismatched integrity metadata are explicit errors; raw evidence remains available.
- No retries, reconnections, second measurements or RGC emissions occur automatically.
- Generation requires explicit `model` and `provider`, matching the provider credential provisioned to the process.
- A local installable plugin and FR/EN installation guides are included.

Tests: **192 total, 175 passed, 17 skipped** without private historical REST
captures. Those captures remain excluded. Plugin installation was tested in
an isolated Codex profile; an independent MCP SDK client exercised the installed
REST/SSE entry against a local stand-in. These are not hosted API tests.
See [audit and verification](docs/MCP_PLUGIN_AUDIT.md).

## Install from the MCP registry (MCPB bundle)

Licence: MIT, Copyright (c) 2026 Sebastien FAVRE. The licence does not cover
the NeoMundi name and logo, the legal texts under `legal/`, or the measurement
API itself. See `LICENSE` and `NOTICE`.

Listed in the official MCP registry as `io.github.neomundi-io/measurement`, as an
MCPB bundle attached to this repository's GitHub releases.

[Follow the first-measurement guide](#try-your-first-measurement) to get an API key and install the bundle. The client stores the key masked and passes it to the local server. The trial includes 500 free observations.

Requires Node.js 24 or later. The bundle is built from the same audited file
list as the local plugin (`scripts/build-mcpb.mjs`) and published by the manual,
confirmation-gated workflow `publish-mcp-registry.yml`.

## Install and run

- [Plugin installation](docs/PLUGIN.md) · [Français](docs/PLUGIN_FR.md)
- [HTTP server configuration](runtime/README.md)
- [Known limitations and dated evidence](KNOWN_LIMITATIONS.md)
- [Measurement definitions](https://github.com/neomundi-io/neomundi-metric-contract)
- [Data flows and confidentiality](https://github.com/neomundi-io/neomundi-io-data-protection)

After environment credentials are provisioned:

```sh
# Entry launched by a local MCP client
node runtime/stdio.mjs
# Standalone HTTP server; also requires NEOMUNDI_MCP_API_KEY
node runtime/server.mjs
```

No credentials are bundled or read from `.env`. Stdio generates a random
internal MCP credential and binds an ephemeral loopback listener; HTTP hosting
uses its separately provisioned MCP credential. There is one provider key per
process: use separately provisioned instances for different credentials.
Startup and tool discovery contact no NeoMundi API. Tool calls can consume
quota and provider resources. Output containing a known credential is withheld.

## Verify and package

```sh
npm test
node check-publication.mjs
npm run build:plugin
```

The package builder uses an explicit file allow-list and refuses overwriting
an existing output directory. No npm publication, new licence grant, public
directory submission or hosted deployment is performed by this build.

`integrity` checks transport evidence only. `validation.contract` stays separate:
the connector does not invent absent contract versions or token provenance.
`presentation` is REST-shaped; read the raw final response and events for SSE.
A measurement grants no execution permission and proves neither truth, safety,
absence of hallucination nor compliance. Interpretation remains yours.
