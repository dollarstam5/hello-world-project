# Radar — alertes, consentement, confidentialité et sécurité

Spécification cible à valider. Complète [la spécification unifiée](./radar-unified-product-spec.md).

## Alertes

**Décision C7 validée — Inbox in-app V1 :** la boîte de réception Radar persistante est le canal de base obligatoire pour tout Suivi V1. Chaque nouveau match dédupliqué d'un Suivi actif crée une alerte consultable par son propriétaire. L'état distingue au minimum « nouvelle » et « consultée »; l'utilisateur peut masquer une alerte. L'accès est strictement propriétaire et les contenus affichés restent limités à la projection autorisée du match.

Créer une alerte seulement si une correspondance passe les règles et est nouvelle ou matériellement mise à jour. Dédupliquer source/ressource/version de critères. Considérer pertinence, fraîcheur, nouveauté, canal, cadence, pause, expiration et permissions. Distinguer match, mise à jour, rappel, échec de veille et action requise. Ne pas qualifier de « nouveau » un résultat déjà observé.

## Canaux
L'Inbox in-app est le canal de base obligatoire du Suivi V1. Push/email/SMS restent opt-in séparément et ne sont proposés que si une intégration réelle est disponible. Aucun canal externe n'est activé implicitement. Désabonner un canal externe n'annule pas le Suivi et ne supprime pas l'alerte in-app. Les notifications externes sont minimales, sans critères sensibles ni identité privée. Livraison technique ne signifie pas lecture.

## Intérêt bilatéral — décision C5 validée
Le modèle retenu est un **consentement progressif** : chaque niveau de divulgation et chaque ouverture de canal exige un accord distinct, explicite et contextualisé de chaque personne concernée. Une demande d'intérêt ne déclenche pas à elle seule de partage supplémentaire.

Séquence de principe :
1. Match présenté au demandeur sous forme minimisée, sans identité ou champ privé non nécessaire.
2. Demande d'intérêt envoyée uniquement après action explicite du demandeur; cette demande ne vaut pas consentement à une divulgation ultérieure.
3. L'auteur reçoit une présentation claire de la demande et des données/scope envisagés; il peut accepter ou refuser cette étape.
4. Avant toute divulgation additionnelle ou ouverture de canal, chaque personne concernée reçoit une notice indiquant précisément les données/actions, destinataires et canal, puis donne un accord distinct pour cette étape.
5. Le canal n'est ouvert qu'après vérification serveur de tous les consentements requis, valides, concordants et auditables pour ce scope précis.

Chaque preuve de consentement doit référencer au minimum : acteur, objet concerné, scope des données/actions, destinataire(s), canal éventuel, version de notice, horodatage et état/révocation. Un accord ne peut pas être réutilisé pour un autre scope, canal ou étape. Le refus, le silence et l'expiration ne valent jamais accord; ils n'ouvrent aucun accès et ne doivent pas provoquer de divulgation. La révocation bloque les traitements et partages futurs relevant du scope révoqué. Le traitement des données déjà légalement partagées, les délais d'expiration et les modalités de retrait restent à définir dans le contrat détaillé avant implémentation.

Aucun profil complet, coordonnées privées ou conversation ne sont révélés par défaut. Pas de relances intrusives après refus ou expiration.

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
- aucun niveau de divulgation ni canal avant les consentements distincts requis pour ce scope précis;
- GPS temporaire n'est pas converti en suivi;
- révocation désactive les traitements, divulgations et notifications futurs concernés;
- retries ne dupliquent ni alerte ni demande;
- notifications ne divulguent pas le contenu privé;
- audit sans secrets.