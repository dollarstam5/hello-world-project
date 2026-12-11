# Radar — spécification produit unifiée Recherche & Veille

**Nature :** spécification cible, à valider avant implémentation. Rien dans ce document ne certifie une capacité runtime.

## Décision terminologique validée — C1
Dans l’UX Radar, les deux modes sont **Recherche** (ponctuelle) et **Suivi** (surveillance programmée). Le terme **Veille** est réservé au moteur Veille/agrégateur; celui-ci ne pilote pas les runs Radar. Cette nomenclature est retenue pour la V1 documentaire et doit être reflétée dans les labels et contrats Radar.

## Décision C2 validée — gates de validation
La V1 distingue quatre étapes qui ne partagent pas les mêmes exigences :

- **SaveDraft** : sauvegarde privée d'une intention partielle; aucune zone, permission de source ou exécution n'est exigée. Aucun run n'est lancé.
- **Synchronisation** : vérifie identité, ownership, format et sécurité; ne transforme pas le brouillon en demande exécutable.
- **StartSearch** : exige une demande suffisamment claire, une source et un périmètre réellement exécutables, puis une confirmation explicite.
- **ConfirmWatch** : exige que les sources et le périmètre soient supportés, ainsi que cadence, expiration, notifications et autorisations nécessaires; activation après consentement explicite.

Une zone est obligatoire uniquement lorsqu'une source en dépend. Une permission manquante ne bloque pas l'enregistrement du brouillon; elle est demandée au moment où elle devient nécessaire.

## Vision
Radar est un espace unique où une personne formule un besoin, l'explore maintenant, puis peut choisir de le surveiller. Recherche et Suivi partagent une intention, mais leurs exécutions sont séparées et visibles.

Principes : confirmation explicite; aucune activité automatique simulée par un statut; provenance et fraîcheur visibles; suggestions jamais appliquées silencieusement; brouillon privé incomplet permis; résultats présentés comme pistes et non garanties.

## Interface commune
Composer, clarifier, fiche validable, résultats, suivi programmé, historique et détail d'une correspondance sont des vues/actions du même espace Radar. Recherche et Suivi ne sont pas deux applications. Les résultats d'un run ponctuel ne sont pas confondus avec des détections nouvelles de la veille.

## Modèle d'intention
Une intention peut contenir propriétaire, formulation originale et reformulation approuvée, critères inclus/exclus, catégories, sources autorisées, temporalité, zones/rayons, stratégie de classement, confidentialité, statut, version et dates. Les valeurs inconnues restent inconnues. Aucun lieu, disponibilité, identité ou caractéristique sensible n'est inventé. Le brouillon incomplet reste sauvegardable.

## Recherche ponctuelle
Radar interprète et reformule la demande, différencie critères obligatoires, préférences, exclusions et éléments inconnus, puis affiche les sources/périodes accessibles. L'utilisateur corrige et confirme avant lancement.

Chaque SearchRun conserve identifiant, version de l'intention, horodatage, sources, périmètre effectif, état, métriques et erreurs partielles. L'action est idempotente (double clic/retry ne crée pas de run dupliqué).

Chaque résultat, selon la source, expose référence stable, provenance, date d'observation et publication distinctes, critères satisfaits/non satisfaits/inconnus, explication de pertinence, zone/distance uniquement si calculée à partir de données autorisées, fraîcheur et limites. Déduplication par identité source-objet, pas par simple ressemblance textuelle.

L'affinage (terme, exclusion, rayon, zone, période, source) crée une nouvelle version et un nouveau run. Radar présente l'impact attendu; un élargissement significatif demande accord. Historique conservé.

## Suivi programmé
La conversion confirme sources, zones, cadence, fenêtre/expiration, seuil, déduplication, notifications, quotas et limites. La prochaine exécution n'est annoncée que si le scheduler l'a effectivement enregistrée. Chaque WatchRun est traçable. La stratégie delta doit être documentée et son exhaustivité ne doit pas être supposée.

La veille expire, est annulée ou passe en attention si une permission/source nécessaire est révoquée. Pause et reprise sont distinctes; reprise vérifie configuration et échéance.

## Décision C3 validée — périmètre géographique V1
Le modèle cible distingue quatre modes : **position actuelle**, **lieu nommé**, **coordonnées choisies** et **zones multiples**. La V1 ne doit toutefois exposer comme disponible que le mode réellement raccordé : **recherche Flash ponctuelle autour de la position actuelle du navigateur, après autorisation**.

**Hors périmètre V1 :** recherche par lieu nommé, point/coordonnées saisis et zones multiples, jusqu'à ce que des adaptateurs correspondants soient implémentés, testés et que leur couverture soit documentée. L'interface doit désactiver ou présenter explicitement ces modes comme indisponibles, sans laisser croire qu'ils sont exécutés.

