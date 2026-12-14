# Radar — plan d'implantation sans engagement de livraison

**Statut :** plan préparatoire proposé, aligné sur les décisions C1–C10 et la revue documentaire finale du 11 décembre 2026.  
**Portée de ce document :** séquencement, dépendances, critères d'entrée/sortie, tests, sécurité et stratégie de livraison. Ce document n'autorise aucune modification du code, migration, activation de fonctionnalité ou déploiement. Chaque phase devra être explicitement autorisée avant son démarrage.

## 1. Résumé exécutif

L'implantation doit partir du périmètre réellement démontré, et non de la vision complète :

- **Recherche V1 :** découverte ponctuelle de Flash publics via le parcours Scan déjà raccordé, autour de la position actuelle du navigateur et après autorisation explicite. La projection publique réduite est la seule entrée candidate de ce parcours.
- **Suivi V1 :** à construire. Il exige un scheduler/worker réel, des exécutions auditables et une Inbox Radar persistante obligatoire pour chaque nouveau match dédupliqué.
- **Mission :** exclue de Radar V1 (C10). Le matcher générique capable de comparer un `MissionRecord` n'est pas un adaptateur ni une autorisation de découverte.
- **Hors V1 :** lieux nommés, coordonnées choisies, zones multiples, archives/historique externe, autres sources non raccordées, notifications externes par défaut, ranking calibré ou sémantique avancé.
- **Mise en relation :** aucun contact, partage de données privées ou ouverture de conversation à partir d'un match. Tout niveau ultérieur exige le consentement progressif distinct de chaque personne concernée.

Le premier objectif n'est donc pas « construire tout Radar », mais livrer progressivement un périmètre vérifiable, transparent sur sa couverture et fermé par défaut côté confidentialité.

## 2. Principes non négociables

1. Une seule interface Radar, avec deux modes UX : **Recherche** ponctuelle et **Suivi** programmé. « Veille » désigne le moteur/agrégateur distinct.
2. Les quatre gates restent distinctes : SaveDraft, Synchronisation, StartSearch, ConfirmWatch.
3. Séparer les objets Intent/IntentVersion, SearchRun, Watch, WatchRun, Match et Alert. Un statut d'objet ne prouve jamais qu'un traitement s'est exécuté.
4. Vérifier l'autorisation et la découvrabilité avant normalisation, matching, ranking ou exposition; revalider avant détail et interaction.
5. Les données manquantes ou non exposées restent inconnues. Le score lexical Flash et son seuil runtime 0,5 ne sont ni probabilité ni confiance calibrée.
6. Aucun élargissement de zone, de période, de source ou de divulgation sans présentation et confirmation explicites.
7. L'Inbox in-app est obligatoire pour Suivi V1. Push/email/SMS sont séparés, opt-in et conditionnés à une intégration réelle.
8. Une permission GPS ponctuelle ne vaut ni suivi continu ni autorisation de réutilisation pour Suivi.
9. Les intentions, critères et historiques Radar restent privés; ils ne deviennent jamais des candidats publics par défaut.
10. Mission reste exclue de V1; aucune lecture de données Mission privées/synchronisées comme candidats.
11. Aucun état « livré » sans preuve runtime, tests, observabilité et critères de sortie documentés.

## 3. Périmètre proposé

### Inclus dans le premier périmètre livrable

- Brouillon privé partiel et synchronisation avec validation distincte.
- Recherche ponctuelle Flash public selon le parcours réellement supporté par Scan.
- Confirmation avant exécution, provenance, fraîcheur, projection affichée, couverture et limites.
- Historique des SearchRun et version de l'intention utilisée.
- Suivi programmé uniquement après contrat, scheduler, contrôles de permissions et expiration.
- Inbox Radar persistante, owner-only, états nouvelle/consultée et masquage.
- Déduplication et idempotence des runs et alertes.
- Tests RLS, tests de projection, gestion des erreurs partielles et mécanismes d'arrêt.

### Exclus ou différés

- Mission et toute source sans adaptateur et politique de découverte prouvés.
- Lieu nommé, coordonnées saisies, multi-zones et géolocalisation continue.
- Recherche historique ou promesse d'exhaustivité.
- Canaux externes sans intégration et opt-in explicites.
- Contact, conversation, divulgation de coordonnées ou création de Mission automatique.
- Ranking multi-signal/calibré ou sémantique avant EvidenceResult versionné et benchmark annoté.

