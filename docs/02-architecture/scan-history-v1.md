# Historique Scan — V1 local-first

## Comportement

Après chaque recherche Scan réussie, l'application conserve localement un historique consultable et relançable. Les entrées expirent au bout de **3 jours** et l'historique est limité aux **50 recherches les plus récentes**.

Chaque entrée contient :
- date/heure et nombre de résultats ;
- texte de recherche et catégorie éventuelle ;
- rayon utilisé ;
- mode de localisation (GPS ou lieu public choisi manuellement) ;
- si lieu manuel : identifiant de place, nom et libellé d'adresse nécessaires à une nouvelle résolution.

L'utilisateur peut relancer une recherche, supprimer une entrée ou effacer tout l'historique.

## Confidentialité

L'historique ne stocke jamais :
- latitude/longitude ou coordonnées GPS précises ;
- résultats détaillés, profils, titres ou contenu des Flash ;
- jetons d'authentification ou secrets.

Lors de la relance :
- le mode GPS demande une nouvelle permission/localisation, sans rejouer des coordonnées historiques ;
- le lieu manuel est recherché à nouveau auprès du fournisseur de lieux à partir de son identifiant/label.

## Stockage local et expiration

- Source de vérité : Dexie/IndexedDB dans la base locale isolée par scope utilisateur/appareil.
- L'historique Scan est **local-only** : il ne passe pas dans l'outbox et n'est pas synchronisé vers Supabase.
- Une purge opportuniste supprime les entrées expirées à chaque lecture/ajout ; l'expiration est aussi vérifiée avant affichage.
- La fermeture de l'application ne supprime pas les entrées ; elles restent dans IndexedDB jusqu'à expiration ou effacement.
- Le changement de scope local isole les historiques des comptes/appareils.
- Si IndexedDB est indisponible, Scan reste utilisable ; l'historique peut ne pas être conservé.

## Évolution Cloud

Supabase reste désactivé pendant la phase local-first. Toute synchronisation future de l'historique nécessitera une décision explicite sur la portabilité, la rétention et les contrôles de suppression. Aucun schéma ni job Cron hébergé n'est requis pour cette V1 locale.
