[![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md) · [![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md)

# NeoMundi Measurement pour les agents IA

Votre agent peut examiner une réponse de chatbot avec l’outil MCP `measure_execution`. Il reçoit les signaux mesurés, leur provenance et les raisons des éventuelles valeurs manquantes.

[![REST](https://img.shields.io/badge/API-REST-blue)](#choisir-son-parcours) [![SSE](https://img.shields.io/badge/API-SSE-blue)](#choisir-son-parcours) [![Plugin](https://img.shields.io/badge/plugin-local_pilote-orange)](#éprouvé-contre-lapi-réelle)

## Essayer une première mesure

**Sans clé, en local.** Depuis la racine du dépôt, avec Node.js 24 ou plus récent, lancez la démo.

```sh
npm run demo
```

Le résultat attendu est `PASS`. La démo simule trois requêtes REST et SSE au total. Elle ne contacte aucun service externe et ne produit pas de preuve réelle.

**Avec votre assistant.** [Créez une clé NeoMundi](https://controltower.neomundi.io/welcome) après validation de votre adresse électronique. L’essai inclut 500 observations. Ouvrez [le fichier `.mcpb` publié](https://github.com/neomundi-io/neomundi-measurement-mcp/releases/latest) dans un client compatible avec Node.js 24 ou plus récent. Saisissez la clé dans les réglages du client et essayez cette consigne.

> Utilise NeoMundi en mode `execution` pour mesurer cette réponse. Question « Quelle est la ville fédérale de la Suisse ? » Réponse « Berne est la ville fédérale de la Suisse. » Montre les signaux mesurés. Conserve les valeurs `null` et leurs motifs.

L’appel réel transmet le contenu à l’API et consomme du quota. Une mesure ne certifie pas la réponse et n’autorise aucune action.

## Choisir son parcours

| Besoin | Point de départ |
| --- | --- |
| Mesurer une réponse existante | [Plugin local](docs/PLUGIN_FR.md) · `execution` · REST `/v1/govern` |
| Générer une réponse et la mesurer | [Configuration du fournisseur](docs/PLUGIN_FR.md#préparer-les-accès) · `generation` · SSE `/v1/govern/stream` |
| Héberger le connecteur | [Serveur HTTP authentifié](runtime/README.md) |
| Observer une série de mesures | [NeoMundi Station](https://github.com/neomundi-io/neomundi-station-public/blob/main/README.fr.md) |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-fr-dark.svg">
    <img alt="Parcours du connecteur MCP : l'agent soumet une réponse ou une génération ; le connecteur transmet à l'API de mesure REST ou SSE ; les signaux, statuts et données de provenance restent examinables." src="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-fr-light.svg" width="100%">
  </picture>
</p>

<a id="éprouvé-contre-lapi-réelle"></a>
## Vérifier les résultats

Le client reçoit le résultat final et les événements conservés. Une interruption ou un écart d’intégrité du flux entraîne une erreur explicite. Le connecteur ne relance pas automatiquement la demande.

Le [journal des essais](KNOWN_LIMITATIONS.md) décrit le contrôle REST et la génération SSE du 26 octobre 2026 avec le plugin 0.2.0. Pour comparer des mesures, vérifiez la version du moteur dans les [contrats de réponse](docs/RESPONSE_CONTRACTS_FR.md). Séparez les séries 3.3.0 et 3.8.0.

[Audit du plugin](docs/MCP_PLUGIN_AUDIT.md) · [Définition des mesures](https://github.com/neomundi-io/neomundi-metric-contract) · [Traitement des données](https://github.com/neomundi-io/neomundi-io-data-protection)

<a id="installer-et-démarrer"></a>
<a id="vérifier-et-empaqueter"></a>
<details>
<summary>Lancer les serveurs et vérifier le paquet</summary>

Après [configuration des accès](docs/PLUGIN_FR.md), utilisez `node runtime/stdio.mjs` en local ou `node runtime/server.mjs` en HTTP. Ce dernier nécessite aussi `NEOMUNDI_MCP_API_KEY`. Le serveur ne lit aucun fichier `.env`. Seule la génération nécessite une clé fournisseur avec un modèle et un fournisseur explicites.

```sh
npm test
node check-publication.mjs
npm run build:plugin
```

Le paquet MCPB reprend la liste de fichiers autorisés du plugin. La [publication](.github/workflows/publish-mcp-registry.yml) au registre MCP sous `io.github.neomundi-io/measurement` requiert une confirmation.

</details>

## Licence

MIT, Copyright (c) 2026 Sebastien FAVRE. Le nom et le logo NeoMundi, les textes juridiques sous `legal/` et l’API de mesure elle-même relèvent de conditions distinctes. Voir [LICENSE](LICENSE) et [NOTICE](NOTICE).

[![NeoMundi Measurement MCP on MCPRush](https://mcprush.com/badge/neomundi-measurement-mcp/compact.svg)](https://mcprush.com/to/neomundi-measurement-mcp?ref=badge) [![NeoMundi Measurement — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/io-github-neomundi-io-measurement?utm_source=badge)
