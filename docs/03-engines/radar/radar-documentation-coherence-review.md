# Radar — revue de cohérence documentaire transversale

**Date de revue :** 2026-12-11  
**Branche revue :** `docs/radar-unified-search-watch`  
**Portée :** documentation produit, cycle de vie, API, sécurité, sources, matching, runtime et roadmap.  
**Statut :** revue documentaire; aucun changement applicatif et aucune décision produit implicite ne sont introduits par ce rapport.

## 1. Conclusion exécutive

La vision cible est globalement alignée sur les invariants suivants : interface Radar unifiée; modes Recherche ponctuelle et Suivi programmé; confirmation explicite; intentions privées; sources candidates autorisées uniquement; provenance/couverture et limites visibles; aucune mise en relation ou intégration Mission implicite; runtime actuel clairement distingué des capacités futures.

Les arbitrages produit C1–C10 sont désormais résolus et documentés. La revue confirme la cohérence de la cible **sous réserve des gates d'implémentation** : les contrats détaillés, la preuve des sources/permissions, la migration legacy, le scheduler, l'Inbox persistante et les tests de sécurité restent à réaliser. Cette validation documentaire ne signifie pas que Radar Recherche/Suivi est entièrement livré ni que la documentation est déjà un contrat technique exécutable.

## 2. Cohérences confirmées

- Les documents récents (spécification unifiée, lifecycle, intent/match contract, matching/ranking, source adapters, security et roadmap) disent explicitement « cible documentaire » et n'affirment pas que scheduler, alertes ou sources multi-domaines sont livrés.
- L'intention Radar est un contexte de recherche, pas un candidat public à matcher.
- Les hard constraints ne peuvent pas être compensées par un score; les inconnues restent inconnues.
- L'accès et la projection autorisée doivent être contrôlés avant classement et revalidés avant interaction.
- Le matcher générique recevant FlashRecord/MissionRecord n'établit pas qu'un flux source sécurisé existe.
- Les documents runtime identifient Flash public via Scan comme parcours ponctuel limité; Mission et historique ne sont pas démontrés comme adaptateurs Radar.
- La portée « longue distance » est bien séparée en profondeur historique, géographie et diversité des sources.
- La cadence, le retard, les résultats partiels et les limites de couverture ne doivent pas être masqués.

## 3. Contradictions, ambiguïtés et arbitrages

### C1 — « Veille » : mode Radar ou moteur Veille
**Constat :** la cible unifiée appelle « Veille » le suivi programmable d'une intention. Le charter désigne aussi le moteur Veille comme superviseur de progression et agrégateur de signaux anonymisés, qui ne lance pas la stratégie Radar.

**Risque :** UX, événements, responsabilités de service et analytics confondus; délégation implicite au moteur Veille.

**Décision recommandée :** dans l'UX, nommer le mode « Suivi » ou « Surveillance programmée » (à valider produit), et réserver « Veille » au moteur/agrégateur. Si le mot Veille reste retenu comme label de mode, documenter un lexique formel (Radar Watch vs Veille Engine) dans tous les contrats.

**Bloquant avant :** architecture API/events et nomenclature UI.

### C1 — Terminologie : décision validée
**Statut : RÉSOLU — inclus V1.** Décision produit validée : dans l’UX Radar, les modes sont nommés **Recherche** (ponctuelle) et **Suivi** (surveillance programmée). Le terme **Veille** est réservé au moteur Veille/agrégateur. Les noms techniques et événements Radar doivent utiliser Watch/Suivi et ne pas laisser entendre que le moteur Veille exécute la stratégie Radar.

**Conséquence documentaire :** remplacer les labels UX « Veille » par « Suivi » lorsque cela désigne la surveillance programmée Radar; conserver « Veille » uniquement pour le moteur/agrégateur.

### C2 — Brouillon incomplet vs validation runtime
**Constat :** engine-charter et spécification cible demandent qu'un brouillon incomplet puisse être sauvegardé. RADAR_MODULE rapporte que le formulaire exige actuellement query ≥3 caractères et areaLabel ≥2; le modèle courant contient rayon et durée. Le contrat intent décrit des unknowns, mais ne décide pas quelles validations sont nécessaires à l'enregistrement local, sync, confirmation d'une recherche ponctuelle ou programmation Watch.

**Risque :** l'implémentation ne respecte pas le principe des demandes partielles; ou l'on assouplit des validations nécessaires à l'exécution sans séparer les phases.

