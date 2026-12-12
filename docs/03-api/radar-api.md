# Radar API

Canonical API document for radar and discovery flows.

## Statut canonique et gouvernance API

Ce fichier est l'unique référence canonique du contrat API Radar. Les autres documents ne peuvent pas définir un contrat concurrent.

## Implementation status

The endpoints in the historical contract are **historical proposals, not verified runtime routes**. No route is considered available until this document maps it to a real handler and records authentication, ownership/permissions, request/response schemas, errors, idempotency, availability status and tests. Consult [API contract status and runtime mapping](./contract-runtime-status.md); absence of proof means **unverified**, not implemented.

## Legacy references

- [`docs/03-engines/radar/9. Radar API.md`](<../03-engines/radar/9. Radar API.md>)


## Décision produit — interface Radar unifiée

Recherche et Suivi sont deux modes complémentaires dans une interface unique. Le contrat cible devra distinguer :
- une exécution ponctuelle de recherche (requête validée, sources, zones/rayons, résultats et provenance) ;
- un suivi programmé attaché à l'intention (fréquence, durée, règles d'alerte, état et runs) ;
- l'action explicite de conversion d'une recherche en suivi ;
- les ajustements/suggestions de critères acceptés par l'utilisateur ;
- le consentement et le flux de mise en relation éventuel.

Les routes REST citées dans les documents historiques ne sont pas confirmées comme runtime. Ne pas les considérer comme implémentées sans mapping de handlers et tests. Le parcours Flash ponctuel actuellement observé est une fonction serveur/RPC partagée, non preuve que les endpoints historiques ci-dessus existent.


## Spécification cible complémentaire

Le modèle produit, les états de runs, le cycle de vie, les consentements, les exigences de sécurité et la roadmap sont définis dans les [documents Radar](../03-engines/radar/radar-unified-product-spec.md), [cycle de vie](../03-engines/radar/radar-search-watch-lifecycle.md), [alertes et sécurité](../03-engines/radar/radar-alerts-consent-security.md) et [acceptation](../03-engines/radar/radar-acceptance-roadmap.md). Ils constituent un contrat cible à implémenter et ne certifient pas l'existence de routes runtime.


## Décision C6 — source canonique et statut des routes

Les verbes métier (create SearchRun, confirm/pause Watch, request interest, revoke consent, etc.) décrits dans les spécifications Radar sont des **opérations logiques**, pas des routes confirmées. Le document historique [9. Radar API.md](../03-engines/radar/9.%20Radar%20API.md) est conservé pour traçabilité; ses routes GET /radar, GET /radar/{id} et POST save/hide/report sont **legacy/propositions historiques non vérifiées** et ne doivent pas être utilisées comme contrat client.

Toute route existante ou nouvelle doit être inscrite ici uniquement après vérification du handler et de ses contrôles. La matrice de preuve doit inclure méthode/chemin ou commande, handler, authentification, ownership/permissions, schémas entrée/sortie, erreurs, idempotence, statut et tests. Aucun second contrat API n'est autorisé.
