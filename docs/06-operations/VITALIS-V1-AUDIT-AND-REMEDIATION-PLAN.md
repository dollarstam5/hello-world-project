# Vitalis V1 — Audit de maturité et plan de remédiation

> **Document de référence vivant** — utiliser ce fichier comme registre maître lorsque l’on choisit un chantier Vitalis V1.  
> **Date de création :** 2026-12-15  
> **Référentiel audité :** branche `main` du dépôt `dollarstam5/hello-world-project`, documentation et éléments visibles lors de l’audit.  
> **Statut :** audit documentaire initial — à confirmer par exécution reproductible et validation en environnement.

## 1. Objet et règles d’utilisation

Ce document rassemble les constats, zones à vérifier, corrections, améliorations, créations et éléments à terminer pour rendre Vitalis V1 cohérent, sécurisé, testable et exploitable. Il est destiné à être cité explicitement dans les demandes de travail.

Convention recommandée pour toute nouvelle tâche :

> « Travaille sur **[ID]** du document `docs/06-operations/VITALIS-V1-AUDIT-AND-REMEDIATION-PLAN.md`. Commence par vérifier l’état réel dans le dépôt et les dépendances. Propose le périmètre et les critères d’acceptation, puis exécute uniquement ce chantier. »

Le document est un **registre évolutif**. Après chaque chantier accepté, mettre à jour son statut, les preuves (PR, commit, tests, environnement), les risques résiduels et les dépendances. Ne pas transformer une estimation d’audit en fait démontré sans preuve.

### Statuts

- **À confirmer** : observation documentaire sans preuve d’exécution suffisante.
- **À planifier** : chantier identifié, pas encore démarré.
- **En cours** : travaux explicitement autorisés.
- **Bloqué** : dépendance, décision ou environnement manquant.
- **À valider** : implémentation faite, preuves d’acceptation manquantes.
- **Terminé** : critères vérifiés, liens vers preuves ajoutés.
- **Non retenu** : décision explicite avec justification.

## 2. Méthode, limites et interprétation

L’audit initial a été réalisé à partir de fichiers et documents accessibles dans le dépôt, de descriptions d’implémentation et de statut. Il ne constitue pas une revue exhaustive ligne par ligne, une exécution locale complète, un pentest, ni une certification de production.

Les pourcentages sont des **estimations qualitatives de maturité documentaire/technique**, pas des mesures de couverture de code, de fonctionnalités terminées ou de qualité statistique. Ils servent à prioriser et doivent être remplacés ou corroborés par des preuves.

### Pondération de lecture indicative

- Code / implémentation repérable : 30 %
- Tests et contrats : 25 %
- Intégration entre composants : 25 %
- Validation opérationnelle : 20 %

Le score global d’environ **62 %** mentionné lors de l’audit est un repère synthétique approximatif. Il ne signifie pas « 62 % du produit est fini » et ne doit pas être utilisé comme KPI sans méthode de mesure reproductible.

## 3. Synthèse exécutive

### Points d’appui identifiés

- Architecture modulaire et conventions de gouvernance relativement structurées.
- Contrats TypeScript et logique métier déjà présents dans plusieurs domaines.
- Socle local-first, stockage local et mécanismes de synchronisation documentés.
- PWA, cache et comportements hors-ligne déjà abordés.
- CI, contrôles qualité et documents de release/readiness existants.
- Plusieurs moteurs produit ont une base concrète, mais leurs parcours intégrés et validations réelles restent hétérogènes.

### Risque central

Le risque principal n’est pas uniquement l’absence de fonctionnalités : c’est l’écart possible entre **code présent**, **contrats**, **intégration de bout en bout**, **sécurité effective**, **comportement sur appareils réels** et **preuve d’exploitation**. L’objectif immédiat devrait être de fermer ces écarts avant d’ajouter de grands domaines produit.

### Décision de pilotage recommandée

Prioriser les fondations critiques (migrations, RLS, synchronisation, reproductibilité des validations et restauration), puis terminer les parcours utilisateurs prioritaires Flash/Scan/Radar/En direct. Garder les extensions plus spéculatives derrière ces validations.

## 4. État de maturité indicatif

Les scores ci-dessous reprennent l’estimation initiale et doivent être revus après vérification ciblée.

### 4.1 Fondations

| Domaine | Maturité estimée | Lecture |
|---|---:|---|
| Architecture modulaire | 90 % | Structuration bien établie; confirmer l’application uniforme des frontières |
| Contrats TypeScript | 90 % | Présents et structurants; vérifier les contrats runtime et les dérives |
| Core / logique partagée | 85 % | Base solide; vérifier invariants et tests de non-régression |
| Repository / stockage local Dexie | 85 % | Implémentation identifiée; confirmer migrations, transactions et reprise |
| Synchronisation local/cloud | 75 % | Architecture présente; certification hosted et scénarios d’échec à compléter |
| Gouvernance architecture | 85 % | Documentation présente; vérifier respect dans les changements récents |
| Authentification | 65 % | Partielle; parcourir cycle de vie, session, erreurs et récupération |
| RLS / sécurité base | 65 % | Politiques et SQL repérés; isolation réelle non certifiée sur instance distante |
| Administration | 65 % | Fonctionnalités identifiées; autorisations, audit et parcours à valider |
| Observabilité | 55 % | Instrumentation partielle; définir signalement, alertes et diagnostic opérationnel |

### 4.2 PWA et expérience hors ligne

| Domaine | Maturité estimée | Travail restant principal |
|---|---:|---|
| Manifest | 95 % | Vérifier installabilité et métadonnées sur navigateurs ciblés |
| Service Worker | 85 % | Valider stratégie cache, versionnement et erreurs |
| Installation | 75 % | Parcours réel desktop/mobile et retour utilisateur |
| Mise à jour | 80 % | Détecter, notifier, appliquer et éviter les versions incohérentes |
| Persistance offline | 85 % | Quotas, éviction, reprise et états dégradés |
| Outbox / sync | 80 % | Retry, idempotence, ordre et observabilité |
| Résolution de conflits | 75 % | Définir politiques par entité et cas de conflit réel |
| Offline complet tous moteurs | 50 % | Inventorier ce qui fonctionne réellement sans réseau |
| Responsive mobile | 65 % | Tests sur tailles et densités réelles |
| Appareils physiques | 15 % | Campagne de validation sur appareils/navigateurs cibles |
| WCAG / accessibilité complète | 35 % | Audit clavier, lecteurs d’écran, contraste et composants |

### 4.3 Moteurs et parcours métier

