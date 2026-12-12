# Radar — contrats d'adaptateurs de sources et couverture

**Statut :** architecture cible documentaire. Les adaptateurs décrits ici ne sont pas déclarés implémentés. L'inventaire runtime factuel figure dans `radar-v1-implementation-status.md`.

## 1. Deux familles de données, à ne pas confondre

Radar reçoit et génère des données de contexte, mais ne les traite pas toutes comme des contenus à découvrir.

### A. Contexte produit généré par Radar
- formulation originale saisie ou dictée par l'utilisateur ;
- reformulation et extraction de critères proposées par Radar ;
- critères obligatoires, préférences, exclusions et inconnues ;
- version d'intention validée, périmètres et paramètres de run ;
- suggestions d'expansion de requête, acceptées ou rejetées ;
- résultats de runs, explications, feedback, alertes et historique.

Ces objets décrivent **ce que la personne cherche**, les opérations réalisées et ce que Radar a observé. Ils alimentent l'interprétation, le filtrage et l'évaluation. Ils ne sont pas des annonces ou des candidats externes. Une reformulation proposée par IA ne devient critère actif qu'après validation explicite lorsque cela modifie le sens ou la portée.

### B. Objets candidats provenant de sources
- Flash public autorisé, avec projection et champs effectivement exposés ;
- Mission découvrable, uniquement selon les règles de visibilité et d'accès applicables ;
- sources historiques, catalogues, archives ou autres connecteurs à ajouter, chacun avec périmètre, droits et fraîcheur documentés.

Une demande Radar ne devient pas automatiquement visible par les autres utilisateurs. La publication, le partage ou la transformation en contenu découvrable requiert une action distincte et un consentement explicite.

## 2. Contrat d'adaptateur

Chaque connecteur implémente un contrat conceptuel versionné, sans couplage direct au moteur de ranking :

- **identity** : sourceId stable, sourceType, sourceObjectId, sourceRevision/etag si disponible ;
- **authorization** : preuve/chemin d'autorisation et visibilité au moment de la collecte ; aucun connecteur ne contourne RLS ou les contrôles source ;
- **fetch** : recherche par requête, lecture par curseur, pagination, limites et fenêtre temporelle ;
- **normalize** : mapping déterministe vers le schéma canonique Radar ;
- **coverage** : période réellement couverte, zones, catégories, nombre parcouru, exclusions et limites ;
- **freshness** : fetchedAt, publishedAt/createdAt distincts, lastModified si fourni ;
- **provenance** : source, lien/identifiant d'origine, champs bruts autorisés et transformations appliquées ;
- **failure** : timeout, quota, permission, source indisponible, curseur invalide, partial result et retryable/non-retryable ;
- **rights & retention** : droits d'indexation, affichage, cache, conservation, suppression et citation.

Un adaptateur retourne un lot de candidats et un rapport de couverture, pas un score de pertinence. Il ne doit jamais combler les champs absents par des suppositions.

## 3. Schéma canonique de candidat

Modèle conceptuel, à traduire dans les contrats réels après revue des types :

- `candidateKey` : clé de déduplication déterministe ;
- `sourceType`, `sourceId`, `sourceRevision` ;
- `title`, `body/excerpt` seulement si exposé et autorisé ;
- `category`, `kind`, `availability/status` ;
- `publishedAt`, `createdAt`, `updatedAt`, `fetchedAt` séparés ;
- `geo` : zone, coordonnées ou distance uniquement si autorisées et fournies/calculées avec méthode connue ;
- `attributes` : champs structurés avec origine et confiance ;
- `provenance` et `accessPolicy` ;
- `normalizationVersion`, `contentFingerprint` ;
- `coverage/quality flags` : champs manquants, stale, projection partielle, ambiguïtés.

Les champs privés ou non projetés restent absents. Une projection publique réduite ne peut pas être reconstruite en record complet par convention.

## 4. Flux de collecte

1. Le client confirme l'intention et le périmètre (sources, date, zones, catégories).
2. Le planificateur construit une requête par source à partir des critères validés et des expansions acceptées.
3. Chaque adaptateur applique son contrôle d'accès et ses limites, puis pagine avec curseur.
4. Les données reçues sont normalisées, validées, fingerprintées et attribuées à leur provenance.
5. Les doublons inter-runs et inter-sources sont regroupés sans effacer les références sources.
6. Les critères impératifs sont appliqués ; les inconnues sont signalées plutôt que réputées satisfaites.
7. Le moteur de pertinence classe les candidats admissibles et fournit des raisons.
8. Le résultat présente la couverture effective et les dégradations, puis permet un affinage.

La collecte peut être partielle. Radar doit afficher « sources consultées », période couverte, pagination terminée ou interrompue, limites et dernière mise à jour. Une absence de résultat ne signifie pas absence universelle de contenu.

## 4 bis. GeoScope et promesse de couverture

Le support géographique est une capacité de chaque adaptateur, pas une capacité implicite de Radar. Chaque source déclare explicitement les modes pris en charge : position actuelle, lieu nommé, coordonnées ou zones multiples, ainsi que la précision et la couverture réellement obtenues.

**Décision V1 (C3) :** le seul parcours géographique raccordé identifié est Flash ponctuel via Scan avec position actuelle du navigateur et autorisation explicite. Lieu nommé, coordonnées choisies et zones multiples sont hors périmètre V1 jusqu'à réalisation et vérification des adaptateurs correspondants. Ne jamais substituer la position actuelle à une zone explicitement choisie. Une permission ponctuelle n'autorise pas une surveillance continue ni une réutilisation automatique par Suivi.

## 5. Flash et Mission — règles d'intégration