**Décision recommandée :** définir quatre gates distinctes : sauvegarde locale draft (minimal, peut être vide/partielle selon principe fondamental), synchronisation draft (ownership/format), StartSearch (query et source/périmètre exécutable confirmés), ConfirmWatch (source, zone/périmètre, cadence, expiration, notification et autorisations effectivement supportés). Une zone n'est obligatoire que pour une source qui en a besoin; ne pas l'imposer au brouillon.

**Bloquant avant :** UX/forms, schéma validation, API commands et migration.

### C2 — Décision validée : gates distinctes
**Statut : RÉSOLU — inclus V1.** Décision produit validée : distinguer quatre étapes. (1) **SaveDraft** : brouillon privé partiel autorisé, sans exigence de zone ni lancement de traitement. (2) **Synchronisation** : contrôles d'identité/ownership, format et sécurité, sans exiger une intention exécutable. (3) **StartSearch** : demande suffisamment claire, source et périmètre effectivement exécutables, puis confirmation explicite. (4) **ConfirmWatch** : sources/périmètre supportés, cadence, expiration, notifications et autorisations nécessaires, puis consentement explicite. Une zone n'est obligatoire que pour une source qui en dépend. Les permissions manquantes ne bloquent pas la sauvegarde du brouillon.

**Conséquence :** validations distinctes par commande; ne pas réutiliser les contraintes du formulaire d'exécution pour empêcher la sauvegarde d'un brouillon.

### C3 — Multi-zone distante vs GPS courant
**Constat :** charter et produit cible autorisent une ou plusieurs zones indépendantes de la position actuelle. Le parcours Flash public observé obtient la position actuelle via navigateur et ne prouve pas l'exploration d'une zone distante manuelle ou multi-zone.

**Risque :** interface promet une couverture que le service Scan n'exécute pas; consentement GPS ponctuel confondu avec une Watch.

