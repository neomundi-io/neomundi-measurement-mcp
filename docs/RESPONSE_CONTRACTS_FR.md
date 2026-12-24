# Vérifier les réponses avant de publier

[Français](RESPONSE_CONTRACTS_FR.md) · [English](RESPONSE_CONTRACTS.md)

## Mesure 3.8.0 et référence historique 3.3.0

Le connecteur conserve la référence 3.3.0 établie sur 11 réponses REST
historiques. Une réponse 3.8.0 peut respecter le schéma REST ou SSE 1.0 et
afficher `measurement_reference.agreement = divergent`. Les champs `rest` et
`sse` de `divergence_scope` valent tous deux `may_differ`. Conservez les séries
séparément. Une version inconnue reste sans portée documentée. Une version
absente donne `not_declared` et une valeur nulle donne `declared_unusable`.

Le backend détaille ces changements dans ses déclarations de comparabilité
pour les révisions `68d6057..45dca02`.

- En 3.4.0, les moteurs de cohérence et de modération ont changé. Pour une
  même entrée, les valeurs de cohérence et de risque peuvent donc varier.
  Vérifiez la provenance des évaluateurs.
- En 3.7.0, la projection signée peut retirer un agrégat faute de mesure
  sous-jacente. Conservez la valeur nulle et la raison de son absence.
- En 3.8.0, les fenêtres SSE qui réutilisent les mêmes lectures de cohérence
  et de modération comptent pour une seule observation dans la trajectoire
  de décision. La série publiée et la série mesurée peuvent différer en taille
  et en profil. Le schéma 1.0 couvre uniquement la charge finale `done`.

À la racine du dépôt, lancez `node --test runtime/tests/qualification-380.test.mjs`.
Les exemples synthétiques couvrent les mesures REST complètes ou sans tentative,
les flux SSE courts et longs et les déclarations invalides. Les empreintes des
schémas ci-dessous concordent aussi avec la révision 3.8.0. Ces contrôles locaux
ne permettent de conclure ni sur le service hébergé ni sur l’équivalence des
mesures. Les appels hébergés en 0.2.0 restent des preuves de transport.

## Ce que déclare le serveur

| Parcours | Contrat | Origine du compteur | Portée / unité |
|---|---|---|---|
| REST | `neomundi.govern.rest/1.0` | `caller_declared` | `caller_declared` / `tokens` |
| SSE avec usage reçu | `neomundi.govern.sse/1.0` | `provider_usage` | `normalized_provider_total` / `tokens` |
| SSE sans usage reçu | même contrat SSE | `chunk_count_fallback` | `content_chunks` / `chunks` |

Ces valeurs sont déterminées dans la branche de code qui choisit réellement le compteur.
Le total fournisseur est normalisé par l'adaptateur ; certains fournisseurs donnent
un total, d'autres des comptes entrée/sortie additionnés. Cela n'atteste pas une facture.
En secours, le champ historique `total_tokens` conserve sa valeur mais l'unité déclare
qu'il compte des fragments. Les calculs restent inchangés.

SSE expose aussi `audit.measurement_version`, `normalizer_version` et `trace_id`.
La version de mesure reste distincte du contrat de réponse et du contrat RGC.
Une ancienne observation n'est jamais réétiquetée avec les versions courantes.
Lors d'une relecture REST d'un flux, `stream_contract_metadata` conserve sa déclaration
d'origine ; cela ne transforme pas le flux en nouvelle mesure REST.

## Ce que vérifie le MCP

Les schémas du backend sont inclus sans modification dans `runtime/schemas/contracts/`.
`contract_validation` donne leur identifiant, leur SHA-256 et un statut :

- `validated` : la réponse finale respecte le schéma identifié du bon parcours.
- `invalid` : une contrainte manque, est violée, ou le contrat correspond à l'autre parcours.
- `not_identified` : aucune version n'est déclarée.
- `unsupported` : la version déclarée n'est pas connue du client.
- `not_assessed` : aucune réponse finale n'a été évaluée.

