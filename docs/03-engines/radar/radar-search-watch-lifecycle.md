# Radar — parcours et cycle de vie Recherche / Veille

Spécification cible, non déclaration du runtime livré. Voir [spécification unifiée](./radar-unified-product-spec.md).

## Terminologie validée (C1)
Les parcours UX Radar sont **Recherche** et **Suivi**. « Veille » désigne exclusivement le moteur Veille/agrégateur, distinct de l’exécution des suivis Radar.

## Gates de validation validées (C2)

| Étape | Contrôles requis | Ce qui reste interdit |
|---|---|---|
| SaveDraft | Brouillon privé; payload minimal valide | Aucun SearchRun ou Watch implicite |
| Synchronisation | Identité/ownership, format et sécurité | Ne pas exiger une intention exécutable |
| StartSearch | Demande suffisamment claire, source et périmètre exécutables, confirmation | Ne pas substituer une zone ou permission supposée |
| ConfirmWatch | Sources/périmètre supportés, cadence, expiration, notifications, autorisations et consentement | Pas d'activation silencieuse ni de suivi GPS continu implicite |

Une zone n'est requise que par les sources qui en dépendent. Les permissions sont demandées au moment utile; leur absence ne bloque pas SaveDraft.

## GeoScope — décision V1 validée (C3)

| Mode géographique | Statut V1 | Règle |
|---|---|---|
| Position actuelle du navigateur | Inclus, pour Flash ponctuel uniquement | Autorisation explicite; portée réellement renvoyée par Scan affichée |
| Lieu nommé | Hors périmètre V1 | Ne pas simuler via GPS courant |
| Coordonnées choisies | Hors périmètre V1 | À activer après adaptateur et tests |
| Zones multiples | Hors périmètre V1 | À activer après adaptateurs et couverture par zone |

Le périmètre est déclaré par source. L'autorisation ponctuelle de géolocalisation ne constitue pas un consentement à un suivi continu ni à une réutilisation silencieuse dans un Suivi programmé.

## Décision C4 validée — modèle d'états séparé, migration différée

Le modèle cible distingue quatre objets : **Intent** (état de la demande), **SearchRun** (état d'une recherche ponctuelle), **Watch** (état du suivi programmé) et **WatchRun** (état d'une exécution de suivi). Un résultat/match n'est pas un état de ces objets.

Cette décision ne déclenche aucune migration. Le modèle legacy `RadarRecord` reste en place et ses statuts ne sont pas convertis implicitement. Avant toute évolution de schéma ou de données, une table de correspondance devra être établie puis validée : tous les statuts et cas ambigus, règles de transition, données à préserver ou dériver, compatibilité des anciens consommateurs et plan de rollback. Aucun mapping ni comportement de migration n'est supposé dans la présente spécification.

## Décision C5 validée — consentement progressif

Une mise en relation n'avance que par étapes explicites. La demande d'intérêt initiale n'autorise aucune divulgation additionnelle. Chaque étape ultérieure (données révélées, partage de coordonnées, ouverture d'un canal ou action équivalente) exige une notice claire et un accord distinct de chaque personne concernée, limité aux données/actions et au canal présentés. Les preuves sont traçables par acteur, objet, scope, canal, version de notice et horodatage; elles sont révocables. Refus, silence et expiration ne valent jamais consentement. Aucun profil complet, coordonnée privée ou canal n'est ouvert par défaut. Le contrat Interest détaillera la séquence exacte et les effets de révocation avant toute implémentation.

## Décision C7 validée — Inbox in-app du Suivi V1

Tout nouveau match dédupliqué d'un Suivi actif crée une alerte persistante dans l'Inbox Radar, accessible au propriétaire du Suivi. L'interface distingue au minimum les états **nouvelle** et **consultée**, et permet de **masquer** une alerte. La lecture et le masquage ne modifient ni le match source ni les critères du Suivi.

L'Inbox est le canal de base obligatoire du Suivi V1; elle ne dépend pas d'une notification push. Push/email/SMS restent facultatifs, opt-in séparément et conditionnés à une intégration réelle. La désactivation d'un canal externe ne supprime pas l'alerte in-app et n'annule pas le Suivi. Les alertes respectent ownership, projection minimale, déduplication, révocation et absence de divulgation privée.

Cette décision fixe le comportement produit attendu, pas un état du runtime livré. Le contrat Alert doit encore définir précisément la clé de déduplication, les mises à jour/rappels, la rétention et les transitions avant implémentation.

## Parcours Recherche
1. Saisie en langage naturel.
2. Brouillon privé sauvegardable même incomplet.
3. Interprétation et reformulation proposée.
4. Clarification des seules ambiguïtés qui changent matériellement la recherche.
5. Choix explicite des sources et de la période; pour le parcours Flash V1, position actuelle du navigateur après autorisation. Les modes géographiques non raccordés sont signalés indisponibles.
6. Résumé critères, exclusions, couverture et limites.
7. Confirmation et création d'un SearchRun.
8. Progression, source partielle, erreur/quota visibles.
9. Résultats expliqués, filtres et actions d'affinage.
10. Consulter, sauvegarder, masquer, signaler, relancer ou convertir en veille.

