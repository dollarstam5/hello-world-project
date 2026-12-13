# Audit de confrontation — Flash, brouillons et découverte communautaire

**Branche auditée :** `feat/local-public-discovery-cache`  
**Statut :** audit statique GitHub, sans modification du runtime ni des migrations.  
**Référence :** contrat `flash-data-responsibilities.md`.

## 1. Verdict

La séparation des responsabilités est **partiellement présente**, mais le cycle métier complet demandé n'est pas opérationnel.

- Les brouillons sont créés localement avec le statut `draft`.
- La synchronisation personnelle est distincte de la découverte publique et reste rattachée au propriétaire.
- Les RPC publiques filtrent les Flashs actifs et renvoient une projection réduite, sans coordonnées précises.
- Flash, Scan et Radar convergent déjà vers le service partagé `discoverPublicFlashes`.
- En revanche, la commande applicative de publication n'est pas raccordée et la RPC atomique `publish_flash` reste interdite aux utilisateurs authentifiés.
- Il n'existe pas de flux communautaire paginé/réconciliable ni de cache local public distinct.
- Le mode hors ligne de Flash ne permet donc pas de retrouver une copie locale des publications communautaires découvertes précédemment.

## 2. Confrontation par responsabilité

| Responsabilité attendue | Code observé | Verdict |
| --- | --- | --- |
| Brouillon privé local | `createFlash` écrit `status: "draft"` via `flashesRepository` ; Dexie est configurée par propriétaire | Conforme sur le principe |
| Exclure les brouillons de la visibilité | `isFlashVisible` rejette tout statut différent de `live`, les suppressions et les Flash expirés | Conforme |
| Synchronisation personnelle distincte | Worker `/api/sync`, outbox et curseurs par table ; application dans les stores locaux du propriétaire | Conforme au rôle personnel |
| Publication serveur confirmée | RPC SQL atomique présente, mais `EXECUTE` révoqué ; aucune Server Function/commande cliente `publish_flash` trouvée dans le parcours Flash inspecté | **Bloquant** |
| Projection publique minimale | RPC Scan renvoie titre, catégorie, créneau, libellé de zone et distance arrondie ; pas de corps ni de coordonnées | Conforme sur la minimisation |
| Portée de publication de l'auteur | RPC Scan compare la distance brute à `LEAST(rayon visiteur, portée auteur)` | Conforme dans la migration inspectée |
| Découverte partagée Flash/Scan/Radar | `discoverPublicFlashes` est appelé par Flash, Scan et Radar | Conforme dans l'architecture |
| Couverture communautaire paginée | RPC Scan limite une réponse à 50 ; Radar fixe 30 ; pas de curseur de continuation dans le contrat observé | **Insuffisant** |
| Cache public local distinct | Aucun store Dexie public/cache de découverte dans le schéma inspecté | **Absent** |
| Retraits/révisions pour cache public | Pas de flux public à curseur/tombstones ; Sync personnel ne remplace pas ce flux | **Absent pour la découverte publique** |

## 3. Écarts prioritaires

### P0 — Publication non activable

Fichiers :
- `supabase/migrations/20261113008000_flash_lifecycle_hardening.sql`
- `src/domains/flash/api/flash.functions.ts`
- `src/domains/flash/api/flash.server.ts`
- `src/domains/flash/data.ts`

Constats :
- `createFlash` crée un brouillon.
- La migration crée `publish_flash`, qui écrit la position privée et passe le Flash à `live` dans une transaction.
- La migration révoque toutefois explicitement l'exécution de cette RPC pour `authenticated`, en attendant la mise en conformité du Scan.
- Les fonctions applicatives Flash inspectées ne proposent que le flux de lecture de proximité et une commande d'archivage. Aucune commande de publication ne raccorde `publish_flash`.
- Le test `141_flash_lifecycle.test.sql` vérifie précisément que le droit d'exécution de publication reste désactivé.

Conséquence : un brouillon peut être préparé et synchronisé comme donnée personnelle, mais le parcours inspecté ne peut pas le faire passer de façon autorisée à une publication communautaire. Il ne faut pas présenter ce flux comme une publication différée fonctionnelle.

### P1 — Absence de réplication/cache communautaire hors ligne

Fichiers :
- `packages/core-db/src/schema.ts`
- `src/domains/flash/data.ts`
- `src/domains/flash/hooks/useFlashFeed.ts`

Constats :
- Le schéma Dexie contient `flashes` et `scanHistory`, mais aucun store dédié aux projections publiques.
- `useLiveFlashes` lit le repository local du propriétaire et filtre strictement les Flashs `live`, non supprimés et non expirés.
- En cas d'indisponibilité du flux distant, `useFlashFeed` transforme ces lignes locales en `PublicFlash`. Cela ne constitue pas un cache de la communauté : ce sont les Flashs synchronisés de l'espace du propriétaire.
- Les brouillons ne sont pas affichés par ce filtre ; l'ancien soupçon de mélange automatique des brouillons au feed n'est donc pas confirmé par ces fonctions.
- Les résultats publics obtenus précédemment ne sont pas persistés dans un store public séparé.

