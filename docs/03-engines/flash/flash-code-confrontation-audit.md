# Audit de confrontation — Flash, brouillons et découverte communautaire

**Branche auditée :** `feat/local-public-discovery-cache`  
**Statut :** audit statique GitHub, avec corrections runtime de l'archivage, de la politique Sync et une primitive d'accusé de réception durable.  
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

- Les corrections runtime d'archivage, de refus du statut Flash par Sync générique et d'accusé de réception durable sont maintenant commitées sur la branche (détails sections 8 et 9).
- Aucune migration Dexie ou Supabase n'a été créée ou exécutée.
- Aucune base distante n'a été modifiée.
- Aucun test TypeScript, test SQL/pgtap ou CI n'a été exécuté.
- La revue porte sur les fichiers récupérés sur la branche indiquée ; les chemins de validation Sync serveur/RLS et le parcours complet de création UI doivent encore être inspectés avant de concevoir les changements P0.


## 7. Vérification approfondie du P0 — synchronisation et cycle de vie

Cette vérification complémentaire affine le verdict initial et identifie un écart de sécurité/architecture supplémentaire.

### 7.1 Le statut Flash reste accepté par le validateur Sync en mise à jour

Dans `packages/core-contracts/src/write-policy.ts`, `flashes.command` contient `status`. Dans `packages/core-contracts/src/sync-validation.ts` :

- les créations Flash n'acceptent que les champs `update`, donc pas le statut ;
- les mises à jour utilisent `clientWritableFields`, qui inclut aussi les champs `command` ;
- `flashes.status` est encore validé pour les valeurs `draft`, `live`, `expired` et `archived`.

Le validateur de transport accepte donc une mutation Sync Flash qui tente de modifier le statut. La garde SQL de `20261113008000_flash_lifecycle_hardening.sql` est la vraie barrière finale et doit refuser une transition sans autorisation transactionnelle. Cela protège la base, mais le contrat applicatif est contradictoire : une transition de cycle de vie ne devrait pas passer par une mutation Sync générique.

### 7.2 L'archivage client est lui aussi en conflit avec la garde SQL

Le parcours actuel :
- `archiveFlash` appelle `flashesLifecycleRepository.archive`, puis `requestSyncNow()` ;
- `packages/core-db/src/flash-repository.ts` écrit localement `status: "archived"` et ajoute une mutation Sync générique `{ status: "archived" }` dans l'outbox ;
- `src/domains/flash/api/flash.functions.ts` expose pourtant `commandFlash`, authentifiée, qui appelle la RPC `transition_flash` ;
- cette commande serveur n'est pas utilisée par `archiveFlash`.

Or le trigger SQL n'autorise `live → archived` que si la RPC `transition_flash` a créé l'autorisation privée pour la transaction courante. La mutation générique de l'outbox ne crée pas cette autorisation. L'archivage optimiste local est donc susceptible d'être rejeté à la synchronisation et de rester en conflit/quarantaine.

**Correction nécessaire :** appeler la commande serveur d'archivage, puis appliquer localement l'état confirmé sans créer une seconde mutation Sync. Ne jamais annoncer l'archivage comme confirmé avant le succès serveur. La gestion hors ligne doit conserver une intention locale distincte, non un faux état distant.

### 7.3 La publication exige d'abord une présence serveur du brouillon

Le composer actuel appelle uniquement `createFlash`, qui écrit dans Dexie et place une création dans l'outbox. La RPC SQL `publish_flash` attend un `p_flash_id` déjà présent dans `public.flashes`, appartenant à l'utilisateur et encore en `draft`.

Le futur parcours de publication doit donc orchestrer explicitement :
1. persister le brouillon local ;
2. attendre la confirmation que sa création Sync est acceptée côté serveur (ou utiliser une commande serveur atomique qui crée le brouillon et le publie) ;
3. obtenir/confirmer une position GPS fraîche avec consentement et un libellé de zone confirmé ;
4. appeler la RPC de publication ;
5. ne passer le modèle local à `live` qu'après confirmation serveur.

Un simple `requestSyncNow()` ne prouve pas que la mutation a été acceptée ; il ne suffit pas comme barrière avant l'appel RPC.

### 7.4 Séquencement corrigé du P0

1. Migrer l'archivage vers `commandFlash → transition_flash` et une application locale post-confirmation.
2. Fermer la possibilité de modifier `status` par Sync générique, avec tests négatifs create/update et test de non-régression de l'archivage.
3. Définir une primitive fiable d'attente/confirmation de mutation Sync, ou une RPC serveur atomique qui accepte le contenu du brouillon et le publie sans dépendre d'un push asynchrone.
4. Ajouter la Server Function authentifiée de publication, avec validation stricte et appel de `publish_flash`.
5. Raccorder une action UI explicite « Publier » ; conserver « Enregistrer comme brouillon » comme action distincte.
6. Garder le privilège SQL `EXECUTE` de `publish_flash` révoqué jusqu'à ce que les tests d'intégration démontrent la totalité du parcours, puis seulement préparer une migration dédiée de grant.




## 8. Première tranche P0 appliquée sur la branche

Commits réalisés sur `feat/local-public-discovery-cache` :

