# Réconciliation des propriétaires de modules — lot 4 (novembre 2026)

## Objectif

Faire converger les contrats métier encore publiés sous `src/domains/` vers leurs modules propriétaires, sans supprimer les anciens chemins tant que des consommateurs peuvent les utiliser.

## Changements appliqués

| Domaine historique | Propriétaire canonique | Contrat déplacé | Compatibilité |
|---|---|---|---|
| Feed | `src/modules/feed/` | `FeedItem`, `FeedSource`, registre et chargement du fil | `src/domains/feed` réexporte le module |
| Profile | `src/modules/profile/` | état Zustand d'identité, niveaux et comparaison des niveaux | `src/domains/profile` et son ancien chemin de modèle réexportent le module |
| Referral | `src/modules/referral/` | contrat de code de parrainage et placeholder | `src/domains/referral` et son ancien chemin de modèle réexportent le module |
| Trust | `src/modules/trust/` | signaux, seuils et calcul de bande de confiance | `src/domains/trust` et son ancien chemin de modèle réexportent le module |

## Principes préservés

- Les signatures et comportements des contrats existants sont conservés.
- Les anciens chemins restent disponibles comme façades de compatibilité.
- Les points d'entrée publics des modules exposent désormais leurs contrats métier.
- Le module Trust garde séparée son infrastructure via `@/platform/trust`.
- Aucun changement de règle métier, de route ou de schéma de données n'est introduit dans ce lot.
- Aucun changement de migration, aucune opération Supabase distante et aucun changement Lovable.

## Décisions non prises

- Les modules Assistant, Feed et Referral ont encore des dépendances de compatibilité vers `src/lib/experience` ou `src/platform/ai` à examiner au niveau des consommateurs avant de déplacer d'autres responsabilités.
- Le dossier `src/features/communication` reste transversal : son déplacement nécessite de distinguer orchestration produit, contrats de présentation et infrastructure.
- Les domaines restants ne seront pas supprimés par lots globaux. Chaque contrat doit avoir un propriétaire explicite et une façade vérifiée.

## Validation

Les modifications sont enregistrées sur la branche d'intégration. Le typecheck, lint, tests, build et workflows GitHub ne sont pas déclarés réussis à ce stade. Une validation groupée sera lancée après la poursuite des lots planifiés.

La PR #95 reste en brouillon et ne doit pas être fusionnée dans `main` sans autorisation explicite.
