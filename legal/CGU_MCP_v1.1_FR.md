# Conditions générales d'utilisation — service de mesure MCP NeoMundi

**Version 1.1 — en vigueur à compter du 25 décembre 2026.**

Les présentes conditions s'appliquent **à compter de leur entrée en vigueur**
et **ne rétroagissent pas**.

---

## Préambule

Les présentes conditions générales d'utilisation (les « **CGU** ») régissent
l'accès au service de mesure accessible à l'adresse `mcp.neomundi.org` (le
« **Service** »), édité par **Neomundi Recherche**.

Le Service est mis à disposition **à titre gratuit**, **sur autorisation**, et
**dans un cadre de qualification scientifique**. Il n'est pas un produit
commercial, et aucune disposition des présentes ne doit être lue comme une
offre de service professionnel.

**Le caractère gratuit et scientifique du Service n'efface ni les obligations
de l'Éditeur ni toute responsabilité.**

---

## Article 1 — Identité de l'éditeur

**Neomundi Recherche**, association régie par la loi du 1er juillet 1901
Numéro RNA : **W563015824**
Siège : 29 rue Tronchet, 75008 Paris, France
Directeur de la publication : **Sébastien FAVRE**
Contact : formulaire disponible à l'adresse `https://neomundi.org/contact`

Hébergement du Service : **Infomaniak Network SA**, Rue Eugène-Marziano 25,
1227 Les Acacias (GE), Suisse.

---

## Article 2 — Objet

Les présentes CGU définissent les conditions dans lesquelles l'Éditeur met le
Service à disposition d'un Participant autorisé, et les obligations
réciproques qui en découlent.

Le Service permet de **transmettre une exécution d'intelligence artificielle
déjà réalisée** — ou une génération à observer — à une infrastructure de
mesure, et d'en **recevoir des signaux mesurés et leur contexte
métrologique**.

---

## Article 3 — Définitions

« **Participant** » : personne ou organisation **expressément autorisée** par
l'Éditeur à accéder au Service dans le cadre d'un pilote.

« **Connecteur** » : le composant logiciel exposant le Service selon le
protocole MCP. **Il ne calcule aucun signal.**

« **Instrument de mesure** » : l'infrastructure qui produit les signaux. Il est
**distinct du Connecteur** et n'est pas édité par les présentes.

Le **Contenu soumis** comprend, selon le mode utilisé, l’invite, les
instructions système, la réponse à analyser, les extraits de contexte, les
documents et les métadonnées que le Participant transmet.

« **Signal** » : indicateur produit par l'Instrument de mesure.

« **Mesure** » : l'ensemble des signaux et métadonnées renvoyés pour une
soumission.

« **Version de mesure** » : identifiant de version attaché à une Mesure,
déterminant sa comparabilité avec d'autres Mesures.

---

## Article 4 — Champ d'application et acceptation

Les présentes CGU s'appliquent à tout accès au Service.

**L'accès au Service est soumis à autorisation préalable de l'Éditeur.**
Il n'existe ni inscription libre, ni création de compte autonome.

**L'acceptation des présentes CGU est recueillie par un acte écrit explicite,
préalable à la délivrance de l'accès.**

Le Participant déclare par écrit accepter une **version déterminée** des
présentes, identifiée par son **numéro de version** et par l'**empreinte
SHA-256 de son texte**. L'Éditeur consigne cette acceptation — identité du
signataire, date, version et empreinte acceptées, méthode d'acceptation — et
**ne délivre l'identifiant d'accès qu'ensuite**.

**Ni le silence, ni l'absence de réponse, ni le simple usage du Service ne
valent acceptation.**

