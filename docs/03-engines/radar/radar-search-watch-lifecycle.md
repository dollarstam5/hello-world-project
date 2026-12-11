# Radar — parcours et cycle de vie Recherche / Veille

Spécification cible, non déclaration du runtime livré. Voir [spécification unifiée](./radar-unified-product-spec.md).

## Parcours Recherche
1. Saisie en langage naturel.
2. Brouillon privé sauvegardable même incomplet.
3. Interprétation et reformulation proposée.
4. Clarification des seules ambiguïtés qui changent matériellement la recherche.
5. Choix explicite sources, période, zones/rayons. GPS non silencieux; alternative manuelle.
6. Résumé critères, exclusions, couverture et limites.
7. Confirmation et création d'un SearchRun.
8. Progression, source partielle, erreur/quota visibles.
9. Résultats expliqués, filtres et actions d'affinage.
10. Consulter, sauvegarder, masquer, signaler, relancer ou convertir en veille.

## Conversion Recherche → Veille
Conserve l'intention/version choisie mais crée un Watch traçable. Présente critères, sources accessibles/inaccessibles, zones, cadence, expiration, seuil, déduplication, notifications, confidentialité et quotas. Confirmation explicite « Activer la veille ». Une permission GPS ponctuelle n'est jamais réutilisée comme consentement au suivi continu.

## Commandes et préconditions
| Commande | Précondition | Effet |
|---|---|---|
| SaveDraft | session privée/authentifiée selon produit | conserve l'intention, aucun run |
| UpdateIntent | propriétaire | versionne; n'altère pas les runs antérieurs |
| StartSearch | critères/source/permission valides, confirmation | SearchRun idempotent |
| CancelSearch | propriétaire, run annulable | demande d'arrêt confirmée par worker |
| CreateWatch | paramètres présentés | pending_confirmation |
| ConfirmWatch | consentement et plan valide | schedule enregistré |
| PauseWatch | propriétaire, veille active | suspend les futurs runs |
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