## 4. Phases et portes de décision

### Phase 0 — Contrats et préparation (bloquante)

**Objectif :** transformer les décisions C1–C10 en contrats techniques vérifiables avant toute évolution runtime.

Travaux à spécifier :
- Matrice de traçabilité exigence → objet → opération logique → handler réel → permission → test → preuve.
- Modèles et transitions versionnés : Intent/IntentVersion, SearchRun, Watch, WatchRun, Match, Alert; règles de suppression/rétention.
- Mapping legacy RadarRecord/status, champs conservés/dérivés, compatibilité, migration progressive et rollback. Aucun mapping implicite.
- Matrice API canonique : méthode/chemin ou commande réelle, handler, auth, ownership, permissions, schémas, erreurs, idempotence, disponibilité et tests. Ne pas inventer de routes à partir de verbes métier.
- Contrats de couverture et d'évidence pour ScanResult; préciser dates, champs, limites et cas de projection absente.
- Contrat Alert : clé de déduplication, transitions, mise à jour, masquage, rétention et accès.
- Contrat scheduler : cadence, fuseaux/DST, lease, heartbeat, retries, expiration, concurrence, reprise, quotas et kill switch.
- Politique de logs, audit, observabilité, rétention, suppression, export et support.
- Owners, risques, estimation et plan de livraison par lots à approuver.

**Sortie exigée :** revue d'architecture et sécurité signée; contrats cohérents avec C1–C10; scénarios de migration/rollback testables; aucune route ou intégration supposée active. Pas de code avant approbation explicite de la Phase 0.

### Phase 1 — Recherche ponctuelle Flash (première capacité produit)

**Objectif :** rendre fiable et explicable le parcours ponctuel déjà raccordé, sans lui attribuer de couverture supérieure.

Travaux :
- Séparer brouillon, synchronisation et confirmation de recherche.
- Présenter l'intention interprétée, les critères obligatoires/préférences/exclusions/inconnues, source et périmètre effectifs.
- Déclencher uniquement après confirmation et permission de géolocalisation contextuelle.
- Utiliser la projection publique ScanResult; ne pas reconstruire un FlashRecord complet, ni inventer corps, coordonnées ou attributs absents.
- Rendre provenance, date disponible, rayon/périmètre réellement interrogé, limites, erreurs partielles et absence de résultat explicites.
- Conserver SearchRun, version d'intention, état, sources et paramètres effectifs; garantir l'idempotence et l'historique.
- Conserver le matcher Flash actuel comme baseline lexicale limitée; ne pas afficher 0,5 comme probabilité.

**Tests de sortie :** confirmation obligatoire; refus/échec GPS; payload invalide; projection réduite; champ inconnu; source vide/partielle/indisponible; timeout/retry/double clic; droits owner/cross-user; stabilité déterministe; aucun détail privé; couverture réelle présentée.

**Sortie exigée :** recherche ponctuelle testée en environnement contrôlé, couverture honnête et aucune dépendance à Mission ou à un historique non disponible.

### Phase 2 — Fondation Suivi et exécution planifiée

**Objectif :** transformer une intention confirmée en Watch exécutable, sans simulation de scheduler.

Travaux :
- Implémenter seulement après validation du contrat Watch/WatchRun et de ConfirmWatch.
- Définir cadence, date de début, expiration, fuseau, fenêtre temporelle de contenu et sources/périmètres autorisés séparément.
- Scheduler/worker réel avec leases, heartbeats, retries bornés, idempotence, limites de concurrence, annulation prioritaire et dead-letter.
- Enregistrer chaque WatchRun, critères/version, couverture, résultat, retard, erreur et prochaine échéance issue du scheduler réel.
- Revalider propriétaire, permissions, sources et expiration à chaque exécution.
- Gérer pause, reprise, reconfiguration, annulation, expiration et needs_attention sans faux statut de succès.

**Tests de sortie :** exécution application fermée; deux workers concurrents; retry/replay; pause et annulation en cours; expiration pendant run; fuseaux/DST; permission révoquée; source indisponible; quotas; retard visible; aucun run après expiration.

**Sortie exigée :** démonstration d'un Suivi réellement exécuté en arrière-plan et auditable. Une valeur de durée existante ne prouve pas l'existence du scheduler.

### Phase 3 — Matching contrôlé et Inbox persistante

