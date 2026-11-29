# Extension du profil Vitalis — périmètre V1 et V2

Date : 2026-11-28  
Branche : integration/pr90-main-reconcile-2026-11  
PR de travail : #95

## Règle produit non négociable

Le profil reste facultatif. L'accès à Flash, Scan, En direct, Radar, à la veille et aux autres fonctionnalités ne dépend jamais de sa complétion. Vita et les services peuvent proposer de compléter une information recueillie pendant un échange, mais aucune donnée n'est écrite sans présentation explicite du champ et de la valeur, puis confirmation de la personne. Un refus ne modifie rien et ne pénalise jamais l'utilisateur.

## V1 — périmètre

### Propositions de Vita et biographie

- Champs proposés : display_name, handle, locale et bio.
- La biographie est facultative et limitée à 500 caractères.
- Le parseur vérifie le format et exige que la valeur soit ancrée dans un message de l'utilisateur.
- Vita ne doit pas inventer une biographie ni inférer une information personnelle.
- Confirmer déclenche l'écriture via le service et le dépôt authentifié ; refuser ne déclenche aucune mutation.
- Le dépôt vérifie le compte Auth propriétaire au moment de l'écriture.

### En direct — présence de proximité

- L'icône œil de la page En direct active ou désactive la présence dans les recherches de proximité.
- Ce contrôle concerne exclusivement les rencontres et activations de proximité En direct.
- Il n'est ni une visibilité publique du profil ni une permission de lecture du profil complet.
- Il ne change rien à Flash, Scan, Radar, la veille ou Vita.
- Le profil peut rester incomplet sans bloquer l'activation ou l'accès aux moteurs.

### Flash, Scan et Radar — aperçu et accès complet

- L'aperçu limité de l'auteur est attaché au contenu que le visiteur est autorisé à consulter ; il ne dépend pas de l'œil En direct ni d'un opt-in global.
- L'aperçu utilise une référence opaque stable `profiles.profile_ref`, jamais l'identifiant Auth interne.
- Le visiteur peut demander l'accès au profil complet dans le moteur concerné.
- L'auteur accepte ou refuse explicitement depuis sa boîte de réception des demandes du profil.
- Une autorisation est propre à Flash, Scan ou Radar ; elle ne se propage jamais aux autres moteurs.
- L'auteur peut retirer une autorisation accordée.
- Une demande en attente, refusée ou révoquée ne donne aucun accès complet.

### Veille et assistant

- Ils ne dépendent pas du réglage de présence En direct.
- Vita peut proposer des mises à jour du profil, mais une confirmation explicite est requise avant toute écriture.

### Compétences et expériences — reportées en V2

Aucune interface ni donnée de compétences/expériences en V1. Elles seront traitées dans une version ultérieure.

## État de l'implémentation dans la branche

L'ancienne fiche publique globale a été retirée du code applicatif : les champs `public_profile_enabled` et `public_profile_id`, les pages de visibilité/aperçu public, la route publique et le client Supabase anonyme ne font plus partie du contrat applicatif. La migration de profil ajoute seulement la biographie facultative et une référence opaque de profil.

Le socle de consentement propre à Flash, Scan et Radar est présent :
- la lecture directe de `profiles` par un membre est limitée à sa propre ligne par RLS ; le transport de synchronisation conserve son `SELECT *` sans exposer les lignes des autres membres ;
- le propriétaire lit ses champs privés via `get_own_profile`, tandis que les autres membres passent par l'aperçu limité ou par le RPC de profil complet soumis au consentement ;
- table `profile_access_requests` avec statuts `pending`, `approved`, `denied`, `revoked` ;
- aucune lecture/écriture directe de la table depuis les rôles clients ; les RLS restent actives en défense en profondeur ;
- création via RPC authentifiée utilisant `profile_ref`, avec retour limité aux métadonnées de la demande et sans exposer les identifiants Auth ;
- boîte de réception via RPC propriétaire, qui renvoie uniquement le nom d'affichage du demandeur et les métadonnées nécessaires ;
- décision et révocation via RPC réservées au propriétaire ;
- transitions de statut contrôlées par trigger ;
- RPC `get_engine_profile_full` qui vérifie côté serveur l'accord actif et le moteur demandé avant de retourner uniquement `display_name`, `handle` et `bio` ; la langue de l'application, l'UDI et les identifiants Auth restent exclus ;
- service applicatif, dépôt Supabase et provider React raccordés à la composition racine ;
- aperçu auteur limité attaché aux résultats Flash/Scan visibles ;
- bouton de demande dans l'aperçu Flash/Scan et boîte de réception propriétaire dans la page Profil.

**Reste à réaliser avant validation :**
- raccorder l'aperçu et le bouton de demande dans un véritable parcours de découverte Radar (la gestion actuelle des radars reste une gestion d'intentions personnelles) ;
- vérifier la projection minimale de l'aperçu pour chaque moteur ;
- décider si En direct a besoin d'une permission de profil complet distincte de la présence ;
- exécuter typecheck, lint, tests, build et tests RLS/API sur une base locale de test ;
- réconcilier la branche avec les derniers commits de main et obtenir la CI complète.

## Sécurité et déploiement

Les lectures du profil complet passent par le RPC contrôlé par consentement ; le contrôle d'accès ne repose pas sur l'état du bouton ou sur un filtre UI. Le profil complet n'est pas conservé dans l'aperçu ; le composant efface son état local à la fermeture de la fiche. Une révocation bloque les lectures serveur suivantes.

Les migrations `20261128000000_profile_bio.sql` et `20261128010000_engine_scoped_profile_access.sql` sont des fichiers versionnés dans cette branche uniquement. Elles n'ont pas été exécutées. Aucune base Supabase distante n'a été modifiée, aucun changement Lovable n'a été effectué et la branche n'est pas fusionnée dans `main`.
