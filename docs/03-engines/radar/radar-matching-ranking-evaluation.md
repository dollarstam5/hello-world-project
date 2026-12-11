# Radar — pipeline de matching, ranking et évaluation

**Statut :** conception cible. Le code actuel décrit dans l'état d'implémentation reste un matcher lexical déterministe limité ; les étapes ci-dessous ne sont pas toutes livrées.

## 1. Entrées et séparation des rôles

Le matching prend deux ensembles distincts :
- **Intent validée** : texte d'origine, reformulation confirmée, critères structurés, exclusions, préférences, zones/périodes, sources permises, version et politique.
- **Candidats autorisés** : objets normalisés des adaptateurs, avec provenance, champs réellement disponibles et flags de qualité.

Les objets Radar générés (reformulations, critères, expansion, SearchRun, historique, feedback) sont des métadonnées/contextes de requête, pas des candidats. Une intention d'un autre utilisateur n'est jamais candidate par défaut. Elle ne peut le devenir qu'après publication volontaire sous un type d'objet et une politique d'accès distincts.

## 2. Pipeline de décision

### Étape 0 — validation/version
Exiger une version d'intention confirmée, des règles interprétables et une idempotency key. Conserver la version du parser, normaliseur, adaptateurs et matcher pour reproductibilité.

### Étape 1 — eligibility et droits
Écarter les candidats hors accès, supprimés, révoqués, expirés ou non découvrables. Ce contrôle précède tout calcul ou exposition. Un score ne peut compenser une interdiction.

### Étape 2 — normalisation
Appliquer le tokenizer/normaliseur versionné aux champs autorisés. Conserver les originaux pour affichage et audit. Séparer tokens, entités, catégories, quantités, unités, dates, contraintes géographiques et négations ; toute extraction incertaine est marquée comme telle.

### Étape 3 — contraintes bloquantes
Appliquer les critères impératifs explicitement confirmés (état, disponibilité, catégorie, date limite, budget/plage, zone si pertinente). Les valeurs inconnues donnent « non vérifié » et ne doivent pas être déclarées satisfaites. Selon le choix utilisateur, un critère obligatoire inconnu peut exclure ou placer le résultat dans une section « à vérifier », jamais être silencieusement satisfait.

### Étape 4 — pertinence
Calculer plusieurs signaux interprétables :
- couverture des termes discriminants, pondérée (IDF) et non simple fraction brute ;
- correspondance de concepts/synonymes contrôlés et de catégories ;
- correspondance des attributs structurés ;
- proximité de l'intention, uniquement si modèle sémantique validé et versionné ;
- fraîcheur et disponibilité, avec dates réellement sourcées ;
- géographie, uniquement si les deux côtés disposent de données compatibles et que la zone est autorisée ;
- qualité/projection et complétude de la source.

La fraîcheur, la distance ou la popularité ne doivent jamais masquer un mauvais match de contenu. Les pondérations, seuils et exclusions sont configurables/testés, pas « magiques ».

### Étape 5 — score et explication
Le score de ranking est une aide ordinale, pas une probabilité, sauf calibration et validation statistique distinctes. Retourner des éléments de preuve : critères satisfaits, non satisfaits, inconnus, champs utilisés, signaux et version de règle. Ne jamais exposer un score seul.

Proposition de représentation :
- **admissibilité** : eligible / excluded / needs-review ;
- **niveau de pertinence** : forte / moyenne / faible, calibré sur benchmark ;
- **raisons** : « titre contient… », « catégorie concordante », « date vérifiée », « localisation non fournie » ;
- **limites** : extrait absent, source partielle, date inconnue, distance non calculable.

### Étape 6 — classement, regroupement et affichage
Ordre recommandé : correspondances fortes et vérifiées, puis plausibles/à vérifier ; dans chaque groupe, score validé, fraîcheur utile et qualité de preuve. Exposer le tri choisi et permettre de trier par pertinence, date ou distance lorsque disponible. Les clusters de doublons affichent un résultat principal et ses sources alternatives sans fusionner les identités.

### Étape 7 — feedback et réévaluation
« Pertinent », « hors sujet », « déjà vu », « information incorrecte » peuvent alimenter l'évaluation ou une préférence explicite. Le feedback ne modifie pas silencieusement les critères actifs. Toute adaptation de l'intention est présentée et confirmée, et les versions antérieures restent auditables.

## 3. État observé du matcher actuel

- `radar-matcher.ts` : matcher pur sur FlashRecord et MissionRecord fournis par appelant ; filtre statut et quelques attributs ; tokenizer NFD/diacritiques, minuscules fr, termes >=3 caractères, recouvrement de tokens distincts ; seuil fixe 0,5 ; tri score, date de création puis ID.
- `radar-public-flash-matcher.ts` : utilise la projection publique ScanResult, titre uniquement pour les tokens ; filtre rayon, catégorie et expiration ; seuil 0,5.
- `radar-matching-engine.ts` : passe pure sur snapshot explicite ; aucun I/O, scheduler, persistence, notification ou contrôle d'accès autonome.
- L'appelant doit assembler un snapshot autorisé. Les fonctions matcher ne prouvent ni la découvrabilité de Mission ni un flux historique.
- Limites connues : pas de pondération IDF, synonymes/entités, contraintes/exclusions riches, ranking multi-signal, calibration, dédup cross-source, provenance détaillée ou benchmark qualité dans ce matcher minimal.

