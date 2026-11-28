# Extension du profil Vitalis — plan d'implémentation

Date : 2026-11-28  
Branche : `integration/pr90-main-reconcile-2026-11`  
PR de travail : #95

## Décision fonctionnelle validée

Le profil reste facultatif. L'accès à Flash, Scan, En direct, Radar et aux autres fonctions ne dépend jamais de sa complétion. Vita et les services peuvent recueillir une information pendant un échange, mais aucune donnée n'est écrite sans présentation explicite du champ et de la valeur, puis confirmation de la personne. Le refus ne modifie rien et ne pénalise pas l'utilisateur.

## État vérifié dans le code

- Le parcours assistant affiche déjà `ProfileUpdateProposalCard` dans `AssistantTab`.
- `useHybridAssistant` extrait une proposition structurée de la réponse de Vita et la conserve dans la conversation locale.
- `profile-proposal-parser.ts` vérifie le format, limite les valeurs et exige que la proposition soit ancrée dans un message de l'utilisateur.
- `AssistantTab` vérifie que le compte courant correspond au propriétaire de la proposition.
- `confirmProfileUpdate` ne fait aucune écriture lors d'un refus ; une confirmation passe par le service puis le dépôt authentifié.
- À ce jour, les seuls champs proposés par Vita sont `display_name`, `handle` et `locale`.
- Les pages de visibilité et d'aperçu public sont encore des pages d'information « bientôt disponible ».
- Le contrat `ProfileRecord` et le dépôt Supabase ne gèrent que `display_name`, `handle` et `locale` (l'avatar utilise un parcours séparé).
- La migration de protection des profils n'autorise les écritures authentifiées que sur `display_name`, `handle`, `avatar_media_id` et `locale`. L'UDI reste en lecture seule pour le membre.

## Lot A — renforcer les propositions Vita

1. Étendre le contrat de proposition uniquement après définition des champs persistables.
2. Présenter chaque proposition avec le champ, la valeur exacte, une explication courte et deux actions explicites : confirmer / refuser.
3. Garder le refus sans écriture et sans relance coercitive.
4. Vérifier l'identité du compte au moment de la confirmation, pas seulement au moment où la proposition est créée.
5. Recharger le profil après succès pour éviter de considérer une mise à jour locale comme preuve d'écriture.
6. Ne jamais proposer une valeur sensible, déduite, issue d'un message assistant ou d'une source non confirmée par l'utilisateur.

Le mécanisme actuel constitue la base ; les limites du prompt serveur, du contrat partagé et du parseur doivent être mises à jour ensemble.

## Lot B — biographie, compétences et expériences

Contrat produit à réaliser :

- Biographie : texte libre facultatif, borné en longueur, privé par défaut.
- Compétences : entrées séparées, nom normalisé, niveau facultatif seulement si la personne le renseigne, possibilité d'ajout/modification/suppression.
- Expériences : entrées séparées avec intitulé, description facultative, organisation facultative et dates facultatives ; ne jamais inventer de dates ni de statut.
- Toute entrée peut être créée manuellement ou proposée par Vita après qu'elle a été explicitement fournie par l'utilisateur.
- Les propositions multiples doivent être présentées une par une ou sous forme de liste clairement modifiable ; aucune sauvegarde groupée implicite.

## Lot C — visibilité publique

La visibilité publique est distincte de l'identité privée et des réglages propres à chaque moteur.

- Valeur par défaut : profil privé.
- Consentement public explicite et révocable.
- Prévoir une sélection explicite des éléments projetés publiquement ; ne pas rendre publiques automatiquement la biographie, les compétences ou les expériences.
- L'aperçu public doit être construit à partir d'une projection serveur allowlistée, jamais depuis le modèle complet du profil.
- Ne jamais exposer l'identifiant Auth, les coordonnées, l'adresse précise, l'UDI, le score de confiance ou les informations de présence.
- La révocation doit être appliquée côté serveur aux lectures suivantes ; masquer uniquement le composant UI est insuffisant.
- Les permissions de visibilité d'En direct restent indépendantes.

## Pré-requis de persistance et sécurité

Le schéma SQL actuellement présent dans la branche ne comporte pas les champs ni les tables nécessaires pour la biographie, les compétences, les expériences ou le consentement de visibilité publique. Le contrat TypeScript et le dépôt ne peuvent donc pas persister ces éléments aujourd'hui.

Une évolution de schéma et des politiques RLS dédiées seront nécessaires avant d'activer ces fonctions. Cette évolution n'est pas incluse ici : aucune migration n'est créée ou exécutée, aucune base distante n'est modifiée et aucun contournement par `udi.attributes`, stockage navigateur ou champ existant n'est autorisé.

## Critères d'acceptation

- Profil vide ou partiel : tous les moteurs restent accessibles.
- Proposition Vita : valeur traçable jusqu'à une déclaration utilisateur explicite.
- Refus : zéro mutation côté dépôt.
- Confirmation : écriture liée à la session Auth courante et vérification du résultat persistant.
- Changement de compte pendant une proposition : écriture refusée.
- Données privées : invisibles depuis un autre compte et absentes des projections publiques non consenties.
- Visibilité publique désactivée par défaut et révocable.
- Biographie, compétences et expériences absentes : aucun faux contenu ou valeur inventée.
- Tests unitaires, tests RLS/API, typecheck, lint, build et parcours FR/EN avant toute activation.

## Périmètre de cette étape

Ce document fixe les contrats et les contrôles à réaliser. Il ne déclare pas les fonctions biographie, compétences, expériences ou visibilité comme implémentées. Elles restent bloquées à l'étape de persistance tant que l'évolution de schéma et les politiques serveur correspondantes ne sont pas autorisées et réalisées.
