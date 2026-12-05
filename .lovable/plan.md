# Détection CI du débordement horizontal sur /flash et /scan

## Constat (vérifié dans le dépôt)
- Le smoke test `scripts/check-mobile-scroll.mjs` tourne déjà en CI : `quality.yml` → étape « Mobile production route rendering smoke tests » → `bun run test:e2e` → `scripts/test-mobile-e2e.sh` (ligne 160). Il est aussi lancé par `reel-validation.yml`.
- Il couvre `/flash` et `/scan`, FR/EN, 360×800, 390×844, 412×915, 768×1024.
- Il ne vérifie **pas** explicitement la largeur : aucune mesure de `scrollWidth`/`clientWidth`. Le débordement corrigé dans `106418a` n'était détecté qu'indirectement (scrollTop plafonné).

## Changements
1. `scripts/check-mobile-scroll.mjs`
   - Après chargement de chaque route, mesurer `document.documentElement.scrollWidth`, `document.body.scrollWidth`, `window.innerWidth` et `clientWidth`.
   - Échec si `scrollWidth > clientWidth + 1` (tolérance d'arrondi d'1 px).
   - En cas d'échec, lister jusqu'à 5 éléments fautifs (sélecteur court, `getBoundingClientRect().right`, largeur) dont le bord droit dépasse le viewport, en ignorant ceux masqués par un ancêtre `overflow: hidden/clip`.
   - Ajouter `horizontalOverflow` aux diagnostics JSON et au message PASS ; mesure faite avant ET après le défilement jusqu'en bas (contenu chargé tardivement).
   - Formatage conforme Prettier.
2. `.github/workflows/quality.yml` : renommer l'étape en « Mobile scroll & horizontal overflow smoke tests » ; aucune autre modification (le test est déjà bloquant).
3. `docs/06-operations/` : courte note sur ce que garantit le test et comment le lancer localement.

## Validation
- Lancer le script localement : 16/16 doivent passer sur `main`.
- Contre-preuve : retirer temporairement `min-w-0` dans `FlashCard.tsx`, vérifier que le test échoue avec l'élément fautif nommé, puis restaurer.
- `bunx eslint scripts/check-mobile-scroll.mjs`, `bun run check:foundation`.
- La CI GitHub (Quality) ne pourra être confirmée que sur votre dépôt après push.
