# Audit transversal Scan, Flash et Radar — 13 décembre 2026

## Portée

Revue statique de la branche `feat/scan-manual-public-place`. Aucun build, Vitest, SQL local ou test d'appareil n'a été exécuté pendant cet audit.

## Scan

- **Rayon adaptatif ajouté** : premier appel à 1 km; si le serveur retourne moins de 5 lignes sources, un second appel unique est effectué à 2 km. Pas de boucle et aucun rayon >2 km. L'historique enregistre le rayon réellement exécuté.
- **Contrat texte aligné** : la RPC SQL partagée rejette les textes >120 caractères. Le schéma Scan, l'UI, la relecture historique et l'appel Radar ont été alignés sur 120 (auparavant l'interface acceptait 160, ce qui causait une erreur serveur possible).
- **Plafond de 2 km** : validation Zod (1..2) et RPC dédiée `scan_nearby_flashes` qui délègue au RPC partagé; migration SQL uniquement préparée dans la PR #162, non appliquée.
- **GPS / lieu manuel** : géolocalisation navigateur ou sélection d'un POI nommé via Geoapify. Le provider est appelé côté serveur, timeout 5 s, cache mémoire TTL 5 min/100 clés, max 5 suggestions; validation `result_type=amenity` et coordonnées.
- **Historique** : Dexie local, 3 jours, 50 entrées max, sans coordonnées GPS persistées; l'identification/auth Supabase a été retirée du hook d'historique.

### Risques / travaux restants

- La recherche publique Scan runtime utilise toujours Supabase RPC via `public-flash-discovery.server.ts`; realtime Scan utilise un canal Supabase Realtime.
- La recherche de lieu Geoapify nécessite `GEOAPIFY_API_KEY`; présence/configuration et quotas n'ont pas été vérifiés. Cache process-local non partagé et pas de rate limit utilisateur visible dans le code inspecté.
- La couche RPC exposée utilise une projection publique minimale et retourne une distance arrondie; le SQL d'origine applique la distance brute et limite aussi par le rayon de publication de l'auteur. Les coordonnées précises restent dans `flash_private_locations` côté serveur.
- Tests écrits mais non exécutés; migration non appliquée.

## Flash

- Flux local/offline : `useLiveFlashes` lit le dépôt Dexie local.
- Flux en ligne de proximité : demande GPS puis Server Function Flash indépendante, appelant le service partagé `discoverPublicFlashes`; rayon feed = 50 km.
- Les résultats RPC sont convertis en projection publique `PublicFlash` sans corps ni coordonnées précises. Les éléments locaux peuvent être présentés comme fallback/pending.
- Mutations archive : authentification requise et commande propriétaire `transition_flash`.
- Le flux local seul ne constitue pas un index public exhaustif : l'audit des notes de sync indique un modèle owner-scoped. Les Flash d'autres utilisateurs ne sont donc pas garantis dans le cache local hors ligne.

## Radar

- Les critères Radar sont conservés localement et synchronisés selon le repository/sync.
- Une action manuelle de découverte Flash existe : demande GPS, appel RPC publique, matcher lexical sur titre/projection, panel de correspondances.
- Le parcours est **ponctuel et GPS courant**, pas une veille automatique/programmée, pas un scheduler, pas une notification ni une couverture multi-source exhaustive.
- Le RPC public autorise radius jusqu'à 50 km; le Scan cap 2 km n'est pas injecté dans Flash/Radar. Le test de frontière vérifie cette séparation.
- Mission et historiques ne sont pas raccordés comme source Radar publique; ne pas utiliser les records sync privés comme candidats.

## Exigence « local-first / Supabase plus tard » — blocage d'architecture

Le stockage de l'historique est local-first, mais la découverte publique de Scan/Flash/Radar n'est **pas** entièrement locale aujourd'hui : elle dépend d'une RPC Supabase et Scan écoute Supabase Realtime. Le cache Dexie Flash est une projection de synchronisation et ne prouve pas la disponibilité de tous les Flash publics. Sans Supabase activé, il faut soit :
1. accepter explicitement une découverte communautaire indisponible et afficher un mode dégradé local; soit
2. concevoir et valider une distribution/synchronisation locale de projections publiques autorisées, avec pagination, expiration, retrait, scopes et sécurité.

Il ne faut pas prétendre que l'ensemble de Scan, Flash et Radar fonctionne en base locale seule avant l'implémentation du second choix.

## Pull requests

- #162 : plafond Scan 2 km, PR ouverte; migration préparée, tests SQL/Vitest non exécutés.
- #163 : branche de fonctionnalité empilée sur #162, ouverte en draft; aucune fusion ni déploiement.
