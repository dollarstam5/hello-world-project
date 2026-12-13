# Flash — séparation des responsabilités des données

**Statut :** contrat d'architecture proposé, sans migration ni changement du runtime.  
**Périmètre :** domaine Flash, stockage local, publication, distribution communautaire et consommateurs (Flash, Scan, Radar).

## 1. Principe métier non négociable

Un Flash représente un besoin ou une offre qu'un utilisateur choisit de rendre visible à la communauté.

- Avant publication confirmée, le Flash est un brouillon privé, conservé dans l'espace local de son auteur.
- Après publication confirmée par le serveur, le Flash devient une publication communautaire. Sa disponibilité ne dépend plus du téléphone, de Dexie ou de la session de son auteur.
- Les autres membres découvrent les publications via les contrats de lecture publics autorisés.
- La fin de vie (expiration, archivage, retrait/suppression) doit être décidée côté serveur et propagée aux consommateurs.

Une donnée locale n'est jamais considérée comme publiée simplement parce qu'elle porte un statut local `live`.

## 2. Responsabilités par composant

| Composant | Responsabilité | Ne doit pas faire |
| --- | --- | --- |
| Domaine Flash | Règles métier, validation, cycle de vie, commandes de publication et retrait | Lire directement IndexedDB ou Supabase depuis l'UI |
| Dexie / espace local | Brouillons privés, modifications non publiées, outbox, préférences et cache explicitement identifié | Être la source de vérité des publications communautaires |
| Service de publication | Authentifier l'auteur, valider le contenu, appliquer les règles de publication et confirmer le résultat | Déclarer une publication réussie avant confirmation serveur |
| Supabase / référentiel distant | Source de vérité des publications acceptées, statuts, expiration, contrôle d'accès et révisions | Exposer les tables privées ou les coordonnées précises dans le flux public |
| Distribution communautaire | Fournir une lecture publique filtrée, paginée et révisable des Flashs publiés | Dépendre du propriétaire du téléphone qui a créé le Flash |
| Synchronisation personnelle | Transmettre les brouillons/mutations autorisés de l'espace du propriétaire et réconcilier ses données | Être le mécanisme de distribution générale des publications publiques |
| Cache public local (si activé) | Conserver une copie bornée des publications découvertes pour accélérer et soutenir l'usage hors ligne | Être présenté comme exhaustif ou autoritatif |
| Flash / Scan / Radar | Consommer des contrats de découverte communs, appliquer leurs filtres métier et présenter les résultats | Chacun implémenter son propre accès SQL ou contourner les règles de visibilité |

## 3. Cycle de vie attendu

1. **draft local** — créé et modifié dans l'espace privé du propriétaire. Il n'est visible que par lui.
2. **publication en attente** — commande envoyée ; l'interface indique un état en cours. Une perte réseau laisse une commande à reprendre, sans annoncer une publication publique.
3. **published** — le serveur a validé et persisté la publication. Le serveur attribue la révision et l'horodatage faisant autorité. Le Flash devient découvrable dans les périmètres autorisés.
4. **updated** — les changements publics passent par une commande autorisée ; une nouvelle révision est distribuée.
5. **expired / archived / withdrawn** — état décidé par le serveur. Les flux de découverte cessent de le présenter et les caches reçoivent l'information de retrait.

Les noms exacts des statuts et transitions devront être harmonisés avec le modèle actuel (`draft | live | expired | archived`) avant toute migration. Le terme métier « publié » correspond aujourd'hui à `live`, mais ne doit pas être attribué par une écriture locale arbitraire.

## 4. Deux flux séparés

### A. Flux privé du propriétaire

- Création et édition hors ligne dans Dexie.
- Enregistrement local immédiat.
- Publication via une commande serveur dédiée et idempotente.
- Après confirmation, conservation locale possible d'une copie de travail, clairement liée à l'identifiant distant.
- Les erreurs de validation restent attachées au brouillon et ne le rendent pas public.

### B. Flux communautaire

- Lecture via un service de découverte public commun.
- Résultats filtrés selon visibilité, portée, expiration et règles de sécurité.
- Pagination stable, curseur de révision et gestion des retraits/tombstones.
- Le cache local public, s'il existe, est distinct des brouillons et indexé comme cache ; il peut être incomplet et périmé.
- Le serveur reste la référence pour savoir si une publication est encore active.