Une zone explicitement choisie ne peut jamais être remplacée par la position actuelle. Une autorisation GPS ponctuelle ne vaut ni suivi continu ni consentement à un Suivi programmé. Les capacités géographiques sont déclarées par source, jamais globalement par simple promesse produit.

## Longue portée
Le terme doit être décomposé en trois axes :
- historique : profondeur temporelle réellement indexée ;
- géographie : zones et limites effectives ;
- sources : domaines/types effectivement connectés.
Droits, rétention, quotas et permissions peuvent limiter la couverture. Radar ne promet pas d'exhaustivité du web ni des contenus privés.

## Décision C5 validée — consentement progressif à la mise en relation
Un match ne permet jamais, à lui seul, d'accéder aux coordonnées privées, d'envoyer un message, de créer une conversation ou une Mission. La mise en relation suit un **consentement progressif** : chaque niveau de divulgation et chaque ouverture de canal exige un accord distinct, explicite et contextualisé des personnes concernées.

Une demande d'intérêt ne révèle pas de données supplémentaires et ne vaut pas consentement général. L'acceptation d'une étape n'autorise que le scope présenté à cette étape; l'accord d'une personne ne vaut pas celui de l'autre. Avant chaque accord, l'interface indique les données qui seront révélées, à qui, dans quel but et par quel canal. Aucun profil complet, coordonnée privée ou conversation n'est partagé par défaut.

Chaque preuve de consentement référence au minimum l'acteur, l'objet, le scope de données/actions, le canal éventuel, la version de la notice présentée et l'horodatage. Le consentement est révocable; la révocation bloque les traitements et divulgations futurs relevant du scope révoqué. Refus, silence et expiration ne valent jamais accord et n'ouvrent aucun accès ou canal. Les détails opérationnels (étapes exactes, expirations et effets de révocation sur les données déjà partagées) restent à spécifier dans le contrat Interest avant implémentation.

## Décision C4 validée — séparation des quatre objets
Le modèle cible sépare quatre objets qui ne partagent pas un statut global :

- **Intent** : état de la demande (`draft`, `ready`, `archived`).
- **SearchRun** : état d'une exécution ponctuelle (`queued`, `running`, `partial`, `completed`, `failed`, `cancelled`).
- **Watch** : état de la configuration de suivi (`pending_confirmation`, `scheduled`, `paused`, `needs_attention`, `expired`, `cancelled`).
- **WatchRun** : état d'une exécution programmée (`queued`, `running`, `partial`, `completed`, `failed`, `skipped`).

Les résultats et matches sont des objets/événements distincts; ils ne doivent pas être confondus avec l'état de l'intention, du SearchRun ou du Watch. Cette séparation est le modèle cible validé.

**Migration différée :** le `RadarRecord` legacy et ses statuts restent inchangés pour le moment. Aucune conversion de `draft`, `active`, `watching`, `matched`, `paused`, `expired` ou `cancelled` vers les états cibles n'est présumée. Avant toute migration, une table de correspondance devra être définie et validée, y compris les cas ambigus, les transitions, la conservation/ dérivation des données, la rétrocompatibilité et le rollback. Jusqu'à cette validation, schéma, API et runtime existants ne sont pas migrés.

## Dégradations
Source indisponible : résultat partiel et raison. Permission manquante : demander au moment utile sans empêcher le brouillon. Quota : exposer limite et prochaine disponibilité. Critères contradictoires : demander une décision. Zéro résultat signifie « aucun trouvé dans la couverture consultée », jamais « rien n'existe ». Scheduler en retard : afficher dernière exécution réelle et retard.

## Non-objectifs
Radar n'est pas un outil de surveillance individuelle ou de géolocalisation continue, ne consulte pas de contenu privé sans permission, ne garantit pas la disponibilité/exactitude des sources et ne contacte personne sans action explicite.

## Décisions ouvertes
Sources V1; permissions et couverture; cadence/quotas; rétention des runs; pertinence/seuils; canaux de notification; séquence, scopes, expiration et révocation des demandes d'intérêt; garanties du scheduler; table de correspondance legacy et stratégie de migration des statuts actuels (prérequis avant toute migration).

## 12. Contrat de données conceptuel (proposition)

Ces entités sont conceptuelles; elles ne déclarent pas que les tables ou routes existent déjà.

### Intent / IntentVersion
- Intent : id, owner_id, lifecycle_status, created_at, updated_at, archived_at.
- IntentVersion : intent_id, version, query_original, query_confirmed, criteria_json, exclusions_json, source_scope, temporal_scope, geo_scope, privacy_policy_ref, created_by, created_at.
- Une version publiée est immuable. Une modification crée une version; runs historiques gardent leur version de référence.

