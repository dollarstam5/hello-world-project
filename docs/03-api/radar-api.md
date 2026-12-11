# Radar API

Canonical API document for radar and discovery flows.

## Implementation status

The endpoints in the historical contract are target behavior, not proof of current runtime routes. Consult [API contract status and runtime mapping](./contract-runtime-status.md) before assuming a Radar endpoint is available.

## Legacy references

- [`docs/03-engines/radar/9. Radar API.md`](<../03-engines/radar/9. Radar API.md>)


## Décision produit — interface Radar unifiée

Recherche et Veille sont deux modes complémentaires dans une interface unique. Le contrat cible devra distinguer :
- une exécution ponctuelle de recherche (requête validée, sources, zones/rayons, résultats et provenance) ;
- une veille programmable attachée à l'intention (fréquence, durée, règles d'alerte, état et runs) ;
- l'action explicite de conversion d'une recherche en veille ;
- les ajustements/suggestions de critères acceptés par l'utilisateur ;
- le consentement et le flux de mise en relation éventuel.

Les routes REST citées dans les documents historiques ne sont pas confirmées comme runtime. Ne pas les considérer comme implémentées sans mapping de handlers et tests. Le parcours Flash ponctuel actuellement observé est une fonction serveur/RPC partagée, non preuve que les endpoints historiques ci-dessus existent.


## Spécification cible complémentaire

Le modèle produit, les états de runs, le cycle de vie, les consentements, les exigences de sécurité et la roadmap sont définis dans les [documents Radar](../03-engines/radar/radar-unified-product-spec.md), [cycle de vie](../03-engines/radar/radar-search-watch-lifecycle.md), [alertes et sécurité](../03-engines/radar/radar-alerts-consent-security.md) et [acceptation](../03-engines/radar/radar-acceptance-roadmap.md). Ils constituent un contrat cible à implémenter et ne certifient pas l'existence de routes runtime.
