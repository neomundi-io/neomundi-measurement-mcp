<div align="center">

[![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md) · [![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md)

# NeoMundi Measurement pour les agents IA

**[Créer une clé API — 500 observations offertes](https://controltower.neomundi.io/welcome)**

### Donnez à vos agents IA accès à des mesures documentées.

**Vos agents produisent des réponses. NeoMundi rend leur comportement mesurable.**

**Intégrez la mesure des IA en exécution aux workflows de vos agents via MCP.**

Mesurez une exécution qui vient d'être produite ou utilisez l'interface de génération prise en charge ; rendez les signaux disponibles pour la surveillance et les décisions du workflow consommateur.

Mesurez une exécution existante ou générez avec des mesures via une interface MCP. Conservez le signal, son statut et sa provenance pour les outils et parcours qui en ont besoin.

**Une primitive de mesure. Plusieurs applications. Plusieurs infrastructures.**

**[Choisir son parcours](#choisir-son-parcours)** · **[Installer](#installer-et-comprendre)** · **[Consulter les vérifications](#validation-réelle-du-plugin)**

Chaîne produit NeoMundi — INSTALL → TRACE → **MEASURE** → VERIFY → ACT. Ce dépôt est le **chemin d'accès pour agents** : il permet à un assistant d'IA de mesurer une exécution qu'il vient de produire, et valide la réponse contre les contrats de fil versionnés. C'est une interface d'accès à l'instrument, pas une étape à part entière.

[Architecture produit](https://github.com/neomundi-io/.github/blob/main/docs/PRODUCT_ARCHITECTURE.fr.md) · [Audit des capacités](https://github.com/neomundi-io/.github/blob/main/docs/V2_FUNCTIONAL_AUDIT_2026-11-15.md) · [Tous les composants](https://github.com/orgs/neomundi-io/repositories)

**[neomundi.io](https://neomundi.io/)**

</div>

L'interface MCP restitue les valeurs, les états `null` et la provenance renvoyés par le serveur ; la mesure et son interprétation restent distinctes.

---

**Prochaine version : 0.3.0-rc.1.** Elle vérifie les contrats de réponse REST/SSE versionnés. **La correction API associée a été déployée et qualifiée le 2026-11-15** (révision `03e2b344`) : le contrat REST déclare désormais aussi si une observation a été enregistrée, et la parité entre les schémas déployés et les octets embarqués a été re-mesurée identique sur les deux documents. Le schéma REST embarqué suit ce déploiement ; le schéma SSE est inchangé. Cette condition pour la release finale est donc remplie — **le test réel ci-dessous concerne toujours la version 0.2.0**, et rien ici ne requalifie le plugin lui-même. [Contrats et étapes de livraison](docs/RESPONSE_CONTRACTS_FR.md).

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

Le 26 octobre 2026, le plugin installé 0.2.0 a réalisé un REST diagnostique
et une génération SSE courte contre l’API réelle. Les deux mesures déclarent
**3 contrôles réussis sur 3**, sans erreur adaptateur. L’intégrité SSE
(assemblage, longueur, octets, SHA-256) a été vérifiée indépendamment.

Le contrat complet reste non validé faute de métadonnées. Le serveur MCP
hébergé n’a pas été mis à jour ou qualifié par ce test. Lire
[les preuves et réserves](docs/MCP_PLUGIN_AUDIT.md) avant toute généralisation.
La prochaine release est préparée avec un contrat vérifiable côté API et côté client.

## Installer depuis le registre MCP (paquet MCPB)

Licence : MIT, Copyright (c) 2026 Sebastien FAVRE. Elle ne couvre ni le nom
et le logo NeoMundi, ni les textes juridiques sous `legal/`, ni l'API de mesure
elle-même. Voir `LICENSE` et `NOTICE`.

Inscrit au registre MCP officiel sous `io.github.neomundi-io/measurement`, comme
paquet MCPB attaché aux releases GitHub de ce dépôt.

1. [Créez un compte et validez votre e-mail](https://controltower.neomundi.io/welcome) pour obtenir votre clé API en
   libre-service. L’essai inclut 500 observations offertes.
2. Installez le paquet dans un client compatible MCPB. Il demande votre clé
   NeoMundi, la garde masquée, et la transmet au serveur local par son
   environnement.
3. Demandez à votre assistant de mesurer une exécution avec NeoMundi.

Node.js 24 ou plus récent. Le paquet est construit depuis la même liste de
fichiers auditée que le plugin local (`scripts/build-mcpb.mjs`) et publié par le
workflow manuel `publish-mcp-registry.yml`, qui exige une confirmation tapée.

## Installer et comprendre

- [Installer le plugin local](docs/PLUGIN_FR.md)
- [Audit, corrections et vérifications](docs/MCP_PLUGIN_AUDIT.md)
- [Limites connues et historique](KNOWN_LIMITATIONS.md)
- [Configuration du serveur HTTP](runtime/README.md)
- [Découvrir Station](https://github.com/neomundi-io/neomundi-station-public)

Le plugin est une livraison pilote locale, pas une publication dans
l’annuaire public. Le serveur hébergé n’est pas mis à jour par
l’installation locale. La qualification de contrat de l’API déployée reste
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