### SearchRun / Watch / WatchRun
- SearchRun : id, intent_id, intent_version, requested_by, idempotency_key, status, requested_at, started_at, finished_at, effective_scope, source_summary, result_count, error_summary, correlation_id.
- Watch : id, intent_id, intent_version, owner_id, status, cadence, starts_at, expires_at, next_run_at, notification_preferences, schedule_id, confirmed_at, paused_at, cancelled_at.
- WatchRun : id, watch_id, intent_version, scheduled_for, started_at, finished_at, status, source_coverage, cursor/checkpoint, retry_count, error_class, correlation_id.
- Match : id, intent_id, source_type, source_object_id, source_version, first_seen_at, last_seen_at, explanation, evidence_refs, status. Une contrainte d'unicité déterministe empêche la répétition d'un même signal sans effacer son historique.

### Alert / Interest
- Alert : id, owner_id, match_id, channel, dedup_key, status, created_at, delivery_attempts, delivered_at.
- Interest : id, match_id, requester_id, source_owner_id, state, expires_at, connection_ref.
- Chaque étape d'accord est enregistrée comme une preuve distincte référant acteur, objet, scope de données/actions, canal, version de notice, horodatage et éventuelle révocation. Ne pas réduire plusieurs étapes à deux timestamps génériques sur Interest. Les payloads d'événements ne contiennent pas les critères privés.

## 13. Contrat API logique (non routes runtime)

Les opérations logiques envisagées sont : create/update draft, get intent, create search run, cancel run, list runs/results, create watch proposal, confirm schedule, pause/resume/reconfigure/cancel watch, list alerts, dismiss match, request interest, accept/decline interest, revoke consent.

Chaque mutation doit appliquer authentification, ownership, état autorisé, version optimiste, idempotency key si répétable, validation de payload et audit. Les réponses distinguent « accepté/en file » de « terminé ». Les routes HTTP, RPC et mécanismes de transport seront décidés dans le contrat API après inventaire des handlers existants; ne pas matérialiser ces verbes en endpoints sans vérification.

## Décision C6 validée — contrat API canonique unique