Conséquence : hors ligne, le feed peut montrer les propres Flashs actifs de l'utilisateur, mais ne garantit pas la continuité des publications communautaires qu'il avait découvertes auparavant.

### P1 — Découverte bornée, sans pagination exhaustive

Fichiers :
- `supabase/migrations/20261113009000_flash_scan_author_scope.sql`
- `src/services/public-flash-discovery.server.ts`
- `src/domains/flash/api/flash.functions.ts`
- `src/domains/radar/api/radar-discover.functions.ts`

Constats :
- La RPC `scan_public_flashes` accepte un `p_limit` plafonné à 50.
- Flash demande 50 résultats ; Radar demande 30.
- Le contrat `ScanQuery/ScanResult` utilisé ici ne transporte pas de curseur de continuation ni de révision de flux.
- La requête est géographique : elle ne représente pas un catalogue global. Elle renvoie un ensemble limité selon la position du visiteur, son rayon et la portée choisie par chaque auteur.

Conséquence : l'application ne peut pas garantir que tous les Flashs communautaires pertinents ont été chargés, ni reprendre exactement la lecture après interruption. Une liste de 50 résultats ne doit pas être décrite comme exhaustive.

### P2 — Les responsabilités de découverte sont partagées, mais les expériences ne sont pas identiques

Constats :
- Flash possède sa Server Function `nearbyFlashFeed`, mais elle délègue au service neutre `discoverPublicFlashes`.
- Radar possède sa Server Function, mais délègue au même service.
- Scan utilise également ce contrat public dans son parcours.
- Les consommateurs gardent des limites, des critères et des présentations propres.

Verdict : ce n'est pas une duplication de l'accès SQL. Il faut préserver cette frontière commune et faire évoluer le contrat partagé plutôt que créer trois nouveaux accès directs.

## 4. Garanties déjà présentes à préserver

1. `FlashRecord` et `PublicFlash` sont deux formes distinctes.
2. Le corps privé et les coordonnées précises ne sont pas exposés par la projection Scan inspectée.
3. Les coordonnées précises sont conservées dans `flash_private_locations`, pas dans la projection publique.
4. Le filtre de visibilité locale exclut `draft`, `archived`, `expired` (via le statut) et les enregistrements supprimés/expirés.
5. La migration de portée auteur ferme `list_public_flashes`, car ce flux global ne reçoit pas la position du visiteur.
6. Radar utilise une action ponctuelle explicite et une projection `ScanResult`, sans convertir les résultats en `FlashRecord` privé.

## 5. Plan de correction recommandé

### Étape A — Terminer la publication (bloquant métier)

- Définir la commande de publication côté domaine et sa Server Function authentifiée.
- Raccorder cette commande à `publish_flash` seulement après les tests de sécurité et de cohérence.
- Gérer l'idempotence, les erreurs réseau et la confirmation serveur.
- Garder le brouillon local tant que la publication n'est pas confirmée.
- Afficher un état « publication en attente » distinct de `live`.

### Étape B — Introduire un contrat de découverte paginé

- Définir un curseur stable, une révision serveur et un ordre déterministe.
- Définir comment les retraits/expirations sont propagés (tombstones ou changements versionnés).
- Conserver les filtres d'autorisation et de portée auteur dans la RPC serveur.
- Ne pas réintroduire un flux global sans position qui contournerait la portée géographique.

### Étape C — Ajouter un cache public séparé

- Nouveau store Dexie pour les seules projections publiques.
- Métadonnées de provenance, révision, date de récupération et expiration locale du cache.
- Aucune fusion implicite avec les brouillons ou le dépôt privé `flashes`.
- L'interface hors ligne doit signaler que le cache est partiel et peut être périmé.

### Étape D — Raccorder les consommateurs au contrat commun

- Flash, Scan et Radar continuent d'appeler le service partagé.
- Ils peuvent garder leurs filtres d'expérience, mais ne contournent pas la RPC.
- Tester la pagination, les doublons, les retraits, l'expiration et la reprise réseau dans les trois consommateurs.

## 6. Ce qui n'a pas été fait / limites de cet audit

- Aucun fichier runtime n'a été modifié.
- Aucune migration Dexie ou Supabase n'a été créée ou exécutée.
- Aucune base distante n'a été modifiée.
- Aucun test TypeScript, test SQL/pgtap ou CI n'a été exécuté.
- La revue porte sur les fichiers récupérés sur la branche indiquée ; les chemins de validation Sync serveur/RLS et le parcours complet de création UI doivent encore être inspectés avant de concevoir les changements P0.
