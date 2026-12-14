# Radar — roadmap et critères d'acceptation

Roadmap cible, pas engagement de livraison. Valider priorités et dépendances avant code.

## Phase 0 — contrat
- [ ] Valider spécification et décisions ouvertes.
- [ ] Définir sources V1, droits, couverture, rétention.
- [ ] Définir Intent/IntentVersion/SearchRun/Watch/WatchRun/Match/Alert/Interest.
- [ ] Mapping non destructif depuis modèle et états existants.
- [ ] API/commandes, événements, idempotence, erreurs, quotas.
- [ ] Cadence, scheduler, coûts, notification et consentement.

Exit : contrat relu, décisions/owners identifiés, aucune route fictive présentée active.

## Phase 1 — recherche ponctuelle
- [ ] Source Flash actuelle qualifiée et projection testée.
- [ ] Source, zone, rayon et temporalité explicites; GPS facultatif.
- [ ] Critères/reformulation et confirmation avant run.
- [ ] Runs idempotents avec états queued/running/partial/completed/failed/cancelled.
- [ ] Résultats provenance/date/raison/limites.
- [ ] Déduplication et source partielle.
- [ ] Affinage versionné et relance manuelle.
- [ ] Aucun résultat fabriqué si source indisponible.

Exit : tests unitaires/intégration; couverture affichée conforme au réel; RLS validée.

## Phase 2 — veille
- [ ] create/confirm/pause/resume/reconfigure/cancel/expire.
- [ ] Scheduler/worker, lease/heartbeat, retries bornés, dead-letter/observabilité.
- [ ] Scan incrémental ou stratégie explicite.
- [ ] Version criteria liée à chaque run.
- [ ] Match dédupliqué; needs_attention pour source/permission bloquée.
- [ ] Inbox in-app persistante obligatoire : alerte par nouveau match, états nouvelle/consultée, masquage et accès propriétaire.
- [ ] Historique et prochaine échéance provenant du scheduler réel.
- [ ] Tests races, expiration et idempotence.

Exit : fonctionne application fermée selon promesse; runs auditables; panne/retard visibles.

## Phase 3 — canaux externes et enrichissement des alertes
- [ ] Préférences des canaux externes.
- [ ] Push/email (SMS éventuel) opt-in, uniquement avec intégrations réellement disponibles.
- [ ] Dédup, regroupement/digest et seuils avancés.
- [ ] Pause/expiration/révocation respectées.
- [ ] Payload externe sans fuite; livraison distincte de lecture.

Exit : tests doublons, permissions, révocation, payload et désabonnement; l'Inbox V1 reste disponible indépendamment des canaux externes.

## Phase 4 — consentement et conversation
- [ ] Demande d'intérêt distincte d'un match.
- [ ] Consentements bilatéraux contextualisés.
- [ ] Refus/silence/retrait/expiration définis.
- [ ] Conversation/Mission après validations seulement.
- [ ] Permissions profil, audit, anti-spam/abus.

Exit : tests refus, silence, replay, révocation et cross-user; aucune ouverture implicite.

## Phase 5 — portée et optimisation
- [ ] Archives historiques avec droits/index/rétention.
- [ ] Multi-zones sans GPS courant.
- [ ] Sources multiples, couverture et partial results.
- [ ] Classement calibré et limites transparentes.
- [ ] Quotas, coûts, performance, observabilité et contrôles.

Exit : métriques de couverture, fraîcheur et précision; aucune promesse d'exhaustivité.

## Matrice transverse
| Domaine | Tests |
|---|---|
| Intention | brouillon incomplet, conflit, versions, suppression |
| Autorisation | anonyme, owner, autre user, worker, permission révoquée |
| Recherche | double clic, timeout, partial, zéro résultat, doublon, relance |
| Géographie | GPS refusé, lieu manuel, multi-zones, rayon invalide, zone distante |
| Scheduler | retard, concurrence, expiration en cours, pause/reprise, quota |
| Notifications | dedup, opt-out, push off, contenu sensible, échec |
| Consentement | match, demande, refus, silence, double accord, retrait, expiration |
| Offline | brouillon local, conflit sync, replay, divergence client/serveur |
| Observabilité | corrélation intent/run/source, logs filtrés, erreurs visibles |