**Objectif :** notifier dans Radar les nouveaux matchs autorisés, sans contact ni divulgation supplémentaire.

Travaux :
- Formaliser EvidenceResult versionné, provenance, champs utilisés et états satisfied/contradicted/unknown.
- Garder les hard gates avant le ranking; aucun score ne compense une interdiction ou un critère bloquant.
- Construire des fixtures annotées, benchmark reproductible et tests de régression avant d'enrichir le ranking.
- Définir la clé de déduplication d'un match et d'une alerte, les mises à jour matérielles et la gestion des réapparitions.
- Créer une alerte Inbox persistante pour chaque nouveau match dédupliqué d'un Watch actif.
- Implémenter états nouvelle/consultée, masquage, accès owner-only et projection minimale autorisée.
- Distinguer détection, création d'alerte, affichage et lecture.

**Tests de sortie :** alertes uniques sous retry/concurrence; aucun match non autorisé; projection sans fuite; statut lu/masqué; update sans duplication; source retirée/expirée; permission révoquée; unknown correctement rendu; benchmark et reproductibilité.

**Sortie exigée :** Inbox fonctionnelle indépendamment de push/email/SMS; aucune action de mise en relation déclenchée par le match.

### Phase 4 — Sécurité, consentement et mise en relation (jalon séparé)

**Objectif :** ne concevoir une demande d'intérêt ou un canal de conversation qu'après spécification détaillée.

Travaux :
- Définir étapes exactes, données divulguées, destinataires, canaux, expirations et conséquences d'un retrait.
- Obtenir un consentement distinct, explicite et contextualisé de chaque partie pour chaque niveau de divulgation et chaque ouverture de canal.
- Vérifier côté serveur les preuves concordantes avant toute divulgation/action.
- Définir anti-spam, blocage, signalement, audit et support.
- Aucune identité complète, coordonnée privée, conversation ou Mission par défaut.

**Tests de sortie :** refus, silence, expiration, retrait, replay, consentement d'une seule partie, scope/canal différent, cross-user, aucun accès ou message avant double accord requis.

**Sortie exigée :** décision produit et sécurité spécifique autorisant ce jalon. Il peut être reporté après la V1 Recherche/Suivi.

### Phase 5 — Extensions futures (hors V1)

À traiter comme projets séparés avec leurs propres contrats et preuves :
- nouvelles sources et archives historiques avec droits/rétention/couverture;
- lieux nommés, coordonnées choisies et zones multiples;
- canaux externes opt-in;
- enrichissement sémantique et ranking calibré;
- toute réouverture éventuelle de Mission par nouvelle décision produit et validation de tous les critères C10.

## 5. Dépendances critiques

| Dépendance | Bloque | Preuve attendue |
|---|---|---|
| Mapping legacy + rollback | migration Intent/Watch | table normative, tests de migration et restauration |
| Contrat API canonique vérifié | clients et workers | handlers réels, auth, schémas, erreurs, idempotence, tests |
| Projection Scan et couverture | Recherche Flash | fixtures réelles, contrat des champs et limites |
| EvidenceResult + benchmark | ranking enrichi | version, corpus annoté, protocole et régressions |
| Scheduler réel | Suivi | run worker fermé, leases, retries, retard et expiration |
| Contrat Alert + Inbox | alertes Suivi | dédup, transitions, RLS, projection et tests |
| RLS et audit | tous les jalons | tests négatifs cross-user et revue des fuites indirectes |
| Rétention/suppression | stockage et conformité | politique approuvée et tests d'effacement/invalidation |

## 6. Plan de test transversal

- **Contrats :** validation schéma, compatibilité versions, erreurs, idempotence, transitions interdites.
- **Permissions :** anonyme, propriétaire, autre utilisateur, rôle serveur/worker, révocation, accès direct et indirect.
- **Données :** champs absents, projection partielle, contradiction, fraîcheur, source supprimée, données malformées.
- **Recherche :** confirmation, GPS refusé, timeout, partial, zéro résultat, retry, doublon et affinage versionné.
- **Suivi :** application fermée, concurrence, retard, pause/reprise, expiration, fuseaux et quotas.
- **Alertes :** déduplication, lecture/masquage, retry, payload minimal, Inbox indépendante des canaux externes.
- **Consentement :** double accord, refus, silence, expiration, retrait, replay et scope/canal.
- **Offline/synchronisation :** conflit, rejeu, divergence client/serveur et commandes non confirmées.
- **Observabilité :** corrélation Intent/Run/Source, logs sans query privée, alertes d'incident et runbook.

