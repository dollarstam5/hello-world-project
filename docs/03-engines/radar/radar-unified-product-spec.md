# Radar — spécification produit unifiée Recherche & Veille

**Nature :** spécification cible, à valider avant implémentation. Rien dans ce document ne certifie une capacité runtime.

## Vision
Radar est un espace unique où une personne formule un besoin, l'explore maintenant, puis peut choisir de le surveiller. Recherche et Veille partagent une intention, mais leurs exécutions sont séparées et visibles.

Principes : confirmation explicite; aucune activité automatique simulée par un statut; provenance et fraîcheur visibles; suggestions jamais appliquées silencieusement; brouillon privé incomplet permis; résultats présentés comme pistes et non garanties.

## Interface commune
Composer, clarifier, fiche validable, résultats, veille programmée, historique et détail d'une correspondance sont des vues/actions du même espace Radar. Recherche et Veille ne sont pas deux applications. Les résultats d'un run ponctuel ne sont pas confondus avec des détections nouvelles de la veille.

## Modèle d'intention
Une intention peut contenir propriétaire, formulation originale et reformulation approuvée, critères inclus/exclus, catégories, sources autorisées, temporalité, zones/rayons, stratégie de classement, confidentialité, statut, version et dates. Les valeurs inconnues restent inconnues. Aucun lieu, disponibilité, identité ou caractéristique sensible n'est inventé. Le brouillon incomplet reste sauvegardable.

## Recherche ponctuelle
Radar interprète et reformule la demande, différencie critères obligatoires, préférences, exclusions et éléments inconnus, puis affiche les sources/périodes accessibles. L'utilisateur corrige et confirme avant lancement.

Chaque SearchRun conserve identifiant, version de l'intention, horodatage, sources, périmètre effectif, état, métriques et erreurs partielles. L'action est idempotente (double clic/retry ne crée pas de run dupliqué).

Chaque résultat, selon la source, expose référence stable, provenance, date d'observation et publication distinctes, critères satisfaits/non satisfaits/inconnus, explication de pertinence, zone/distance uniquement si calculée à partir de données autorisées, fraîcheur et limites. Déduplication par identité source-objet, pas par simple ressemblance textuelle.

L'affinage (terme, exclusion, rayon, zone, période, source) crée une nouvelle version et un nouveau run. Radar présente l'impact attendu; un élargissement significatif demande accord. Historique conservé.

## Veille programmable
La conversion confirme sources, zones, cadence, fenêtre/expiration, seuil, déduplication, notifications, quotas et limites. La prochaine exécution n'est annoncée que si le scheduler l'a effectivement enregistrée. Chaque WatchRun est traçable. La stratégie delta doit être documentée et son exhaustivité ne doit pas être supposée.

La veille expire, est annulée ou passe en attention si une permission/source nécessaire est révoquée. Pause et reprise sont distinctes; reprise vérifie configuration et échéance.

## Longue portée
Le terme doit être décomposé en trois axes :
- historique : profondeur temporelle réellement indexée ;
- géographie : zones et limites effectives ;
- sources : domaines/types effectivement connectés.
Droits, rétention, quotas et permissions peuvent limiter la couverture. Radar ne promet pas d'exhaustivité du web ni des contenus privés.

## Intérêt et mise en relation
Un match ne permet pas à lui seul d'accéder aux coordonnées privées, d'envoyer un message, de créer une conversation ou une Mission. Si interaction supportée, les parties acceptent séparément et explicitement; silence/expiration/refus ne valent pas consentement. Données révélées limitées au minimum et au contexte autorisé.

## États fonctionnels proposés
Intent : draft, ready, archived. SearchRun : queued, running, partial, completed, failed, cancelled. Watch : pending_confirmation, scheduled, paused, needs_attention, expired, cancelled. WatchRun : queued, running, partial, completed, failed, skipped.

Ce modèle sépare les responsabilités et ne remplace pas immédiatement les états legacy. Mapping et migration explicites requis.

## Dégradations
Source indisponible : résultat partiel et raison. Permission manquante : demander au moment utile sans empêcher le brouillon. Quota : exposer limite et prochaine disponibilité. Critères contradictoires : demander une décision. Zéro résultat signifie « aucun trouvé dans la couverture consultée », jamais « rien n'existe ». Scheduler en retard : afficher dernière exécution réelle et retard.

## Non-objectifs
Radar n'est pas un outil de surveillance individuelle ou de géolocalisation continue, ne consulte pas de contenu privé sans permission, ne garantit pas la disponibilité/exactitude des sources et ne contacte personne sans action explicite.

## Décisions ouvertes
Sources V1; permissions et couverture; cadence/quotas; rétention des runs; pertinence/seuils; canaux de notification; expiration des demandes d'intérêt; garanties du scheduler; migration des statuts actuels.