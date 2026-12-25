# Politique de confidentialité — Neomundi Recherche

**Version du 25 décembre 2026.** Copie canonique de la page publiée à l'adresse `https://neomundi.org/politique-de-confidentialite`, rendue en texte depuis la page servie.

---

### Introduction

Neomundi Recherche respecte votre vie privée et s’engage à protéger les
données personnelles que vous pourriez lui communiquer via ce site.

La présente politique couvre deux ensembles distincts. D’une part ce site,
ses formulaires et ses statistiques, décrits ci-dessous. D’autre part le
**service de mesure NeoMundi**, accessible par le protocole MCP et par l’API
de mesure, dont le fonctionnement est décrit à la section « Service de mesure
NeoMundi ». Neomundi Recherche est une association régie par la loi du 1er
juillet 1901.

### Données collectées

Nous collectons uniquement les données que vous fournissez volontairement :

- les informations transmises via notre formulaire de contact ;
- votre adresse e-mail lorsque vous vous inscrivez à notre newsletter.

Des informations techniques limitées (telles que l’adresse IP, la date et
l’heure de la requête ou des informations liées au navigateur) peuvent
également être traitées à des fins de sécurité et de protection contre les
abus.

### Finalités du traitement

Les données collectées sont utilisées uniquement pour :

- répondre à vos demandes ;
- gérer les inscriptions à la newsletter ;
- assurer la sécurité et le bon fonctionnement du site ;
- prévenir les abus, le spam et les activités malveillantes.

### Base légale

Le traitement de vos données repose :

- sur votre consentement lorsque vous nous contactez ou vous vous inscrivez à
la newsletter ;
- sur notre intérêt légitime à assurer la sécurité et le bon fonctionnement
du site.

### Newsletter

Le formulaire d’inscription à la newsletter utilise le service Newsletter
d’Infomaniak.

L’inscription utilise un mécanisme de double confirmation (double opt-in).
Aucun abonnement n’est activé sans validation explicite de l’adresse e-mail
par son propriétaire.

Vous pouvez vous désinscrire à tout moment via le lien présent dans chaque
e-mail.

### Protection contre le spam

La protection contre les soumissions automatisées dépend du formulaire : le
formulaire de newsletter intégré utilise notamment un dispositif ALTCHA
fourni par Infomaniak.

WP Armour repose sur une technologie de type « honeypot » qui ne nécessite ni
captcha ni transmission de données à des services tiers.

### Statistiques

Nous utilisons Koko Analytics en mode respectueux de la vie privée.

Cet outil n’utilise pas de cookies et ne permet pas d’identifier
individuellement les visiteurs du site.

Les statistiques collectées sont utilisées uniquement pour mesurer l’audience
globale du site et améliorer son contenu.

### Partage des données

Nous ne vendons, ne louons et ne commercialisons aucune donnée personnelle.

L’adresse e-mail saisie dans le formulaire de newsletter est transmise à
Infomaniak pour traiter l’inscription et gérer les envois.

### Conservation des données

Les données sont conservées uniquement pendant la durée nécessaire à la
finalité pour laquelle elles ont été collectées, sauf obligation légale
contraire.

### Sécurité

Nous mettons en œuvre des mesures techniques et organisationnelles
appropriées afin de protéger les données personnelles contre tout accès non
autorisé, perte, divulgation ou altération.

### Vos droits

Conformément au Règlement Général sur la Protection des Données (RGPD), vous
disposez notamment des droits suivants :

- droit d’accès ;
- droit de rectification ;
- droit d’effacement ;
- droit à la limitation du traitement ;
- droit d’opposition lorsque celui-ci est applicable.

Pour exercer vos droits, vous pouvez nous contacter via notre formulaire de
contact :

