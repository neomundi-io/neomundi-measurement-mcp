<div align="center">

[![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md) · [![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md)

# NeoMundi Measurement for AI Agents

**[Get an API key — 500 free observations](https://controltower.neomundi.io/welcome)**

### Give your AI agents access to measurable evidence.

**Your agents produce answers. NeoMundi makes their behavior measurable.**

**Bring runtime AI measurement into agent workflows through MCP.**

Measure an execution just produced or use the supported generation interface; make the resulting signals available for monitoring and decisions within the consuming workflow.

Measure an existing execution or generate with measurements through an MCP interface. Keep the signal, its status and its provenance available to the tools and workflows that need it.

**One measurement primitive. Multiple applications. Multiple infrastructures.**

**[Choose your path](#choose-your-path)** · **[Install and run](#install-and-run)** · **[See the verification record](#where-we-stand)**

NeoMundi product chain — INSTALL → TRACE → **MEASURE** → VERIFY → ACT. This repository is the **agent access path**: it lets an AI assistant measure an execution it just produced, and validates the response against the versioned wire contracts. It is an access interface to the instrument, not a stage of its own.

[Product architecture](https://github.com/neomundi-io/.github/blob/main/docs/PRODUCT_ARCHITECTURE.md) · [Capability audit](https://github.com/neomundi-io/.github/blob/main/docs/V2_FUNCTIONAL_AUDIT_2026-11-15.md) · [All components](https://github.com/orgs/neomundi-io/repositories)

**[neomundi.io](https://neomundi.io/)**

</div>

The MCP interface preserves server values, `null` states and provenance as returned; the measurement and its interpretation remain separate.

---

**Next release: 0.3.0-rc.1.** Adds validation against versioned REST/SSE response schemas. **The backend companion change was deployed and qualified on 2026-11-15** (revision `03e2b344`): the REST contract now also declares whether an observation was recorded, and parity between the deployed schemas and the bundled bytes was re-measured as byte-identical on both documents. The bundled REST schema follows that deployment; the SSE schema is unchanged. That condition on a final release is therefore met — **the completed live test below still concerns 0.2.0**, and nothing here re-qualifies the plugin itself. [Response contracts and release steps](docs/RESPONSE_CONTRACTS.md).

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

Last live-qualified plugin: **0.2.0 — pilot evaluation**. Current source: **0.3.0-rc.1**.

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

1. [Create an account and verify your email](https://controltower.neomundi.io/welcome) to get your API key in
   self-service. The trial includes 500 free observations.
2. Install the bundle in an MCPB-capable client. It asks for your NeoMundi key,
   stores it masked, and passes it to the local server through its environment.
3. Ask your assistant to measure an execution with NeoMundi.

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