| Domaine | Maturité estimée | Points à terminer / prouver |
|---|---:|---|
| Flash — composer et brouillon | 75 % | États, validation, persistance et reprise |
| Flash — publication distante | 45 % | Parcours bout-en-bout, droits, erreurs et confirmation |
| Flash — feed public | 70 % | Pagination, fraîcheur, visibilité, signalement/modération |
| Scan — cœur | 75 % | Parcours fonctionnel et tests de cas limites |
| Scan — privacy / localisation | 70 % | Consentement, précision, minimisation, rétention |
| Scan — découverte | 55 % | Intégration sources, filtres, états vides et erreurs |
| Radar — cycle composer/lifecycle | 70 % | États cohérents, édition, expiration et clôture |
| Radar — matching | Non certifié (score précédent à retirer) | Aucun moteur automatique runtime attesté; tests/contrat du matcher et branchement à vérifier |
| Radar — découverte des sources | 35 % | Connecteurs, disponibilité, provenance et limites |
| Radar — recherche Mission intégrée | 35 % | Parcours utilisateur et contrats d’intégration |
| Radar — publication publique opt-in | 20 % | Adaptateur public proposé dans PR #167; non fusionné au moment du relevé |
| En direct — présence membre | 70 % | Cycle présence/absence, expirations et reconnexion |
| En direct — découverte | 60 % | Requêtes, filtrage, privacy et UX |
| En direct — temps réel multi-device | 30 % | Synchronisation réelle, conflits et déconnexion |
| En direct — invité | 35 % | Permissions, limites, identité et abus |
| En direct — distance précise | 20 % | Calcul, consentement, exposition et sécurité géospatiale |
| Profil | 75 % | Cohérence des données et visibilité |
| Onboarding | 75 % | Reprise, erreurs, accessibilité et taux de complétion |
| UDI | 45 % | Définition fonctionnelle, intégration et preuve de valeur à préciser |
| Trust Engine | 25 % | Spécifications présentes, preuve runtime limitée; définir règles et garde-fous |
| Talents | 35 % | Parcours, matching, données et intégration à finaliser |
| Feed global | 45 % | Sources, ranking, pagination et modération |
| Referral | 30 % | Cycle, attribution, fraude et règles d’éligibilité |

### 4.4 Capacités transverses

| Domaine | Maturité estimée | Travail restant |
|---|---:|---|
| i18n | 80 % | Complétude des chaînes, formats et langues |
| Design system | 75 % | Consistance, documentation et accessibilité |
| Motion | 75 % | Respect préférences reduced-motion et performances |
| Notifications in-app | 55 % | États, read/unread, livraison et persistance |
| Push externe | 25 % | Consentement, tokens, service et gestion des échecs |
| Assistant Vita | 45 % | Limites, intégration, erreurs et sécurité des données |
| Analytics | 40 % | Taxonomie, consentement, minimisation et qualité |
| WebVitals | 75 % côté client | Mesurer p75 en production et segmenter appareils/réseaux |
| Budgets performance | 85 % | Vérifier seuils dans CI et dérives réelles |
| E2E smoke | 80 % | Couverture des parcours critiques et stabilité |
| Backup / restore | 20 % | Procédure, automatisation et test de restauration |
| Go/No-Go release | 85 % | Gates et preuves d’exécution reproductibles |

## 5. Registre priorisé des chantiers

Les IDs sont stables et doivent être utilisés dans les demandes de travail. Les statuts sont initiaux et non assimilables à une validation.

### P0 — Sécurité, intégrité et capacité de livrer

#### P0-01 — Réconcilier l'historique des migrations et les sources appliquées (TECH-001 / TECH-011)
**Statut : En cours — audit hosted read-only effectué; écarts de provenance à traiter · Criticité : critique**

Supabase CLI + `supabase/migrations/` reste la voie canonique pour les nouvelles migrations. L'accès Supabase connecté permet désormais de vérifier un environnement réel; deux entrées distantes restent sans source SQL versionnée dans `main`.

- Comparer les versions distantes à l'inventaire canonique; distinguer migration enregistrée, fichier source versionné et état de schéma effectif.
- Résoudre les sources absentes `20261120001000_enable_flash_publication` et `20261213090000_media_storage_bucket`; ne pas fabriquer leur contenu historique sans preuve.
- Vérifier la divergence de nom de la migration initiale (version identique, nom distant différent).
- Contrôler en lecture seule l'historique Drizzle, les 5 entrées du journal et les artefacts `src/supabase/migrations/`; aucune preuve d'exécution Drizzle ne doit être déduite de leur présence.
- Confirmer la séparation des coordonnées précises, les grants/RLS et les fonctions Flash hébergées.
- Ne déplacer, supprimer, rejouer ni appliquer aucune migration; toute correction SQL distante exige une autorisation distincte et un plan approuvé.
- Acceptation : provenance et effets des 39 entrées, 37 fichiers canoniques et 2 entrées orphelines expliqués; écarts de grants/policies et source historique archivés; tests de migration locale + plan de rollback documentés.

#### P0-02 — Certifier RLS, grants et isolation des données
**Statut : À investiguer — lecture catalogue initiale effectuée · Criticité : critique**

- Cartographier tables, rôles, grants, policies RLS et fonctions SQL. Premier relevé : RLS est activé sur toutes les tables ordinaires de `public`; toutefois les default ACL de `public` accordent `anon`/`authenticated`/`service_role` à large privilège sur tables, y compris TRUNCATE pour 9 tables applicatives. PostgreSQL précise que TRUNCATE n'est pas filtré par RLS; les rôles anon/authenticated n'ont pas de connexion SQL directe selon la documentation Supabase, donc ceci est un constat de privilèges excessifs à durcir, pas la preuve d'un exploit via REST.
- Revoir `SECURITY INVOKER` / `SECURITY DEFINER`, search_path, privilèges et fonctions exposées; privilégier grants explicites minimaux et examiner l'option Data API auto-expose.
- Tester anonymes, utilisateurs A/B, propriétaires, admins et accès non authentifiés.
- Vérifier les données de localisation, profils, missions, présence et contenus publics.
- Ajouter tests négatifs d’accès croisé et d’élévation de privilèges.
- Acceptation : tests d’isolation automatisés passent sur environnement staging réel; aucune lecture/écriture inter-utilisateur non autorisée; preuve attachée.

#### P0-03 — Compléter la preuve d'idempotence Sync sur base réelle
**Statut : À valider · Criticité : critique**

