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
- [ ] Historique et prochaine échéance provenant du scheduler réel.
- [ ] Tests races, expiration et idempotence.

Exit : fonctionne application fermée selon promesse; runs auditables; panne/retard visibles.

## Phase 3 — alertes
- [ ] Inbox in-app et préférences.
- [ ] Dédup, regroupement/digest et seuil.
- [ ] Push/email opt-in et intégrations réellement disponibles.
- [ ] Pause/expiration/révocation respectées.
- [ ] Payload externe sans fuite; livraison distincte de lecture.

Exit : tests doublons, permissions, révocation, payload.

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