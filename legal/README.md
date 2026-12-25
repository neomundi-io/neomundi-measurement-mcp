# Textes juridiques publiés — connecteur MCP NeoMundi

**Politique de confidentialité mise à jour le 25 décembre 2026.**
Les CGU du connecteur restent en version 1.0 depuis le 1er novembre 2026.

Ce dossier ne contient que ce qui est **effectivement publié**, plus ce qui
sert à le vérifier. Les projets de travail ne sont pas versés à ce dépôt
public.

---

## Les conditions générales

| Fichier | Page publiée | Empreinte SHA-256 |
|---|---|---|
| [`CGU_MCP_FR.md`](CGU_MCP_FR.md) | `https://neomundi.org/cgu` | `01e5191f5b0f55785a8c43cd86f3286164a55387b95b3d7a83bf330b7a79034d` |
| [`CGU_MCP_EN.md`](CGU_MCP_EN.md) | `https://neomundi.org/en/terms-of-use` | `346de3fc524d0ac0c2efa17c12ab384b0e264ca0bbe7c5084cb079a294e4473d` |

**Le français prévaut.** La version anglaise est une traduction d'information
et non un instrument juridique distinct.

Ces fichiers sont la **source canonique**. Les pages publiées en sont la
conversion ; en cas de divergence constatée, c'est la page publiée qui est
rapprochée du fichier, jamais l'inverse.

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

[`cgu-versions.json`](cgu-versions.json) épingle chaque version par son
**numéro** et par l'**empreinte SHA-256 de son texte**. Il est lisible par
machine parce qu'il sert au mécanisme d'acceptation : l'article 4 des CGU
exige qu'un participant accepte une **version identifiée par son empreinte**.

```
node scripts/cgu-fingerprint.mjs
# → « OK : 1 version(s). Version acceptable aujourd'hui : 1.0. »
```

L'outil **recalcule** les empreintes et refuse de valider si l'une a dérivé.
Cinq tests (`tests/cgu-versions.test.mjs`) échouent dans ce cas.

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