## 4. Architecture de scoring recommandée

Ne pas démarrer par un score opaque monolithique. Décomposer :
1. **Hard gates** : droits, disponibilité, critères obligatoires.
2. **Relevance signals** : lexical, attributs, catégories, éventuellement sémantique.
3. **Evidence/quality** : complétude, provenance, fraîcheur et confiance de source.
4. **Presentation rank** : réglage utilisateur et objectifs de diversité/dédup.

Une formule pondérée peut être expérimentée après constitution d'un jeu annoté, mais les poids et seuils doivent être versionnés et expliqués. Une règle impérative est toujours un gate, pas une pondération.

## 5. Benchmarks et qualité

Constituer un corpus synthétique et un corpus autorisé/consenti annoté par jugement humain, avec cas positifs, négatifs difficiles, synonymes, fautes, multilingue, critères négatifs, valeurs manquantes, annonces expirées, doublons cross-source et contenus malveillants.

Mesurer par source et catégorie :
- Precision@K, Recall@K lorsque vérité terrain connue, nDCG@K ;
- taux de faux positifs sur critères obligatoires ;
- couverture source et taux de données manquantes ;
- doublons affichés et alertes répétées ;
- latence, coût, fraîcheur et taux d'échec ;
- disparités de qualité par langue, source et type de formulation.

Pas de promesse « précision X % » sans protocole, taille d'échantillon, intervalle et benchmark reproduisible. Revue humaine avant de promouvoir un nouveau modèle ou seuil.

## 6. Tests obligatoires

- règles bloquantes jamais compensées par score élevé ;
- aucun résultat non autorisé n'est retourné ou expliqué par fuite ;
- négation/exclusion, champs absents et données contradictoires ;
- projection publique ne produit pas de détails privés ;
- mêmes entrées + mêmes versions produisent même ordre déterministe ;
- révision du contenu mise à jour sans doublon logique ;
- cross-source duplicate conserve provenance distincte ;
- re-run/retry idempotent et notification unique selon la clé ;
- expansions et feedback ne modifient pas l'intention sans confirmation ;
- erreurs/coverage reportées sans présenter un scan partiel comme exhaustif.

## 7. Découpage de livraison

1. Contractualiser IntentVersion et CanonicalCandidate.
2. Fixtures et adapter Flash avec projection autorisée.
3. Adapter Mission après preuve d'accès/discoverability.
4. Normalisation versionnée, identity/crosswalk et dédup.
5. Gates structurés et explications.
6. Benchmark lexical de référence ; calibrer les seuils.
7. Sources historiques par connecteur avec coverage et droits.
8. Sémantique éventuelle en mode shadow, benchmark, opt-in/feature flag puis activation contrôlée.
9. Alert dedup, feedback et monitoring.

## 8. Definition of Done matching

- aucune donnée Radar privée utilisée comme candidat ou divulguée ;
- sources et couverture affichées, accès vérifié, provenance conservée ;
- dédup reproductible avec références d'origine ;
- explication du résultat et des inconnues ;
- benchmark, seuils/version et tests anti-régression ;
- partial failure, replay, retrait et suppression traités ;
- aucun scheduler, notification ou contact prétendu actif sans implémentation validée.


## Sources réellement raccordées

Consulter la [matrice d'intégration runtime](./radar-source-runtime-inventory.md) pour les champs exacts, le parcours public Flash, les limites de la projection et l'écart entre type Mission et source découvrable raccordée.


## Contrat décisionnel associé

Voir [contrat d'intention et de décision de match](./radar-intent-and-match-decision-contract.md) pour le versioning de l'intention, les hard gates, les états unknown/needs-review, les preuves, la couverture, la déduplication et les critères d'acceptation.

## Décision C9 validée — interprétation du score et des preuves

Le matcher Flash actuel est une baseline lexicale limitée au parcours raccordé. Le seuil `0,5` n'est pas une probabilité de pertinence et ne doit pas être présenté comme un seuil global ou calibré. Les résultats peuvent exposer un indicateur lexical, clairement nommé comme tel.

Les états de critères sont fondés sur les champs réellement disponibles et autorisés : **satisfied** et **contradicted** exigent une preuve exploitable; les champs absents/non interrogés/non exposés restent **unknown**. Aucun hard gate n'est appliqué à un champ indisponible. Avant l'enrichissement, formaliser un `EvidenceResult` versionné, versionner matcher et normaliseur, et établir un benchmark annoté reproductible avec tests de régression. Aucun changement runtime n'est inclus dans cette décision.

## Décision C10 — ne pas confondre compatibilité du matcher et source intégrée

Le matcher générique sait comparer des snapshots `MissionRecord`, mais cette compatibilité technique ne prouve ni adaptateur Mission, ni autorisation de découverte, ni disponibilité d'un flux candidat Radar. **Mission est exclue de Radar V1** tant que la découvrabilité et la sécurité ne sont pas démontrées.

Aucun résultat Mission ne doit être produit à partir de données privées ou simplement synchronisées. Une réintégration suppose politique de visibilité, adaptateur contrôlé côté serveur, tests RLS négatifs inter-utilisateurs, projection minimale autorisée et revalidation avant affichage détaillé ou interaction. Les benchmarks du matcher ne peuvent pas être interprétés comme preuve de ces contrôles d'accès.

