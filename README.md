[![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md) · [![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md)

# NeoMundi Measurement for AI Agents

Use the `measure_execution` MCP tool to inspect a chatbot response. Your agent receives the measured signals, their sources and the reasons for any missing values.

[![REST](https://img.shields.io/badge/API-REST-blue)](#choose-your-path) [![SSE](https://img.shields.io/badge/API-SSE-blue)](#choose-your-path) [![Plugin](https://img.shields.io/badge/plugin-local_pilot-orange)](#proven-against-the-live-api)

## Try your first measurement

**Local demo, no key needed.** Run this from the repository root with Node.js 24 or later.

```sh
npm run demo
```

Expect `PASS`. The demo simulates three REST and SSE requests in total. It makes no external calls and produces no live evidence.

**With your assistant.** [Create a NeoMundi key](https://controltower.neomundi.io/welcome) after verifying your email. The trial includes 500 observations. Open the [published `.mcpb` file](https://github.com/neomundi-io/neomundi-measurement-mcp/releases/latest) in a compatible client with Node.js 24 or later. Enter your key in the client settings and try this prompt.

> Use NeoMundi in `execution` mode to measure this answer. The question was “What is the federal city of Switzerland?” The answer was “Bern is the federal city of Switzerland.” Show the measured signals. Preserve any `null` values and their reasons.

The live call sends the content to the API and uses quota. A measurement neither certifies an answer nor authorizes action.

## Choose your path

| Goal | Start here |
| --- | --- |
| Measure an existing answer | [Local plugin](docs/PLUGIN.md) · `execution` · REST `/v1/govern` |
| Generate and measure an answer | [Provider configuration](docs/PLUGIN.md#configure-credentials) · `generation` · SSE `/v1/govern/stream` |
| Host the connector | [Authenticated HTTP server (French)](runtime/README.md) |
| Observe a series of measurements | [NeoMundi Station](https://github.com/neomundi-io/neomundi-station-public) |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-en-dark.svg">
    <img alt="MCP connector journey: an AI agent submits an existing answer or generation request; the MCP connector forwards to the REST or SSE measurement API; the resulting signals, status and provenance remain inspectable." src="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-en-light.svg" width="100%">
  </picture>
</p>

<a id="proven-against-the-live-api"></a>
## Verify the results

The client receives the final result and retained events. Interruptions and stream integrity mismatches produce explicit errors. The connector does not silently retry.

The [evidence log](KNOWN_LIMITATIONS.md) records the REST diagnostic and SSE generation on 26 October 2026 with plugin 0.2.0. Before comparing measurements, check the engine version in the [response contracts](docs/RESPONSE_CONTRACTS.md). Keep the 3.3.0 and 3.8.0 series separate.

[Plugin audit](docs/MCP_PLUGIN_AUDIT.md) · [Measurement definitions](https://github.com/neomundi-io/neomundi-metric-contract) · [Data processing](https://github.com/neomundi-io/neomundi-io-data-protection)

<a id="install-and-run"></a>
<a id="verify-and-package"></a>
<details>
<summary>Run the servers and check the package</summary>

After [configuring credentials](docs/PLUGIN.md), use `node runtime/stdio.mjs` locally or `node runtime/server.mjs` for HTTP. The latter also requires `NEOMUNDI_MCP_API_KEY`. The server reads no `.env` file. Only generation requires a provider key, with an explicit provider and model.

```sh
npm test
node check-publication.mjs
npm run build:plugin
```

The MCPB bundle uses the plugin’s file allow-list. The [release workflow](.github/workflows/publish-mcp-registry.yml) requires confirmation to publish to the MCP registry under `io.github.neomundi-io/measurement`.

</details>

## Licence

MIT, Copyright (c) 2026 Sebastien FAVRE. The NeoMundi name and logo, the legal texts under `legal/` and the measurement API itself are covered separately. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

[![NeoMundi Measurement MCP on MCPRush](https://mcprush.com/badge/neomundi-measurement-mcp/compact.svg)](https://mcprush.com/to/neomundi-measurement-mcp?ref=badge) [![NeoMundi Measurement — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/io-github-neomundi-io-measurement?utm_source=badge)
