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

### Visibilité et autorisations propres à chaque moteur

Il n'existe pas de fiche publique globale activable depuis les paramètres du profil.

**En direct**
- La présence dans les recherches de proximité est activée/désactivée par l'utilisateur depuis l'icône œil de la page En direct.
- Ce contrôle concerne exclusivement les rencontres et activations de proximité En direct.
- L'accès au profil complet depuis En direct constitue une permission distincte, facultative et propre à ce moteur.

**Flash, Scan et Radar**
- Chacun permet de consulter un aperçu limité du profil de l'auteur associé au contenu.
- Chacun peut proposer une demande d'autorisation pour consulter le profil complet.
- Les autorisations sont explicites, révocables et isolées par moteur.
- Une autorisation accordée dans Flash ne vaut ni dans Scan ni dans Radar.
- Les demandes en attente, refusées ou révoquées ne donnent aucun accès au profil complet.

**Veille et assistant**
- Ils ne dépendent pas du réglage de présence En direct.
- Vita peut proposer des mises à jour du profil, mais une confirmation explicite est requise avant toute écriture.

### Sécurité et données

- Les aperçus et profils complets utilisent des projections serveur distinctes.
- L'aperçu ne contient que les champs minimaux définis par le contrat du moteur.
- Le profil complet n'est retourné qu'après vérification côté serveur d'une autorisation valide pour le moteur concerné.
- Le refus par défaut s'applique en l'absence de consentement.
- La révocation doit invalider les lectures suivantes et les données mises en cache.
- La présence En direct n'est jamais utilisée comme autorisation de lecture du profil complet dans un autre moteur.

### Compétences et expériences — reportées en V2

Elles ne font pas partie du périmètre V1 :
- aucune interface de compétences ou d'expériences en V1 ;
- aucune donnée inventée ou préremplie ;
- elles seront traitées dans une version ultérieure.

## État du code à réaligner

Une première implémentation de fiche publique globale (public_profile_enabled, public_profile_id, pages d'aperçu publiques et route /profil/$publicProfileId) a été préparée dans cette branche. Elle ne correspond pas à la règle produit désormais précisée et doit être retirée/remplacée avant toute validation.

La migration supabase/migrations/20261128000000_profile_public_visibility.sql n'a pas été exécutée. Elle doit être révisée pour conserver uniquement les changements nécessaires à la biographie et aux futurs contrôles d'accès propres aux moteurs. Aucune base Supabase distante ne doit être modifiée sans autorisation explicite.

## Vérifications attendues

- Profil vide ou partiel : tous les moteurs restent accessibles.
- Contrôle œil : agit uniquement sur la présence En direct.
- Flash, Scan et Radar : aperçu accessible selon leur contrat, profil complet fermé par défaut.
- Autorisations isolées par moteur et révocables.
- Vita : proposition de biographie seulement si elle est explicitement fournie ; refus = zéro mutation.
- Tests unitaires, RLS/API, typecheck, lint, build et parcours FR/EN avant activation.

## Garde-fous de déploiement

La migration reste à appliquer ultérieurement par un processus de déploiement explicitement autorisé. Aucune migration n'a été exécutée, aucune base distante n'a été modifiée, aucun changement Lovable n'a été effectué et cette branche n'est pas fusionnée dans main.