## 7. Livraison progressive et rollback

Pour chaque jalon :
1. définir owner, périmètre et feature flag;
2. valider migrations et rollback sur environnement non-production;
3. exécuter tests unitaires, intégration, RLS, sécurité et charge pertinente;
4. faire une revue UX/accessibilité et vérifier que les limites de couverture sont compréhensibles;
5. activer en interne puis sur cohorte pilote limitée;
6. surveiller erreurs, latence, partials, coûts, retard scheduler, doublons et incidents sécurité;
7. conserver un kill switch pour arrêter collecte, worker ou canal sans détruire les brouillons/historiques;
8. élargir uniquement après critères mesurés et décision explicite.

Le rollback doit arrêter les futurs traitements et notifications, préserver l'audit nécessaire, empêcher les workers anciens de reprendre des jobs et restaurer les données sans réactiver les permissions révoquées. Les effets sur les données déjà partagées doivent suivre la politique de rétention approuvée.

## 8. Critères de lancement pilote

- Phase 0 et contrats approuvés.
- Périmètre source et géographique clairement affiché.
- RLS négative et tests de projection validés.
- Observabilité, quotas, coûts, runbooks, support et kill switch opérationnels.
- Plan de migration/rollback testé.
- Aucun bug bloquant de confidentialité, permission ou idempotence.
- UX mobile/accessibilité et politique de rétention revues.
- Métriques minimisées et absence de données sensibles dans logs/notifications.

## 9. Décisions qui restent à prendre avant le premier sprint

Ce document ne choisit pas à la place des responsables :
- ordre exact et taille des lots Phase 0/1;
- responsables techniques/produit/sécurité et reviewers;
- schémas définitifs et compatibilité des versions;
- cadence initiale du Suivi, fuseaux et limites de charge;
- politique de rétention/suppression et traitement des données déjà partagées;
- seuils d'acceptation chiffrés, uniquement après baseline mesurée;
- date, cohorte et conditions du pilote.

## 10. État et autorisation

**État actuel : plan préparatoire uniquement.** Aucun code, schéma, migration, test runtime, feature flag, worker ou déploiement n'est modifié ou activé par ce document.

Le démarrage de chaque phase nécessite une autorisation explicite. L'approbation de ce plan ne vaut pas autorisation de commencer le code. Mission reste exclue de Radar V1 conformément à C10.

## Références

- [Spécification produit unifiée](./radar-unified-product-spec.md)
- [Cycle de vie Recherche/Suivi](./radar-search-watch-lifecycle.md)
- [Sécurité, consentement et alertes](./radar-alerts-consent-security.md)
- [Contrat API canonique](../../03-api/radar-api.md)
- [Adaptateurs et couverture](./radar-source-adapters-and-coverage.md)
- [Inventaire runtime](./radar-source-runtime-inventory.md)
- [Matching et évaluation](./radar-matching-ranking-evaluation.md)
- [Roadmap et critères d'acceptation](./radar-acceptance-roadmap.md)
- [Revue finale de cohérence](./radar-documentation-coherence-review.md)


## Décision produit amendée — Mission publique acceptée dans V1, activation conditionnelle

La portée produit réouvre C10 : Radar V1 pourra découvrir les Missions **explicitement publiques et ouvertes**. Les Missions privées, partagées à portée restreinte, assignées, fermées, supprimées, rétractées, expirées ou à visibilité inconnue demeurent exclues.

Cette évolution de scope ne remet pas en cause le séquencement de Phase 0 et ne justifie pas de recommencer toute la phase. Ajouter à la matrice de traçabilité un adaptateur Mission dédié, sa source de vérité serveur, projection minimale, contrôle d'accès avant matching, revalidation avant détail, couverture, pagination et tests RLS négatifs. Le matcher générique MissionRecord ne prouve pas l'intégration et ne doit pas recevoir de records privés synchronisés.

**Gate de livraison :** ne considérer Mission activée qu'après preuve d'un handler/RPC réel, filtrage public côté serveur, isolation cross-user (résultats, compteurs, extraits, alertes, logs), gestion statut/expiration/retrait, tests et observabilité. Pas de contact/conversation automatique. Cette PR documentaire ne change aucun runtime.
