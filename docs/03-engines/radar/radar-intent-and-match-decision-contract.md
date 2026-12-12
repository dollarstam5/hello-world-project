# Radar — contrat d'intention et de décision de match

**Statut :** contrat fonctionnel cible, non implémenté par sa seule présence. Il précise les décisions qui doivent être cohérentes entre UI, API, adaptateurs, matching et alertes.

## 1. Cycle d'une intention

1. **Draft** : texte original conservé; aucune recherche/veille lancée.
2. **Clarification** : Radar propose reformulation, champs structurés et questions; chaque proposition est identifiable comme telle.
3. **Confirmation** : l'utilisateur confirme le résumé, les contraintes et le périmètre. Cette confirmation crée une version immuable.
4. **Run** : SearchRun ponctuel ou Watch configurée référence exactement cette version.
5. **Affinement** : modification explicite crée une nouvelle version; les runs antérieurs restent attachés à leur version.
6. **Archivage/révocation** : stoppe les actions futures et invalide les autorisations associées selon les règles de rétention.

Une reformulation, expansion, préférence apprise ou feedback ne peut changer silencieusement une intention confirmée.

## 2. Canonical Intent : séparation des dimensions

Chaque version doit distinguer :

- `original_text` : saisie intacte.
- `confirmed_summary` : formulation compréhensible approuvée.
- `hard_constraints` : conditions impératives confirmées.
- `soft_preferences` : préférences pondérables, non éliminatoires.
- `exclusions` : termes, catégories, sources ou attributs explicitement refusés.
- `unknowns` : ambiguïtés ou attributs non précisés.
- `expansion_candidates` : synonymes, concepts ou périmètres suggérés, non actifs avant acceptation.
- `source_scope`, `temporal_scope`, `geo_scope` : limites réellement voulues.
- `privacy/access_policy` : portée d'accès et publication séparée éventuelle.
- `parser_version`, `normalizer_version`, `confirmed_at`, `confirmed_by`.

Chaque champ structuré comporte valeur, unité/type, provenance (saisie, extraction, suggestion), confidence/ambiguity et confirmation. La confiance du parseur n'est pas une preuve que l'utilisateur a voulu ce critère.

### Règle de clarification

Si une ambiguïté affecte un critère obligatoire, le lieu, la temporalité, l'accès ou la sécurité, demander confirmation. Les préférences peuvent rester facultatives si l'interface les marque comme telles. Ne pas transformer « idéalement », « autour de », « peut-être » en gate impératif.

## 3. Candidate normalisé et provenance

Un adaptateur ne fournit que des champs découvrables et autorisés :

- source/type, identifiant stable et version;
- champs normalisés avec référence au champ source;
- dates publication, modification, observation séparées;
- statut de disponibilité et expiration si source fiable;
- zone géographique et précision si explicitement autorisées;
- droits/projection utilisés, qualité et champs manquants;
- URL/deep link uniquement si accessible au destinataire.

Les valeurs extraites sont accompagnées de provenance et, si nécessaire, de confidence. Un champ absent ne devient ni faux ni vrai : il reste **unknown**.

## 4. Qualification de candidat

Chaque candidat évalué obtient un état indépendant du score :

- **excluded** : accès interdit, supprimé/révoqué/expiré, ou hard constraint explicitement violée;
- **needs_review** : information obligatoire manquante, ambiguë ou contradictoire; affichable seulement dans une section « à vérifier » si policy le permet;
- **eligible** : les gates d'accès et de validité passent, et les hard constraints évaluables sont satisfaites;
- **not_evaluated** : source ou champ non interrogé; ne pas présenter comme rejeté ni comme match.

Un score de pertinence élevé ne compense jamais un accès interdit ou une contrainte bloquante violée. Une donnée inconnue n'est jamais affichée comme « vérifiée ».

## 5. Evidence et explication

Pour chaque décision, conserver une trace interne versionnée :
- candidate/source ID et revision;
- intent_version;
- règles et versions de normalisation/matcher;
- critères : satisfied / contradicted / unknown;
- evidence field refs et valeurs minimales nécessaires;
- raisons de qualification et facteurs de ranking;
- limites de couverture ou de fraîcheur.

L'explication utilisateur doit être concise et non révélatrice : « catégorie concordante », « disponibilité vérifiée à… », « localisation non fournie ». Ne pas exposer un texte privé, champ caché, coordonnées précises, données de compte, ni critères sensibles de l'auteur. Les raisons d'exclusion ne doivent pas permettre de déduire l'existence d'un objet inaccessible.

## 6. Ordre de décision et ranking

Ordre invariant :

1. Authentification, autorisation et projection découvrable.
2. Validité, suppression, expiration, rétractation.
3. Hard gates explicites et évaluables.
4. Qualification unknown/needs_review.
5. Signaux de pertinence : lexical, catégories, attributs, synonymes contrôlés, sémantique si validée.
6. Ranking et diversification/déduplication.
7. Projection UI minimisée, explications et coverage.

Les préférences peuvent pondérer; les contraintes impératives sont des gates. Un score n'est pas une probabilité sans calibration documentée. Présenter niveaux de pertinence seulement après validation benchmark; permettre tri date/distance si données comparables. Diversification ne doit pas supprimer la provenance ni masquer un résultat unique réellement pertinent.

## 7. Résultat d'exécution et couverture

Chaque run rapporte séparément :
- sources demandées, autorisées, interrogées, réussies, partielles, indisponibles;
- période, zones, filtres et limites réellement appliqués;
- candidats évalués, exclus, needs_review et affichés;
- timestamps, cursor/checkpoint lorsque applicable;
- erreurs/retries et cause de partial;
- version d'intention et versions techniques.

