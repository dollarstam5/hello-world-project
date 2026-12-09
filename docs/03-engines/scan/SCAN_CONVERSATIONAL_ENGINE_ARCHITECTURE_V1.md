# Scan — architecture du moteur conversationnel et de recherche V1

**Statut :** proposition d'architecture documentée, à valider avant implémentation.  
**Nature :** cible technique, non preuve de capacités runtime.  
**Périmètre :** compréhension du langage naturel, clarification adaptative, planification de recherche, orchestration des sources, évaluation et intégration facultative d'un fournisseur IA.  
**Principe directeur :** le backend demeure l'autorité sur les règles, les permissions, les filtres, la sécurité et l'exécution. Un modèle IA ne reçoit jamais le pouvoir d'exécuter directement une recherche ou de modifier les politiques.

---

## 1. Objectif et expérience visée

Scan doit permettre à l'utilisateur de formuler son besoin en langage courant, à l'écrit ou par dictée lorsque cette capacité est prise en charge. Le moteur identifie l'objectif, extrait les informations explicites, repère les ambiguïtés réellement bloquantes, pose une question concise si nécessaire, puis construit une recherche contrôlée.

Exemples d'entrées :
- « Je cherche un emploi. »
- « J'ai besoin d'un mécanicien demain près de Bonamoussadi. »
- « Je veux donner des cours le week-end. »
- « Quelqu'un peut m'aider à déplacer mes meubles ? »

Le système doit distinguer les informations dites par l'utilisateur, les hypothèses, les valeurs par défaut et les inconnues. Il ne doit pas inventer le métier, le lieu, le budget, la disponibilité ou la durée.

La recherche de base reste utilisable sans fournisseur IA, sans abonnement à un modèle et sans infrastructure vectorielle.

## 2. Architecture logique

```text
UI Scan / saisie / dictée facultative
        |
        v
Scan Conversation Engine (logique pure)
  |-- interprétation initiale
  |-- extraction / normalisation des slots
  |-- résolution d'ambiguïtés
  |-- politique de clarification
  |-- état de conversation
        |
        v
Search Plan validé par le serveur
        |
        v
Scan Search Orchestrator
  |-- validation des permissions et limites
  |-- résolution du point de recherche
  |-- adaptateurs de sources activés
  |-- quotas, timeout, pagination
        |
        v
Normalisation des candidats
        |
        v
Candidate Assessment / ranking
        |
        v
Outcome : résultats, état partiel, indisponibilité,
          ou question / action nécessaire
        |
        v
UI : résultats et explications fondées sur preuves
```

L'IA est une capacité transversale optionnelle utilisée dans l'interprétation et, si utile, la formulation de questions. Elle n'est pas un passage obligatoire du flux.

## 3. Séparation des responsabilités

| Couche | Responsabilité | Interdictions |
|---|---|---|
| UI / hooks | Afficher les étapes, recueillir réponses et consentements, soumettre l'état | Ne pas contenir les politiques métier ou appeler directement un modèle |
| Conversation Engine | Construire et faire évoluer l'état de conversation | Ne pas exécuter SQL, géolocaliser ou inventer des slots |
| Policy Registry | Définir slots requis/facultatifs et ordre de clarification par intention | Ne pas masquer une règle stricte ou assouplir un filtre |
| AI Provider Adapter | Proposer une interprétation structurée et éventuellement un libellé naturel | Ne pas être source d'autorité, accéder aux secrets ou déclencher des actions |
| Search Planner | Transformer l'état confirmé en plan borné | Ne pas convertir une préférence en exigence stricte sans confirmation |
| Orchestrator | Valider et exécuter auprès des sources explicitement disponibles | Ne pas annoncer une source non interrogée |
| Source Adapter | Traduire le plan en requête et normaliser les retours | Ne pas exposer données privées ou coordonnées précises |
| Assessment | Qualifier sur preuves, classer et expliquer | Ne pas certifier une correspondance sans preuve suffisante |

## 4. Contrats conceptuels

Les contrats ci-dessous sont des propositions de conception. Les noms et types définitifs devront être alignés sur les types existants du package `@eco/core-contracts` avant développement.

### 4.1 Provenance d'un slot

Chaque valeur extraite doit porter son origine :

- `explicit` : dite clairement par l'utilisateur ;
- `inferred` : interprétation probable, à confirmer lorsqu'elle affecte la recherche ;
- `default` : valeur par défaut de politique, annoncée et modifiable ;
- `unknown` : non déterminée.