Les documents de vérification rapportent déjà tests transport intégrés (PR #68/#69), test DB local et correction receipts Radar (PR #61). Ne pas présenter ces travaux comme inexistants.

- Reprendre les preuves fusionnées : replay, panne entre écriture et reçu, isolation simulée et concurrence simulée.
- Combler la limite documentée : les doubles IsolationDatabase/IsolationQuery ne remplacent pas l'isolation Postgres/RLS.
- Valider sur PostgreSQL/staging les retries concurrents, propriétaire, receipts, rollback transactionnel, migrations et perte de réponse.
- Tester convergence Dexie/outbox, conflit et recovery/reconnect; expliciter la sémantique sans promettre exactly-once réseau.
- Acceptation : preuves CI sur SHA exact + test staging ou statut partiel explicite si l'accès hosted manque.

#### P0-04 — Pipeline de validation reproductible sur SHA immuable
**Statut : À planifier · Criticité : critique**

- Utiliser install frozen/lockfile, versions supportées et environnements explicités.
- Exécuter contrôles foundation, secrets, qualité, build, tests DB, E2E smoke et release checks.
- Publier les résultats et versions de runtime sur commit immuable.
- Définir les gates obligatoires et les conditions de blocage.
- Acceptation : une procédure documentée permet à un autre opérateur de reproduire les résultats; CI protège les gates pertinentes.

#### P0-05 — Staging, migrations, rollback et Go/No-Go
**Statut : À planifier · Criticité : critique**

- Créer une checklist de déploiement staging sans secrets dans les logs.
- Vérifier backup préalable, migrations, health checks et critères de rollback.
- Documenter variables requises, rotation, ownership et séparation des environnements.
- Ne pas considérer un déploiement production comme autorisé par ce document.
- Acceptation : exercice de release et rollback en staging réussi, avec journal des preuves et décision Go/No-Go.

#### P0-06 — Backup et restauration réellement testés
**Statut : À planifier · Criticité : critique**

- Définir RPO/RTO cible, périmètre des données et responsabilités.
- Vérifier sauvegardes automatiques, rétention, chiffrement et accès.
- Tester restauration dans un environnement isolé, intégrité et reprise applicative.
- Acceptation : restauration démontrée, durée mesurée, checklist et procédure de reprise versionnées.

### P1 — Parcours utilisateur prioritaires et fiabilité

#### P1-01 — Flash publication end-to-end
- Compléter draft → validation → publication → feed → détail → édition/suppression si autorisées.
- Couvrir droits, erreurs réseau, retry idempotent, états pending/failed/success et feedback.
- Vérifier RLS, visibilité, modération et pagination.
- Acceptation : parcours E2E web et offline/reconnect selon périmètre validé.

#### P1-02 — Scan : découverte et confidentialité
- Formaliser le flux de scan/découverte et ses sources.
- Vérifier permission de localisation, précision minimale, révocation et fallback sans permission.
- Limiter stockage/exposition de coordonnées et définir TTL/rétention.
- Tester empty/error/loading, réseau dégradé, doublons et abus.
- Acceptation : tests fonctionnels et privacy; aucun emplacement précis exposé sans finalité/consentement explicite.

#### P1-03 — Radar : adaptateurs, matching et recherche Mission
- Stabiliser contrats des sources et provenance des résultats.
- Gérer timeout, indisponibilité, pagination, déduplication, stale data et erreurs.
- Définir matching mesurable, filtres, ranking explicable et tests de pertinence.
- Connecter le parcours de recherche Mission au domaine et à l’UI de bout en bout.
- Traiter PR #167 (adaptateur public opt-in) comme changement distinct : inspecter checks, sécurité, migrations et design; **ne pas merger sans autorisation explicite**.
- Acceptation : source(s) testée(s), fallback, E2E, opt-in clair et preuves de non-exposition de données privées.

#### P1-04 — En direct : présence et temps réel
- Définir états de présence, heartbeat/TTL, offline, reconnect et multi-device.
- Vérifier découverte et permissions, invité, blocage et abus.
- Préciser si distance exacte est nécessaire; privilégier approximation/zone et minimisation.
- Tester précision, spoofing, fuite de présence et expiration des données.
- Acceptation : tests multi-clients en staging; présence stale éliminée; contrôles privacy démontrés.

#### P1-05 — Accessibilité et mobile réel
- Audit clavier, focus, lecteur d’écran, contraste, taille de cible, erreurs et formulaires.
- Vérifier reduced motion, zoom, orientation, safe areas et tailles d’écran.
- Tester appareils physiques et navigateurs définis (matrice à établir).
- Acceptation : critères WCAG ciblés définis, défauts bloquants corrigés, rapport test appareil joint.

#### P1-06 — PWA/offline cohérent par moteur
- Construire une matrice feature × online/offline/reconnect × navigateur.
- Vérifier cache, version de SW, invalidation, persistance, quotas et mise à jour.
- Documenter capacités offline réelles et états non disponibles.
- Acceptation : tests automatisés et appareils, pas de promesse offline non soutenue.

#### P1-07 — Observabilité et support opérationnel
- Définir erreurs, traces, métriques, correlation IDs et événements sans PII.
- Instrumenter sync, publication, auth, jobs, sources Radar et notifications.
- Définir alertes, seuils, dashboards, runbooks et rétention.
- Acceptation : incident simulé diagnostiqué de bout en bout; données sensibles absentes des logs.

### P2 — Domaines produit à clarifier et compléter

#### P2-01 — Trust Engine
- Séparer règles réellement exécutées, spécifications, signaux et décisions.
- Définir transparence, contestation, faux positifs, biais et auditabilité.
- Ne pas faire de décisions à fort impact sur un score opaque.
- Acceptation : règles versionnées, tests, explainability et garde-fous documentés.

#### P2-02 — UDI
- Clarifier acronyme, valeur utilisateur, source de vérité, modèle de données et dépendances.
- Définir MVP, permissions et critères de sortie avant implémentation.
- Acceptation : spec produit validée, tests de contrat et parcours intégré.

#### P2-03 — Talents
- Définir profil, capacités, matching, confidentialité et parcours d’interaction.
- Déterminer liens avec Trust, Profile, Radar et feed.
- Acceptation : flux MVP, permissions et matching testable.

#### P2-04 — Feed global
- Définir sources, règles de ranking, pagination, fraîcheur, modération et signalement.
- Tester doublons, suppressions, contenu inaccessible et limites.
- Acceptation : feed déterministe sur fixtures, pagination stable et règles de visibilité respectées.

#### P2-05 — Referral
- Définir attribution, expiration, anti-fraude, limites, récompenses éventuelles et analytics.
- Tester réutilisation, self-referral et concurrence.
- Acceptation : règles et tests anti-abus avant activation.

#### P2-06 — Notifications push externes
- Consentement, token lifecycle, opt-out, retries, expiration et gestion fournisseur.
- Éviter contenu sensible sur lockscreen.
- Acceptation : livraison/échec mesurés, révocation effective et privacy review.

#### P2-07 — Vita assistant
- Clarifier rôle, limites, données accessibles, prompt/data boundaries et consentement.
- Définir erreurs, fallback et protection contre données/instructions non fiables.
- Acceptation : tests sécurité, confidentialité, UX et comportement de repli.

#### P2-08 — Analytics
- Taxonomie d’événements, consentement, minimisation, rétention et accès.
- Vérifier absence de coordonnées, identifiants sensibles et payloads non nécessaires.
- Acceptation : plan de tracking versionné et audit d’échantillons en staging.

#### P2-09 — Administration
- Rôles, séparation des tâches, audit trail, actions destructives et récupération.
- Acceptation : tests d’autorisation et journal des actions admin.

### P3 — Optimisation et qualité continue

#### P3-01 — Performance réelle
- Mesurer bundle, routes, démarrage, interactions et WebVitals par device/network.
- Vérifier p75 production et budgets CI; ne pas extrapoler à partir de mesures locales.
- Optimiser uniquement les hotspots prouvés.
- Acceptation : baseline et gains mesurés, budgets protégés.

#### P3-02 — Dépendances, duplication et complexité
- Détecter packages obsolètes/vulnérables, duplication et cycles.
- Examiner dette d’état et modules seulement à partir d’indicateurs.
- Éviter refactor massif sans bénéfice/risque mesuré.
- Acceptation : plan incrémental, tests, changements isolés.

#### P3-03 — Documentation support et runbooks
- Compléter dépannage auth/sync/offline, incidents, restauration, release et support.
- Garder procédures cohérentes avec commandes et environnements réels.
- Acceptation : exercice par personne autre que l’auteur.

## 6. Ordre de travail recommandé

1. **P0-01** confirmer en lecture seule l'historique hosted et la présence éventuelle de coordonnées anciennes; chaîne canonique Supabase déjà déterminée.
2. **P0-02** RLS/grants et tests d’isolation.
3. **P0-03** synchronisation idempotente et scénarios hosted.
4. **P0-04** pipeline reproductible sur commit immuable.
5. **P0-05 / P0-06** staging, rollback, backup et restore.
6. **P1-01** Flash publication intégrée.
7. **P1-02** Scan et privacy.
8. **P1-03** Radar et recherche Mission, décision contrôlée sur PR #167.
9. **P1-04** En direct présence/realtime.
10. **P1-05 / P1-06 / P1-07** accessibilité, offline, observabilité.
11. **P2** traiter chaque domaine avec spec et critères avant implémentation.
12. **P3** optimisations guidées par mesures.

Cet ordre peut être ajusté si un blocage utilisateur, incident de sécurité ou dépendance de produit le justifie; consigner la raison.

## 7. Definition of Done (DoD) commune

Un chantier n’est pas « terminé » parce que le code compile. Il doit, selon son périmètre :

- [ ] avoir un objectif et un périmètre explicites;
- [ ] documenter les invariants et les décisions;
- [ ] inclure tests unitaires/contrats pour logique critique;
- [ ] inclure tests d’intégration pour interfaces touchées;
- [ ] inclure E2E pour parcours utilisateur concerné;
- [ ] couvrir erreurs, retries, offline/reconnect et permissions lorsque pertinents;
- [ ] vérifier sécurité, RLS, confidentialité et données personnelles;
- [ ] exécuter CI et fournir liens/résultats sur SHA exact;
- [ ] mettre à jour documentation, runbook et contrats;
- [ ] inclure migration/rollback si le schéma ou les données changent;
- [ ] prouver staging/device/production selon l’affirmation faite;
- [ ] lister risques résiduels et limitations connues;
- [ ] mettre à jour le statut et la preuve dans ce document.

## 8. Tableau de suivi à maintenir

| ID | Statut | Responsable | PR / commit | Preuve / environnement | Risque résiduel | Dernière mise à jour |
|---|---|---|---|---|---|---|
| P0-01 | En cours — relevé read-only | — | PR #169 / TECH-001 addendum | 37/37 versions Git présentes; schéma Flash et ACL catalogués | 2 versions hosted sans source Git; aucune autre instance connectée certifiée | 2026-12-15 |
| P0-02 | À investiguer — findings catalogués | — | PR #169 / P0-01 addendum | RLS enabled 28/28 tables; default ACL et privilèges vérifiés | TRUNCATE anon/auth sur 9 tables; tests d'isolation API/SQL staging requis | 2026-12-15 |
| P0-03 | À valider | — | PR #61/#68/#69 intégrées; hosted restant | CI locale prouvée, RLS hosted à établir | Validation PostgreSQL réelle manquante | 2026-12-15 |
| P0-04 | À planifier | — | — | — | Reproductibilité non consolidée | 2026-12-15 |
| P0-05 | À planifier | — | — | — | Rollback non exercé | 2026-12-15 |
| P0-06 | À planifier | — | — | — | Restore non démontré | 2026-12-15 |
| P1-01 | À planifier | — | — | — | Publication end-to-end | 2026-12-15 |
| P1-02 | À planifier | — | — | — | Privacy/discovery Scan | 2026-12-15 |
| P1-03 | À planifier | — | PR #167 ouverte à évaluer | — | Sources/matching/opt-in | 2026-12-15 |
| P1-04 | À planifier | — | — | — | Realtime et présence | 2026-12-15 |
| P1-05 | À planifier | — | — | — | Accessibilité/device | 2026-12-15 |
| P1-06 | À planifier | — | — | — | Matrice offline incomplète | 2026-12-15 |
| P1-07 | À planifier | — | — | — | Diagnostic opérationnel | 2026-12-15 |

Ajouter une ligne pour chaque sous-chantier P2/P3 sélectionné; conserver les IDs ci-dessus.

## 9. Références documentaires du dépôt

Les liens ci-dessous sont les références de départ identifiées pendant l’audit; ils ne prouvent pas à eux seuls que tous les comportements sont validés.

- [Architecture governance](https://github.com/dollarstam5/hello-world-project/blob/main/docs/02-architecture/architecture-governance.md)
- [Synchronization / offline / realtime](https://github.com/dollarstam5/hello-world-project/blob/main/docs/02-architecture/synchronization-offline-realtime.md)
- [QUALITY](https://github.com/dollarstam5/hello-world-project/blob/main/docs/06-operations/QUALITY.md)
- [Performance PWA](https://github.com/dollarstam5/hello-world-project/blob/main/docs/06-operations/performance-pwa.md)
- [Release readiness](https://github.com/dollarstam5/hello-world-project/blob/main/docs/06-operations/release-readiness.md)
- [Technical issues](https://github.com/dollarstam5/hello-world-project/blob/main/docs/06-operations/technical-issues.md)
- [Reel implementation status](https://github.com/dollarstam5/hello-world-project/blob/main/docs/03-engines/reel/reel-v1-implementation-status.md)
- [Flash UI implementation](https://github.com/dollarstam5/hello-world-project/blob/main/docs/03-engines/flash/flash-ui-implementation.md)
- [Radar source adapters and coverage](https://github.com/dollarstam5/hello-world-project/blob/main/docs/03-engines/radar/radar-source-adapters-and-coverage.md)

## 10. Historique du document

| Date | Modification | Preuve |
|---|---|---|
| 2026-12-15 | Création du registre d’audit initial et plan de remédiation P0–P3 | PR à renseigner après publication |

---

## 11. Consigne permanente

Avant chaque chantier, relire la section et les références pertinentes, vérifier l’état actuel du code et des PR, et confirmer le périmètre. Après le chantier, actualiser ce registre avec des preuves concrètes. **Ce document organise le travail; il n’autorise pas implicitement les merges, migrations distantes, déploiements ou modifications hors périmètre.**


## 12. Revue de couverture documentaire — seconde passe (2026-12-15)

### Portée et limite

Ré-indexation récursive de la branche main : **249 fichiers Markdown sous docs/** recensés. Inspection des index canoniques, audits globaux, registres techniques et documents structurants de produit, architecture, moteurs, DB et opérations; croisement avec les statuts Radar, Scan, En direct, TECH-001/TECH-011, Sync, navigation, migration documentaire et PROJECT_BIBLE.

**Ce n'est pas une lecture ligne par ligne certifiée des 249 documents ni une revue complète du code.** Les maturités chiffrées précédentes doivent être considérées comme hypothèses qualitatives, non comme scores objectivement mesurés. Aucune suppression/renommage documentaire n'est proposée.

### Corrections de cadrage

1. **Migrations :** Supabase CLI + supabase/migrations est déjà désigné comme canonique; Drizzle historique gelé/non confirmé. Le reste est vérification read-only des environnements et éventuelle exposition passée des coordonnées, pas choix de runner.
2. **Sync :** tests applicatifs et DB locale déjà intégrés. Reste la preuve PostgreSQL/RLS réelle, isolation hosted et convergence; le backlog ne doit pas prétendre que tous les tests sont absents.
3. **Radar :** statut indique que matching automatique, scheduler, veille opérationnelle et alertes ne sont pas actifs. Le chiffre précédent « matching 60 % » est trompeur et doit être interprété comme non certifié, non comme capacité fonctionnelle.
4. **Scan/Flash/Radar local-first :** cross-audit constate que découverte publique dépend de RPC Supabase et Scan utilise Supabase Realtime. Le cache local ne prouve pas la découverte communautaire offline.
5. **PR #167 :** état à vérifier à chaque reprise; ce document n'affirme pas qu'elle est toujours ouverte ni fusionnée.

### Domaines oubliés ou insuffisamment détaillés

| Domaine documentaire | Lacune initiale | Action à inscrire |
|---|---|---|
| Veille engine et charter/API | Absent de l'audit initial; ne pas confondre Veille et Radar | Lifecycle, sources, scheduler, consentement, agrégation collective anti-réidentification et statut runtime |
| Recommendation Engine/API | API spécifiée mais runtime/maturité non évalués | Production des recommandations, explication, feedback, expiry, privacy, biais et tests |
| Communication V1–V3, centre, catalogue, gouvernance | Réduit à notifications/push | Vérifier triggers confirmés, préférences, anti-répétition, i18n, accessibilité, local-first, opt-in |
| Access Mode Manager | Invité traité surtout dans En direct, pas transversal | Visiteur/invité/membre, autorisations serveur, session éphémère, TTL/nettoyage et transition sans rattachement implicite |
| Mission et UJ-01…UJ-07 | Publication/réponse/sélection/action/trust non tracés intégralement | Matrice parcours persona→états→API→domain→UI→événements→tests; retrouver sources UJ-08/09/10 signalées non confirmées |
| 2×2, settings et gestion personnelle | Hub et contrôle autonome des moteurs peu couverts | Parcours d'accès, paramètres, permissions, états, gestion et tests |
| API Auth, UDI, Search, Media, Notifications, Sync, Settings, erreurs/versioning | Surface API trop peu inventoriée | Matrice endpoint→handler→service→policy→test, compatibilité, authZ, validation, pagination, rate limit |
| Data lifecycle / privacy | Retention, export, deletion, logs et caches peu reliés | Inventaire finalité, consentement, accès, TTL, export/suppression/anonymisation, Dexie/outbox/media/backups |
| Fixtures et demo content | Frontière production non traitée | Source/provenance, isolation et guard production; aucun mock qui simule une capacité live |
| Documentation historique et canonique | Migration et incohérences non suivies | Couverture source→canonique, liens, doublons, encoding, UJ absents; préserver les archives et ne rien supprimer sans validation |
| Navigation/back natif | Audit mobile trop générique | Exécuter matrice NAV et test Android/iOS navigateur + PWA, overlay/history/focus/safe areas |
| Performance PostgreSQL | Performance front dominante | EXPLAIN/index/RLS/RPC/pagination/locks/pooling et baseline staging |
| CI/supply chain | Gates et secrets mentionnés sans inventaire complet | permissions workflows, dependency review, provenance artifacts, secret scanning, retention/log access |
| Incident response | Restore seul insuffisant | sévérité, escalade, communication, rollback, postmortem et exercice RPO/RTO |

### Nouveaux chantiers

#### P1-08 — Veille : runtime, lifecycle et confidentialité
**Statut : À planifier · Criticité : élevée**
- Inventorier capacités réellement codées : créer/configurer, démarrer, suspendre, reprendre, modifier, arrêter, prolonger, expirer et archiver.
- Prouver sources consultées, fraîcheur et couverture; aucun résultat/trigger fictif.
- Définir scheduler/jobs, idempotence, quotas, retry, consentement, opt-out et notifications.
- Séparer veille privée et collective; fixer seuils d'agrégation anti-réidentification.
- Ne jamais publier, contacter ou agir au nom de la personne sans confirmation.
- DoD : lifecycle testable, provenance/partial coverage visibles, privacy review et E2E.

#### P1-09 — Arbitrage architecture local-first pour la découverte communautaire
**Statut : Bloqué · Criticité : élevée**
- Résoudre l'écart entre mission offline de PROJECT_BIBLE et discovery publique actuellement RPC/Realtime Supabase.
- Choisir mode dégradé honnête ou distribution locale de projections publiques autorisées.
- Si distribution : scopes, pagination, TTL, tombstones/retrait, consentement, minimisation et convergence.
- DoD : ADR approuvé et matrice online/offline/reconnect fidèle au runtime.

#### P1-10 — Access Mode et sessions invitées
**Statut : À valider · Criticité : élevée**
- Comparer décision client et autorisations server/RLS.
- Tester visiteur, invité éphémère, membre actif, profil incomplet/suspendu/fermé/invérifiable.
- Vérifier cookie HttpOnly, secret opaque, empreinte, expiration, révocation, nettoyage, abuse/rate-limit.
- DoD : tests négatifs serveur; aucune mutation membre via session guest; purge TTL prouvée.

#### P1-11 — Mission et journeys bout-en-bout
**Statut : À planifier · Criticité : élevée**
- Trace UJ-01…UJ-07 : persona, préconditions, transitions, API/domain, UI, events, tests et erreurs.
- Localiser les sources UJ-08/09/10 indiquées non confirmées.
- Couvrir publication, réponse, sélection, validation action, confiance, annulation/litige si défini, notifications et consentement.
- DoD : parcours prioritaires traçables, E2E et gaps explicitement listés.

#### P2-10 — Recommendation Engine : runtime et gouvernance
**Statut : À planifier · Criticité : moyenne/élevée**
- Vérifier endpoints implémentés versus spécifiés.
- Définir sources, score, justification, expiration, feedback et retrait.
- Prévenir inférences sensibles, biais, manipulation, feedback loops et cross-user leakage.
- DoD : moteur reproductible sur fixtures, authZ, explicabilité et tests qualité/privacy.

#### P2-11 — Communication unifiée
**Statut : À planifier · Criticité : moyenne/élevée**
- Vérifier onboarding, notices, suggestions, confirmations, erreurs, notifications et centre.
- Relier triggers à événements métier confirmés; préférences et anti-spam.
- Harmoniser FR/EN, accessibility, opt-in assistant et local-first.
- DoD : trigger catalog testé; aucune notification d'état fictif ni duplication.

#### P2-12 — Lifecycle des données personnelles
**Statut : À planifier · Criticité : élevée**
- Inventorier coordonnées, présence, Trust, analytics, logs, cache, outbox, backups et fournisseurs.
- Pour chaque donnée : finalité, consentement, accès, retention, export, suppression et anonymisation.
- Tester suppression compte et propagation (cloud, Dexie, sync, media, notifications, backups selon politique).
- DoD : data lifecycle matrix et tests retention/deletion; risques approuvés.

#### P2-13 — Contrats API et couverture des consommateurs
**Statut : À planifier · Criticité : moyenne/élevée**
- Couvrir Auth, UDI, Search, Media, Notifications, Sync, Settings, Error Catalog, versioning et APIs domaines.
- Vérifier contrat runtime, authN/authZ, validation, erreurs, pagination, rate limits et compatibilité.
- DoD : endpoint→handler→service→policy→test; APIs seulement spécifiées marquées non livrées.

#### P2-14 — Demo data et frontières production
**Statut : À planifier · Criticité : moyenne**
- Vérifier fixtures, seeds, provenance, isolation tenant et absence de seed involontaire en prod.
- Guard contre mocks/stubs/placeholder qui présentent un parcours incomplet comme live.
- DoD : CI/config guard et tests de séparation.

#### P2-15 — Performance PostgreSQL
**Statut : À planifier · Criticité : moyenne/élevée**
- Mesurer budgets, index, requêtes, RLS, fonctions, pagination, locks et pooling.
- Scénarios staging réalistes, p95/p99 et volumes représentatifs.
- DoD : baseline, plans EXPLAIN et budgets/gates.

#### P2-16 — Navigation/back sur appareils
**Statut : À planifier · Criticité : moyenne**
- Exécuter matrices conformité et native back Android/iOS browser + PWA.
- Tester overlays, 2×2, centre communication, preview profil, focus, safe areas, gestes, background/relaunch.
- DoD : PASS/FAIL/BLOCKED par device/OS/build et preuves attachées.

#### P2-17 — Canonicalisation documentaire et cohérence
**Statut : À planifier · Criticité : moyenne**
- Comparer sources historiques et références canoniques sans supposer consolidation intégrale.
- Corriger liens, chemins, UJ manquants, encoding, doublons et contradictions.
- Actualiser index et ownership; aucune suppression/renommage sans autorisation.
- DoD : traçabilité source→canonique→sections→décision et liens vérifiés.

#### P2-18 — CI et supply-chain
**Statut : À planifier · Criticité : moyenne/élevée**
- Vérifier permissions minimales, secrets, dependency review, provenance artifacts, rétention et logs.
- Distinguer CI locale de validation hosted/device.
- DoD : matrice de gates et preuves; workflows least-privilege.

#### P2-19 — Incident response et continuité
**Statut : À planifier · Criticité : moyenne/élevée**
- Définir severity, triage, escalation, communication, rollback et postmortem.
- Exercice incident sync/RLS ou indisponibilité fournisseur.
- DoD : runbook exercé, chronologie, RTO/RPO mesurés et actions correctives.

### Matrice globale de couverture à maintenir
- Vision/UX : vision, personas, onboarding, journeys, navigation, langage, design system, accessibility.
- Architecture : frontières de domaines, front/back, access mode, offline/realtime, AI et communication.
- Engines : Flash, Scan, Radar, En direct/Reel, Veille, Trust, Recommendation, Mission, Talents, 2×2, Profile.
- API : Auth, UDI, Search, Media, Notifications, Sync, Settings, Error Catalog, versioning et domaines.
- Data/security : schema, dictionary, grants, RLS, transaction patterns, migrations, receipts, location privacy, retention/deletion.
- Operations : CI/reproducibility, release, deployment, observability, performance, restore, incident response, PWA lifecycle.
- Governance : AI rules, architecture rules, demo data, docs canonicalization, archives et dependency/security review.

## 13. Références complémentaires de la revue
- Global audit P0.11.1 : ../02-architecture/GLOBAL_AUDIT.md
- TECH-001 migrations : ../04-database/migration-chain-reconciliation.md
- TECH-011 Drizzle : ../04-database/tech-011-drizzle-chain-status.md
- Sync idempotency : ../04-database/sync-idempotency-verification.md
- Documentation coverage : ../07-annexes/documentation-content-coverage.md
- Documentation migration map : ../07-annexes/documentation-migration-map.md
- Project Bible : ../07-annexes/PROJECT_BIBLE.md
- Scan/Flash/Radar cross-audit : ../03-engines/scan/scan-flash-radar-cross-audit.md
- Radar status : ../03-engines/radar/radar-v1-implementation-status.md
- Veille charter : ../03-engines/veille/engine-charter.md
- Recommendation API : ../03-engines/recommendation/11._Recommendation_API.md
- Communication governance : ../01-product/communication-system-governance-v1-v3.md
- Access Mode Manager : ../02-architecture/access-mode-manager.md
- Navigation matrix : ../07-annexes/navigation-compliance-matrix.md
- Native back test plan : ../07-annexes/native-back-navigation-device-test-plan.md

## 14. Historique révisé
| Date | Modification | Preuve |
|---|---|---|
| 2026-12-15 | Création initiale P0–P3 | PR #169 |
| 2026-12-15 | Revue couverture 249 Markdown indexés; recalibrage migrations/Sync; ajout Veille, Recommendation, Communication, Access Mode, Mission, API, privacy, local-first, documentation et device navigation | PR #169 mise à jour |


## 15. Résultats d'exécution P0-01 — vérification hébergée en lecture seule (2026-12-15)

### Environnement vérifié
- Projet Supabase : **Vitalis**, région `eu-west-1`, PostgreSQL 17.11, état `ACTIVE_HEALTHY`.
- Le compte connecté ne retourne qu'un projet correspondant à Vitalis; la vérification ne certifie pas l'existence d'environnements externes non connectés (autre organisation, projet, staging privé ou instance Lovable).
- Méthodes : liste Supabase des migrations enregistrées; catalogue PostgreSQL (`information_schema`, `pg_class`, `pg_proc`, `pg_policies`, ACL/default ACL); table Storage et policies. Toutes les requêtes SQL exécutées ici étaient des SELECT/catalogue. **Aucun SQL mutatif, migration, seed, déploiement ou modification de configuration n'a été exécuté.**

### Parité des versions
- `main` contient **37 fichiers SQL** dans `supabase/migrations/`.
- L'historique Supabase hébergé contient **39 versions**.
- **Les 37 versions canoniques du dépôt sont toutes présentes dans l'historique distant** (parité de version/timestamp, pas preuve que le contenu SQL du fichier a été identique à celui exécuté).
- Deux entrées distantes n'ont pas de fichier SQL correspondant dans l'arbre Git de `main` ni dans les chemins de migration inspectés :
  - `20261120001000 — 20261120001000_enable_flash_publication`
  - `20261213090000 — media_storage_bucket`
- La migration initiale partage le timestamp `20260826014443`, mais son libellé distant `initial_application_schema_20260826014443` diffère du suffixe du fichier canonique Git (UUID). À documenter comme divergence de métadonnées, pas comme preuve d'un schéma différent.
- Aucun commit Git trouvé par recherche exacte `enable_flash_publication`; la source historique de cette migration reste inconnue. Ne pas prétendre que son SQL exact est récupéré.

### Flash — schéma et données hébergés
- `public.flashes` a RLS activé et **ne contient pas** les colonnes legacy `latitude`, `longitude`, `accuracy_meters`.
- `public.flash_private_locations` existe, RLS activé; ses colonnes de coordonnées sont dans la table privée. Sa politique SELECT authenticated impose `author_id = auth.uid()`; anon n'a aucun privilège de table sur cette table.
- Les comptages agrégés retournent **0 ligne dans public.flashes et 0 dans flash_private_locations** au moment de la vérification. Cela limite la conclusion sur d'anciennes données : l'absence de colonnes legacy est vérifiée, mais il n'existe actuellement aucune ligne à examiner pour un éventuel historique d'exposition.
- Les tests et le catalogue confirment les fonctions attendues : `scan_public_flashes` est SECURITY DEFINER, reçoit les coordonnées visiteur, valide latitude/longitude, rayon (jusqu'à 50 km dans le RPC partagé), catégorie/texte, respecte les limites de portée de l'auteur et ne retourne pas les coordonnées exactes; `scan_nearby_flashes` est un wrapper invoker avec plafond 2 km.
- `publish_flash` est SECURITY DEFINER et EXECUTE est accordé à authenticated seulement; son corps vérifié exige auth.uid(), propriétaire du Flash, statut draft, valide le contenu et les coordonnées, écrit dans la table privée et publie dans la même transaction. Son commentaire catalogué confirme le contrat « Authenticated owner-only atomic draft publication… ». La version SQL source correspondant à l'entrée distante `enable_flash_publication` reste toutefois absente du dépôt.
- `set_flash_location` n'est pas exécutable par anon/authenticated; `transition_flash` est exécutable par authenticated.
- `list_public_flashes` n'est pas exécutable par anon/authenticated. **Ce n'est pas un drift** : la migration canonique `20261113009000_flash_scan_author_scope.sql` et le test pgTAP `142_flash_scan_author_scope.test.sql` révoquent explicitement le feed global sans coordonnées visiteur, afin qu'il ne contourne pas la portée choisie par l'auteur.

### Storage
- Les buckets `avatars` et `media` existent et sont tous deux privés; limites MIME et tailles sont définies dans le catalogue.
- Les policies hébergées correspondent à la migration canonique : avatars lisibles par les membres authentifiés, écritures/suppressions owner-folder; média strictement owner-folder.
- Le journal distant `media_storage_bucket` n'a pas de migration SQL versionnée correspondante. Les effets visibles (buckets et paramètres) sont prouvés, leur procédure historique de création ne l'est pas.
- Le fichier Drizzle `0003_migration.sql` qui remplace la policy avatar par une lecture owner-only **n'est pas reflété dans les policies hébergées** : la policy `avatars readable by members` est toujours présente, `avatars owner select` absente. Cela concorde avec le chemin Supabase canonique, mais ne démontre pas l'usage historique de Drizzle dans un autre environnement.

### Drizzle et sources hors chemin canonique
- `src/supabase/migrations/` compte toujours six artefacts; le fichier Mission est un Markdown contenant du SQL, non un fichier migration raw.
- Le journal Drizzle de `main` contient désormais **5 entrées** (`0000` à `0004`), pas 3 comme le rapport TECH-011 antérieur. `0003` modifie la policy avatars; `0004` crée des tables/fonctions Reel qui chevauchent des migrations Supabase canoniques.
- Aucun runner Drizzle n'a été trouvé dans scripts/workflows examinés. L'état hébergé actuel ne montre pas la policy avatars modifiée par 0003; néanmoins, aucun journal indépendant ne peut exclure un runner externe/manuel historique.
- Les migrations Radar optional-area `20261118001000` et `20261206001000` reprennent toutes deux l'assouplissement de la zone; conserver l'historique, mais documenter la redondance et son intention.

### Finding de privilèges transverses — à transférer/traiter dans P0-02
- Les `pg_default_acl` du schéma `public` pour les créateurs `postgres` et `supabase_admin` accordent des privilèges étendus aux rôles API (`anon`, `authenticated`, `service_role`) sur tables, séquences et fonctions. Sur les tables existantes, les ACL effectives montrent TRUNCATE pour anon et authenticated sur 9 tables applicatives : `audit`, `flashes`, `media`, `missions`, `notifications`, `posts`, `profiles`, `udi`, `user_roles`.
- Les **28 tables ordinaires** du schéma `public` ont RLS activé (0 table sans RLS dans le contrôle catalogue). RLS ne protège pas TRUNCATE; la documentation Supabase/PostgreSQL précise que TRUNCATE n'est pas filtré par RLS et qu'anon/authenticated ne disposent pas d'une connexion SQL directe. Le constat est donc un **sur-privilège de configuration et un risque de défense en profondeur**, pas une vulnérabilité REST exploitée démontrée.
- Recommandation : examiner le réglage « Automatically expose new tables » et les default ACL du rôle postgres, puis passer aux grants explicites minimaux, avec tests de non-régression. Ne pas toucher aux default ACL du rôle géré supabase_admin sans procédure/documentation Supabase applicable.

### Conclusion P0-01
**Partiellement établi, non clos.** L'environnement connecté confirme les timestamps canoniques et le schéma Flash actuel sécurisé contre la présence des colonnes legacy, mais la provenance de deux migrations distantes reste non versionnée, la migration initiale a un libellé différent et aucun environnement tiers n'a été vérifié. Le prochain acte recommandé est de reconstruire/valider une source versionnée pour `enable_flash_publication` à partir des effets catalogués (en l'étiquetant reconstruction, jamais récupération de l'original), puis d'établir la méthode supportée pour versionner la configuration Storage de `media_storage_bucket`. Ensuite, replay local sur base jetable et comparaison. Aucun SQL distant ne doit être exécuté pour « réparer » l'historique.

### Références de validation
- TECH-001 : `../04-database/migration-chain-reconciliation.md`
- TECH-011 : `../04-database/tech-011-drizzle-chain-status.md`
- Supabase securing API / default privileges : https://supabase.com/docs/guides/api/securing-your-api
- PostgreSQL RLS (TRUNCATE non couvert) : https://www.postgresql.org/docs/current/ddl-rowsecurity.html


### Backfill documentaire P0-01 — provenance sans falsification

Le dossier `docs/04-database/p0-01-hosted-migration-provenance-2026-12-15.md` formalise les effets catalogués et les preuves manquantes pour les deux entrées hosted orphelines. **Aucun SQL historique n'a été reconstitué ni ajouté à `supabase/migrations/`**, car les catalogues établissent l'état courant, pas l'intégralité du script initial (grants temporaires, ordre, opérations secondaires et provenance). Cela évite d'attribuer à tort une migration rétroactive à un fichier spéculatif. Le statut P0-01 demeure ouvert : récupération des sources originales ou décision documentée d'une nouvelle migration de convergence après replay local, revue et mandat distinct. Aucun changement hosted.


---

## 16. Réconciliation des PR #170 et #171 — 2026-12-16

Cette section met à jour le registre à partir des changements réellement intégrés à `main` et du statut final des PR. Elle distingue les livraisons fusionnées, les tests présents et les propositions abandonnées. Une couverture partielle ne clôt pas un chantier.

### PR #170 — validation NULL de la publication Flash

**Statut de la PR : fusionnée** le 2026-12-16 à 01:09:43 UTC.  
**Commit de merge :** `f881c9dda059839b83b94c07329fe860b334313a`.  
**Branche source :** `fix/flash-publish-null-validation`.

Travaux intégrés :
- Migration additive `supabase/migrations/20261215220700_flash_publish_null_validation.sql` : la fonction `publish_flash` rejette explicitement `scope IS NULL` et `urgency IS NULL`, en plus des contrôles de validation déjà présents.
- Test pgTAP `supabase/tests/database/141_flash_lifecycle.test.sql` : deux cas de régression vérifient le rejet de ces valeurs NULL; le plan passe de 7 à 9 assertions.
- `scripts/check-reproducibility.ts` : le diagnostic de divergence entre artefacts fournit désormais des candidats de contenus logiques (chemins, empreintes, longueurs et aperçus).

Preuves de validation consultées :
- Le commit de fusion est associé à un workflow `Quality` terminé avec conclusion `success`.
- Les fichiers de migration, test et script sont intégrés à `main`.

Portée et limites :
- Cette correction ferme le défaut ciblé de validation NULL dans `publish_flash`; elle ne certifie pas à elle seule le parcours Flash complet.
- Le diagnostic de reproductibilité est amélioré, mais cela ne constitue pas la certification du pipeline P0-04 sur SHA immuable.
- Le test lifecycle rappelle que le privilège EXECUTE de `publish_flash` reste volontairement retiré à `authenticated` tant que le déploiement du Scan tenant compte du scope n'est pas assuré. La publication utilisateur de bout en bout reste donc à valider.
- Aucun déploiement ni changement de base hébergée n'est revendiqué par cette PR.

Mise à jour du registre :
- **P1-01 — Flash publication end-to-end : partiellement couvert.** La validation SQL de deux champs obligatoires est corrigée; feed, détail, erreurs, retry, droits et parcours E2E restent à prouver.
- **P0-04 — Pipeline reproductible : contribution partielle seulement.** Le diagnostic du contrôle est plus exploitable; les gates et la reproduction complète sur SHA immuable restent à réaliser.
- **P0-01 — Migrations : aucune clôture.** La migration additive est versionnée, mais elle ne résout pas les deux migrations hébergées sans source SQL documentées dans P0-01.

### PR #171 — invariant Haversine

**Statut de la PR : fermée sans fusion** le 2026-12-16 à 00:12:40 UTC.  
**Branche source :** `test/scan-haversine-clamp-regression`.

La PR ajoutait une assertion pgTAP sur le clamp Haversine de l'intermédiaire dans `scan_public_flashes`. Son motif de fermeture indique explicitement que l'implémentation effective a été remplacée par la migration PostGIS utilisant `ST_Distance` / `ST_DWithin`. Le clamp Haversine n'est donc plus un invariant de la fonction effective et le changement proposé n'a pas été fusionné.

La couverture de régression à retenir est celle déjà présente dans `supabase/tests/database/144_flash_scan_postgis_prefilter.test.sql`, citée dans la fermeture de la PR #171. Elle cible le préfiltrage PostGIS, plutôt que l'ancien calcul Haversine.

Mise à jour du registre :
- **Ne pas reporter le clamp Haversine comme correction ouverte** pour l'implémentation Scan actuelle.
- **P1-02 — Scan : découverte et confidentialité : partiellement couvert, non clos.** Les tests SQL existants couvrent des invariants de scope et de géospatial (notamment les tests 142 et 144); consentement, révocation, rétention, fallback UX, appareils et validation privacy de bout en bout restent à vérifier.
- La PR #171 n'est pas une livraison intégrée et ne doit pas être comptée comme telle.

### Synthèse de couverture après #170 / #171

| Chantier du registre | État après réconciliation | Preuve / travail restant |
|---|---|---|
| P0-01 — Historique migrations | Toujours ouvert | #170 ajoute une migration versionnée; les deux entrées hosted sans source et la provenance restent à résoudre. |
| P0-02 — RLS, grants et isolation | Toujours ouvert | Aucune certification supplémentaire apportée par #170 ou #171. |
| P0-03 — Idempotence Sync | Toujours à valider | Aucune preuve nouvelle apportée par ces PR. |
| P0-04 — Validation reproductible | Partiellement contribué, non clos | Diagnostic amélioré dans #170; pipeline complet sur SHA immuable à établir. |
| P1-01 — Flash end-to-end | Partiellement couvert, non clos | Rejet NULL couvert par #170; parcours complet et activation contrôlée restent à valider. |
| P1-02 — Scan et confidentialité | Couverture SQL renforcée, non clos | Tests scope/geospatial 142 et 144; validation privacy et parcours réel incomplets. |
| Clamp Haversine | Non retenu pour la fonction actuelle | #171 fermée sans fusion, supersédée par l'implémentation PostGIS. |

### Garde-fous de suivi

- Ne pas refaire la correction NULL de #170 sans nouveau défaut reproductible.
- Ne pas rouvrir le clamp Haversine comme tâche sur la fonction Scan actuelle; réévaluer seulement si l'implémentation effective réintroduit Haversine.
- Ne pas assimiler les tests SQL à une certification E2E, staging, appareil ou production.
- Aucun statut P0/P1 n'est marqué **Terminé** par cette réconciliation.
- Aucun changement Supabase hébergé, déploiement ou modification de privilèges n'est autorisé par cette mise à jour documentaire.