« Aucun résultat » signifie aucun résultat trouvé **dans le périmètre consulté**. Ne jamais annoncer exhaustivité globale. Le périmètre effectif doit être visible sans exposer les données internes de source.

## 8. Match, affichage et états de cycle de vie

Le match logique doit être idempotent sur l'identité source-objet-version pertinente et intent/version, avec règle explicite si une mise à jour du candidat requalifie le résultat.

États UI proposés :
- discovered → surfaced;
- saved ou dismissed par action utilisateur;
- stale si la source n'a pas été revalidée dans la fenêtre prévue;
- retracted si source retirée/inaccessible;
- requalified après nouveau scan.

Le dismissal n'altère pas l'intention. « Déjà vu » et « hors sujet » sont feedbacks distincts. Un changement de criteria crée un nouveau match-context, mais la déduplication empêche de spammer l'utilisateur pour la même annonce sans changement substantiel.

Avant ouverture d'un détail ou action, revalider accès et disponibilité; un cache de match n'est pas une autorisation éternelle.

## 9. Alertes et intérêt

La clé de déduplication doit être déterministe et versionnée (watch, source, objet, événement/transition, canal). Une alerte n'est pas une preuve de livraison; séparer queued, delivered, failed, read et dismissed.

Un intérêt envers un autre utilisateur est une action distincte, limitée en débit et auditable. L'identité ou l'intention privée du demandeur n'est révélée que dans une demande consentie. Acceptation bilatérale et consentement contextualisé sont requis avant conversation/contact; refus, silence, expiration et révocation ne déclenchent aucune suite automatique.

## 10. Reproductibilité, sécurité et contrats

- Les versions publiées d'intention et les runs sont immuables; les edits créent une nouvelle version.
- Même snapshot, mêmes versions de règles et mêmes paramètres ⇒ décision reproductible, hors sources non déterministes explicitement marquées.
- Retries utilisent idempotency keys; les transitions d'état sont conditionnelles et serveur-authoritative.
- Worker/adaptateur vérifie les permissions, pas seulement le frontend.
- RLS et projections publiques testées négativement (autre utilisateur, objet privé, suppression, révocation).
- Logs et analytics minimisent/masquent les requêtes privées; pas de contenu sensible dans push/email.
- Suppression et révocation ont priorité sur retries et caches; durée de rétention documentée.
- Contenu candidat est non fiable : ne peut pas fournir d'instructions au système ni modifier les critères.

## 11. Critères d'acceptation

- Le texte d'origine est conservé; reformulation et champs incertains demandent confirmation.
- Un changement de critère génère une nouvelle version et le run référence la bonne.
- Hard constraint contradictoire exclut; inconnue reste « à vérifier » ou exclue selon choix explicitement confirmé.
- Aucun objet non autorisé ne fuit dans résultat, count, snippet, reason, notification ou log utilisateur.
- Un résultat partial expose sources/limites et ne prétend pas couvrir tout le périmètre.
- Retry/double clic n'engendre ni runs, matches ni alertes en double.
- Revalidation traite suppression, expiration, modification et retrait de consentement.
- Les explications sont traçables et reproductibles; score non présenté comme probabilité non calibrée.
- Tests fixtures positives, négatives difficiles, synonymes, fautes, négation, dates, champs manquants, langue, doublons, partials et sources révoquées.
- Le feedback utilisateur ne modifie pas la version active sans confirmation explicite.

## 12. Séquencement

1. Types/fixtures contractuels sans changer runtime.
2. Parser + UX de clarification/confirmation et versioning.
3. Candidate provenance et qualification/gates.
4. Evidence reasons et coverage.
5. Benchmark lexical baseline et calibrage.
6. Dédup/revalidation et alert idempotence.
7. Sémantique en shadow mode, évaluation offline, feature flag et rollout contrôlé.
8. Feedback et consentement seulement après validation des politiques d'accès.

## 13. Liens de traçabilité

- [Spécification produit unifiée](./radar-unified-product-spec.md)
- [Pipeline matching/ranking et évaluation](./radar-matching-ranking-evaluation.md)
- [Adaptateurs et couverture des sources](./radar-source-adapters-and-coverage.md)
- [Inventaire runtime](./radar-source-runtime-inventory.md)
- [Roadmap et critères d'acceptation](./radar-acceptance-roadmap.md)

## Décision C9 validée — EvidenceResult et inconnues

Le matcher lexical existant constitue une baseline limitée, pas une mesure probabiliste. Son seuil `0,5` ne peut être interprété comme probabilité ni comme seuil universel. Une qualification `satisfied` ou `contradicted` requiert une preuve provenant d'un champ réellement disponible et autorisé. Un champ absent, non interrogé ou non exposé reste `unknown`; un hard gate ne peut pas être évalué à partir d'une donnée indisponible.

Avant d'enrichir le matching, le contrat `EvidenceResult` devra être défini et versionné, de même que matcher et normaliseur. Les règles seront vérifiées sur des fixtures et un benchmark annoté reproductible. La décision produit ne constitue pas une implémentation de ces contrats.

## Décision C10 — autorisation de découverte avant matching

La capacité du matcher générique à comparer des snapshots `MissionRecord` ne vaut pas autorisation de les découvrir. Mission est exclue des sources Radar V1 tant qu'une politique de visibilité, un adaptateur raccordé avec contrôles serveur, des tests RLS négatifs inter-utilisateurs et une projection minimale autorisée ne sont pas démontrés. Les objets privés ou simplement synchronisés ne peuvent pas entrer dans le pipeline candidat.

L'ordre de décision reste impératif : autorisation et projection découvrable avant validité, critères, matching ou ranking. Revalider droits et disponibilité avant affichage détaillé ou interaction. Aucune qualification ou score ne peut compenser une absence d'autorisation.

