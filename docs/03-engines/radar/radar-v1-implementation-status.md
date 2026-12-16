# Radar — état d'implémentation V1

**Statut :** gestion privée des critères enregistrés raccordée à la base locale et à la synchronisation. La recherche automatique, les correspondances et les alertes ne sont pas encore actives.

## Capacités disponibles dans l'interface

- Enregistrer une veille privée avec une intention, une zone textuelle approximative, un rayon et une durée.
- Modifier une veille tant qu'elle est au statut brouillon.
- Annuler une veille après confirmation.
- Conserver les modifications dans la base locale ; elles sont envoyées par le mécanisme de synchronisation habituel lorsqu'il est disponible.
- Consulter les veilles enregistrées du compte connecté.

Les rayons autorisés sont 1, 3, 5, 10, 25 et 50 km. Une veille dure de 3 à 90 jours. Aucun GPS précis n'est demandé par ce formulaire.

## Architecture raccordée

- Contrat : `packages/core-contracts/src/radar.ts`.
- Règles de durée et de cycle de vie : `packages/core-logic/src/radar.ts`.
- Stockage local IndexedDB : table `radars` de `packages/core-db/src/schema.ts`.
- Dépôt offline-first : `packages/core-db/src/radar-repository.ts`.
- Synchronisation : `radars` figure dans `SYNCED_TABLES`; les transitions de statut passent par la fonction PostgreSQL `command_radar`.
- Sécurité : table privée, RLS propriétaire et fonction de commande dans `docs/04-database/legacy-sql-artifacts/src-supabase-migrations/20260912010000_secure_radar_lifecycle.sql`.
- Tests existants : contrat, cycle de vie et RLS ; le mapping des commandes de synchronisation est couvert par `src/tests/radar/radar-command.test.ts`.

## Limites explicites

- Aucun moteur de correspondance automatique n'est raccordé.
- Aucun traitement planifié ne parcourt encore les Flash, missions ou autres sources pour produire des correspondances.
- Aucune alerte Radar n'est envoyée.
- La page ne fabrique ni résultat, ni distance calculée, ni compteur de correspondances.
- Le statut enregistré décrit le cycle de vie de la veille ; il ne prouve pas qu'une recherche automatique s'exécute en arrière-plan.

## Suite nécessaire

1. Ajouter le moteur de correspondances avec des critères explicites et des tests déterministes.
2. Ajouter le traitement planifié et les règles d'expiration/revalidation.
3. Ajouter les alertes internes, puis les notifications push uniquement si autorisées.
4. Ajouter les vues de résultats avec provenance, date et accès à la ressource d'origine.
5. Vérifier les politiques RLS, les tests d'isolation entre propriétaires et le fonctionnement offline avant d'activer ces capacités.

Ne pas présenter Radar comme une veille automatique tant que ces étapes ne sont pas livrées et vérifiées.

## Première intégration publique Flash — périmètre proposé

- Scan expose une fonction serveur POST validée par Zod (`scanNearby`) qui appelle la RPC autorisée `scan_public_flashes` via le service neutre `discoverPublicFlashes`.
- Cette projection publique (`ScanResult`) ne contient pas le corps Flash. Radar ne doit donc pas la convertir en `FlashRecord` ni inventer du contenu : un matcher dédié ne compare que les termes du titre public et garde la distance fournie par Scan comme donnée d'affichage, pas comme preuve de pertinence textuelle.
- Périmètre de première PR : matcher pur sur résultats `ScanResult`, tests unitaires et documentation. Pas encore de déclenchement UI Radar, géolocalisation, persistance des résultats, Mission, scheduler ni alertes.
- L'appel effectif depuis Radar nécessitera une action utilisateur explicite, consentement géolocalisation au moment de la recherche et validation des contraintes radius/limit côté serveur. Ne pas dériver latitude/longitude d'areaLabel.
- Le matcher dédié et ses tests sont une étape préparatoire; ils ne signifient pas que la découverte Radar est activée dans le produit.


## Revue complémentaire du runtime — découverte publique ponctuelle