- `src/domains/flash/data.ts` : `archiveFlash` appelle maintenant `commandFlash` et n'applique le statut local qu'après retour positif du serveur.
- `packages/core-db/src/flash-repository.ts` : l'application locale post-confirmation n'ajoute plus de mutation `status` à l'outbox Sync. Elle tolère une ligne locale en retard sur le serveur et évite de réécrire une ligne déjà archivée.
- `packages/core-contracts/src/write-policy.ts` : `status` n'est plus un champ de commande Sync pour Flash.
- `packages/core-contracts/src/sync-validation.ts` reste inchangé : sa validation s'appuie sur la politique commune et rejette désormais les changements de statut Flash en mise à jour.
- `tests/flash-archive-action.test.ts` : tests ajoutés pour l'ordre commande serveur → application locale, le refus serveur et l'erreur réseau.
- `tests/sync/protocol.test.ts` : l'ancien test qui acceptait `status: archived` en mise à jour exige maintenant un rejet.

**Limites de vérification :** les fichiers modifiés ont été relus depuis GitHub. Les tests, le build et la CI n'ont pas été exécutés depuis cet environnement. Aucune migration ni base distante n'a été touchée. La publication reste désactivée : l'accusé de réception fiable de création du brouillon et le parcours GPS/consentement restent à implémenter.


## 9. Confirmation durable de création du brouillon — deuxième tranche P0

Le moteur Sync recevait déjà `PushResult.accepted` et supprimait les mutations acceptées de l'outbox. Il ne conservait toutefois aucun reçu local permettant à l'interface de savoir si une mutation précise avait été acceptée, notamment si l'acceptation arrivait avant le début de l'attente.

### Implémentation committée

- Ajout du store Dexie local `syncReceipts` en version 8, isolé dans la base locale de chaque propriétaire.
- `dropAccepted` écrit atomiquement un reçu pour chaque mutation acceptée puis supprime son entrée d'outbox, dans la même transaction Dexie.
- Les reçus enregistrent uniquement l'identifiant de mutation, le propriétaire, la table, l'enregistrement, le type de mutation et l'heure d'acceptation. Ils ne contiennent aucun contenu Flash.
- Les reçus de plus de 30 jours sont purgés lors d'une nouvelle acceptation.
- `waitForAcceptedMutation` attend le reçu exact, échoue si la mutation est mise en quarantaine, échoue si elle n'existe plus sans reçu, et applique un délai maximal de 30 secondes par défaut.
- `waitForFlashDraftSync(id)` déclenche une tentative Sync puis attend l'acceptation serveur de la création du Flash.
- Le test de persistance vérifie l'acceptation après reconnexion et le rejet d'un brouillon mis en quarantaine.

### Garantie et limite

Cette primitive établit que le serveur Sync a accepté la mutation de création ; elle ne transforme pas le Flash en publication. Le statut demeure `draft`. La publication doit encore appeler séparément `publish_flash`, avec GPS frais, consentement, précision acceptable et libellé de zone confirmé. L'exécution SQL de `publish_flash` reste révoquée.

### Vérifications

Les fichiers ont été relus sur la branche après commit. Les tests Vitest, le build, les migrations Dexie en navigateur réel et la CI n'ont pas été exécutés dans cet environnement. La version Dexie 8 est une migration locale de schéma ; aucune migration Supabase ni modification de base distante n'a été appliquée.

## 10. Publication réelle raccordée — troisième tranche P0

Le parcours de composition possède maintenant une action explicite de publication, et non plus une simple sauvegarde locale présentée comme une publication.

### Parcours implémenté

1. L'utilisateur demande volontairement une position ponctuelle via le bouton GPS ; l'écran exige une position, un libellé de zone confirmé, une portée et une urgence.
2. Le composer crée un brouillon local draft contenant les champs métier validés.
3. waitForFlashDraftSync déclenche Sync et attend le reçu durable exact de la création acceptée par le serveur. Sans reçu, aucune RPC de publication n'est appelée.
4. Une Server Function authentifiée valide l'identifiant, les coordonnées et la précision, puis appelle publish_flash.
5. La RPC SQL vérifie le propriétaire et l'état draft, valide le contenu et la zone, écrit les coordonnées uniquement dans flash_private_locations et passe le statut à live dans une transaction.
6. Après le retour positif du serveur seulement, le dépôt local reflète live sans ajouter de mutation Sync générique de statut. Le message de succès et l'événement Communication sont émis à ce stade.
7. En cas d'échec réseau ou métier, le brouillon reste local et le composer conserve son identifiant pour permettre une nouvelle tentative sans créer un doublon. Le Flash n'est pas présenté comme publié.

### Ouverture contrôlée de la RPC

La migration 20261120001000_enable_flash_publication.sql accorde EXECUTE à authenticated seulement, après la migration Scan qui applique les deux limites spatiales (rayon du visiteur et portée de l'auteur) en mètres avant arrondi. anon et PUBLIC restent sans privilège. Le test pgTAP 145_flash_publication_grants.test.sql vérifie les droits et la présence des écritures privées/autorisation de cycle de vie dans la RPC.

### Limites de vérification

Les changements et les fichiers SQL ont été committés sur la branche et relus via GitHub. Les tests Vitest/pgTAP, le build, la CI et le parcours navigateur n'ont pas été exécutés ici. La migration SQL est un fichier du dépôt : elle n'a pas été appliquée à un projet Supabase distant. Tant que cette migration n'est pas appliquée dans l'environnement, le serveur continuera à refuser la publication et le brouillon restera conservé localement.