## Mesures à instrumenter (sans objectifs inventés)
Délai médian/p95; taux partial/échec par source; fraîcheur; feedback pertinence/faux positifs; dédup; latence et doublons notifications; retards scheduler; conversion Recherche→Veille et annulations; intérêt mutuel/refus/abus sans révélation individuelle.

## Definition of Done
Radar est « complet » uniquement pour un périmètre explicite et vérifié : interface unifiée, états/run/historique distincts; sources/couverture documentées; scheduler/alertes réels et observables; consentement, permissions, RLS/tests; gestion claire partial/retard/expiration; runtime/contrats/tests alignés; aucune capacité cible annoncée sans preuve.

## Matrice de traçabilité exigences → preuves

| Exigence | Preuve minimale attendue avant statut livré |
|---|---|
| Confirmation utilisateur | test UI/API prouvant aucun run sans confirmation et que paramètres présentés correspondent au payload |
| Couverture | snapshot/log structuré des sources, bornes temporelles et zones réellement interrogées |
| Match expliqué | fixtures vérifiées; critères bloquants respectés; raison reproductible et champs inconnus visibles |
| Historique | test de version démontrant qu'un run conserve les critères utilisés malgré édition ultérieure |
| Scheduler | test worker application fermée, lease/retry, retard observable et run unique pour créneau |
| Alertes | test de dedup, opt-out, payload filtré, retry sans double notification |
| Consentement mutuel | tests des deux acteurs, refus/silence/revocation, aucune création de conversation anticipée |
| Confidentialité | RLS négative, audit d'accès, vérification projections/logs et notification sans fuite |
| Offline | tests conflits de versions, commandes pending et action serveur non confirmée |
| Expiration | test frontière timezone/DST et absence de run/notification après expiry |

## Gate avant ouverture à des utilisateurs

Un déploiement pilote requiert : feature flag et cohortes limitées; observabilité/alerting et kill switch; limites quotas et coûts; runbook de panne source/scheduler; procédure support et signalement; politique de rétention validée; test de migration/rollback; vérification d'accessibilité et UX mobile; analyse des abus/spam et mécanisme de blocage; métriques sans collecte excessive de données.


## Contrat décisionnel associé