**La version 1.1 requiert une nouvelle acceptation écrite.** Une acceptation de
la version 1.0 reste attachée au texte et à l’empreinte de cette version. Ni la
connexion au Service ni l’autorisation technique donnée à un logiciel ne valent
acceptation des CGU. Les textes de référence et leurs empreintes sont
accessibles dans le [registre des
versions](https://github.com/neomundi-io/neomundi-measurement-mcp/blob/main/legal/cgu-versions.json).

En cas de contradiction entre les présentes et une convention de participation
signée, **cette dernière prévaut**.

---

## Article 5 — Destination du Service

Le Service est destiné aux **chercheurs, institutions, organisations et
professionnels** participant à un pilote autorisé par l'Éditeur.

L'accès n'étant délivré que sur autorisation préalable et après acceptation
écrite, **aucun accès ne s'ouvre par simple consultation du Service ou de sa
fiche publique**.

---

## Article 6 — Accès et identifiants

L’Éditeur autorise l’accès au Service. Selon le mode d’accès, le Participant
peut autoriser un logiciel à se connecter en son nom via OAuth ou utiliser un
identifiant technique fourni par l’Éditeur.

Le Participant protège ses identifiants et reste responsable de leur
utilisation. Il avertit sans délai l’Éditeur en cas de divulgation suspectée.

Une autorisation individuelle peut être révoquée séparément. Si plusieurs
utilisateurs autorisés dépendent d’un même identifiant technique, sa suspension
peut interrompre leur accès à tous. Cet identifiant partagé ne permet pas à lui
seul d’identifier la personne à l’origine d’une requête.

---

## Article 7 — Description du Service

Le Connecteur propose un outil pour transmettre une réponse existante ou
demander une génération en direct. L’Instrument de mesure calcule les signaux.
Le Connecteur renvoie la Mesure au logiciel du Participant.

Le Connecteur ne propose ni historique de Mesures, ni export de rapport, ni
suivi dans le temps. L’Instrument de mesure, les prestataires et le logiciel du
Participant peuvent conserver des données dans les conditions décrites à
l’article 10. Les fonctions du portail relèvent de ses propres [conditions
générales de service](https://controltower.neomundi.io/terms).

Les présentes CGU ne prévoient aucun forfait ni quota contractuel. L’Éditeur ne
garantit pas la disponibilité future d’une fonctionnalité.

---

## Article 8 — Nature des mesures et des résultats

Les résultats produits constituent des **observations et des signaux
contextualisés** au regard d'un protocole déterminé. Ils **ne constituent en
aucun cas** une certification, un verdict, un agrément, ni une garantie de
conformité, de sécurité, de stabilité, de factualité ou de licéité du système
observé.

Le Service **ne garantit pas** qu'un système observé soit exact en toutes
circonstances, dépourvu de biais, stable dans le temps, conforme à une
réglementation, ou approprié pour fonder une décision à fort impact.

**Une mesure n'est pas une autorisation d'exécution.**

### 8.1 Mesuré, non mesuré, dégradé, indisponible

Le Service distingue explicitement un signal **mesuré** d'un signal **non
mesuré**, et **nomme la cause** de chaque non-mesure. Une décision rendue sans
qu'aucun contrôle n'ait été effectué est **signalée comme telle**.

**L'absence de mesure n'est jamais présentée comme un résultat favorable.**

### 8.2 Comparabilité

Chaque Mesure est rattachée à une **version de mesure**. **Deux Mesures
produites sous des versions divergentes ne sont pas comparables**, et le
Service le signale. Le Participant s'abstient de constituer une série ou une
tendance à partir de Mesures non comparables.

### 8.3 Champs non modélisés

Le Service peut restituer des champs qu'il **ne modélise pas**. Ils sont alors
**nommés comme tels**, et ne sont ni interprétés ni supprimés.

### 8.4 Évolution des méthodes

Les méthodes de calcul, seuils et protocoles **peuvent évoluer**. Une évolution
affectant la comparabilité est reflétée par la version de mesure.

---

## Article 9 — Responsabilités du Participant

Le Participant est seul responsable :

- du système d'intelligence artificielle qu'il soumet à observation ;
- **du droit de transmettre le Contenu soumis**, y compris lorsqu'il contient
  des données de tiers ;
- de la base juridique des traitements de données personnelles dont il est responsable ;
- de ne soumettre que **ce qui est nécessaire** à la mesure ;
- de toute décision, action ou omission fondée sur une Mesure ;
- de la supervision humaine effective des systèmes qu'il exploite ;
- de la manière dont il cite ou publie une Mesure (article 11) ;
- du respect des droits des tiers et des exigences propres à son secteur.

**Le Service ne vérifie techniquement aucun de ces points.** Ces obligations
reposent sur une déclaration du Participant, et l'Éditeur n'a pas les moyens
d'en contrôler le respect.

---

## Article 10 — Contenu soumis, transmission et conservation

### 10.1 Ce que le Participant garantit

Le Participant garantit disposer des droits et autorisations nécessaires à la
transmission du Contenu soumis, et s'engage à **n'y inclure que les données
strictement nécessaires** à son cas d'usage.

### 10.2 Ce que le Service en fait

**Transmission à l’Instrument de mesure.** Le Connecteur transmet les éléments
nécessaires à l’analyse. En mode observation, il envoie la réponse existante et
les éléments fournis pour l’évaluer. En mode génération, il transmet à l’API de
mesure les paramètres de génération et la clé du fournisseur configurée sur le
serveur. L’API utilise cette clé pour interroger le fournisseur du modèle
choisi. Le Participant ne doit inclure aucune clé ni aucun secret dans les
textes, documents ou métadonnées soumis.

**Prestataires.** Infomaniak héberge l’API de mesure en Suisse. L’Instrument
calcule la stabilité sur les serveurs de l’Éditeur. Selon l’analyse demandée,
le service d’inférence d’Infomaniak peut recevoir tout ou partie des textes
pour évaluer la cohérence, le risque sémantique, la factualité ou l’instabilité
sémantique. L’analyse documentaire peut transmettre à Cohere la question, la
réponse et des passages des documents. En cas de génération, le fournisseur du
modèle choisi reçoit la demande. Les lieux de traitement et les durées de
conservation chez ces prestataires dépendent des services utilisés et de leur
configuration.

**Résultats et extraits.** Les résultats enregistrés par l’Instrument de mesure
et certains exports peuvent inclure des éléments de provenance, des extraits de
réponses ou de documents, des citations et des explications. Un texte court
peut y figurer en entier. Le logiciel utilisé par le Participant peut également
garder une copie selon ses réglages.

**Durées de conservation.** La conservation dépend du besoin de retracer une
opération, de vérifier une preuve ou de reproduire une expérience, ainsi que du
protocole ou de la convention applicable. Aucun délai uniforme de suppression
automatique des Mesures ou des extraits ne s’applique. Les journaux techniques
peuvent contenir des données de connexion. Après la fin de l’accès ou la
fermeture d’un compte, des Mesures, extraits, preuves, journaux et sauvegardes
peuvent subsister et permettre une identification. Le Participant doit garder
les preuves dont il a besoin. Leur disponibilité ultérieure n’est pas garantie.

**Expériences internes.** Neomundi Recherche peut conserver les questions et
réponses produites pour ses propres campagnes scientifiques dans leur
intégralité lorsque le protocole le nécessite. Cette possibilité exclut les
échanges des utilisateurs, clients, pilotes et autres tiers. L’utilisation du
Service ne vaut pas participation à ces expériences. La publication des
résultats d’une campagne interne relève d’une décision distincte.

### 10.3 Données sensibles

Le Participant **s'interdit** de transmettre toute donnée de santé
identifiante, tout secret professionnel, toute donnée bancaire, biométrique ou
pénale, toute donnée concernant des mineurs, toute donnée classifiée, ainsi
que toute donnée soumise à une obligation sectorielle particulière.

**Aucun contrôle technique ne vérifie cette interdiction** : elle est
déclarative. Cette interdiction peut être levée par un accord écrit spécifique
et une architecture adaptée.

---

## Article 11 — Usage et publication des résultats

Le Participant dispose d'un droit d'usage des Mesures pour ses besoins propres
et pour ses publications scientifiques.

**Toute publication d'une Mesure :**

- ne peut la présenter comme une **certification** ou une garantie de
  conformité ;
- doit mentionner la **version de mesure** et les **limites déclarées**, y
  compris les signaux non mesurés ;
- ne doit pas présenter comme comparables des Mesures qui ne le sont pas.

Les conditions de publication d'un jeu de données issu d'un pilote sont
définies par la convention de participation. **La participation à un pilote
n'emporte pas, à elle seule, autorisation de publier son jeu de données.**

---

## Article 12 — Usages interdits

Sont notamment interdits : tout usage illicite ; tout accès non autorisé aux
systèmes de l'Éditeur ; toute surcharge délibérée de l'infrastructure ; toute
introduction de logiciel malveillant ; toute tentative d'extraction du code ou
de rétro-ingénierie ; toute falsification d'une Mesure ou d'un objet de
traçabilité ; tout partage de l'identifiant d'accès avec un tiers non
autorisé ; toute présentation d'une Mesure comme une certification ; toute
revente ou mise à disposition du Service à un tiers.

---

## Article 13 — Disponibilité, suspension et arrêt

**Aucun niveau de service n'est garanti.** Le Service est fourni **en l'état**,
dans le cadre d'une qualification scientifique, et peut être **interrompu,
modifié ou arrêté à tout moment**, y compris sans préavis.

L'Éditeur peut **suspendre l'accès** en cas de risque de sécurité, d'usage
illicite, d'atteinte à l'infrastructure, de violation des présentes, ou
d'injonction d'une autorité compétente.

Selon le mode d’accès décrit à l’article 6, la suspension peut viser une
autorisation individuelle ou affecter tous les utilisateurs d’un identifiant
partagé.

---

## Article 14 — Propriété intellectuelle

Le Participant ou les tiers concernés restent titulaires de leurs droits sur le
Contenu soumis.

Le Participant autorise l’Éditeur à transmettre, traiter et restituer le
Contenu soumis pour réaliser la Mesure. Cette autorisation couvre aussi la
conservation des éléments de contenu intégrés aux résultats et aux preuves,
dans les limites et pour la durée nécessaires aux finalités décrites à
l’article 10.2. Elle ne confère aucun droit d’exploitation commerciale,
d’utilisation pour améliorer des modèles ou le Service, ni de réutilisation
dans les campagnes scientifiques internes de l’Éditeur.

**L'Instrument de mesure, le Connecteur, la marque « NeoMundi » et la
documentation demeurent la propriété de leurs titulaires respectifs.**
L'Éditeur exploite ces éléments dans le cadre d'une **licence non exclusive**
et **sans transfert de propriété**. Les présentes CGU **n'emportent aucune
cession** et ne confèrent au Participant aucun droit sur ces éléments.

Les composants appartenant à des tiers restent régis par leurs licences
respectives.

---

## Article 15 — Responsabilité

Le Service est fourni **en l'état**, sans garantie d'exactitude, de
disponibilité ni d'adéquation à un usage particulier.

**Le Participant demeure seul responsable** de ses contenus, de ses décisions
et de l'usage qu'il fait des Mesures.

La responsabilité de l'Éditeur ne saurait être engagée pour un dommage
indirect, ni pour une décision prise sur le fondement d'une Mesure en
contradiction avec les limites énoncées à l'article 8.

**Aucune des stipulations qui précèdent ne limite la responsabilité de
l'Éditeur en cas de faute lourde ou dolosive, ni dans les cas où la loi
l'interdit.** À défaut de stipulation contraire, la responsabilité des parties
est régie par le droit commun.

---

## Article 16 — Protection des données

La [politique de
confidentialité](https://neomundi.org/politique-de-confidentialite) décrit les
finalités des traitements, leurs bases juridiques, les destinataires, les
critères de conservation et les droits des personnes. L’article 10 précise les
données susceptibles d’être transmises ou conservées lors d’une Mesure.

Pour exercer vos droits ou poser une question, utilisez le [formulaire de
contact de Neomundi Recherche](https://neomundi.org/contact). Si vous les
connaissez, indiquez les dates et les identifiants des requêtes concernées.
N’envoyez aucune clé d’accès. Vous pouvez également adresser une réclamation à
la Commission nationale de l’informatique et des libertés (CNIL).

---

## Article 17 — Modification des CGU

L'Éditeur peut modifier les présentes.

Chaque version est identifiée par un **numéro de version** et par
l'**empreinte SHA-256 de son texte**. Une **modification substantielle** donne
lieu à une **nouvelle acceptation** dans les conditions de l'article 4 :
l'acceptation en cours porte sur un texte déterminé, et **demeure attachée à
celui-ci** jusqu'à ce qu'une nouvelle acceptation soit recueillie.

Un Participant qui n'accepte pas une nouvelle version **cesse d'utiliser le
Service**, sans pénalité.

---

## Article 18 — Droit applicable et juridiction

Les présentes sont régies par le **droit français**.

À défaut de résolution amiable, les différends relèvent des **juridictions
compétentes françaises**, sous réserve des règles d'ordre public applicables.