Une revue complémentaire du code actuel (branche main) a identifié un parcours de découverte publique Flash déclenché depuis l'interface Radar, ce qui nuance le périmètre historique décrit ci-dessus :

- Le composant RadarPublicFlashDiscovery.tsx expose une action de découverte ponctuelle depuis une veille active/en surveillance.
- Le parcours utilise la géolocalisation du navigateur au lancement et appelle le service partagé discoverPublicFlashes.
- Le service public-flash-discovery.server.ts appelle la RPC scan_public_flashes et mappe une projection publique (ScanResult), avec limite demandée par le client.
- Le matcher radar-public-flash-matcher.ts compare les termes à partir des champs de projection publique, notamment le titre, et filtre selon catégorie, rayon/expiration et seuil lexical.
- Les résultats sont présentés dans RadarMatchesPanel.tsx avec score, termes appariés, source, extrait/distance et date.

**Qualification exacte :** il s'agit d'une recherche Flash ponctuelle explicitement lancée par l'utilisateur, utilisant sa position actuelle. Ce n'est pas une recherche historique à longue portée, ne prouve pas la prise en charge de zones distantes personnalisées, n'exécute pas une veille planifiée et n'établit pas une surveillance automatique continue. La projection publique ne contient pas le corps Flash ; Radar ne doit pas inventer ni enrichir les données absentes.

### Ajustement de l'état précédent

Le paragraphe de périmètre initial indiquant « pas encore de déclenchement UI Radar » est historique et n'est plus exact pour cette intégration Flash ponctuelle. Le matcher et l'appel UI sont raccordés pour ce cas limité. En revanche, l'orchestration générale, le scheduler, les notifications et les sources historiques restent non livrés.

### Comparaison à la cible unifiée

| Capacité cible | Runtime observé | Statut |
| --- | --- | --- |
| Recherche texte immédiate Flash | action utilisateur, projection publique, matcher lexical | Partielle/limitée |
| Reformulation IA avant validation | pas identifiée dans le parcours Radar inspecté | À construire |
| Sources multiples (Flash, Mission, historique) en recherche utilisateur | matcher pur peut traiter Flash/Mission fournis, mais orchestration de recherche générale non raccordée | À construire |
| Zones distantes indépendantes de la position GPS | le parcours public actuel utilise le GPS navigateur | À construire |
| Résultats expliqués et affinage guidé | panel expose score/termes/source ; suggestions de critères non identifiées | Partiel |
| Conversion de recherche en veille programmée | pas de planificateur ni de conversion complète constatés | À construire |
| Scheduler, nouvelles détections et notifications | non constatés | À construire |
| Consentement bilatéral et conversation suite à signalement auteur | non constatés dans Radar | À construire |



## Documents de cible et de validation

La cible unifiée et ses critères de réalisation sont détaillés dans [spécification produit](./radar-unified-product-spec.md), [cycle de vie](./radar-search-watch-lifecycle.md), [sécurité/consentement](./radar-alerts-consent-security.md) et [roadmap/acceptance](./radar-acceptance-roadmap.md). Ces documents décrivent la cible et ne changent pas les capacités runtime recensées ci-dessus.

## Documentation de conception complémentaire

- [Contrats d'adaptateurs, normalisation, provenance, couverture et déduplication](./radar-source-adapters-and-coverage.md).
- [Pipeline de matching, critères bloquants, ranking, explications et benchmark](./radar-matching-ranking-evaluation.md).

Ces documents sont des spécifications cible et ne certifient pas l'activation runtime des sources ou du moteur.


## Matrice d'intégration approfondie

La revue des contrats de données et du parcours effectif est consignée dans [l'inventaire runtime des sources](./radar-source-runtime-inventory.md). Flash public via Scan est le chemin ponctuel confirmé ; Mission reste non démontrée comme flux Radar autorisé malgré sa prise en charge par une fonction matcher pure.


## Revue transversale

Consulter la [revue de cohérence documentaire Radar](./radar-documentation-coherence-review.md) pour les ambiguïtés C1–C10, les décisions préalables et les dépendances de mise en œuvre.