`validation.contract` devient `validated` uniquement après validation du schéma.
Les erreurs indiquent des chemins et contraintes, sans recopier les contenus.
Le validateur applique les mots-clés employés par les deux schémas inclus et refuse
les mots-clés inconnus et les références distantes. `format` reste une annotation
JSON Schema 2020-12 ; aucune conformité RFC des dates n'est affirmée.
Les nombres JSON sont comparés en décimal exact, sans arrondi ni conversion des réponses.
Les champs futurs autorisés et les valeurs `null` sont conservés.

L'intégrité SSE vérifie séparément l'assemblage, la longueur, les octets et le SHA-256.
Un schéma valide peut décrire une mesure partielle. Il ne garantit ni la validité
scientifique, ni la conformité du texte au prompt, ni une autorisation d'exécution.
Une version de mesure divergente reste signalée par `measurement_reference`.

## Finir la livraison

1. Faire passer et fusionner la correction API associée, puis déployer son commit identifié.
2. Lire sans clé les deux schémas `/v1/contracts/govern-rest-1.0.json` et `govern-sse-1.0.json` ; comparer leurs SHA-256 aux copies du plugin.
3. Depuis le plugin installé, exécuter au plus un REST diagnostique et un SSE court, sans réessai automatique ; conserver les réponses brutes et les identifiants.
4. Exiger `validation.contract=validated` pour les deux, et `integrity.status=verified` pour SSE ; examiner séparément la couverture et la version de mesure.
5. Après réussite, produire l'archive finale, ses empreintes et les notes de release. Tester le serveur MCP hébergé séparément avant de le déclarer qualifié.

Une publication dans un annuaire et la licence de distribution restent des décisions
séparées. Cette candidate n'accorde aucun nouveau droit et ne vaut pas publication finale.

## D'ou viennent ces schemas

Les deux fichiers de `runtime/schemas/contracts/` sont la **copie publique
des fichiers de contrat du backend**, pris dans
`neomundi-io/Backend_plateforme_v2` sous
`govern-v3/app/contracts/schemas/`. Ils ne sont pas transcrits d'une
reponse HTTP observee : une reference tiree de la reponse qu'elle est
censee verifier ne prouverait rien.

| | |
|---|---|
| Revision source | `ec9a57646` — *merge(BL-V1) : porter BL-V1-001 et BL-V1-002 sur le code REELLEMENT en service*, 2026-11-21 |
| `govern-rest-1.0.json` | 20189 octets · sha256 `8e27a9110298a9b9ff31d6379daefddb1f068fa0b17452ed7b65e341e16d84c3` |
| `govern-sse-1.0.json` | 7991 octets · sha256 `d05caa8d48c6f64f0124a53f8977914e9e5fe0558ff6172031d3131d36c4c165` |

Les deux sont identiques a l'octet a ce que `api.neomundi.io/v1/contracts/*`
servait le 2026-11-26, et les deux blobs existent dans le depot backend sous
ces identifiants d'objet git exacts — c'est ce qui rend la provenance
verifiable au lieu d'affirmee.

### Ce qui change par rapport au lot precedent

Le lot remplace etait l'etat `03e2b344` du 2026-11-15, quand REST a gagne
`log_persisted` et `log_write`. Les deux documents portent desormais aussi,
dans `$defs/MeasurementBlock` :

```json
"absent_runtime_metrics": {
  "anyOf": [ { "items": { "type": "string" }, "type": "array" },
             { "type": "null" } ]
}
```

Il vient de **BL-V1-001** (`26b3f34f7`, 2026-11-11), qui a rendu
`token_count` et `latency_ms` facultatifs *sans substituer de valeur* :
plutot que de publier un chiffre que personne n'a mesure, le contrat
**nomme les metriques d'execution absentes**.

Le changement est **strictement additif**, verifie dans chaque conteneur
imbrique ou un schema 2020-12 peut loger un sous-schema — `$defs`,
`properties`, `items`, `anyOf`/`allOf`/`oneOf` et les autres. Exactement
trois feuilles de mot-cle ajoutees par document, aucune retiree, aucune
nouvellement requise, aucun type restreint. La propriete optionnelle
n'entre pas dans `required`, qui reste `status`, `checks_attempted`,
`checks_succeeded`, `coverage`, `confidence_basis`.

⚠ Un lecteur qui traite une propriete inconnue comme une erreur rejettera
toujours une reponse courante. C'est une propriete du lecteur, pas du
contrat : les deux documents autorisent par conception des champs
supplementaires futurs.