Un slot contient au minimum `value`, `source`, `confidence` et `confirmedByUser`. La confiance numérique n'est pas une probabilité calibrée tant qu'elle n'a pas été évaluée sur un jeu de données ; éviter de la présenter à l'utilisateur.

### 4.2 Conversation

La conversation conserve :
- le texte original et sa version normalisée ;
- l'intention détectée ;
- les slots et leur provenance ;
- les ambiguïtés ;
- les champs requis encore absents ;
- la question actuellement posée ;
- le statut : clarification, prêt, recherche, terminé ou erreur récupérable.

La conversation ne doit pas conserver de coordonnées GPS exactes dans l'historique de recherche. La localisation nécessaire à l'exécution est transmise temporairement au serveur et suit la politique de minimisation existante.

### 4.3 Question de clarification

Une question contient :
- un identifiant de slot ;
- une raison courte ;
- un libellé ;
- des choix structurés facultatifs ;
- la possibilité de répondre librement ;
- un indicateur requis/facultatif ;
- une règle de validation.

Le moteur choisit une seule question à la fois. Les questions facultatives ne bloquent pas une recherche déjà exploitable, conformément aux principes fondamentaux Vitalis.

### 4.4 Search Plan

Le plan structuré comprend :
- intention métier ;
- requête sémantique conservant le besoin original ;
- filtres stricts confirmés ;
- préférences souples ;
- contexte temporel ;
- point de référence géographique et mode de localisation ;
- rayon autorisé ;
- identifiants des sources activées ;
- limites de résultats et pagination.

Le plan est une proposition interne contrôlée par le serveur. Le client ne peut pas imposer des sources, dépasser les plafonds ou s'auto-attribuer un filtre validé.

### 4.5 Search Outcome

La réponse distingue explicitement :
- recherche complète ;
- recherche partielle (budget, pagination ou source manquante) ;
- source indisponible ;
- clarification nécessaire ;
- erreur récupérable.

Elle expose les sources effectivement interrogées, le nombre de candidats examinés, les filtres appliqués et les critères non vérifiables. Un résultat vide ne signifie « aucun résultat dans l'univers » que si les sources et le périmètre ont réellement été exhaustivement examinés.

## 5. Politique de clarification par intention

Le Policy Registry définit, pour chaque intention, les slots requis pour rendre la recherche exploitable, les slots facultatifs et l'ordre de questions. Il ne faut pas poser un questionnaire universel.

| Intention | Clarifications prioritaires possibles | Facultatif selon le contexte |
|---|---|---|
| Emploi / mission | nature du travail ; zone si aucun point de recherche disponible | type de contrat, date, durée, rémunération |
| Réparation | objet et problème ; zone / point de recherche | urgence, budget, disponibilité |
| Transport | origine et destination ; date si nécessaire | passagers, bagages |
| Achat | produit ou besoin suffisamment précis | budget, état neuf/occasion |
| Cours / apprentissage | matière et niveau si ambigus | fréquence, horaires, format |
| Aide ponctuelle | tâche et zone de recherche | durée, quantité, échéance |
| Lieu / activité | type de lieu ou activité si demande trop large | période, budget, accessibilité |

Règles :
1. Demander seulement ce qui change substantiellement la recherche ou est nécessaire pour l'exécuter.
2. Préserver une exploration générale quand la demande est exploitable.
3. Distinguer strictement filtres requis et préférences.
4. Ne pas inférer un lieu depuis la géolocalisation sans permission et choix explicite du mode « autour de moi ».
5. Présenter toute valeur par défaut importante et permettre sa modification.
6. Si plusieurs intentions plausibles changent radicalement les résultats, proposer des options courtes plutôt que choisir arbitrairement.

## 6. Adaptateur IA, indépendant du fournisseur

Contrat interne recommandé :

```ts
interface ScanAIProvider {
  interpret(input: {
    text: string;
    conversation?: ScanConversation;
  }): Promise<ScanAIInterpretation>;
  formulateQuestion?(input: {
    conversation: ScanConversation;
    slot: string;
  }): Promise<string>;
}
```

Implémentations possibles :
- interpréteur déterministe local, disponible par défaut ;
- API commerciale ;
- modèle open-source hébergé ;
- modèle auto-hébergé compatible avec une interface d'inférence commune.

L'application dépend de l'interface, jamais du SDK d'un fournisseur dans les composants métier. Les secrets et appels réseau restent dans le serveur.

### Validation des sorties IA

