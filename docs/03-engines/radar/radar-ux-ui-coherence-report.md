# Radar — Rapport de cohérence UX/UI

> Statut : revue documentaire effectuée sur la branche `docs/radar-unified-search-watch`.
> Ce rapport est une vérification de cohérence documentaire, pas une validation runtime, une recette technique ni une autorisation d'implémentation.

## 1. Conclusion

Aucune contradiction majeure n'a été relevée entre la spécification UX/UI Radar et les documents produit, lifecycle, sécurité/consentement, sources, matching/ranking, inventaire runtime, statut V1 et plan d'implémentation consultés.

La spécification UX/UI ajoute une représentation cible détaillée (visualisation spatiale, expansion morphique, liste synchronisée, personnalisation du classement et interaction vocale) sans prétendre que ces fonctions sont déjà livrées. Elle demeure compatible avec la séparation Recherche ponctuelle / Suivi programmé et avec Veille comme moteur distinct.

## 2. Cohérences confirmées

- **Recherche et Suivi** : le suivi reste facultatif, explicitement confirmé et distinct d'une recherche ponctuelle.
- **Consentement et permissions** : GPS ponctuel, microphone et canaux externes restent soumis à leurs permissions/consentements respectifs; une permission ponctuelle ne vaut pas autorisation de suivi.
- **Sécurité et visibilité** : une présence dans les résultats ne donne aucun droit d'accès; les détails/actions sensibles revalident les permissions. Les projections publiques restent minimales et autorisées.
- **Sources et couverture** : l'UX expose les limites, résultats partiels et sources indisponibles; elle n'affirme ni exhaustivité ni capacités d'adaptateurs non implémentés.
- **Ranking** : position et taille visuelles expriment le classement, non une probabilité ou certitude. Les explications doivent reposer sur les critères et données réellement disponibles.
- **Runtime et roadmap** : la cible UX est explicitement séparée de l'état actuel (legacy RadarRecord, Flash ponctuel, GPS navigateur et matching lexical); aucun runtime spatial, vocal ou ranking enrichi n'est présumé.
- **V1 / Mission** : Mission demeure exclue de Radar V1.

## 3. Précisions à conserver comme garde-fous

1. **Géographie** — les lieux nommés, coordonnées choisies et multi-zones restent des options conceptuelles tant que les adaptateurs et tests correspondants ne sont pas établis. Le chemin V1 documenté demeure Flash ponctuel avec position navigateur autorisée.
2. **Classement visuel** — le score lexical existant et les positions visuelles ne doivent pas être présentés comme des probabilités calibrées ni comme une mesure de confiance.
3. **Compteur « +99 »** — afficher un nombre seulement si sa sémantique est fiable. Le choix entre total, total filtré, résultats accessibles/paginés et résultats partiels reste à définir avant conception détaillée.
4. **Voix** — compréhension vocale et retour textuel constituent la cible UX; ils ne sont pas attestés dans le runtime. La transcription en direct n'est pas décidée.
5. **Disposition mobile** — l'emplacement exact et la hiérarchie du compteur, du champ conversationnel et du microphone nécessitent une conception détaillée et des tests responsive/accessibilité.
6. **Interaction spatiale** — densité, anti-chevauchement, grand nombre de résultats, zoom/pan et équivalent linéaire accessible restent à spécifier.

## 4. Points ouverts — non arbitrés par ce rapport

- Sémantique exacte du compteur et gestion des résultats partiels/paginés.
- Règles de placement, densité, zoom/pan et anti-chevauchement.
- Transcription vocale en direct (facultative, décision en attente).
- Spécification détaillée des transitions, timings et états responsive.
- Faisabilité, adaptateurs, preuves runtime et tests de chaque capacité cible.

Ce rapport ne tranche aucun de ces points et ne modifie pas les décisions C1–C10.

## 5. Suite recommandée

Avant toute implémentation, compléter la conception détaillée des points ouverts, relier chaque capacité à un contrat/API, une source/adaptateur autorisé et des critères d'acceptation, puis vérifier le runtime par tests. Toute modification applicative, migration, activation ou déploiement exige une autorisation explicite distincte.

## 6. Portée

Revue documentaire uniquement. Aucun code applicatif, schéma, migration, worker, feature flag, déploiement ou fusion de PR n'a été effectué ou autorisé.
