# Radar — matrice d'intégration runtime des sources

**Revue de code sur `main`** (types et fichiers listés ci-dessous). Ce document décrit les faits constatés dans les fichiers inspectés ; une interface de type n'est pas une preuve que son flux de découverte est raccordé.

## 1. Matrice factuelle

| Source / donnée | Contrat et champs constatés | Parcours constaté | Conclusion |
|---|---|---|---|
| Intention Radar | `RadarRecord` : id/owner, title, query, category, areaLabel, radiusKm, startsAt/expiresAt, status, nextReviewAt/lastReviewedAt et enveloppe BaseRecord | IndexedDB/sync Supabase; RLS owner; commandes lifecycle | Stockage de l'intention utilisateur, pas un flux de candidats |
| Flash public via Scan | `ScanQuery`: text/category/latitude/longitude/radiusKm/limit. `ScanResult`: id, kind, category, title, timeSlot, areaLabel, distanceKm, createdAt, expiresAt, authorPreview optionnel, evidence optionnelle | UI Radar déclenche explicitement navigateur geolocation puis Server Function POST strict Zod; service `discoverPublicFlashes` appelle RPC `scan_public_flashes`; limite server-side 30 | Connecteur public Flash réellement présent, ponctuel, périmètre GPS courant et projection réduite |
| FlashRecord complet | id, authorId, title/body, status, kind/category/timeSlot/scope/urgency/areaLabel optionnels, expiresAt; BaseRecord | Le matcher générique accepte une liste FlashRecord passée par appelant | Fonction matcher disponible, mais ce type riche ne prouve pas qu'un endpoint Radar a droit de le charger ou le fournir |
| MissionRecord | id, authorId, assigneeId, title, brief, status, rewardAmount/rewardCurrency, dueAt; BaseRecord | Le matcher générique reçoit une liste de MissionRecord; aucun adaptateur Radar Mission ni endpoint de recherche Mission n'a été identifié dans les fichiers inspectés | **Exclue de Radar V1**; aucune découvrabilité ni intégration autorisée démontrée |
| Archives/historique externe | Aucun adaptateur ou contrat runtime confirmé dans cette revue | Non identifié | Future source, couverture et droits à établir par intégration |

## 2. Parcours public Flash observé

1. `RadarPublicFlashDiscovery.tsx` est activé par un bouton de recherche ponctuelle.
2. Le navigateur demande la position avec `getCurrentPosition` (low accuracy, timeout 8s). Les coordonnées sont transmises à la Server Function ; le composant commente qu'elles ne sont pas persistées dans ce parcours.
3. `radar-discover.functions.ts` valide un payload strict : texte 1–160 caractères, catégorie nullable, latitude/longitude dans leurs bornes, rayon 1–50 km.
4. Le handler fixe `limit: 30` et délègue à `discoverPublicFlashes`.
5. Le service appelle la RPC autorisée `scan_public_flashes`, puis mappe la projection publique `ScanResult`.
6. Le matcher dédié utilise les tokens du titre (pas de corps Flash), vérifie expiration, distance et catégorie, seuil lexical 0,5, et trie score/date/id.
7. Le panneau expose titre, source/id, excerpt synthétique areaLabel + distance, termes matched et createdAt.

### Limites et précautions
- La présence optionnelle de `evidence` dans ScanResult ne signifie pas que le service RPC actuel la renseigne : le mapper inspecté n'en transmet pas.
- `authorPreview` n'est présent que lorsque la projection consentie existe ; aucun enrichissement à partir de données privées.
- Le filtre local rayon s'ajoute au périmètre serveur; distance ne doit pas être interprétée comme pertinence sémantique.
- Le parcours actuel est ancré à la position navigateur, pas à un lieu distant choisi. Il ne démontre ni index historique, ni pagination/cursor, ni recherche exhaustive.
- Les exceptions sont présentées par l'UI sous erreur générique ; pas de couverture détaillée ni continuation observable dans ce parcours.

## 3. Matcher générique Flash/Mission — ce qu'il prouve et ne prouve pas

`matchRadarSources` :
- filtre Radar actif/watching et fenêtre de validité ;
- Flash : live, catégorie si précisée, non supprimé, non expiré ;
- Mission : open, non assignée, non supprimée, dueAt non expiré ;
- compare query aux tokens du titre + body (Flash) ou brief (Mission) ;
- exige score lexical >= 0,5 ; ordre score desc, createdAt desc, id asc.

`runRadarMatchingPass` :
- traite un snapshot fourni, filtre/sort les radars et invoque matcher ;
- aucune lecture réseau/DB, autorisation, persistence, scheduler ou notification intrinsèque ;
- documentation du code exige que le snapshot soit déjà assemblé à partir des sources autorisées.

**Attention d'intégration :** ce matcher reçoit des FlashRecord complets et Missions ; l'alimenter depuis des tables privées synchronisées sans contrôles de découvrabilité serait une faille de confidentialité. Pour la recherche publique Flash, préférer la projection Scan dédiée. Mission est exclue de Radar V1 (C10). Ne pas créer d'adaptateur avant réouverture explicite de cette décision et validation cumulative de la politique de visibilité, des contrôles serveur, des tests RLS négatifs, de la projection minimale et de la revalidation.

## 4. Schéma canonique minimal — proposition concrète