Toute sortie modèle :
1. est limitée en taille et durée ;
2. est validée par schéma strict ;
3. ne peut renseigner que des champs autorisés ;
4. est normalisée et vérifiée par les politiques métier ;
5. est rejetée ou remplacée par l'interpréteur déterministe si invalide ;
6. ne peut pas déclencher un outil, une mutation, un SQL ou une notification ;
7. n'est jamais considérée comme preuve d'une disponibilité, d'une identité ou d'un critère d'annonce.

L'IA peut améliorer la compréhension et la formulation, mais le backend valide la sémantique opérationnelle et les paramètres effectifs.

## 7. Stratégie de recherche et retrieval

### Étape A — retrieval de base
- recherche textuelle existante sur les sources réellement connectées ;
- catégories et synonymes contrôlés ;
- filtres géographiques et temporels appliqués côté serveur ;
- plafonds et pagination explicites.

### Étape B — PostgreSQL full-text
Introduire une recherche linguistique adaptée au français et aux données réelles, avec index et migration réversible. Évaluer stemming, synonymes et classement sur corpus d'annonces. Ne pas remplacer le filtrage de visibilité ou de rayon par le ranking textuel.

### Étape C — recherche sémantique
Embeddings ou retrieval vectoriel uniquement si un benchmark montre un gain réel sur les formulations paraphrasées. Définir coût, confidentialité, réindexation, suppression, version des embeddings et fallback. Le vectoriel complète les filtres autoritaires ; il ne les contourne jamais.

### Fusion
Dédupliquer par identifiant source, conserver la provenance, puis évaluer chaque candidat sur les critères disponibles. Les critères stricts restent éliminatoires uniquement lorsqu'ils sont réellement vérifiables ; les inconnus doivent être signalés, pas transformés en refus ni en confirmation artificielle.

## 8. Sources et adaptateurs

Chaque source est encapsulée dans un adapter documentant :
- propriétaire et autorité des données ;
- types et champs retournés ;
- filtres pris en charge ;
- visibilité et permissions ;
- portée géographique et temporelle ;
- pagination, limite, timeout et quotas ;
- erreurs et disponibilité ;
- coûts et métriques ;
- tests de contrat.

Le premier adapter est la source Flash publique déjà utilisée par Scan. Les services, produits, événements et autres familles ne sont activés que lorsqu'un contrat runtime, des permissions et une preuve de disponibilité existent. La liste de sources dans un plan n'autorise pas à prétendre qu'elles ont été consultées.

## 9. Sécurité, confidentialité et coûts

- Validation Zod serveur de tous les paramètres et enums.
- Limites serveur sur rayon, page size, texte, nombre de sources et durée d'exécution.
- Permissions/RLS et périmètre de publication de l'auteur appliqués indépendamment du ranking.
- Aucun accès IA aux coordonnées exactes, profil complet, secrets ou champs non nécessaires.
- Texte libre potentiellement sensible : minimisation des logs, rétention limitée et analyse de la politique d'envoi vers fournisseur externe.
- Consentement/notice claire avant transmission de texte à un service tiers selon les exigences produit et juridiques.
- Rate limiting, quotas, timeout, circuit breaker, fallback déterministe.
- Métriques sans texte personnel : latence, coût par scan, erreurs de parsing, taux de clarification, sources interrogées.
- Pas d'appel IA systématique à chaque rafraîchissement Realtime ; re-interprétation seulement si l'entrée ou la conversation change.

## 10. État runtime actuel et écarts

Inspection de la branche `feat/scan-vision-page-navigation` :

| Élément | Observé dans le code | Écart avec l'architecture cible |
|---|---|---|
| Interpréteur | `packages/core-logic/src/scan-interpreter.ts`, règles déterministes et extraction limitée | Pas de slots conversationnels avec provenance |
| Contrats | `ScanQuery`, `ScanResult`, evidence/assessment et pagination future partielle dans core-contracts | Conversation, question et Search Plan non définis comme contrats opérationnels |
| Flow UI | `useScanFlow.ts`, étapes besoin/confirmation/critères/final | Pas de policy registry ni question adaptative générée par slots |
| Hook de recherche | `useScan.ts`, interprète le texte après réception des candidats et les qualifie | Interprétation structurée ne pilote pas encore la requête RPC |
| API | Zod valide texte, catégorie, coordonnées, rayon, limite | Pas de Search Plan structuré ni résultat avec complétude et sources |
| Backend | `scan.server.ts` délègue à la découverte Flash publique | Orchestration multi-adapter non démontrée |
| SQL | RPC de proximité Flash, texte ILIKE et limites géographiques | Le texte libre complet peut manquer des paraphrases |
| IA | Aucun fournisseur IA intégré dans le flux Scan examiné | Adaptateur optionnel à ajouter après contrat et validation |

