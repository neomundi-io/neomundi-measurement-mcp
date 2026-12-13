<div align="center">

[![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md) · [![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md)

# NeoMundi Measurement pour les agents IA

Lancez une mesure depuis un client MCP et consultez les signaux disponibles et leur provenance.

**[Essayer une première mesure](#essayer-une-première-mesure)** · [Autres modes d’installation](#choisir-son-parcours) · [Vérifications](#validation-réelle-du-plugin)

</div>

## Essayer une première mesure

1. [Créez un compte NeoMundi](https://controltower.neomundi.io/welcome) et validez votre e-mail pour obtenir votre clé API.
2. [Récupérez le paquet `.mcpb`](https://github.com/neomundi-io/neomundi-measurement-mcp/releases/tag/v0.3.0) dans les fichiers de la version publiée. Ouvrez-le dans un client compatible MCPB avec Node.js 24 ou plus récent, puis saisissez votre clé API NeoMundi lorsque le client la demande.
3. Donnez à votre assistant un exemple à mesurer.

> Mesure cette réponse d’IA avec NeoMundi. La question était « Quelle est la ville fédérale de la Suisse ? » et la réponse était « Berne est la ville fédérale de la Suisse. » Indique les signaux mesurés et explique pourquoi certains sont absents.

Si la mesure vous a été utile, ajoutez une étoile au dépôt avec le bouton **Star** en haut de la page.

L'interface MCP restitue les valeurs, les états `null` et la provenance renvoyés par le serveur ; la mesure et son interprétation restent distinctes.

---

[![REST](https://img.shields.io/badge/API-REST-blue)](#choisir-son-parcours) [![SSE](https://img.shields.io/badge/API-SSE-blue)](#choisir-son-parcours) [![Plugin](https://img.shields.io/badge/plugin-local_pilote-orange)](#validation-réelle-du-plugin)

**Mesurer depuis le parcours de l'agent. Conserver les preuves dans vos propres outils.**

[Découvrir Station](https://github.com/neomundi-io/neomundi-station-public) pour les campagnes d'observation contrôlées et les enregistrements auditables.

## Choisir son parcours

| Votre besoin | Parcours |
|---|---|
| Votre application a déjà produit une réponse | `execution` : mesure REST |
| Vous voulez générer via NeoMundi | `generation` : génération et contrôles SSE |
| Votre client lance un serveur local | Plugin MCP stdio, Node.js 24+ |
| Vous hébergez le connecteur | MCP Streamable HTTP authentifié |

SSE désigne ici le flux entre l’API et le connecteur. L’agent reçoit le
résultat final et les événements conservés ; l’interface n’est pas promise
comme un affichage token par token. La mesure peut rester incomplète même
si le transport a abouti.

## Le parcours de mesure depuis un agent

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-fr-dark.svg">
    <img alt="Parcours du connecteur MCP : l'agent soumet une réponse ou une génération ; le connecteur transmet à l'API de mesure REST ou SSE ; les signaux, statuts et données de provenance restent examinables." src="https://raw.githubusercontent.com/neomundi-io/neomundi-measurement-mcp/main/docs/assets/mcp-flow-fr-light.svg" width="100%">
  </picture>
</p>

Le connecteur n'autorise ni ne bloque l'exécution d'un agent. Un transport réussi ne garantit pas une mesure complète. REST et SSE désignent ici l'API en amont, pas le transport MCP.

---

## Validation réelle du plugin

Le [paquet MCPB publié](https://github.com/neomundi-io/neomundi-measurement-mcp/releases/tag/v0.3.0) porte la version **0.3.0**. La validation en conditions réelles décrite ci-dessous porte sur le **plugin local 0.2.0**.

La mise à jour API déployée le 15 novembre 2026 (`03e2b344`) a ajouté au contrat REST un champ qui indique si l’observation a été enregistrée. Les deux schémas embarqués ont été comparés aux schémas déployés et sont identiques octet pour octet. [Contrats et étapes de livraison](docs/RESPONSE_CONTRACTS_FR.md).

Le 26 octobre 2026, le plugin installé 0.2.0 a réalisé un REST diagnostique
et une génération SSE courte contre l’API réelle. Les deux mesures déclarent
**3 contrôles réussis sur 3**, sans erreur adaptateur. L’intégrité SSE
(assemblage, longueur, octets, SHA-256) a été vérifiée indépendamment.

Le contrat complet reste non validé faute de métadonnées. Le serveur MCP
hébergé n’a pas été mis à jour ou qualifié par ce test. Lire
[les preuves et réserves](docs/MCP_PLUGIN_AUDIT.md) avant toute généralisation.

## Installer depuis le registre MCP (paquet MCPB)

Licence : MIT, Copyright (c) 2026 Sebastien FAVRE. Elle ne couvre ni le nom
et le logo NeoMundi, ni les textes juridiques sous `legal/`, ni l'API de mesure
elle-même. Voir `LICENSE` et `NOTICE`.

Inscrit au registre MCP officiel sous `io.github.neomundi-io/measurement`, comme
paquet MCPB attaché aux releases GitHub de ce dépôt.

[Suivez le parcours de première mesure](#essayer-une-première-mesure) pour obtenir une clé API et installer le paquet. Le client conserve la clé masquée et la transmet au serveur local. L’essai inclut 500 observations offertes.

Node.js 24 ou plus récent. Le paquet est construit depuis la même liste de
fichiers auditée que le plugin local (`scripts/build-mcpb.mjs`) et publié par le
workflow manuel `publish-mcp-registry.yml`, qui exige une confirmation tapée.

## Installer et comprendre

- [Installer le plugin local](docs/PLUGIN_FR.md)
- [Audit, corrections et vérifications](docs/MCP_PLUGIN_AUDIT.md)
- [Limites connues et historique](KNOWN_LIMITATIONS.md)
- [Configuration du serveur HTTP](runtime/README.md)
- [Découvrir Station](https://github.com/neomundi-io/neomundi-station-public)

Le paquet du registre s’exécute localement. Un serveur MCP hébergé suit son propre cycle de mise à jour et de validation. La qualification de contrat de l’API déployée reste
distincte : version de contrat absente et provenance de tokens inconnue
ne sont pas inventées. Voir l’audit pour les preuves exécutées.

## Deux démarrages possibles

Après provisionnement des variables d’environnement documentées :

```sh
# Serveur lancé par le client MCP local
node runtime/stdio.mjs
# Serveur HTTP autonome ; requiert aussi NEOMUNDI_MCP_API_KEY
node runtime/server.mjs
```

Aucun appel NeoMundi au démarrage ni à la découverte des outils.
Un appel de mesure peut consommer quota et ressources fournisseur.
Aucune clé n’est incluse ou lue dans un fichier `.env`.
La génération exige un fournisseur et un modèle explicites, correspondant
à la clé fournisseur provisionnée. Une seule clé fournisseur par processus.

## Vérifier avant utilisation

```sh
npm test
node check-publication.mjs
npm run build:plugin
```

Les tests utilisent des données synthétiques et des rejeux identifiés, sans
appel fournisseur. Le constructeur de package refuse d’écraser un dossier
existant et inclut uniquement les fichiers autorisés.

Les contrôles d’intégrité du texte ne sont ni une validation scientifique,
ni une preuve de vérité, sécurité ou conformité. NeoMundi mesure ; votre
organisation conserve l’interprétation et l’autorité d’exécution.
