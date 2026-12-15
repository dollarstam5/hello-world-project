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
| Radar — matching | 60 % | Règles explicites, tests de pertinence et absence de doublons |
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

#### P0-01 — Réconcilier les migrations SQL et leur historique
**Statut : À planifier · Criticité : critique**

- Inventorier toutes les sources de migrations, notamment `supabase/migrations`, `src/supabase/migrations` et `drizzle/migrations`.
- Déterminer quelles migrations sont canoniques, appliquées, dupliquées, divergentes ou historiques.
- Vérifier l’ordre, les dépendances, les noms, les effets non réversibles et les écarts entre environnements.
- Examiner les évolutions de schéma de données sensibles, notamment exposition publique vs modèle privé et coordonnées exactes.
- Documenter le chemin de migration autorisé avant toute exécution.
- **Ne pas déplacer, supprimer, renommer ou exécuter des migrations distantes sans plan approuvé.**
- Livrables : inventaire, matrice d’état par environnement, plan de réconciliation, validation CI.
- Acceptation : installation depuis base vierge et upgrade d’un snapshot représentatif réussissent sans divergence; état cible et rollback documentés.

#### P0-02 — Certifier RLS, grants et isolation des données
**Statut : À planifier · Criticité : critique**

- Cartographier tables, rôles, grants, policies RLS et fonctions SQL.
- Revoir `SECURITY INVOKER` / `SECURITY DEFINER`, search_path, privilèges et fonctions exposées.
- Tester anonymes, utilisateurs A/B, propriétaires, admins et accès non authentifiés.
- Vérifier les données de localisation, profils, missions, présence et contenus publics.
- Ajouter tests négatifs d’accès croisé et d’élévation de privilèges.
- Acceptation : tests d’isolation automatisés passent sur environnement staging réel; aucune lecture/écriture inter-utilisateur non autorisée; preuve attachée.

#### P0-03 — Idempotence et robustesse de synchronisation hosted
**Statut : À planifier · Criticité : critique**

- Vérifier receipts/identifiants de mutation, déduplication et traitement des retries.
- Tester timeout après commit, réponse perdue, replay, double clic, ordre inversé et reconnexion.
- Définir comportement en conflit, limites de retry, backoff et dead-letter/erreur permanente.
- Vérifier que les opérations locales ne sont ni perdues ni appliquées plusieurs fois.
- Acceptation : suite de tests déterministes démontre exactly-once effect (ou sémantique équivalente documentée) pour les mutations critiques et convergence sans duplication.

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

1. **P0-01** inventaire migrations (aucune migration distante exécutée pendant l’analyse).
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
| P0-01 | À planifier | — | — | — | Migrations divergentes possibles | 2026-12-15 |
| P0-02 | À planifier | — | — | — | Isolation RLS non certifiée | 2026-12-15 |
| P0-03 | À planifier | — | — | — | Replay/doublons hosted | 2026-12-15 |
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