## Conversion Recherche → Suivi
Conserve l'intention/version choisie mais crée un Watch traçable. Présente critères, sources accessibles/inaccessibles, zones, cadence, expiration, seuil, déduplication, notifications, confidentialité et quotas. Confirmation explicite « Activer le suivi ». Une permission GPS ponctuelle n'est jamais réutilisée comme consentement au suivi continu.

## Commandes et préconditions
| Commande | Précondition | Effet |
|---|---|---|
| SaveDraft | session privée/authentifiée selon produit | conserve l'intention, aucun run |
| UpdateIntent | propriétaire | versionne; n'altère pas les runs antérieurs |
| StartSearch | critères/source/permission valides, confirmation | SearchRun idempotent |
| CancelSearch | propriétaire, run annulable | demande d'arrêt confirmée par worker |
| CreateWatch | paramètres présentés | pending_confirmation |
| ConfirmWatch | consentement et plan valide | schedule enregistré |
| PauseWatch | propriétaire, suivi actif | suspend les futurs runs |
| ResumeWatch | permissions/config toujours valides | recalcul et affichage du prochain run |
| ReconfigureWatch | propriétaire | prévisualise impact et confirme |
| CancelWatch | propriétaire | annule schedule et notifications futures |
| ExpireWatch | échéance serveur | terminal, aucun run supplémentaire |
| ArchiveIntent | aucun traitement non résolu | archive selon rétention |

## Garanties d'exécution
Contrôles serveur propriétaire/état/version; idempotency key; horodatages UTC; worker lease/heartbeat/timeout; retries bornés et backoff; transitions auditées avec données minimales; commande acceptée ne signifie pas traitement achevé; partial explicite; retard/job bloqué observable.

## Politique d'expiration
Décision serveur. À expiration, aucun nouveau run, schedule et notifications stoppés, historique conservé selon rétention. Reprise exige nouvelle confirmation et nouvelle échéance, pas prolongation silencieuse.

## Événements de domaine proposés
radar.intent.created/versioned; radar.search.queued/started/source_completed/completed/partial/failed/cancelled; radar.watch.confirmed/scheduled/paused/resumed/needs_attention/expired/cancelled; radar.match.detected/updated/dismissed; radar.notification.created/delivered/failed; radar.interest.requested/accepted/declined; radar.connection.opened.

Événements versionnés et corrélés, avec références; pas de critères privés complets dans le bus général.

## Historique UX
Ordre chronologique : changements de critères/auteur, runs ponctuels et programmés avec couverture, alertes nouvelles/répétées/fusionnées, pause/reprise/expiration, permission et consentement révoqués/renouvelés. L'historique n'est pas une preuve de couverture exhaustive.

## Concurrence, idempotence et commandes tardives

- Les transitions doivent être effectuées par une commande serveur atomique avec vérification de l'état courant et de la révision attendue (optimistic concurrency ou verrouillage transactionnel).
- Une clé idempotente est associée au propriétaire et à l'action; réutilisée avec un payload différent, elle est rejetée comme conflit.
- Les workers utilisent un lease avec expiration et heartbeat; un worker ayant perdu son lease ne peut plus publier les résultats ni transitions finales.
- L'annulation et la révocation sont prioritaires sur les retries, la reprise et les commandes de planification différées. Un job déjà commencé peut être interrompu ou finir en résultat partiel selon politique, mais ne doit pas créer de nouvelle alerte après annulation.
- Un résultat de source est enregistré avant d'avancer le checkpoint. Le checkpoint est monotone; si une source ne supporte pas un curseur fiable, la stratégie de fenêtre de recouvrement et sa déduplication sont documentées.
- Les transitions terminales ne sont pas réactivées par une livraison tardive d'événement. Toute réouverture est une nouvelle commande utilisateur explicite.

## Fenêtres temporelles et fuseaux

- Les instants et échéances sont stockés UTC; les règles calendaires/cadence choisies par la personne conservent le fuseau IANA utilisé pour l'interprétation.
- Les changements d'heure (DST), jours manquants/dupliqués et échéances tombant à une heure inexistante sont couverts par une politique stable (par défaut avancer au prochain instant valide et le signaler).
- Une cadence n'est pas une garantie de délai exact : afficher cadence nominale, dernière exécution effective et éventuel retard.
- La fenêtre de recherche est définie sans ambiguïté (bornes inclusives/exclusives) et les runs enregistrent le watermark réellement interrogé.

## Décision C8 validée — rayon, durée, fenêtres et cadence

Les paramètres suivants sont distincts et doivent être validés/affichés séparément : rayon géographique, validité de l'intention, expiration du Watch, fenêtre temporelle interrogée pour les contenus, profondeur historique disponible par source et cadence nominale du Watch.

Les valeurs runtime actuelles — rayons **1/3/5/10/25/50 km** et durée **3–90 jours** — sont conservées comme contraintes V1 uniquement sur les parcours qui les prennent réellement en charge. Elles ne constituent pas des limites universelles et ne prouvent pas la disponibilité d'un scheduler ou du Suivi pour une source donnée. La cadence n'est pas la durée; la fenêtre de recherche n'est pas la profondeur historique de la source. Chaque run doit rapporter les bornes réellement interrogées et la couverture effective. Aucun élargissement ni changement runtime n'est inclus.
