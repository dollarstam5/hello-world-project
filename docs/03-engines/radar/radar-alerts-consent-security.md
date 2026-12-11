# Radar — alertes, consentement, confidentialité et sécurité

Spécification cible à valider. Complète [la spécification unifiée](./radar-unified-product-spec.md).

## Alertes
Créer une alerte seulement si une correspondance passe les règles et est nouvelle ou matériellement mise à jour. Dédupliquer source/ressource/version de critères. Considérer pertinence, fraîcheur, nouveauté, canal, cadence, pause, expiration et permissions. Distinguer match, mise à jour, rappel, échec de veille et action requise. Ne pas qualifier de « nouveau » un résultat déjà observé.

## Canaux
In-app comme canal de base à décider; push/email/SMS opt-in distinct, seulement si intégration disponible. Aucun canal activé implicitement. Désabonnement d'un canal ne doit pas annuler la veille sans explication. Notification externe minimaliste, sans critères sensibles ni identité privée. Livraison technique ne signifie pas lecture.

## Intérêt bilatéral
1. Match affiché au demandeur sous forme minimisée.
2. Demande d'intérêt envoyée seulement par action explicite.
3. Auteur accepte/refuse après présentation de ce qui sera partagé.
4. Confirmation additionnelle du demandeur si ouverture ou partage supplémentaire.
5. Canal ouvert uniquement après tous consentements requis, valides et auditables.

Le protocole exact doit être décidé. Minimum : consentement granulaire, contextualisé, révocable; aucun consentement par silence/expiration. Refus sans pénalité ni fuite de coordonnées; expiration explicite, pas de relances intrusives.

## Données minimales
Intentions, critères, résultats et historique privés au propriétaire. Accès support autorisé, justifié et audité. Projections publiques définies par source; pas de mapping implicite exposant champs privés. GPS précis seulement avec besoin, permission, rétention et protection documentés. Distance ne doit pas permettre de trianguler une localisation non consentie. Requêtes privées non envoyées aux auteurs ni aux tiers. Logs/analytics sans formulation complète, coordonnées, tokens ou données sensibles.

## Autorisations
Vérifier serveur : auth/propriété, permission source, autorisation d'exécution/notification, consentement GPS contextuel, révocation, état/version/expiration, quotas et rate limits. Permission navigateur ponctuelle n'est pas autorisation de surveillance continue.

## RLS, RPC, workers
RLS propriétaire; service-role uniquement côté serveur et périmètre minimal; RPC mutante valide transition et propriétaire ou rôle worker; scheduler traite uniquement watches réellement planifiées/non expirées; opérations idempotentes; payloads externes filtrés. Tests négatifs cross-user, replay, consentement révoqué, expiration et fuite de projection.

## Rétention et suppression
Décider durée critères/runs, suppression ou anonymisation matches, audit minimal, copies externes, export et suppression. Annuler stoppe les futures opérations mais n'efface pas forcément l'historique; distinguer annulation, archivage et suppression définitive.

## Acceptation sécurité
- autre utilisateur ne lit/modifie/exécute/annule pas la veille;
- match ne révèle aucun champ non autorisé;
- aucun canal avant consentements;
- GPS temporaire n'est pas converti en suivi;
- révocation désactive traitements/notifications concernés;
- retries ne dupliquent ni alerte ni demande;
- notifications ne divulguent pas le contenu privé;
- audit sans secrets.