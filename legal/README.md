# Textes juridiques du connecteur MCP NeoMundi

**CGU 1.1 du 25 décembre 2026** · [Version française](CGU_MCP_v1.1_FR.md) · [English translation](CGU_MCP_v1.1_EN.md)

Le français fait foi. Les fichiers Markdown ci-dessous sont les textes
de référence. Les pages de l’association en reproduisent le contenu.

| Texte | Page de l’association | Empreinte SHA-256 du fichier |
|---|---|---|
| [FR](CGU_MCP_v1.1_FR.md) | [cgu](https://neomundi.org/cgu) | `2be7b5cfdfcab5e2f0a3f238b2bbd47aa009906f147f9946344f83cc44a4a174` |
| [EN](CGU_MCP_v1.1_EN.md) | [en/terms-of-use](https://neomundi.org/en/terms-of-use) | `b71325f163f44514c5fadd7c03ae1c1cb80b74ffeef59345656277ca9013f07b` |

Les articles 3, 7, 9, 10, 14 et 16 précisent les données transmises, les
prestataires, les résultats conservés et les responsabilités. Les articles
6 et 13 distinguent la révocation individuelle et la suspension d’un accès
partagé. L’article 4 requiert une nouvelle acceptation écrite.

### Accepter la version 1.1

1. Communiquer les CGU et l’empreinte du texte français au participant.
2. Recueillir son accord écrit explicite. Consigner le signataire, la date,
   la méthode, la version et l’empreinte acceptées dans le dossier du pilote,
   en dehors de ce dépôt public.
3. Conserver les accords antérieurs avec leur version d’origine. La connexion
   OAuth et la consultation des pages ne recueillent aucune acceptation.

### Historique

La version 1.0 du 1er novembre 2026 reste consultable en
[français](CGU_MCP_FR.md) et en [anglais](CGU_MCP_EN.md). Les deux
empreintes historiques restent dans le registre. Les adresses publiques
des CGU servent la nouvelle version. Pour vérifier une acceptation passée,
utiliser le fichier et l’empreinte associés à sa version.

Lors de la comparaison du 25 décembre, la mention du directeur de la
publication sur les pages 1.0 différait de celle des fichiers 1.0.
Les fichiers historiques restent inchangés.

---

## La politique de confidentialité

Les pages publiées en [français](https://neomundi.org/politique-de-confidentialite)
et en [anglais](https://neomundi.org/en/privacy-policy) font référence.
Ces copies reproduisent le texte et les liens des pages du **25 décembre 2026**.
Les empreintes portent sur les fichiers Markdown encodés en UTF-8 avec fins de ligne LF.

| Fichier | Page publiée | Empreinte SHA-256 |
|---|---|---|
| [`POLITIQUE_CONFIDENTIALITE_FR.md`](POLITIQUE_CONFIDENTIALITE_FR.md) | `https://neomundi.org/politique-de-confidentialite` | `43497178bf8112469f5f66c09a5e9905896d63ad33b4997441a4ff147d29eabb` |
| [`PRIVACY_POLICY_EN.md`](PRIVACY_POLICY_EN.md) | `https://neomundi.org/en/privacy-policy` | `f97c7ba5f7778ddc96c3d61d38619637e5f8024458100a46347489250fc48a5c` |

### Service de mesure

- Les analyses de cohérence, de risque sémantique, de factualité et
  d’instabilité sémantique peuvent transmettre des textes à Infomaniak.
  L’analyse documentaire peut faire intervenir Cohere. La génération en
  direct fait appel au fournisseur du modèle choisi.
- Les résultats et certains exports peuvent contenir des extraits de
  réponses ou de documents. Un texte court peut y figurer en entier.
- Aucun délai uniforme de suppression automatique des mesures et des
  extraits ne s’applique. Certaines données peuvent subsister après
  la fermeture d’un compte.
- Seuls les échanges produits pour les expériences internes de NeoMundi
  entrent dans le périmètre de conservation intégrale prévu par leur
  protocole. Les échanges des utilisateurs, clients et pilotes en sont exclus.

La mise à jour de la politique ne modifie ni les CGU du connecteur
ni les acceptations enregistrées. Les [conditions du portail](https://controltower.neomundi.io/terms)
sont publiées séparément.

## Le registre des versions

Le champ `version_active` du [registre](cgu-versions.json) désigne le texte
à proposer à une nouvelle signature. Le champ `acceptable` de chaque entrée
est conservé dans son état historique. Ne pas sélectionner une version à
partir de ce seul champ.

```sh
node scripts/cgu-fingerprint.mjs
node --test tests/cgu-versions.test.mjs
```

Le contrôle vérifie les empreintes des deux langues, la date, le statut
et les chemins des textes. Il ne consulte pas WordPress et ne crée
aucun accord individuel. Si le contrôle échoue, suspendre la collecte
de nouveaux accords jusqu’à correction.

> **Les empreintes portent sur les octets versionnés** (`eol=lf` par
> `.gitattributes`), pas sur une copie de travail. Une copie en CRLF produit
> d'autres empreintes, qui ne correspondraient à aucun clone.

### Une version ne se corrige pas

Si un texte change, il faut **créer une nouvelle version** au registre, pas
rectifier l'empreinte de l'ancienne. L'empreinte de la 1.0 est la preuve de ce
que les participants ont accepté : la modifier détruirait cette preuve. Un test
le vérifie.

---

## Ce qui n'est pas ici

Les **projets de travail** — convention pilote, licence associative, annexe de
périmètre des droits, PV de bureau, mécanisme et formulaires d'acceptation —
sont conservés **hors de ce dépôt public**, en statut PROJET, avec un
**registre de consolidation** dont l'échéance est le **11 novembre 2026**.

La politique de confidentialité n'y figure plus : **elle est publiée**.

Aucun de ces documents n'est publié, signé ni opposable. Les publier ici
laisserait croire le contraire.

---

## Sur quelles bases les CGU ont été écrites

Aucun fait n'y est inventé. Chaque affirmation technique vient d'un audit mené
sur le service réel et consigné dans ce dépôt :

- [audit du traitement des données](../MCP_DATA_PROCESSING_AUDIT.md) — ce que
  le connecteur reçoit, envoie, journalise ;
- [rapport aval](../MCP_DOWNSTREAM_DATA_REPORT.md) — ce que l'API conserve
  réellement, et les prestataires réels ;
- [accès et limites](../MCP_ACCESS_POLICY.md) — authentification, quotas ;
- [propriété intellectuelle](../MCP_IP_LICENSE_AUDIT.md) — licences, marque ;
- [matrice de conformité](../CGU_CONFORMITE_MATRICE.md) — écarts relevés.

Ces rapports décrivent les configurations observées à la date des audits.
Pour les destinataires des données et la conservation des résultats,
consultez la [politique publiée](https://neomundi.org/politique-de-confidentialite).

---

## Ce qui n'entre jamais ici

Aucune information contractuelle confidentielle : pas de nom de pilote, pas de
montant, pas de clause négociée, pas de pièce signée. **Ce dépôt est public.**