Les éléments ci-dessus sont une inspection de code à un instant donné, non une certification par test de bout en bout.

## 11. Architecture cible des fichiers Scan

Cette arborescence répartit explicitement les contrats, la logique pure, les services serveur, les hooks UI et les migrations SQL. Elle constitue la structure cible à mettre en place progressivement, pas l'inventaire garanti des fichiers déjà présents dans le runtime.

```text
packages/
  core-contracts/src/
    scan.ts
    scan-conversation.ts
    scan-search-plan.ts

  core-logic/src/
    scan-interpreter.ts
    scan-slot-extractor.ts
    scan-conversation-engine.ts
    scan-policy-registry.ts
    scan-search-planner.ts
    scan-assessment.ts

src/domains/scan/
  api/
    scan.functions.ts
    scan.server.ts

  services/
    scan-ai-provider.server.ts
    scan-ai-provider-factory.server.ts
    scan-search-orchestrator.server.ts
    scan-response-composer.server.ts

  hooks/
    useScanConversation.ts
    useScan.ts
    useScanFlow.ts

  ui/
    ScanClarification.tsx
    ScanConversationSummary.tsx
    ScanSearchResults.tsx

supabase/migrations/
  <migration>_scan_search_improvements.sql
```

### Responsabilités par groupe

- **`core-contracts/src`** — types partagés et indépendants du runtime : modèle Scan existant, état et messages de conversation, provenance des slots, questions, Search Plan et Search Outcome.
- **`core-logic/src`** — logique pure et déterministe : interprétation, extraction des slots, transitions conversationnelles, politiques de clarification, construction du plan et évaluation/classement des candidats. Aucun accès React, Supabase, réseau ou SDK fournisseur.
- **`domains/scan/api`** — frontière d'entrée : validation des entrées et délégation sécurisée au serveur.
- **`domains/scan/services`** — orchestration côté serveur : adaptateur IA facultatif et sa factory, exécution des sources autorisées, composition d'une réponse fondée sur les résultats réellement obtenus. Les secrets et appels externes restent ici.
- **`domains/scan/hooks`** — coordination du cycle UI et exposition des états/actions aux composants; pas de règles métier dupliquées.
- **`domains/scan/ui`** — composants de clarification, récapitulatif corrigeable et présentation des résultats/états partiels.
- **`supabase/migrations`** — évolutions SQL nécessaires au Search Plan et au retrieval, avec validation des paramètres, respect des permissions/RLS et migration réversible lorsque possible.

### Règles d'organisation et de migration

1. Conserver `scan.ts` dans les contrats comme contrat Scan partagé; le nouveau `scan-assessment.ts` dans core-logic porte les règles pures d'évaluation. Éviter de déplacer ou dupliquer les types et fonctions existants sans migration explicite.
2. Le fichier actuel `packages/core-logic/src/scan.ts` contient déjà des fonctions d'assessment/ranking. Lors de l'introduction de `scan-assessment.ts`, déplacer ou réexporter ces responsabilités de façon contrôlée, préserver les imports existants et supprimer les doublons seulement après migration des consommateurs.
3. `scan-ai-provider.server.ts` et `scan-ai-provider-factory.server.ts` restent facultatifs : le moteur déterministe doit fonctionner sans provider configuré.
4. L'orchestrateur n'invente pas de sources. Il appelle uniquement les adapters effectivement implémentés, autorisés et disponibles; les détails d'adaptation d'une source peuvent être isolés dans des modules dédiés sans modifier les contrats publics.
5. `scan-response-composer.server.ts` formule les résultats à partir du Search Outcome structuré; il ne fabrique ni correspondances, ni disponibilité, ni preuve.
6. La migration SQL est créée seulement si les filtres ou capacités du Search Plan nécessitent une évolution du schéma ou des fonctions SQL. Elle ne doit pas servir à prétendre que des sources non intégrées sont disponibles.
7. Réutiliser les conventions et fichiers existants lorsque leur responsabilité correspond déjà à cette architecture; cette arborescence décrit les frontières souhaitées, pas une obligation de créer des doublons portant exactement ces noms.


## 12. Séquencement d'implémentation

### Phase 1 — contrats et moteur conversationnel sans IA
- définir slots, provenance, conversation, clarification et policy registry ;
- écrire les transitions pures et l'ordre des questions ;
- brancher progressivement l'UI au moteur, avec fallback sur le parcours existant ;
- conserver la recherche exécutable sans IA.