## 5. Contrats de données et confidentialité

Séparer au minimum les formes suivantes, même si elles partagent certains champs métier :

- **FlashDraft** : données privées nécessaires à la préparation, incluant éventuellement le corps complet et les informations de travail.
- **FlashPublication** : enregistrement serveur faisant autorité, avec auteur, statut, portée, dates et données privées protégées.
- **PublicFlash** : projection minimale explicitement autorisée à la découverte.
- **FlashCacheEntry** : copie locale de projection publique, avec provenance, révision et date de récupération.

La projection publique ne doit pas divulguer les coordonnées exactes, les données de compte, ni les coordonnées de contact privées. Un parcours de contact explicite doit fournir les informations nécessaires uniquement après application des règles d'accès et de consentement. Le corps complet ne doit pas être exposé par défaut sans décision produit et revue de confidentialité.

## 6. Couverture et mode hors ligne

- **En ligne :** la découverte doit interroger un flux communautaire paginé, sans limite silencieuse qui ferait passer un échantillon pour l'ensemble des résultats.
- **Hors ligne :** l'application peut présenter les publications publiques précédemment mises en cache, en indiquant leur fraîcheur et sans promettre l'exhaustivité.
- **Couverture mondiale hors ligne :** elle ne peut être garantie qu'en répliquant localement l'intégralité du catalogue pertinent et ses changements, ce qui nécessite une décision explicite de capacité, de confidentialité, de stockage et de distribution. Ce n'est pas l'objectif implicite d'un cache de proximité.
- Les retraits et expirations doivent être représentés par des changements/tombstones distribuables ; supprimer seulement la ligne serveur ne suffit pas à invalider les copies locales.

## 7. Règles d'intégration pour les consommateurs

- Flash, Scan et Radar consomment le même service/contrat de découverte communautaire.
- Chaque consommateur peut appliquer ses propres critères de présentation ou de classement, mais pas modifier les règles d'autorisation.
- Radar conserve ses intentions et paramètres dans son espace personnel ; les Flash candidats restent des publications communautaires.
- Aucun consommateur ne doit assimiler la liste des Flashs privés du propriétaire à la communauté.

## 8. Écarts connus à traiter avant implémentation

1. Le modèle actuel `FlashRecord` combine données privées, statut et enveloppe synchronisable ; `PublicFlash` existe déjà comme projection distincte.
2. Le Sync actuel est owner-scoped pour les Flashs. Il ne constitue donc pas le canal de distribution communautaire, ce qui est cohérent avec la séparation à préserver.
3. Les RPC publiques existantes fournissent des projections de découverte bornées ; les chemins actuels ne démontrent pas une pagination exhaustive et réconciliable de l'ensemble du catalogue.
4. Le flux Flash actuel combine des résultats distants et les Flashs locaux du propriétaire en mode hors ligne. Ces sources doivent être typées et présentées distinctement ; les brouillons ne doivent jamais apparaître comme publications publiques.
5. Les commandes de publication, de mise à jour et de retrait doivent être les seules voies de transition vers les états publics. Les mutations génériques Sync ne doivent pas pouvoir promouvoir un brouillon en publication.
6. Il faut définir les règles produit de portée, visibilité, contenu public, contact, durée de vie et retrait avant de modifier schéma ou RLS.

## 9. Ordre de réalisation

1. Valider ce contrat métier et les règles de visibilité/contact.
2. Auditer les commandes, repositories, validations, RPC, RLS et écrans existants par rapport à ce contrat.
3. Définir les contrats typés distincts (draft, publication, projection publique, cache).
4. Concevoir les commandes serveur idempotentes de publication et de retrait.
5. Concevoir le flux communautaire paginé avec révisions et tombstones.
6. Séparer les stores Dexie : brouillons privés et cache public optionnel.
7. Raccorder Flash, Scan et Radar au service commun.
8. Ajouter tests de sécurité, de concurrence, de pagination, de fonctionnement hors ligne et de retrait.
9. Déployer les migrations après validation, sans activer de chemin incomplet.

**Aucune migration Dexie/Supabase, modification RLS ou activation de publication n'est autorisée par ce document seul.**
