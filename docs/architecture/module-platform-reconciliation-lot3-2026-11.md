# Réconciliation des modules et de la plateforme — lot 3 (novembre 2026)

## Objectif

Consolider les frontières des modules déjà présents dans `src/modules/` et faire converger leurs dépendances techniques vers les points d'entrée canoniques de `src/platform/`, sans modifier les règles métier ni les contrats de données.

## Règles de conservation

- `main` reste la référence fonctionnelle ; cette branche d'intégration reste non fusionnée.
- Les routes continuent d'utiliser le chargement différé lorsqu'il existe.
- Les composants restent dans leur module propriétaire ; les changements de barrel ne changent pas leur implémentation.
- Les anciens chemins de compatibilité ne sont supprimés qu'après inventaire des consommateurs.
- Aucun changement de schéma, migration ou opération sur Supabase distant.
- Aucun changement du projet ou de l'aperçu Lovable.

## Matrice des changements du lot 3

| Zone | État constaté sur la branche | Action appliquée | Risque / contrôle requis |
|---|---|---|---|
| Auth | Module présent avec modèles, service et vues | Exposition de `SignInView` et `ResetPasswordView` depuis `src/modules/auth/index.ts` | Vérifier les imports des routes et le typecheck |
| Auth / i18n | Les vues utilisaient encore le chemin de compatibilité `@/lib/i18n/useI18n` | Bascule vers `@/platform/internationalization/useI18n` | Vérifier rendu FR/EN et flux de récupération |
| Radar | Module présent avec données, modèles et UI | Exposition de `RadarManagement` et `RadarDraftForm` depuis `src/modules/radar/index.ts` | Vérifier les consommateurs et les dépendances transverses |
| Radar / i18n | UI encore liée au chemin de compatibilité i18n | Types et hook basculés vers `@/platform/internationalization` | Vérifier le typecheck et les libellés FR/EN |
| Access mode | Module et barrel déjà présents | Pas de déplacement supplémentaire dans ce sous-lot | Vérifier que les consommateurs passent par le barrel |
| Reel | Module déjà doté d'un barrel et d'une route lazy | Préserver le découpage actuel | Vérifier les imports directs restants |
| Discovery / Search / Settings | Aucun module homonyme n'est présent dans l'arbre de cette branche à ce stade | Ne pas créer de wrappers artificiels ; inventorier les propriétaires dans les anciens dossiers avant extraction | Risque de déplacer des règles produit ou des services partagés vers le mauvais propriétaire |
| Platform | Entrées canoniques `internationalization`, `device`, `network`, `performance`, `pwa` déjà présentes | Poursuivre la migration par familles d'import, sans supprimer les façades legacy | Contrôles d'import, typecheck, lint et tests |

## Fichiers modifiés dans ce sous-lot

- `src/modules/auth/index.ts`
- `src/modules/auth/ui/SignInView.tsx`
- `src/modules/auth/ui/ResetPasswordView.tsx`
- `src/modules/radar/index.ts`
- `src/modules/radar/ui/RadarManagement.tsx`
- `src/modules/radar/ui/RadarDraftForm.tsx`

## Suite prévue

1. Inventorier les imports legacy restants dans `src/modules/` par famille (i18n, device, network, performance, PWA).
2. Migrer uniquement les imports dont l'équivalent canonique existe et dont le contrat est identique.
3. Cartographier les propriétaires de Discovery, Search et Settings avant de créer ou déplacer des modules.
4. Ajouter des barrels publics seulement quand ils représentent une API de module cohérente.
5. Mettre à jour les matrices et rapports de documentation sans supprimer l'historique.
6. Lancer une validation groupée après ce lot ; ne pas interpréter l'absence de statut CI comme une réussite.

## État de validation

Les modifications sont enregistrées sur la branche d'intégration. La validation complète (typecheck, lint, tests, build et workflows) reste à exécuter / confirmer. Cette branche ne doit pas être fusionnée dans `main` sans autorisation explicite.