### Phase 2 — Search Plan et backend
- convertir les slots confirmés en Search Plan ;
- valider le plan côté serveur ;
- transmettre les critères effectivement supportés au retrieval ;
- retourner sources, filtres, complétude et raisons de limites ;
- ne pas présenter un filtre comme appliqué s'il n'est pas implémenté.

### Phase 3 — qualité retrieval
- corpus de formulations représentatives ;
- analyse des faux négatifs et faux positifs ;
- synonymes et PostgreSQL full-text ;
- comparaison contrôlée avec approche vectorielle, si nécessaire.

### Phase 4 — fournisseur IA facultatif
- sélectionner fournisseur/hosting sur critères qualité, confidentialité, coût, latence et disponibilité ;
- implémenter adapter sans coupler les contracts ;
- schema validation, timeout, fallback et limites ;
- mesurer bénéfice avant d'activer par défaut.

### Phase 5 — observabilité et release
- métriques anonymisées et dashboards ;
- tests de permission et source ;
- test mobile/réseau lent et GPS refusé ;
- validation coûts et seuils ;
- documenter exactement les capacités livrées et celles restant expérimentales.

## 13. Critères d'acceptation

- Le même besoin produit un état structuré cohérent sans dépendance réseau IA.
- Les valeurs explicitement dites ne sont pas écrasées par une hypothèse.
- Une information inférée est marquée comme telle et confirmée lorsqu'elle change les résultats.
- Le moteur pose au plus une question ciblée à la fois et n'interroge pas inutilement sur les champs facultatifs.
- L'utilisateur peut corriger les slots avant lancement.
- Le Search Plan est validé côté serveur et borné par les politiques.
- Les filtres stricts, permissions, portée de publication et rayon sont appliqués réellement.
- Les sources indisponibles et résultats partiels sont distincts d'un résultat vide complet.
- Les résultats et explications reposent sur les données des sources.
- Un provider IA invalide, lent ou absent entraîne un fallback contrôlé, pas une panne générale.
- Aucun secret, donnée privée ou coordonnée exacte n'est envoyé au modèle sans nécessité et politique explicite.
- Les coûts et latences par scan sont mesurables.
- La qualité est évaluée sur des requêtes françaises réelles, y compris formulations orales et variantes locales.

## 14. Décisions ouvertes avant implémentation

- Quelle famille de modèles et quel hébergement seront évalués, si un provider est activé ?
- Quelle politique de consentement et de rétention s'applique au texte envoyé à un fournisseur tiers ?
- Quelles intentions et quels slots sont prioritaires pour la première version ?
- Quelle métrique définit une amélioration acceptable du retrieval ?
- Quel seuil de latence et de coût autorise un appel IA ?
- Le full-text PostgreSQL suffit-il au premier palier ou le corpus justifie-t-il embeddings ?
- Quels champs de Search Outcome sont exposés à l'interface et lesquels restent internes ?

Ces décisions ne bloquent pas la Phase 1 déterministe ; elles bloquent seulement les choix de fournisseur et d'optimisation correspondants.

## 15. Références et dépendances

- [Référence produit, UX et technique Scan V1](./SCAN_ENGINE_REFERENCE_V1.md)
- [Décisions produit Scan V1](./SCAN_PRODUCT_DECISIONS_V1.md)
- [Principes fondamentaux Vitalis](../../00-foundation/vitalis-core-principles.md)
- [Documentation des moteurs](../README.md)

**Maintenance :** toute évolution doit distinguer proposition, décision validée, code présent et capacité vérifiée. Ne jamais transformer une cible architecturale en affirmation runtime sans preuve.


## 16. Relecture consolidée — parcours complet et règles de décision

Cette section consolide la relecture de l'architecture avec la référence Scan V1, les décisions produit Scan et les principes fondamentaux Vitalis. En cas de tension, les règles produit validées et les garde-fous fondamentaux priment sur une proposition technique.

### 16.1 Parcours utilisateur de bout en bout

