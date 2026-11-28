# Extension du profil Vitalis — périmètre V1 et V2

Date : 2026-11-28  
Branche : `integration/pr90-main-reconcile-2026-11`  
PR de travail : #95

## Règle produit non négociable

Le profil reste facultatif. L'accès à Flash, Scan, En direct, Radar et aux autres fonctionnalités ne dépend jamais de sa complétion. Vita et les services peuvent proposer de compléter une information recueillie pendant un échange, mais aucune donnée n'est écrite sans présentation explicite du champ et de la valeur, puis confirmation de la personne. Un refus ne modifie rien et ne pénalise jamais l'utilisateur.

## V1 — périmètre livré dans cette branche

### Propositions de Vita

Le parcours assistant existant est conservé et étendu :

- champs proposés : `display_name`, `handle`, `locale` et `bio` ;
- la biographie est limitée à 500 caractères ;
- le parseur vérifie le format et exige que la valeur soit présente dans un message de l'utilisateur ;
- pour une biographie, Vita doit avoir demandé cette information ou la personne doit l'avoir explicitement présentée comme sa biographie ;
- les propositions de localisation, coordonnées, contact, identité UDI, vérification, confiance et autres données sensibles restent interdites ;
- confirmer déclenche l'écriture via le service et le dépôt authentifié ; refuser ne déclenche aucune mutation ;
- le dépôt vérifie à nouveau le compte Auth propriétaire au moment de l'écriture.

### Biographie

- Texte libre facultatif, maximum 500 caractères.
- Modification directe depuis la page Profil.
- Enregistrement via le service applicatif et le dépôt Supabase, jamais depuis le composant UI directement.
- Privée par défaut ; elle n'est exposée sur la fiche publique que lorsque la personne active explicitement cette fiche.

### Visibilité publique

- État initial : privé (`public_profile_enabled = false`).
- Activation et révocation depuis Paramètres du profil.
- Activation conditionnée uniquement à un nom d'affichage non vide ; cette règle ne bloque aucun moteur ni aucune autre fonctionnalité.
- Fiche publique partageable par identifiant opaque distinct de l'identifiant Auth.
- Projection renvoyée par l'application limitée à `public_profile_id`, `display_name` et `bio` ; le booléen `public_profile_enabled` n'est accordé à `anon` que pour le prédicat RLS et vaut nécessairement `true` sur chaque ligne visible.
- Les accès anonymes passent par un client Supabase sans session, avec privilèges de colonnes et une politique RLS réservée au rôle `anon`.
- Un trigger SQL désactive automatiquement la visibilité si le compte est suspendu, supprimé logiquement ou si le nom d'affichage est effacé ; la politique RLS ne retourne que les fiches encore activées.
- Les coordonnées internes, handle, locale, avatar, UDI, confiance, présence et métadonnées de synchronisation ne sont pas exposés par cette projection.
- La désactivation retire immédiatement la fiche des lectures anonymes suivantes.
- La visibilité globale du profil n'accorde aucun droit dans Flash, Scan, En direct ou Radar : chaque moteur garde ses autorisations propres.

### Compétences et expériences — reportées en V2

Elles ne font pas partie du périmètre V1 :

- aucune table, colonne ou interface V1 n'est ajoutée pour les compétences ;
- aucune table, colonne ou interface V1 n'est ajoutée pour les expériences ;
- elles ne doivent pas apparaître comme des fonctions disponibles avant la V2.

## Persistance et sécurité

Migration versionnée ajoutée dans la branche :

`supabase/migrations/20261128000000_profile_public_visibility.sql`

Elle ajoute les colonnes de biographie et de visibilité, un identifiant public opaque, les contraintes de longueur et les privilèges/politiques nécessaires à la projection publique. **La migration n'a pas été exécutée.** Aucune base Supabase distante n'a été consultée ou modifiée, aucun déploiement n'a été fait et aucun changement Lovable n'a été effectué.

## Vérifications attendues

- profil vide ou partiel : les moteurs restent accessibles ;
- visibilité désactivée par défaut ;
- lecture anonyme impossible pour un profil privé ;
- lecture anonyme limitée à la liste de colonnes publique ;
- désactivation : fiche absente des lectures suivantes ;
- compte Auth différent : aucune écriture de visibilité ou de profil ;
- Vita : proposition de biographie seulement si elle est explicitement fournie ;
- refus d'une proposition : zéro mutation ;
- tests unitaires, RLS/API, typecheck, lint, build et parcours FR/EN avant activation en production.

## État de cette branche

Le code, l'interface et la migration V1 sont préparés dans la branche de travail. Les tests ont été ajoutés mais doivent encore être exécutés par CI. La migration reste à appliquer ultérieurement par un processus de déploiement explicitement autorisé. Cette branche n'est pas fusionnée dans `main`.
