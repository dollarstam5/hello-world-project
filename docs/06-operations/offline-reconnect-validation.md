# Validation de la persistance hors ligne et de la reconnexion

**Portée :** vérifier qu'une création Flash reste disponible localement après fermeture de l'application, puis est transmise au serveur après le retour du réseau.

## Préconditions de sécurité

- Utiliser une préproduction Supabase dédiée et une URL de déploiement de préproduction.
- Utiliser un compte de test réservé à cette validation.
- Ne jamais utiliser le projet Supabase de production, un compte utilisateur réel ou des données personnelles.
- Vérifier que la configuration du navigateur pointe vers la préproduction avant de commencer.
- Garder les identifiants et le fichier de session hors du dépôt et des artefacts CI.

## Parcours navigateur / PWA

1. Ouvrir la préproduction en ligne, se connecter avec le compte de test et attendre la fin du chargement de Vitalis.
2. Installer la PWA (ou utiliser le navigateur pour le premier passage), puis ouvrir l'écran Flash.
3. Activer le mode avion ou couper Wi-Fi et données mobiles. Vérifier que l'indicateur hors ligne apparaît.
4. Créer un Flash de test avec le texte « J'ai besoin de deux serveurs pour demain à Bonanjo ». Continuer vers la revue et enregistrer le brouillon. La géolocalisation est facultative et ne doit pas être requise.
5. Vérifier que le brouillon apparaît dans « Mes Flashs » ou dans l'état de confirmation prévu par l'interface.
6. Fermer complètement l'application / l'onglet, sans effacer les données du site. Toujours hors ligne, la rouvrir et vérifier que la session et le brouillon sont toujours présents.
7. Réactiver le réseau. Garder Vitalis ouverte et attendre la reprise du worker. Vérifier que le statut passe par l'envoi / la mise à jour puis revient à l'état enregistré, avec zéro mutation en attente.
8. Dans l'environnement de préproduction uniquement, vérifier que le Flash de test correspondant existe côté serveur et qu'une seconde synchronisation ne crée pas de doublon.
9. Supprimer le Flash de test depuis le parcours autorisé, ou réinitialiser le compte de test selon la procédure de préproduction.

## Preuves à conserver

- Appareil, version OS, navigateur et mode navigateur / PWA installée.
- URL et identifiant de l'environnement de préproduction (jamais de secret).
- Heure de coupure et de rétablissement réseau.
- Capture de l'état hors ligne et de la présence du brouillon après redémarrage.
- Capture de l'état synchronisé après reconnexion.
- Vérification côté serveur avec l'identifiant du Flash, sans exporter de données personnelles.

## Résultat attendu

- L'écriture locale est immédiate et durable dans IndexedDB.
- La mutation reste dans l'outbox tant qu'aucune acceptation du serveur n'est reçue.
- Une fermeture / réouverture ne supprime ni le brouillon ni la mutation en attente.
- Aucune requête de synchronisation ne réussit pendant la coupure réseau.
- Après reconnexion, la mutation est envoyée, acceptée et retirée de l'outbox.
- La répétition d'un cycle de synchronisation ne crée pas de doublon.

## Couverture automatisée actuelle

`tests/offline-persistence.test.ts` teste le vrai dépôt Dexie et le moteur de synchronisation avec un transport simulé : création locale, redémarrage de la base, conservation de l'outbox, absence d'envoi hors ligne et retrait de l'entrée après acceptation simulée.

Ce test d'intégration ne remplace pas le parcours navigateur avec une session de préproduction et un serveur Supabase réel. Ce dernier reste une validation manuelle / E2E dédiée et doit être exécuté avant de déclarer le parcours certifié.