1. **Entrée dans Scan** — Scan présente sa portée réelle et les sources disponibles. L'utilisateur reste à l'initiative.
2. **Expression du besoin** — texte libre ou dictée/transcription facultative prise en charge par l'environnement.
3. **Interprétation** — déterministe en socle : intention, éléments explicitement mentionnés, contexte, critères stricts potentiels, préférences et inconnues.
4. **Gestion de l'ambiguïté** — si plusieurs interprétations changent substantiellement la recherche, proposer des choix simples ou une question ciblée. Si une exploration générale est déjà utile, ne pas la bloquer pour des détails facultatifs.
5. **Correction / confirmation** — afficher un résumé compréhensible et permettre de corriger l'intention et les critères. Cette confirmation de compréhension fait partie du parcours Scan validé.
6. **Critères et localisation** — exposer les critères réellement disponibles et le rayon; obtenir le mode de localisation autorisé (GPS avec consentement ou lieu manuel si cette fonctionnalité est disponible). Refus GPS non contourné.
7. **Récapitulatif final** — montrer ce qui sera recherché, le périmètre et les sources réellement activées. Les préférences manquantes ne deviennent pas des exigences.
8. **Déclenchement explicite** — l'utilisateur lance le scan. Scan ne démarre pas la recherche avant la confirmation finale et l'action explicite, conformément à la décision produit.
9. **Validation serveur** — schéma, limites, permissions, visibilité source, rayon, coordonnées, quota et paramètres; toute valeur client est considérée non fiable.
10. **Planification et exécution** — Search Plan validé, adaptateurs autorisés seulement, filtres appliqués réellement, timeout et pagination bornés.
11. **Normalisation / évaluation** — déduplication, provenance conservée, exclusions strictes, assessment fondé sur preuves, classement pertinent puis proximité/fraîcheur/fiabilité selon règles produit.
12. **Présentation des résultats** — exact/proche/alternative/non vérifié séparés; explications sourcées; résultats partiels et sources indisponibles clairement indiqués.
13. **Aucun résultat ou limites** — expliquer le périmètre réellement interrogé; proposer à l'utilisateur de modifier et confirmer un critère ou d'élargir le périmètre, sans relâcher silencieusement les contraintes.
14. **Actions de suite** — toute publication, contact, mise en relation ou création Radar est un acte distinct, avec son propre consentement et récapitulatif.
15. **Historique / nouvelle recherche** — enregistrer seulement les données autorisées et nécessaires; ne pas conserver la position exacte; une nouvelle zone ou modification substantielle donne lieu à une nouvelle exploration identifiable.

### 16.2 Règles d'arbitrage obligatoires

- **Ne pas confondre confirmation utilisateur et clarification bloquante.** Le résumé/consentement au lancement est obligatoire dans le parcours Scan; toutes les informations facultatives ne le sont pas.
- **Information facultative absente :** continuer avec le minimum exploitable, présenter les limites et proposer l'amélioration sans imposer un questionnaire.
- **Information véritablement indispensable absente ou intention dangereusement ambiguë :** demander uniquement cette information; conserver les données déjà saisies.
- **Strict vs préférence :** seuls les critères déclarés indispensables et confirmés sont éliminatoires. Une préférence classe les résultats; elle ne les exclut pas.
- **Élargissement :** jamais automatique pour un filtre strict, rayon, période ou source. Proposer, expliquer et demander confirmation.
- **Source :** le plan ne prouve pas l'exécution. Seules les sources effectivement interrogées peuvent être citées dans le résultat.
- **Évidence :** inconnue ne signifie ni correspondance ni incompatibilité.
- **Localisation :** consentement et mode explicite; pas de déduction silencieuse, de suivi continu ni de GPS dans l'historique.
- **IA :** facultative et non autoritaire; elle n'établit ni disponibilité, ni confiance, ni preuve et ne contourne aucun contrôle serveur.
- **Périmètre V1 :** les cinq familles de découverte sont une vision validée, mais la famille est activable en runtime uniquement avec une source réelle, autorisée et testée. Flash reste la première source observée.

### 16.3 Machine d'état fonctionnelle proposée

`idle → input → interpreted → (clarificationNeeded ↔ interpreted) → userConfirmed → criteriaReady → finalReview → userLaunched → validating → searching → assessing → results | partial | empty | sourceUnavailable | recoverableError`

Transitions de sortie :
- `clarificationNeeded` uniquement si l'ambiguïté ou le champ manquant empêche une recherche sûre/utile;
- `finalReview` permet correction et retour aux étapes précédentes;
- `userLaunched` n'est accessible qu'après confirmation explicite;
- `partial` n'est jamais assimilé à `empty`;
- `sourceUnavailable` ne doit pas être présenté comme une recherche exhaustive;
- toute modification du besoin après lancement invalide le plan courant et requiert une nouvelle confirmation.

### 16.4 Exigences de livraison — DoD