[Ouvrir le formulaire de contact](https://neomundi.org/contact)

### Contact

Pour toute question relative à la protection des données personnelles, vous
pouvez nous contacter via notre formulaire de contact :

[Ouvrir le formulaire de contact](https://neomundi.org/contact)

---

### Service de mesure NeoMundi

Neomundi Recherche propose un service expérimental de mesure par son API et
son connecteur MCP. Consultez les [conditions générales de service du
portail](https://controltower.neomundi.io/terms) ou les [conditions
d’utilisation du connecteur MCP](https://neomundi.org/cgu) selon votre mode
d’accès. Si vous participez à un pilote, référez-vous aussi à votre
convention.

**Pour effectuer une mesure, nous traitons le texte que vous soumettez.**
Selon l’analyse choisie, des prestataires peuvent en recevoir tout ou partie.
Des extraits peuvent rester dans vos résultats et dans certains exports.

#### Ce que le service reçoit

Selon le parcours, nous pouvons recevoir les éléments suivants.

- l’**invite** soumise au système observé ;
- la **réponse** produite par ce système ;
- les **extraits de contexte et documents** que vous joignez ;
- les **informations techniques de la requête**, dont l’horodatage,
l’identifiant de requête, la méthode et le chemin HTTP, l’adresse IP, la
longueur des textes, le nombre de jetons et le temps de réponse.

Ces éléments peuvent contenir des données personnelles. Écartez les données
sensibles ou inutiles et ne collez aucune clé d’accès dans les textes à
analyser. Aucun filtrage automatique ne garantit leur retrait.

#### Du connecteur vers l’API de mesure

- Le connecteur MCP transmet la demande à l’API de mesure et vous renvoie les
résultats. C’est l’API qui calcule les indicateurs.
- Pour analyser une réponse existante, le connecteur transmet les éléments
que vous fournissez. Cette opération ne nécessite pas de clé du fournisseur
du modèle.
- Pour générer une réponse en direct, le connecteur transmet à l’API de
mesure les paramètres de génération et la clé du fournisseur configurée sur
le serveur. L’API utilise cette clé pour interroger le fournisseur choisi.
- Votre outil d’origine et les services qui reçoivent la demande peuvent
conserver des données selon leurs propres réglages.

#### Quels prestataires reçoivent les textes ?

Le calcul de la stabilité s’effectue sur nos serveurs. Selon l’analyse
demandée, nous transmettons tout ou partie des textes au service d’inférence
d’**Infomaniak** pour évaluer la cohérence, le risque sémantique, la
factualité ou l’instabilité sémantique.

L’analyse documentaire peut transmettre la question, la réponse et des
passages des documents à **Cohere**. Si vous demandez la génération d’une
réponse, le fournisseur du modèle choisi reçoit la demande. Les durées de
conservation chez ces prestataires dépendent de leurs conditions et de la
configuration du service.

#### Ce que les résultats et les exports peuvent contenir

- les indicateurs que le service a pu mesurer,
- l’état de chaque mesure et, si elle est indisponible, le motif indiqué,
- les identifiants des évaluateurs, leurs versions et les empreintes servant
à retracer la mesure,
- la décision associée, le cas échéant, et son fondement,
- la longueur de la question et de la réponse,
- selon l’analyse, des extraits de réponses ou de documents transmis, des
citations et des explications.

**Un extrait peut reprendre en entier un texte court.** Les mesures peuvent
donc contenir des données personnelles présentes dans les éléments transmis.
Évitez les secrets et les informations personnelles inutiles à l’analyse.

Les résultats sont rattachés à une **version de mesure**. Deux résultats
produits sous des versions divergentes ne sont pas comparables, et le service
le signale. **Une absence de mesure n’est jamais présentée comme un résultat
favorable**.

#### Journaux techniques

- Les journaux techniques peuvent enregistrer des données de connexion comme
l’adresse IP, l’horodatage, la méthode et le chemin HTTP, le code de réponse,
l’agent utilisateur ou le référent.
- Ces journaux servent au diagnostic et à la sécurité. L’examen d’un
échantillon ne permet pas de garantir l’absence de contenu dans tous les
parcours ou en cas d’erreur.
- La durée de conservation dépend du journal et du système concerné.
- Aucune durée uniforme de suppression automatique des journaux de conteneurs
et du système n’est établie.
- Les journaux du connecteur MCP et ceux des services destinataires suivent
chacun leur propre cycle.

#### Journaux, contenus, mesures et preuves scientifiques

Le traitement d’une demande, les résultats enregistrés, les journaux
techniques et la publication de travaux scientifiques répondent à des besoins
différents.

- les **journaux techniques** peuvent contenir des données de connexion
utiles à la sécurité.
- les **contenus soumis** sont traités pour exécuter la mesure. Des extraits
de réponses et de documents peuvent subsister dans les résultats.
- les **mesures** comprennent des signaux, leur état et des éléments de
provenance. Elles peuvent rester conservées après la fermeture d’un compte.
- la participation à un pilote ne vaut pas autorisation de publier ses
données. Toute publication dépend du cadre du pilote et des autorisations
applicables.

#### Campagnes scientifiques propres à NeoMundi

Dans ses propres campagnes expérimentales, Neomundi Recherche peut conserver
les questions et les réponses dans leur intégralité lorsque le protocole le
nécessite pour analyser, reproduire ou vérifier les résultats. Les questions
peuvent appartenir à un jeu de questions versionné et les réponses figurer
dans le registre de recherche.

Cette possibilité concerne uniquement les échanges produits pour ces
expériences. Elle n’autorise pas à réutiliser les échanges d’utilisateurs, de
clients, de pilotes ou d’autres tiers. Utiliser l’API ou un assistant public
ne fait pas de vous un participant à ces campagnes. La publication des
résultats d’une campagne interne fait l’objet d’une décision distincte.

#### Conservation

- Le connecteur MCP transmet les éléments nécessaires à l’analyse. Une copie
peut également être conservée dans l’outil d’origine, selon sa configuration.
- Journaux web. Les fichiers d’accès et leur rotation sont à distinguer du
contenu des mesures. Aucune durée commune à tous les journaux n’a été
vérifiée.
- Des copies de sauvegarde de la base peuvent subsister au-delà de 14 jours.
Leur durée de conservation dépend de l’emplacement, des versions et de la
rotation des copies.
- Nous ne supprimons pas automatiquement toutes les mesures et tous les
extraits à une échéance fixe. Leur conservation dépend du besoin de retracer
une opération, de vérifier une preuve ou de reproduire une expérience, ainsi
que du protocole ou de la convention applicable.
- Journaux du système et des conteneurs. Les contrôles disponibles ne
permettent pas d’établir une durée de conservation commune.

Notre équipe doit intervenir pour fermer un compte. Le délai qui permet de
revenir sur votre demande ne fixe pas de date d’effacement de l’ensemble de
vos données.

Après la fermeture, des mesures, extraits, preuves, traces d’audit, pièces
comptables éventuelles et copies de sauvegarde peuvent subsister. La
fermeture ne garantit pas la récupération future d’un rapport. Conservez
votre exemplaire des preuves exportées.

#### Finalités et bases juridiques

- **Mesure du contenu soumis.** Pour mesurer le comportement du système
observé, l’association s’appuie sur son intérêt légitime à évaluer
scientifiquement son instrument et, lorsqu’une convention de participation
est signée, sur l’exécution de cette convention.
- **Conservation des mesures, de leur provenance et des extraits.**
L’association s’appuie sur ce même intérêt légitime pour retracer les mesures
et en vérifier la reproductibilité scientifique.
- **Journaux techniques.** L’association s’appuie sur son intérêt légitime à
sécuriser le service, diagnostiquer les incidents et assurer la continuité du
service.
- **Accès des participants à un pilote.** L’association gère les
autorisations et suit la participation pour exécuter la convention de
participation.

Vous pouvez vous opposer à un traitement fondé sur l’intérêt légitime. Nous
examinons alors votre demande au regard des motifs invoqués. Les bases
juridiques indiquées ici restent en cours de consolidation.

#### Rôles au sens du RGPD

**La qualification des rôles dépend du traitement considéré et des
responsabilités effectives**, non d’une mention générale.

- Pour les traitements de ce site décrits plus haut, Neomundi Recherche
détermine les finalités et les moyens.
- Pour le service de mesure, vous choisissez les contenus et la finalité de
votre demande. L’association détermine comment effectuer la mesure, quels
évaluateurs utiliser et quelles données conserver.

Pour chaque pilote, la convention précise les rôles respectifs des parties.
La qualification des rôles pour les autres traitements du service de mesure
reste à préciser.

#### Traitement hors Union européenne

Infomaniak Network SA héberge l’API de mesure en Suisse, hors de l’Union
européenne. Selon votre demande, le traitement peut aussi faire intervenir le
service d’inférence d’Infomaniak, Cohere pour l’analyse de documents ou le
fournisseur du modèle choisi pour la génération.

#### Exercer vos droits sur le service de mesure

Les droits décrits dans cette politique s’appliquent également au service de
mesure. Pour faciliter l’examen de votre demande, tenez compte des points
suivants.

- la demande peut concerner votre compte, les mesures et les traces
conservées par les services utilisés.
- si vous les connaissez, indiquez les dates et les identifiants des requêtes
concernées, sans transmettre de clé d’accès.
- une intervention sur la base active ne modifie pas simultanément les copies
de sauvegarde existantes.

Les demandes passent par le [formulaire de
contact](https://neomundi.org/contact). Vous pouvez également introduire une
réclamation auprès de la Commission nationale de l’informatique et des
libertés (CNIL).

#### Ce que nous ne pouvons pas affirmer

- que tous les textes sont traités exclusivement sur nos serveurs,
- qu’aucun texte ne subsiste dans les résultats, les preuves ou les
sauvegardes,
- que toutes les données restent dans l’Union européenne,
- que toutes les données sont supprimées après un même délai,
- que nous pouvons garantir l’effacement des données détenues par chaque
prestataire,
- que le service bénéficie d’une certification ou d’une attestation de
conformité délivrée par un tiers.

#### Points en cours de consolidation

- les durées par finalité, le sort des extraits, des preuves et des
sauvegardes, ainsi que la vérification de leur application.
- la rotation des journaux de conteneurs et du journal système ;
- ce que le service d’inférence tiers conserve du contenu reçu ;
- la qualification définitive des rôles, traitement par traitement.

Cette section énonce ce qui est vérifié et nomme ce qui ne l’est pas. Elle
sera mise à jour à mesure que ces points sont arrêtés.

### Modifications

La présente politique peut être mise à jour à tout moment.

La version la plus récente est toujours disponible sur cette page.

Dernière mise à jour le 25 décembre 2026