### Flash
- Le parcours public observé via `scan_public_flashes` renvoie une projection `ScanResult`, dont le matcher ponctuel actuel exploite notamment le titre.
- Ne pas traiter cette projection comme un `FlashRecord` complet ; ne pas inventer le corps, les coordonnées ou des attributs.
- Distinguer Flash live, expiré, supprimé, modifié et visibilité publique. Le statut doit être revalidé à l'affichage/interaction si la source le permet.
- La distance renvoyée par Scan est une donnée de périmètre/présentation, pas un score sémantique.

### Mission
- Le matcher pur existant accepte des `MissionRecord` déjà fournis, et applique notamment les états open, non attribué, non supprimé et échéance.
- Cela ne prouve pas qu'un flux Mission découvrable ni une requête Radar→Mission soient raccordés.
- L'adaptateur futur doit expliciter ce que « visible/découvrable » signifie : public, partagé, rôle, organisation ou propriétaire. L'autorisation est appliquée avant le ranking.

### Sources historiques futures
- Définir pour chaque source la profondeur historique réelle, la granularité temporelle, la géographie, les filtres, les quotas, le droit de conserver des extraits et le lien canonique.
- Un index historique ne doit pas être annoncé comme exhaustif sans preuve de couverture et de qualité.
- Les contenus supprimés, rétractés ou dont les droits expirent doivent être invalidés selon le contrat de source.

## 6. Normalisation et déduplication

La normalisation est versionnée et non destructive : Unicode NFKC/NFC, casse, espaces, ponctuation et alias contrôlés ; dates converties en UTC tout en conservant la valeur/source originale ; unités converties avec valeur d'origine ; catégories mappées avec provenance. Ne pas supprimer les accents de la donnée affichée ; une variante accent-insensible peut être utilisée dans l'index lexical.

### Identité
1. Priorité à l'identifiant canonique stable + source + objet.
2. Si plusieurs adaptateurs reflètent la même ressource, appliquer une table de crosswalk documentée ou un identifiant canonique vérifié.
3. Fingerprint exact sur champs normalisés et autorisés pour détecter versions identiques sans ID stable.
4. Similarité de contenu ne suffit pas à fusionner automatiquement : proposer un cluster « probablement même contenu », conserver chaque provenance et éviter de fusionner les auteurs/permissions.
5. Les révisions changent l'empreinte/version mais ne créent pas nécessairement un nouvel objet logique.
6. La déduplication des alertes utilise une clé distincte (intention/version, candidat logique, règle/événement) et une fenêtre configurée ; le résultat reste consultable dans l'historique.

## 7. Résilience, observabilité et tests

- retries bornés avec backoff et jitter, respect Retry-After, circuit breaker/quota ;
- checkpoint/cursor persisté, reprise idempotente, lease pour worker, annulation prioritaire ;
- métriques par source : latence, succès, couverture, pagination, doublons, stale, erreurs, coût/quota ;
- logs avec correlationId et identifiants techniques minimisés, sans query privée ni excerpt sensible en clair ;
- tests contractuels d'adaptateur, fixtures versionnées, accès interdit, pagination, partial failure, champs manquants, changements de schéma, révisions, suppressions, duplicate/replay et timeouts.

## 8. Barrières de sécurité

- Autorisation à la collecte, au stockage, au rendu et à l'action sur le résultat ; un match ne confère aucun droit.
- Les requêtes Radar et expansions privées ne sont pas envoyées à une source tierce sans divulgation/consentement et contrôle de politique.
- Ne pas exposer les critères privés d'un demandeur à l'auteur d'un candidat.
- Pas de contact, de partage d'identité ou de création de conversation automatique sur simple matching.
- La suppression/révocation doit invalider cache, index et alertes dans les limites explicites du contrat de rétention.

## 9. Conditions de sortie d'un adaptateur

Un connecteur n'est « prêt » que si ses droits, autorisations, schéma, provenance, couverture, pagination, erreurs, déduplication, rétention, tests de sécurité et runbook sont validés. Le nom d'une source dans une roadmap ne signifie pas qu'elle est intégrée.


## Inventaire runtime vérifié

Voir [matrice des contrats et parcours runtime](./radar-source-runtime-inventory.md), qui distingue projections réellement raccordées, types de données et intégrations seulement possibles.

## 4 ter. TemporalScope, rayon et cadence — décision C8

Les contrats de source doivent distinguer :
- le rayon géographique accepté par l'adaptateur ;
- la validité de l'intention ;
- l'expiration du Watch ;
- la fenêtre temporelle demandée pour les contenus ;
- la profondeur historique réellement disponible et autorisée dans la source ;
- la cadence nominale du Watch.

Les valeurs runtime existantes de rayon (**1, 3, 5, 10, 25, 50 km**) et de durée (**3 à 90 jours**) sont conservées pour la V1 uniquement sur les parcours/adaptateurs qui les prennent effectivement en charge. Elles ne sont pas des limites globales Radar. La présence d'une durée dans le modèle ne prouve pas que l'adaptateur prend en charge le Suivi programmé. La cadence est une propriété distincte; la profondeur historique doit être rapportée par source et ne peut être déduite de la fenêtre demandée.

## Décision C10 — statut de la source Mission

**Mission : non connectée à Radar V1.** Le matcher générique peut comparer un snapshot `MissionRecord`, mais cette capacité ne constitue pas un adaptateur ni une preuve de découvrabilité. Aucun flux Mission autorisé vers Radar n'est établi par cet inventaire.

Gate de réintégration : politique de visibilité définie (public/partagé/organisation/rôle/propriétaire), adaptateur et endpoint/RPC raccordés avec autorisation côté serveur, tests RLS négatifs inter-utilisateurs, projection minimale des seuls champs découvrables, puis revalidation des droits et de la disponibilité avant détail ou interaction. Jusqu'à validation de tous ces points, Mission est exclue des sources et résultats Radar V1.