**Produit / UX**
- parcours en langage naturel sans formulaire rigide;
- résumé corrigeable;
- une question ciblée au maximum à la fois;
- informations facultatives non bloquantes;
- lancement explicitement déclenché par l'utilisateur;
- erreurs, absence et partialité formulées honnêtement.

**Logique / contrats**
- slots typés, provenance et statut de confirmation;
- policies versionnées par intention;
- transitions pures et déterministes;
- Search Plan strictement typé et validé côté serveur;
- outcome avec complétude, sources interrogées, filtres appliqués et raisons de limitation.

**Backend / données**
- permissions/RLS et règles de visibilité préservées;
- filtres stricts appliqués par la source, non seulement par le ranking;
- géographie, rayon, temporalité et limites bornés;
- adaptateurs isolés, timeout, quotas, déduplication et pagination;
- aucun champ privé ni coordonnées exactes dans la projection publique/logs.

**IA / résilience**
- provider derrière interface serveur;
- schéma strict, timeout, coût maximal, rate limit et fallback;
- traitement du texte tiers explicité selon politique confidentialité;
- tests de prompt injection et sortie malformée; le texte utilisateur et la sortie modèle sont des données non fiables;
- aucune invocation IA systématique sur événements Realtime.

**Qualité / observabilité**
- corpus d'évaluation en français, formulations familières, fautes, paraphrases, besoins incomplets et ambiguïtés;
- mesures de précision/rappel, faux positifs, taux de clarification, abandon, latence, coût et fallback;
- distinguer métriques anonymisées des données textuelles;
- critères de release et seuils décidés avant activation du provider.

### 16.5 Phasage confirmé par dépendances

- **P0 — Alignement et contrats :** décider slots prioritaires, état, source Flash, privacy/consent et critères d'acceptation; aucune IA obligatoire.
- **P1 — Conversation déterministe :** contracts, policy registry, moteur pur, transitions, tests unitaires et intégration UX sans casser le parcours actuel.
- **P2 — Search Plan backend :** validation serveur, transport des critères réellement supportés, outcome et source Flash adapter.
- **P3 — Retrieval :** benchmark lexical, synonymes et full-text; embeddings seulement sur démonstration comparative.
- **P4 — Provider IA optionnel :** sélection sur confidentialité, qualité, latence, coût, disponibilité et fallback; activation progressive.
- **P5 — Release :** instrumentation, tests permissions, réseau/GPS refusé, source partielle, régression UX et contrôle coûts.

**Conclusion de relecture :** l'architecture est cohérente comme cible, à condition que la clarification adaptative n'annule jamais le principe « accompagner plutôt que bloquer », que la confirmation finale et le déclenchement explicite Scan soient conservés, et que les familles de sources restent limitées aux intégrations réellement opérationnelles. Les phases P1/P2 sont les premières réalisations techniquement raisonnables; l'IA et le vectoriel restent des optimisations conditionnelles.


## 17. Schéma canonique du pipeline Scan

Le diagramme suivant est la représentation de référence du flux logique cible. Il complète le parcours utilisateur détaillé de la section 16.

```mermaid
flowchart TD
    U[Utilisateur] --> UI[Interface Scan]
    UI --> CE[Scan Conversation Engine]
    CE --> I[1. Interprétation de la demande]
    I --> S[2. Extraction des informations / slots]
    S --> A[3. Détection des ambiguïtés]
    A --> Q[4. Sélection de la question suivante]
    Q --> V[5. Validation et confirmation de la demande]
    V --> SP[Search Plan - contrat structuré]
    SP --> O[Backend Search Orchestrator]
    O --> G[Géolocalisation / zone autorisée]
    O --> F[Filtres métier validés]
    O --> SQL[Recherche SQL / retrieval]
    O --> SRC[Sources réellement disponibles]
    O --> PG[Pagination / complétude / budgets]
    G --> C[Normalisation des candidats]
    F --> C
    SQL --> C
    SRC --> C
    PG --> C
    C --> CA[Candidate Assessment]
    CA --> M[Correspondance étayée]
    CA --> CF[Critères confirmés]
    CA --> CU[Critères inconnus]
    CA --> R[Classement]
    M --> OUT[Résultats et explications honnêtes]
    CF --> OUT
    CU --> OUT
    R --> OUT
```

### Invariants associés au diagramme