Ne pas forcer tous les champs de ScanResult dans FlashRecord. Introduire une enveloppe candidate normalisée avec :
- `candidateKey` (source namespace + object ID ou crosswalk contrôlé) ;
- `sourceType` et `sourceObjectId`, `sourceRevision` nullable ;
- `title`, `summary` nullable (summary seulement si explicitement exposé) ;
- `category`, `kind`, `availability` nullable et source-backed ;
- `publishedAt/createdAt/updatedAt/fetchedAt` séparés, nullables si inconnus ;
- `geoEvidence` nullable : area label, distance calculée par serveur, précision et méthode ;
- `requiredCriteriaEvidence` : confirmed/refuted/unknown ;
- `provenance` : source, URL/ID stable, projection, retrievedAt ;
- `visibility`/authorization decision opaque et versionnée, jamais un booléen auto-déclaré par le client ;
- `normalizationVersion`, `contentFingerprint`, `qualityFlags`.

La couche canonique est non destructive : elle conserve la source et ne crée pas de body/excerpt ou attribut absent.

## 5. Ordre recommandé d'implémentation

1. Faire l'inventaire de la RPC Scan et de ses politiques/SQL : champs, filtres, géo, pagination, visibilité et preuves.
2. Ajouter contrat et fixtures d'adaptateur Flash public, en testant projection minimale et erreurs.
3. **Hors V1 / différé par C10 :** ne réexaminer Mission qu'après réouverture explicite de la décision et preuve de découvrabilité/sécurité complète; ne jamais réutiliser les records sync par défaut.
4. Définir la clé logique/cross-source et l'historique des versions avant persistance des matches.
5. Ajouter sources historiques une par une, avec couverture et cursor explicites.
6. Réconcilier le matcher lexical avec les critères structurés et evidence Scan ; ensuite benchmarker le ranking.

## 6. Questions qui exigent inspection / décision avant code

- La RPC `scan_public_flashes` utilise-t-elle des critères textuels, spatiaux et visibilité exacts ; quelles garanties de tri et d'exhaustivité ?
- **Mission (hors V1, C10) :** si une réouverture est envisagée, quel contrat de visibilité explicite (public, partagé, organisation, rôle, propriétaire) et quelles preuves de sécurité seront exigés ?
- Un candidat doit-il être consultable par le demandeur au moment de l'affichage, même si un match historique est conservé ?
- Quelle durée cache/index autorisée et quel traitement des suppressions/retraits ?
- Quelle clé cross-source fiable existe (si aucune, ne pas auto-fusionner sur similarité) ?
- Quel benchmark annoté et seuils de qualité avant ranking pondéré/sémantique ?

## 7. Références runtime inspectées

- `packages/core-contracts/src/radar.ts`
- `packages/core-contracts/src/flash.ts`
- `packages/core-contracts/src/records.ts` (FlashRecord/MissionRecord)
- `packages/core-contracts/src/scan.ts` (ScanQuery/ScanResult/evidence)
- `src/domains/radar/ui/RadarPublicFlashDiscovery.tsx`
- `src/domains/radar/api/radar-discover.functions.ts`
- `src/services/public-flash-discovery.server.ts`
- `src/domains/radar/model/radar-public-flash-matcher.ts`
- `src/domains/radar/model/radar-matcher.ts`
- `src/domains/radar/model/radar-matching-engine.ts`

Ce document est une revue documentaire. Aucun fichier applicatif n'a été modifié.

## Décision C10 — Mission n'est pas un adaptateur Radar V1

L'inventaire ne doit pas assimiler le matcher générique de snapshots `MissionRecord` à une intégration Mission. Aucun adaptateur Radar ni flux de découverte Mission autorisé n'est démontré. En conséquence, Mission est **hors des sources Radar V1** et ne doit pas alimenter les candidats ou résultats Radar.

Une évolution exige une politique de découvrabilité explicite, un adaptateur/endpoint raccordé et contrôlé côté serveur, des tests RLS négatifs prouvant l'isolation des Missions privées, une projection minimale et une revalidation avant toute consultation ou interaction. Aucun changement runtime n'est effectué par cette décision.



## Amendement de périmètre — Mission publique dans Radar V1 (décision documentaire)

Le produit réouvre C10 : **Mission publique et ouverte est une source cible acceptée dans Radar V1**, avec intégration gated. Cette décision de scope ne certifie pas un connecteur déjà présent. À la date de l'inventaire, le matcher générique reçoit des MissionRecord, mais aucun adaptateur Radar Mission autorisé ni endpoint de découverte n'a été identifié; l'intégration est donc à construire/valider.

### Règles V1
- Découvrables : uniquement Missions explicitement publiques, ouvertes, non assignées, non supprimées/rétractées et non expirées selon source de vérité serveur.
- Non découvrables : privées, restreintes (partage/organisation/rôle), assignées, fermées, expirées, supprimées ou dont visibilité est inconnue.
- Le client ne déclare jamais lui-même la visibilité. Décision côté serveur avant émission d'une projection minimale.
- Aucun recours au cache IndexedDB/SYNCED_TABLES privé comme source publique; pas de full MissionRecord/brief privé dans le matcher.
- Revalidation avant détail/interaction; invalidation cache/match/alert lorsque visibilité ou statut change.

### Contrat d'adaptateur à établir
Handler/RPC réelle, auth, politique visibility, projection strictement autorisée, pagination/cursor, couverture, timestamps, erreurs/partial, idempotence, provenance, tests RLS négatifs cross-user. Jusqu'à preuve de ces éléments, Mission est « scope approuvé, adaptateur non livré », et non une source runtime active.