Voir [contrat d'intention et de décision de match](./radar-intent-and-match-decision-contract.md) pour le versioning de l'intention, les hard gates, les états unknown/needs-review, les preuves, la couverture, la déduplication et les critères d'acceptation.


## Revue transversale

Consulter la [revue de cohérence documentaire Radar](./radar-documentation-coherence-review.md) pour les ambiguïtés C1–C10, les décisions préalables et les dépendances de mise en œuvre.

## Décision C8 — contraintes spatiales et temporelles V1

Les critères d'acceptation doivent vérifier séparément rayon, validité de l'intention, expiration du Watch, fenêtre de recherche, profondeur historique de la source et cadence. Les valeurs runtime actuelles (rayons **1/3/5/10/25/50 km**, durée **3–90 jours**) restent applicables uniquement aux parcours/adaptateurs qui les supportent réellement; elles ne doivent pas être présentées comme des limites universelles. La cadence et la profondeur historique sont documentées indépendamment. Aucun statut « livré » pour le Suivi ou pour une couverture historique ne peut être déduit de ces seules valeurs.

## Décision C9 — critères d'acceptation du matching V1

- [ ] Le score du matcher Flash est explicitement présenté comme lexical, jamais comme probabilité ou confiance calibrée.
- [ ] Le seuil runtime `0,5` n'est pas promu au rang de seuil universel.
- [ ] Un critère satisfait/contredit est appuyé par un champ source réellement disponible, autorisé et traçable.
- [ ] Les champs absents, non interrogés ou non exposés restent inconnus; aucun hard gate ne s'appuie sur eux.
- [ ] Le contrat `EvidenceResult`, les versions matcher/normaliseur, fixtures et benchmark annoté sont validés avant tout ranking enrichi ou score calibré.
- [ ] Les tests couvrent champs manquants, contradictions, négations, projection publique réduite et reproductibilité.

La validation C9 ne change pas le matcher runtime.

## Décision C10 — gate d'acceptation de Mission

- [ ] Mission reste absente des sources et résultats Radar V1 tant qu'un adaptateur autorisé n'est pas démontré.
- [ ] La politique de découvrabilité distingue explicitement public, partagé, organisation, rôle et propriétaire.
- [ ] Un adaptateur et un endpoint/RPC réels appliquent les contrôles d'accès côté serveur.
- [ ] Des tests RLS négatifs prouvent qu'un autre utilisateur ne peut pas découvrir une Mission privée, y compris via compte, extrait, compteur, raison, alerte ou log exposé.
- [ ] La projection candidate ne contient que les champs strictement autorisés.
- [ ] Les droits et la disponibilité sont revalidés avant détail et interaction.

La capacité du matcher générique à comparer `MissionRecord` ne satisfait aucun de ces critères à elle seule. Mission est exclue de Radar V1 jusqu'à validation de tous les points. Décision documentaire; aucun changement runtime.

## Plan d'implantation

Le séquencement proposé, les dépendances, gates, tests transversaux, critères pilote et stratégie de rollback sont détaillés dans le [plan d'implantation Radar](./radar-implementation-plan.md). Ce plan est préparatoire et ne constitue pas une autorisation de modifier le runtime.


## Amendement de décision produit C10 — Mission publique incluse au périmètre Radar V1

**Décision proposée dans la PR documentaire :** réouvrir C10 et inclure les Missions explicitement publiques et ouvertes comme source candidate Radar V1, sous réserve d'un adaptateur sécurisé. Cela ne signifie pas que l'intégration runtime existe déjà.

Critères d'acceptation cumulatifs avant activation :
- [ ] Politique serveur canonique identifie sans ambiguïté les Missions réellement publiques et découvrables; les Missions privées, partagées à portée restreinte, assignées, supprimées, rétractées ou expirées restent exclues.
- [ ] Adaptateur Radar Mission dédié utilise une fonction serveur/RPC autorisée; aucune lecture directe du cache IndexedDB ou de la table synchronisée privée comme catalogue de candidats.
- [ ] Authentification/autorisation et filtrage de visibilité sont appliqués côté serveur avant matching, compte, snippet, raison, ranking ou alert.
- [ ] Projection candidate minimale approuvée (au minimum ID stable, titre public, statut public, dates et champs explicitement découvrables; brief complet, identifiants de compte et données assignee exclus par défaut).
- [ ] Tests RLS négatifs démontrent qu'un autre utilisateur ne peut pas découvrir Mission privée/restreinte via résultat, total, extrait, score, explication, notification, cache ou logs.
- [ ] Revalidation d'accès/visibilité avant détail et interaction; suppression/retrait invalide les caches et les alertes futures.
- [ ] Tests fixtures public/private/assigned/expired/deleted, pagination, doublons, partial/errors, permission revoked et isolation cross-user.
- [ ] Inventaire runtime et matrice de couverture actualisés avec preuve du handler/RPC, schéma, politiques et tests.

Le matcher générique MissionRecord déjà présent peut être réutilisé seulement après validation de l'adaptateur et de la projection; il ne constitue pas à lui seul la source. Le scope Mission V1 est donc **public-only, gated, non activé tant que les critères ne sont pas verts**. Aucune mise en relation automatique ni ouverture de conversation n'est ajoutée.