- Le Conversation Engine est une logique de décision et de dialogue; il ne lance pas lui-même les requêtes SQL ni les adaptateurs.
- La Validation/confirmation dans le Conversation Engine porte sur la compréhension et la préparation de la demande. Le Search Plan est ensuite revalidé côté serveur pour les schémas, droits, plafonds et paramètres de sécurité.
- La géolocalisation n'est utilisée qu'avec le mode choisi et l'autorisation appropriée. La résolution d'une zone manuelle est une option uniquement si l'interface et le service la prennent effectivement en charge.
- Le Search Plan distingue contraintes strictes confirmées, préférences et contexte; le backend n'applique que les capacités réellement prises en charge.
- Les sources ne sont pas des destinations abstraites : l'orchestrateur exécute uniquement les adaptateurs connectés, autorisés et disponibles. Les pannes et absences sont enregistrées dans la complétude de la réponse.
- Candidate Assessment évalue les candidats retournés et leurs preuves. Il ne peut pas transformer un champ inconnu en confirmation, ni réintroduire un candidat éliminé par permission, expiration ou contrainte stricte.
- Le classement intervient après les exclusions de sécurité et de critères stricts; pertinence métier précède proximité, fraîcheur et fiabilité conformément aux règles Scan.
- Le résultat final distingue recherche complète, partielle, vide, source indisponible et erreur récupérable.
- Le diagramme représente la cible d'architecture; il ne signifie pas que l'orchestration multi-sources ou le Search Plan sont déjà implémentés dans le runtime.


## 18. Modèle métier commun Need / Capability

Le domaine distingue maintenant deux objets complémentaires :

- **Need** : ce que le chercheur demande, normalisé à partir de son expression et de ses confirmations.
- **Capability** : ce que l'auteur d'un Flash déclare pouvoir fournir, transporter, réaliser ou couvrir.

Ils partagent un vocabulaire d'attributs typés, sans supposer que les deux côtés sont exprimés de la même manière. Le modèle est défini dans `packages/core-contracts/src/need-capability.ts`; le comparateur déterministe est dans `packages/core-logic/src/need-capability-matcher.ts`. Ces contrats sont exportés par les packages centraux.

### 18.1 Attributs typés de la première fondation

- **Quantité** : dimension, unité canonique, sujet mesuré et valeur demandée ou capacité maximale. Une comparaison n'est valide que si dimension, unité et sujet correspondent exactement. Aucune conversion implicite n'est effectuée.
- **Espace** : point demandé, rayon de service déclaré, zone nommée ou trajet directionnel. Une zone de service ne doit pas être confondue avec la position du chercheur ou avec un rayon de recherche UI.
- **Disponibilité** : intervalles UTC semi-ouverts, comparés par couverture et chevauchement.

Chaque attribut porte une clé de vocabulaire, une priorité (`required` ou `preferred`), une confiance/provenance et sa source. Les coordonnées précises sont des données sensibles : leur présence dans un contrat interne ne les autorise ni dans une projection publique, ni dans les logs, ni dans l'historique.

### 18.2 Règles de compatibilité

Le matcher retourne un statut par attribut :

- `satisfied` : la capacité déclarée couvre le besoin ;
- `partial` : elle ne couvre qu'une partie ;
- `refuted` : les données déclarées contredisent le besoin ;
- `unknown` : absence, invalidité ou incompatibilité de représentation empêchant de conclure.

Le niveau global d'un besoin est l'un de :

- `compatible` : tous les attributs requis sont satisfaits ;
- `partially_compatible` : au moins un attribut requis n'est que partiellement couvert ;
- `needs_confirmation` : aucun attribut requis n'est réfuté ou partiel, mais au moins un reste inconnu ;
- `incompatible` : au moins un attribut requis est réfuté.

Les préférences sont évaluées et restituées mais ne peuvent pas exclure un candidat. Une quantité partielle n'est jamais présentée comme une couverture totale : par exemple, une capacité de 6 cartons face à un besoin de 10 cartons est partielle. Une capacité exprimée en kilogrammes ne peut pas satisfaire un besoin exprimé en cartons sans donnée de conversion fiable et explicitement modélisée.

### 18.3 Limites de cette première livraison

Le modèle et le matcher sont des fondations pures, pas encore une intégration complète de publication et de recherche. Ils ne modifient pas encore le formulaire de création Flash, la persistance Dexie/Supabase, la projection publique ni les filtres SQL. Le flux existant ne doit donc pas prétendre exploiter ces attributs avant que les champs de capacité soient réellement collectés, synchronisés, validés et interrogés côté serveur.

La prochaine étape d'intégration doit auditer le cycle complet d'un Flash (création, édition, stockage local, synchronisation, migration SQL, projection publique et RPC) puis activer progressivement les attributs réellement renseignés. Les capacités inconnues doivent rester inconnues, sans inférence favorable.
