# Aperçu de l'auteur et accès au profil complet — V1

## Objectif

Permettre de comprendre qui a publié un contenu visible dans un moteur, sans faire de la présence En direct un réglage global du profil et sans exposer les informations privées.

## Règle commune

- Un aperçu limité est attaché à un contenu que le visiteur est autorisé à consulter.
- Cet aperçu n'est pas une fiche publique globale du compte.
- Il ne dépend pas de l'état de l'œil En direct.
- L'aperçu contient une référence opaque `profile_ref`, le nom d'affichage disponible, une zone contextuelle liée au contenu, une présentation courte et la catégorie du contenu.
- L'identifiant Auth interne, les contacts, l'adresse précise, les coordonnées et les champs privés ne sont jamais exposés dans l'aperçu.
- L'utilisateur peut demander l'accès au profil complet depuis le moteur concerné.

## Contrat `PublicProfilePreview`

- `profileRef` : référence opaque stable, jamais l'identifiant interne Auth ;
- `displayName` : nom d'affichage, éventuellement vide si la personne n'a pas renseigné son profil ;
- `avatarUrl` : URL d'avatar approuvée ; `null` utilise les initiales ;
- `areaLabel` : zone large issue du contenu consulté, jamais une adresse ni des coordonnées ;
- `summary` : courte présentation facultative issue de la biographie, limitée dans la projection ;
- `category` : catégorie du contenu concerné.

Le contrat ne contient aucun champ de présence En direct, de disponibilité, de contact, de distance précise, d'âge, de confiance ou de statistiques.

## Parcours de consentement

1. Le visiteur ouvre l'aperçu limité de l'auteur.
2. Il demande l'accès au profil complet depuis le moteur courant.
3. Le propriétaire voit la demande dans son espace Profil et peut l'accepter ou la refuser.
4. En cas d'acceptation, le profil complet est accessible uniquement dans le moteur ayant reçu l'accord.
5. Le propriétaire peut retirer l'autorisation ; les lectures serveur suivantes sont alors refusées.

Les états sont `pending`, `approved`, `denied` et `revoked`. Une demande refusée ou révoquée peut être redemandée ultérieurement. Une autorisation n'est jamais partagée entre moteurs.

## Adaptation par moteur

| Moteur | Règle |
| --- | --- |
| En direct | L'œil active/désactive uniquement la présence dans les recherches de proximité. Pas de visibilité globale du profil. |
| Flash | Aperçu limité de l'auteur de l'annonce ; demande d'accès au profil complet dans Flash. |
| Scan | Aperçu limité de l'auteur associé au résultat ; demande d'accès au profil complet dans Scan. |
| Radar | Même règle de consentement, à raccorder au parcours de découverte Radar lorsqu'il sera disponible. |
| Veille | Aucun réglage de présence ni accès au profil complet requis. |
| Assistant Vita | Aucun réglage de présence requis ; toute mise à jour du profil reste soumise à confirmation explicite. |

## État du code dans la branche

- La référence opaque `profiles.profile_ref` est ajoutée par une migration versionnée.
- Le RPC Scan/Flash renvoie un aperçu limité pour l'auteur du contenu visible, sans consulter un drapeau global de visibilité.
- Le profil complet V1 renvoie uniquement le nom affiché, le handle et la biographie ; la langue de l'application, l'UDI et les identifiants Auth ne sont pas exposés.
- Les rôles clients n'ont aucun accès direct à la table des demandes ; les RPC dédiées renvoient uniquement les champs nécessaires à chaque participant.
- Flash et Scan affichent le composant d'aperçu avec une action de demande d'accès.
- Le propriétaire peut accepter, refuser ou révoquer les demandes depuis la page Profil.
- La lecture du profil complet passe par le RPC `get_engine_profile_full`, qui vérifie le consentement côté serveur et le moteur demandé.
- Radar dispose du service de consentement mais son parcours de découverte/auteur n'est pas encore raccordé.

## Limites et sécurité

- L'aperçu ne donne jamais accès au profil complet.
- L'autorisation est vérifiée par le serveur à chaque lecture complète ; une simple vérification UI ne suffit pas.
- Les comptes suspendus ou supprimés ne peuvent pas être lus via le RPC de profil complet.
- La fermeture de l'aperçu efface les données complètes de son état local ; une révocation ne peut toutefois pas effacer des informations déjà vues ou mémorisées par un visiteur.
- Les migrations restent non exécutées jusqu'à autorisation explicite.