Le seul document de référence pour le contrat API Radar est [docs/03-api/radar-api.md](../../03-api/radar-api.md). Les opérations décrites dans cette spécification (création de SearchRun, confirmation/pause de Watch, demandes d'intérêt, révocation de consentement, etc.) sont des **opérations logiques de domaine**; elles ne préjugent ni du transport ni de routes HTTP/RPC existantes.

Les routes de l'ancien document `9. Radar API.md` sont historiques/legacy et non vérifiées. Elles ne sont pas réputées déployées ni utilisables par un client. Avant toute déclaration de disponibilité ou conception de route nouvelle, le contrat canonique doit relier chaque opération à un handler réel et documenter méthode/chemin ou commande, authentification, ownership/permissions, schémas, erreurs, idempotence, statut et tests. En l'absence de preuve, le statut demeure **non vérifié**.

Cette décision ne crée aucune route et n'autorise aucun changement runtime. Elle interdit de maintenir deux contrats API concurrents.

## Décision C7 validée — Inbox in-app obligatoire pour Suivi V1

Tout nouveau match dédupliqué d'un Suivi actif génère une **alerte persistante dans la boîte de réception Radar**. L'utilisateur peut consulter ses alertes, distinguer au minimum les alertes nouvelles des alertes consultées et masquer une alerte. La livraison dans l'Inbox est le canal de base du Suivi V1; elle ne dépend pas d'un service push ou d'un canal externe.

Push, email et SMS ne sont pas requis pour V1 par cette décision. Ils restent des canaux facultatifs, opt-in séparément, activables uniquement si une intégration réelle, les permissions et les contrôles de confidentialité sont disponibles. Désactiver un canal externe ne supprime pas l'alerte in-app et n'annule pas le Suivi. Une alerte ne révèle aucune donnée privée non autorisée et ne vaut jamais consentement à une mise en relation.

Le modèle Alert devra préciser persistance, déduplication, états, masquage, rétention, accès propriétaire et comportement après pause/expiration/révocation avant toute implémentation. Cette décision produit ne signifie pas que l'Inbox existe déjà dans le runtime.

## 14. Règles de classement et transparence

Le classement peut combiner critères explicites, correspondance lexicale/semantic, fraîcheur, source et zone, mais le score ne doit pas masquer une règle bloquante. Les critères obligatoires ont priorité : un score élevé ne compense pas un critère impératif non satisfait. La version initiale doit privilégier des raisons lisibles (« correspond au terme X », « source publiée hier », « localisation non vérifiée ») et exposer les champs inconnus. Le calibrage d'un score probabiliste, sa validation et ses seuils restent des décisions de conception avec tests d'évaluation; aucune précision chiffrée n'est annoncée sans benchmark.

## 15. Conflits offline et synchronisation

Le brouillon local peut être édité hors ligne. Lors de synchronisation concurrente, ne pas écraser silencieusement une version distante ni fusionner des critères contradictoires. Utiliser une révision/version, détecter conflit et présenter comparaison/choix utilisateur. Les commandes d'activation, annulation, consentement et suppression sont serveur-authoritative; l'UI peut afficher une action en attente mais ne doit pas afficher le succès avant confirmation. Une suppression ou révocation gagne contre une reprise/retry tardif, selon une règle de priorité documentée.

## 16. Radar produit aussi ses propres données de contexte

Radar ne se limite pas à consulter Flash. Dès que l'utilisateur dépose une demande, Radar crée/maintient des données propres : texte original, reformulation proposée puis confirmée, critères structurés, exclusions, expansions acceptées, versions, paramètres et traces de recherche, feedback et alertes. Ce sont les **données de l'intention et de l'exécution**, pas des contenus externes à faire matcher comme candidats.

Le moteur compare l'intention validée à des objets découvrables autorisés (Flash, Mission et connecteurs futurs). Une demande privée Radar n'est jamais visible ni candidate pour autrui par défaut. Une publication éventuelle doit être une action distincte, avec visibilité et consentement explicites. Les propositions de reformulation ou d'élargissement ne modifient pas les critères actifs sans confirmation.

Contrats détaillés : [adaptateurs et couverture des sources](./radar-source-adapters-and-coverage.md) et [pipeline de matching, ranking et évaluation](./radar-matching-ranking-evaluation.md).


## Contrat décisionnel associé

Voir [contrat d'intention et de décision de match](./radar-intent-and-match-decision-contract.md) pour le versioning de l'intention, les hard gates, les états unknown/needs-review, les preuves, la couverture, la déduplication et les critères d'acceptation.


## Revue transversale

Consulter la [revue de cohérence documentaire Radar](./radar-documentation-coherence-review.md) pour les ambiguïtés C1–C10, les décisions préalables et les dépendances de mise en œuvre.

## Décision C8 validée — périmètres spatiaux et temporels distincts

Radar distingue six paramètres qui ne doivent pas être fusionnés : **rayon géographique**, **validité de l'intention**, **expiration du Watch**, **fenêtre temporelle de recherche des contenus**, **profondeur historique réellement accessible par source** et **cadence du Watch**.

Pour les seuls parcours et adaptateurs qui les prennent réellement en charge, les contraintes runtime actuelles sont conservées en V1 : rayons de **1, 3, 5, 10, 25 et 50 km**, et durées de **3 à 90 jours**. Ce ne sont pas des limites universelles de Radar. Leur présence dans le modèle legacy ne prouve pas qu'une source prend en charge tous ces rayons, ni qu'elle prend en charge le Suivi programmé. Chaque source déclare sa couverture réelle. La cadence reste indépendante de la durée et de l'expiration; la fenêtre historique disponible ne se déduit pas de la période demandée par l'utilisateur.

Cette décision est documentaire et n'étend aucune capacité runtime.

## Décision C9 validée — baseline lexicale et preuves de critères

Le matcher Flash existant est conservé comme **baseline lexicale limitée** au parcours Flash effectivement raccordé. Le seuil actuel de `0,5` est un seuil interne de matching lexical, pas une probabilité, une confiance calibrée ni un seuil universel de pertinence. Toute présentation du score doit le qualifier explicitement de signal lexical.

Les critères ne peuvent être marqués satisfaits ou contredits que lorsque les champs et preuves nécessaires sont présents dans la projection autorisée de la source. Les champs absents, non interrogés ou non exposés restent **inconnus**; aucun hard gate ne peut s'appuyer sur un champ indisponible. Le contrat canonique `EvidenceResult`, les versions du matcher/normaliseur et un benchmark annoté devront être définis et testés avant l'enrichissement du ranking ou toute promesse de score calibré.

Cette décision fixe la cible documentaire V1; elle ne modifie pas le matcher runtime.

## Décision C10 — Mission exclue des sources Radar V1

Mission n'est pas une source candidate connectée à Radar V1. La présence d'une capacité générique de matching sur des snapshots `MissionRecord` ne démontre ni adaptateur, ni flux de découverte autorisé, ni intégration produit. Les objets Mission internes, synchronisés ou privés ne sont pas découvrables par défaut.

Toute réintégration nécessite une politique de visibilité explicite, un adaptateur réellement raccordé avec contrôles serveur, des tests RLS négatifs inter-utilisateurs, une projection minimale des champs autorisés et une revalidation des droits avant détail ou interaction. En attendant ces preuves cumulatives, aucune Mission ne doit apparaître dans les résultats Radar V1. Décision documentaire uniquement; aucun changement runtime.

