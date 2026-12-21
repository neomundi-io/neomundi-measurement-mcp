<div align="center">

[![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md) · [![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md)

# NeoMundi Measurement pour les agents IA

Mesurez n’importe quelle réponse d’IA depuis votre client MCP et consultez chaque signal, son statut et sa provenance.

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-neomundi-io-neomundi-measurement-mcp-b80f4f00/badge.svg)](https://www.tensorblock.co/mcp/servers/github-neomundi-io-neomundi-measurement-mcp-b80f4f00)

[![NeoMundi Measurement MCP on MCPRush](https://mcprush.com/badge/neomundi-measurement-mcp/compact.svg)](https://mcprush.com/to/neomundi-measurement-mcp?ref=badge) [![NeoMundi Measurement — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/io-github-neomundi-io-measurement?utm_source=badge)

**[Essayer une première mesure](#essayer-une-première-mesure)** · [Choisir son parcours](#choisir-son-parcours) · [Éprouvé contre l’API réelle](#éprouvé-contre-lapi-réelle)

</div>

## Essayer une première mesure

1. [Créez un compte NeoMundi](https://controltower.neomundi.io/welcome) et validez votre e-mail pour obtenir votre clé API. L’essai inclut 500 observations offertes.
2. [Récupérez le paquet `.mcpb`](https://github.com/neomundi-io/neomundi-measurement-mcp/releases/tag/v0.3.0) dans les fichiers de la version publiée. Ouvrez-le dans un client compatible MCPB avec Node.js 24 ou plus récent, puis saisissez votre clé API NeoMundi lorsque le client la demande. Le client conserve la clé masquée et la transmet au serveur local.
3. Donnez à votre assistant un exemple à mesurer.

> Mesure cette réponse d’IA avec NeoMundi. La question était « Quelle est la ville fédérale de la Suisse ? » et la réponse était « Berne est la ville fédérale de la Suisse. » Indique les signaux mesurés et explique pourquoi certains sont absents.

Si la mesure vous a été utile, ajoutez une étoile au dépôt avec le bouton **Star** en haut de la page.

---

[![REST](https://img.shields.io/badge/API-REST-blue)](#choisir-son-parcours) [![SSE](https://img.shields.io/badge/API-SSE-blue)](#choisir-son-parcours) [![Plugin](https://img.shields.io/badge/plugin-local_pilote-orange)](#éprouvé-contre-lapi-réelle)

**Mesurer depuis le parcours de l’agent. Conserver les preuves dans vos propres outils.**

Chaque valeur, chaque état `null` et chaque donnée de provenance parvient à votre agent exactement tels que le serveur les a renvoyés. Vous obtenez la mesure brute ; votre organisation conserve l’interprétation et l’autorité d’exécution.

[Découvrir Station](https://github.com/neomundi-io/neomundi-station-public) pour les campagnes d’observation contrôlées et les enregistrements auditables.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-fr-dark.svg">
    <img alt="Parcours du connecteur MCP : l'agent soumet une réponse ou une génération ; le connecteur transmet à l'API de mesure REST ou SSE ; les signaux, statuts et données de provenance restent examinables." src="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-fr-light.svg" width="100%">
  </picture>
</p>

## Choisir son parcours

| Votre besoin | Parcours |
|---|---|
| Mesurer une réponse déjà produite par votre application | `execution` : REST `/v1/govern` |
| Générer via NeoMundi et recevoir les contrôles | `generation` : SSE `/v1/govern/stream` |
| Installer localement dans un client d’agent | Plugin MCP stdio, Node.js 24+ |
| Héberger le connecteur vous-même | MCP Streamable HTTP authentifié |

REST et SSE désignent l’API de mesure en amont ; votre client MCP reçoit le résultat final accompagné des événements conservés.

## Éprouvé contre l’API réelle

- **Exécution réelle, 26 octobre 2026 :** un REST diagnostique et une génération SSE via le plugin local installé (0.2.0) ont atteint l’API NeoMundi réelle et renvoyé des mesures complètes (3 contrôles sur 3). L’assemblage SSE, la longueur Unicode, les octets UTF-8 et le SHA-256 ont été vérifiés indépendamment.
- **Aligné sur le contrat :** après la mise à jour API du 15 novembre 2026 (`03e2b344`), les deux schémas embarqués ont été comparés aux schémas déployés et sont identiques octet pour octet. [Contrats et étapes de livraison](docs/RESPONSE_CONTRACTS_FR.md).
- **Un adaptateur, deux transports :** REST et SSE passent par le même adaptateur, en HTTP comme en stdio.
- **Intégrité contrôlée à chaque flux :** assemblage SSE, longueur Unicode, octets UTF-8 et SHA-256 sont vérifiés ; interruptions et écarts remontent comme erreurs explicites, preuves brutes jointes.
- **Prévisible par conception :** un appel d’outil produit une mesure, sans relance ni reconnexion cachée.
- **Inscrit au registre MCP officiel** sous `io.github.neomundi-io/measurement`.

Preuves complètes : [audit, corrections et vérifications](docs/MCP_PLUGIN_AUDIT.md) · [historique daté](KNOWN_LIMITATIONS.md).

## Installer et démarrer

- [Installer le plugin local](docs/PLUGIN_FR.md)
- [Configuration du serveur HTTP](runtime/README.md)
- [Définitions des mesures](https://github.com/neomundi-io/neomundi-metric-contract)
- [Flux de données et confidentialité](https://github.com/neomundi-io/neomundi-io-data-protection)

Après provisionnement des variables d’environnement documentées :

```sh
# Serveur lancé par le client MCP local
node runtime/stdio.mjs
# Serveur HTTP autonome ; requiert aussi NEOMUNDI_MCP_API_KEY
node runtime/server.mjs
```

Les clés restent dans votre environnement : aucune n’est incluse ni lue dans un fichier `.env`, et toute sortie contenant une clé connue est retenue. Le démarrage et la découverte des outils ne font aucun appel API ; seuls les appels d’outil consomment du quota. La génération prend un `model` et un `provider` explicites, correspondant à la clé fournisseur provisionnée (une clé fournisseur par processus).

## Vérifier et empaqueter

```sh
npm test
node check-publication.mjs
npm run build:plugin
```

Les mêmes contrôles tournent en CI à chaque pull request. Le constructeur de package s’appuie sur une liste explicite de fichiers autorisés ; le paquet `.mcpb` est construit depuis cette même liste (`scripts/build-mcpb.mjs`) et publié par le workflow `publish-mcp-registry.yml`, qui exige une confirmation tapée.

## Licence

MIT, Copyright (c) 2026 Sebastien FAVRE. Le nom et le logo NeoMundi, les textes juridiques sous `legal/` et l’API de mesure elle-même relèvent de conditions distinctes. Voir `LICENSE` et `NOTICE`.