**Décision recommandée :** spécifier un contrat de GeoScope avec modes `current_location_once`, `named_place`, `coordinates` (si UX/permission/policy l'autorise), `multiple_areas`; définir pour chaque source les modes supportés. En V1, désactiver ou étiqueter clairement les options non supportées; ne jamais substituer GPS courant à une zone choisie.

**Bloquant avant :** contrat GeoScope et adapter Flash/Scan.

### C3 — Décision validée : GeoScope V1 honnête
**Statut : RÉSOLU — V1 limitée au mode raccordé.** Décision produit validée : distinguer quatre modes conceptuels — position actuelle, lieu nommé, coordonnées et zones multiples — mais ne promettre en V1 que les modes effectivement supportés par un adaptateur. Au vu de l'inventaire runtime, cela signifie uniquement la recherche ponctuelle Flash via position actuelle du navigateur, avec autorisation explicite. Le lieu nommé, les coordonnées choisies et les zones multiples sont **hors périmètre V1** tant que leurs adaptateurs ne sont pas réalisés et vérifiés.

Ne jamais remplacer silencieusement une zone choisie par la position actuelle. La permission GPS ponctuelle ne vaut ni autorisation permanente ni consentement à un suivi programmé. Toute évolution du périmètre doit être documentée source par source avec sa couverture réelle.

### C4 — États legacy et modèle cible
**Constat :** RadarRecord utilise notamment draft/active/watching/matched/paused/expired/cancelled. La cible sépare Intent, SearchRun, Watch et WatchRun (draft/ready/archive; queued/running/partial/completed/failed/cancelled; pending_confirmation/scheduled/paused/needs_attention/expired/cancelled; runs distincts). Les documents disent que mapping/migration reste requis, sans table normative.

**Risque :** un statut de record porte simultanément l'état d'intention, d'exécution et de résultat; « active » peut suggérer une surveillance réellement exécutée.

**Décision recommandée :** ne pas migrer avant une table de mapping et stratégie rétrocompatibilité. Définir le statut de l'intention séparément du SearchRun/Watch. Le legacy `matched` devient un indicateur dérivé ou événement/Match, pas nécessairement état terminal de Watch. Documenter les transitions, états impossibles et rollback.

**Bloquant avant :** schéma/DB migration et API lifecycle.

### C4 — Décision validée : séparation des quatre objets, migration différée
**Statut : RÉSOLU — modèle cible validé; migration hors périmètre avant mapping.** Décision produit validée : distinguer quatre objets et responsabilités : **Intent** porte l’état de la demande; **SearchRun** porte chaque exécution ponctuelle; **Watch** porte la configuration et l’état du suivi programmé; **WatchRun** porte chaque exécution planifiée. Les résultats/matches ne doivent pas être encodés dans le statut d’un de ces objets.

Cette validation porte sur le modèle cible, pas sur une migration immédiate. Le modèle legacy `RadarRecord` et ses statuts restent inchangés tant qu’une table de correspondance normative n’a pas été définie et validée. Cette table devra couvrir chaque statut et les combinaisons/cas ambigus, les règles de transition, les données conservées ou dérivées, la rétrocompatibilité des lecteurs/écritures, ainsi que les conditions de rollback. **Aucune correspondance implicite ne doit être inventée**; aucun schéma, endpoint ou code runtime ne doit être migré avant ce gate.

### C5 — Consentement de mise en relation
**Constat :** alertes-security décrit match → demande explicite → auteur accepte/refuse → confirmation additionnelle du demandeur si ouverture/partage supplémentaire → canal après tous consentements. Product spec et contract intent disent consentement bilatéral, mais la portée exacte, la révélation d'identité, le « second confirmation » et l'expiration restent à décider. Interest conceptuel contient requester/owner consent timestamps mais pas scope/version/notice IDs dans le premier modèle (security exige granularité).

**Risque :** accord à une demande interprété comme consentement général au profil/chat; divulgation avant l'étape attendue.

**Décision recommandée :** consentement structuré par acteur, objet, scope de données, canal, notice/version, timestamp et révocation. Établir explicitement la séquence et l'information révélée à chaque étape; refuser/silence/expiry n'ouvrent rien.

**Décision validée :** consentement progressif, avec accord distinct pour chaque niveau de divulgation et chaque mise en relation. Une demande d'intérêt n'autorise aucune divulgation supplémentaire; l'accord d'une partie n'engage pas l'autre. Chaque étape décrit précisément les données et le canal concernés, conserve acteur/objet/scope/notice-version/horodatage, et peut être révoquée. Refus, silence et expiration n'ouvrent aucun accès ni canal. Aucun profil complet, coordonnées ou conversation ne sont révélés par défaut.

**Statut : RÉSOLU — modèle validé; schéma, séquence détaillée et implémentation restent à spécifier avant développement.**

### C6 — API historique vs opérations logiques cible
**Constat :** `9. Radar API.md` expose des endpoints GET /radar, /radar/{id}, save/hide/report dans un contrat historique MVP; le contrat canonique indique que ces routes ne sont pas vérifiées runtime. Les opérations de SearchRun/Watch/consent sont actuellement des verbes logiques, pas des routes confirmées.

**Risque :** implémenteurs ou clients prennent les endpoints historiques pour un contrat déployé; création d'une deuxième API incohérente.

**Décision recommandée :** maintenir une seule source canonique API avec matrice endpoint/handler/auth/schema/status. Marquer explicitement les endpoints legacy « proposal/historical »; ne définir routes nouvelles qu'après choix REST/RPC/commands, idempotency et erreurs.

**Bloquant avant :** design API et génération clients.

### C6 — Décision validée : contrat API canonique unique
**Statut : RÉSOLU — règle documentaire validée; inventaire et conception API restent à faire.** Il n'existe qu'un seul document de référence pour le contrat API Radar : `docs/03-api/radar-api.md`. Les autres documents peuvent décrire le domaine, le cycle de vie ou conserver des références historiques, mais ne constituent pas un second contrat API.

Les routes de `9. Radar API.md` (GET /radar, GET /radar/{id}, POST save/hide/report) sont conservées uniquement comme **proposition historique/legacy non vérifiée**. Elles ne doivent être présentées ni comme déployées, ni comme disponibles aux clients. Les opérations SearchRun, Watch et consentement décrites dans la spécification produit sont des **opérations logiques**, pas des routes HTTP/RPC confirmées.

Avant de déclarer une route existante ou d'en concevoir de nouvelles, le contrat canonique doit disposer d'une matrice vérifiée : méthode et chemin/commande, handler réellement raccordé, authentification, contrôle d'ownership/permissions, schéma d'entrée et de sortie, erreurs, idempotence et statut de disponibilité, avec tests associés. Toute route sans preuve de handler et de tests reste « non vérifiée ». Aucun nouveau contrat parallèle ni génération de client ne doit partir des anciennes routes.

**Conséquence :** aucun changement runtime n'est autorisé par cette décision; elle fixe la gouvernance documentaire et le gate de vérification préalable.

### C7 — Décision validée : Inbox in-app obligatoire pour Suivi V1
**Statut : RÉSOLU — inclus V1 comme canal de base.** Chaque nouveau match produit par un Suivi actif génère une alerte persistante, consultable dans une boîte de réception Radar. L'alerte possède au minimum un état de lecture (nouvelle/consultée) et une action pour la masquer; la déduplication évite les alertes répétées pour le même signal/version selon les règles du contrat Alert.

L'Inbox est un canal interne à Radar, disponible sans push/email/SMS. Les canaux externes restent facultatifs, opt-in séparé, dépendants d'intégrations réellement disponibles et de permissions propres. Leur absence ou leur désactivation ne supprime pas l'Inbox ni n'annule le Suivi. Une alerte et sa livraison ne valent ni mise en relation ni consentement à divulguer des données privées.

**Conséquence :** l'Inbox persistante est un critère d'acceptation du Suivi V1; son schéma, sa déduplication, sa rétention et ses règles de sécurité doivent être spécifiés avant implémentation.



### C8 — Durée/rayon actuels vs périmètres cible
**Constat :** runtime autorise radiusKm dans {1,3,5,10,25,50} et durée 3–90 jours. La cible parle de multiples zones, cadence, expiration, période historique et source scope; elle ne définit pas si les valeurs legacy sont limites V1 ou héritage uniquement. L'expiration Watch et SearchRun temporal window sont distinctes.

**Risque :** validations, UX et migration divergent; confusion entre expiration d'intention et période de recherche de contenus.

**Décision recommandée :** conserver les limites actuelles comme contraintes de l'adaptateur legacy/Watch V1 tant qu'une décision produit ne les change pas; définir séparément `intent validity`, `watch expiresAt`, `search window`, `source history window`, `geo radius` et cadence. Toute extension doit être compatible source par source.

**Bloquant avant :** validations de formulaire et GeoScope/TemporalScope.

### C8 — Décision validée : séparation des périmètres spatiaux et temporels
**Statut : RÉSOLU — limites V1 conservées sous réserve des capacités réelles de chaque source.** La décision valide la séparation entre :
- **rayon géographique** : distance autour d'un périmètre effectivement supporté ;
- **validité de l'intention** : période pendant laquelle la demande reste pertinente/active ;
- **expiration du Watch** : échéance du suivi programmé ;
- **fenêtre temporelle de recherche** : période de publication/création des contenus recherchés ;
- **fenêtre historique de la source** : profondeur réellement accessible et autorisée dans chaque source ;
- **cadence du Watch** : fréquence nominale des exécutions programmées.

Pour les parcours runtime qui les prennent effectivement en charge, les valeurs actuelles restent les contraintes V1 : rayons `1, 3, 5, 10, 25, 50 km` et durées `3 à 90 jours`. Elles ne deviennent pas des limites universelles de Radar et ne prouvent pas, à elles seules, qu'une source ou un parcours prend en charge le Suivi programmé. Chaque adaptateur doit déclarer ses capacités et limites réelles. La cadence est définie séparément de la durée/expiration; la profondeur historique n'est jamais déduite de la période choisie par l'utilisateur.

Aucun changement runtime ni extension de couverture n'est autorisé par cette décision.

### C9 — Matcher lexical public vs contrat evidence/criteria
**Constat :** matcher Flash public ponctuel compare titre/tokens, seuil 0,5, et expose terms matched; contrat cible exige critères hard/soft, contradicted/unknown, evidence, source coverage et benchmark. ScanResult evidence optionnelle n'est pas assurée par le mapper RPC inspecté.

**Risque :** panel ou API prétend une vérification de critères que le service n'a pas les champs pour établir; score 0,5 est pris pour seuil global validé.

**Décision recommandée :** traiter le matcher actuel comme baseline de recherche Flash simple, afficher score lexical non probabiliste et seulement preuves réellement disponibles. Ne pas brancher des hard gates sur champs absents. Versionner matcher/normalizer, fixtures benchmark, et définir une interface EvidenceResult avant enrichissement.

**Bloquant avant :** résultats expliqués, ranking unifié et alert qualification.

### C9 — Décision validée : baseline lexicale et preuves explicites
**Statut : RÉSOLU — approche V1 validée; enrichissement conditionné aux preuves disponibles.** Le matcher Flash actuel reste une baseline lexicale limitée à la recherche Flash raccordée. Son seuil `0,5` et son score ne sont ni une probabilité ni un seuil universel de pertinence; l'interface doit les présenter comme un signal lexical, sans calibration implicite.

Un critère n'est déclaré satisfait ou contredit que si les champs et éléments probants nécessaires sont réellement fournis par la source et sa projection autorisée. Un champ absent, non interrogé ou non exposé reste **inconnu**; il ne peut être considéré comme satisfait, ni servir à un rejet, sauf règle métier explicitement définie et confirmée. Aucun hard gate ne doit dépendre d'un champ indisponible.

Avant d'étendre le classement : définir un contrat canonique versionné `EvidenceResult`, versionner matcher et normaliseur, construire des fixtures/benchmark annotés et exécuter les tests de non-régression. Aucun score calibré ou classement unifié ne doit être annoncé sans protocole et preuves reproductibles. Cette décision ne modifie pas le runtime.

### C10 — Mission matcher vs découvrabilité
**Constat :** matcher générique prend MissionRecord mais aucun adapter/endpoint Radar→Mission autorisé n'a été démontré. La documentation précise le risque des records privés sync.

**Risque :** fuite cross-user et confusion entre capacité pure du matcher et source produit activée.

**Décision recommandée :** Mission reste explicitement « non connectée » jusqu'à définition de discoverability scope, RPC/endpoint, RLS tests négatifs, projection minimale et revalidation.

**Bloquant avant :** tout lancement multi-source.

## 4. Dépendances ordonnées avant implémentation

### Gate A — décisions produit (pas de code)
1. Lexique Radar Watch vs Veille Engine.
2. Modes géographiques et support V1 (GPS ponctuel, place manuel, multi-zone).
3. Gates de brouillon / Search / Watch et champs obligatoires par source.
4. Politique Inbox in-app V1 validée; spécification des canaux externes facultatifs.
5. Contrat détaillé Interest (séquence, scopes, notices, révocation) après validation du modèle progressif.
6. Périmètres temporal/geographic/history, quotas et rétention.

### Gate B — contrats de domaine
7. Intent + IntentVersion et modèle de conflits offline/sync.
8. SearchRun/Watch/WatchRun/Match/Alert/Interest, statuts et transitions.
9. GeoScope/TemporalScope et source coverage contract.
10. CanonicalCandidate/EvidenceResult et déduplication.
11. API command/REST/RPC, erreurs, idempotency, auth et events.

### Gate C — preuve sécurité et sources
12. Flash Scan RPC SQL/policies/visibility/coverage et limites exactes.
13. Mission : **hors périmètre V1** selon C10; toute réouverture est conditionnée aux preuves de découvrabilité et de sécurité énumérées dans la décision.
14. revalidation/suppression/cache/index et droit de rétention.
15. test privacy matrix cross-user et notifications.

### Gate D — qualité/exécution
16. benchmark annoté baseline lexical et règles hard gate.
17. scheduler lease/retry/checkpoint/late-run semantics.
18. alert dedup, delivery semantics et opt-in.
19. observability, quotas, kill switch, rollout/rollback.

**Ordre de build conseillé :** recherche ponctuelle Flash avec périmètre honnêtement limité et couverture → canonical evidence/criteria → SearchRun/history/idempotency → Watch scheduler + alert inbox → canaux externes opt-in → intérêt/mise en relation après contrats et consentements. Mission reste exclue de V1 (C10) et n'appartient pas au chemin critique; toute réintégration nécessitera une décision distincte et les preuves de sécurité exigées.

## 5. Contradictions à corriger éditorialement

- Dans `RADAR_MODULE.md`, les statuts `active/watching/matched` sont legacy; le document doit renvoyer vers la matrice normative et éviter de les présenter comme lifecycle cible.
Les corrections éditoriales initialement relevées ont été réévaluées : C1–C10 sont désormais reportées dans les documents de décision concernés; l'Inbox in-app est indiquée comme obligatoire en V1 dans le document sécurité; les modes GeoScope et limites GPS Flash figurent dans la spécification et le lifecycle; l'API canonique distingue les opérations logiques des routes historiques non vérifiées. Les documents de statut runtime et l'ancien document API restent à relire lors de toute évolution de leur contenu, sans leur attribuer de capacités non démontrées.

## 6. Matrice des décisions (owner suggéré)

| ID | Décision | Owner à désigner | Bloque |
|---|---|---|---|
| C1 | Terminologie Watch / Veille | Product + UX | **Résolu — V1 : Recherche + Suivi; Veille réservé au moteur** |
| C2 | Draft vs run vs watch validation | Product + Domain | **Résolu — V1 : quatre gates distinctes SaveDraft / Sync / StartSearch / ConfirmWatch** |
| C3 | GeoScope V1 | Product + Scan/Radar | **Résolu — V1 : Flash ponctuel sur position actuelle autorisée; lieu nommé, coordonnées et multi-zones hors périmètre** |
| C4 | Séparation Intent / SearchRun / Watch / WatchRun; mapping legacy et migration | Domain + DB | **Résolu sur le modèle cible**; mapping et migration restent bloqués jusqu'à table normative validée |
| C5 | Consentement progressif et divulgation par étapes | Product + Trust/Security | Interest/chat — modèle validé; contrat détaillé à spécifier |
| C6 | Contrat API canonique unique; routes historiques non vérifiées | API/Domain | conception API et clients — **Résolu sur la gouvernance documentaire; matrice runtime à établir** |
| C7 | Inbox in-app persistante obligatoire pour Suivi V1 | Product + Notifications | Suivi V1 — **Résolu; spécification détaillée et implémentation restent à faire** |
| C8 | Séparation des périmètres spatiaux/temporels | Product + Domain | **Résolu**; capacités limitées aux adaptateurs réels |
| C9 | Baseline lexicale, preuves et unknowns | Search/Radar | **Résolu**; EvidenceResult/benchmark requis avant enrichissement |
| C10 | Découvrabilité Mission | Mission owner + Security | **Résolu — Mission exclue de Radar V1** jusqu'aux preuves cumulatives |

## 7. Gate de cohérence « ready for implementation »

La documentation pourra être déclarée prête lorsque :
- les décisions C1–C10 sont soit résolues soit explicitement hors périmètre V1;
- les statuts et commandes ont une seule matrice normative; le mapping legacy est défini et validé avant toute migration;
- chaque promesse UI correspond à un source/adapter/permission et un coverage report vérifiable;
- les schémas Intent, GeoScope, TemporalScope, Candidate, Evidence, Run, Alert et Interest sont versionnés;
- l'API cible est distinguée de toutes les routes historiques;
- les critères d'acceptation couvrent partial results, privacy/RLS, idempotency, expiration, consentement et rollback.

## Références inspectées

- `engine-charter.md`
- `RADAR_MODULE.md`
- `radar-v1-implementation-status.md`
- `radar-unified-product-spec.md`
- `radar-search-watch-lifecycle.md`
- `radar-intent-and-match-decision-contract.md`
- `radar-source-adapters-and-coverage.md`
- `radar-source-runtime-inventory.md`
- `radar-matching-ranking-evaluation.md`
- `radar-alerts-consent-security.md`
- `radar-acceptance-roadmap.md`
- `docs/03-api/radar-api.md`
- `9. Radar API.md`

Aucun fichier applicatif n'a été modifié par cette revue.

### C10 — Matcher Mission vs découvrabilité réelle
**Statut : RÉSOLU — Mission exclue de Radar V1.** Décision produit validée : aucun objet Mission ne peut être présenté comme candidat Radar V1 tant que sa découvrabilité et sa sécurité ne sont pas démontrées de bout en bout.

La capacité du matcher générique à comparer des snapshots `MissionRecord` est une capacité technique pure; elle ne prouve ni l'existence d'un adaptateur Mission, ni celle d'un flux de découverte autorisé raccordé à Radar. Un objet interne, synchronisé ou privé n'est pas automatiquement un candidat découvrable.

Une réintégration éventuelle exige cumulativement : (1) une politique de découvrabilité explicite (public, partagé, organisation, rôle, propriétaire); (2) un adaptateur et un endpoint/RPC réellement raccordés avec contrôles d'accès côté serveur; (3) des tests RLS négatifs prouvant qu'un autre utilisateur ne peut pas découvrir les Missions privées; (4) une projection minimale des seuls champs autorisés; (5) une revalidation des droits et de la disponibilité avant affichage détaillé ou interaction.

**Conséquence V1 :** Mission n'est pas une source Radar connectée. Le matcher générique MissionRecord ne doit pas être décrit comme une intégration produit. Aucun changement runtime n'est autorisé par cette décision.



## Revue finale de cohérence — 2026-12-11

**Résultat : cohérence documentaire validée pour la cible Radar, avec gates d'implémentation explicites.** Les décisions C1–C10 sont présentes dans la revue et les documents de domaine pertinents. Les points suivants ont été vérifiés transversalement :

- **Terminologie :** Recherche et Suivi sont les modes UX Radar; Veille désigne le moteur/agrégateur distinct.
- **Validation :** SaveDraft, Synchronisation, StartSearch et ConfirmWatch restent quatre gates distinctes.
- **Géographie :** seul Flash ponctuel via position actuelle du navigateur est documenté comme raccordé; lieu nommé, coordonnées choisies et multi-zones restent hors V1.
- **Cycle de vie :** Intent, SearchRun, Watch et WatchRun sont séparés; aucune migration des statuts RadarRecord sans mapping validé.
- **Consentement :** divulgation et ouverture de canal progressives, contextualisées et bilatérales; refus, silence et expiration ne valent pas accord.
- **API :** un seul contrat canonique; les routes historiques restent non vérifiées et les verbes métier sont des opérations logiques.
- **Alertes :** Inbox in-app persistante obligatoire pour Suivi V1; canaux externes séparés et opt-in.
- **Temps et espace :** rayon, validité d'intention, expiration Watch, fenêtre de recherche, historique source et cadence restent distincts.
- **Matching :** score Flash lexical non probabiliste; champs absents restent inconnus; EvidenceResult versionné et benchmark requis avant enrichissement.
- **Mission :** exclue de Radar V1; la compatibilité du matcher générique ne prouve ni adaptateur ni droit de découverte.

### Réserves avant implémentation

Cette revue ne valide pas encore un lancement de développement fonctionnel. Restent notamment à spécifier ou prouver : mapping legacy et rollback; schémas versionnés Intent/Run/Watch/Alert/Interest/Evidence; matrice API handler/auth/ownership/schemas/errors/idempotence/tests; contrat détaillé Alert (déduplication, transitions, rétention); cadence et scheduler réels; couverture exacte de Scan et projections; benchmark annoté; tests RLS négatifs et revalidation d'accès; effets opérationnels de révocation; quotas, observabilité et plan de déploiement.

**Portée de la revue :** documentation uniquement. Aucun fichier applicatif/runtime modifié; aucun statut de fonctionnalité livré n'est déduit de ces décisions; PR #161 non fusionnée.


## C10 — amendement de décision produit : Mission publique autorisée dans V1 (activation sous gate)

**Décision de scope proposée et portée par la PR documentaire :** remplacer l'exclusion totale de Mission par l'inclusion des **Missions explicitement publiques et ouvertes** dans les sources Radar V1. L'inclusion est conditionnelle à un adaptateur réellement autorisé et vérifié; elle n'affirme pas que le connecteur existe déjà.

### Politique de découvrabilité
- Public + open + non assignée + non expirée/non supprimée/non rétractée : candidate autorisée.
- Private, restricted/shared/org/role, assigned, closed, expired, deleted/retracted ou visibility unknown : exclue.
- Source de vérité et filtre appliqués côté serveur avant que la candidate, son existence, un compteur, snippet, score, reason ou alert ne soit exposé.
- Projection minimale et publique uniquement; pas de brief complet, identité/assignee ni champs privés par défaut.
- Revalidation avant détail/action; suppression/révocation invalidant les caches et traitements futurs.

### Preuves obligatoires avant statut « livré »
Adaptateur handler/RPC documenté, contrat/pagination/errors/coverage, politique serveur vérifiée, projection fixture, tests RLS négatifs cross-user et leakage par counts/snippets/alerts/logs, tests assigned/closed/expired/deleted/revoked, retries/dedup, monitoring et rollback/feature flag.

**Conséquence pour Phase 0 :** pas de redémarrage global. Actualiser la source matrix, les contrats et les tests d'acceptation pour ajouter Mission public-only comme adaptateur à livrer; maintenir explicitement « matcher générique existe, intégration Radar Mission non démontrée ». Aucun changement runtime dans cette PR documentaire.
