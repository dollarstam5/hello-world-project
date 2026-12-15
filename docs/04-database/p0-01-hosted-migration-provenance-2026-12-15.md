# P0-01 — Dossier de provenance des migrations hébergées (2026-12-15)

> **Nature :** backfill documentaire fondé sur catalogues PostgreSQL et historique Supabase lus en SELECT.
> **Ce document n'est pas une migration exécutable.** Il ne prétend pas restaurer les fichiers SQL originaux absents.
> **Aucune écriture, migration, modification de configuration ou opération de déploiement distante n'a été effectuée.**

## Résumé

La base Supabase Vitalis observée (PostgreSQL 17.11, région eu-west-1) possède 39 entrées d'historique. Les 37 timestamps des fichiers de `supabase/migrations/` présents sur `main` sont retrouvés. Deux entrées restent sans source versionnée dans le dépôt :

- `20261120001000 — 20261120001000_enable_flash_publication`
- `20261213090000 — media_storage_bucket`

La comparaison du schéma, des fonctions, des privilèges et des policies permet d'établir des **effets observés**, mais ne permet pas d'affirmer que le SQL historique a été récupéré ni de reproduire sa séquence exacte.

## Matrice de preuve

| Version distante | Effets observés actuellement | Ce qui n'est pas prouvé | Traitement sûr |
|---|---|---|---|
| `20261120001000_enable_flash_publication` | RPC `publish_flash` SECURITY DEFINER; EXECUTE authenticated uniquement; contrat commenté owner-only et publication atomique draft; corps catalogué contrôlant auth.uid(), ownership, statut et validation, écriture localisation privée puis transition | Texte SQL historique, paramètres exacts/ordre de clauses, éventuels grants/revokes et objets secondaires exécutés dans cette migration | Ne pas recréer une migration rétroactive sous le timestamp original. Obtenir le SQL depuis backup, artefact CI, historique d'opération ou export fiable. À défaut, préparer séparément une migration additive de convergence, explicitement nouvelle et testée, après approbation |
| `20261213090000_media_storage_bucket` | Buckets `avatars` et `media` présents, privés, limites MIME/tailles configurées; policies cataloguées : avatar lecture membres et write owner-folder; media owner-folder | SQL exact, valeurs historiques complètes des limites, ordre de création, provenance des policies et éventuelles métadonnées associées | Récupérer la source depuis l'auteur/opérateur ou un artefact de déploiement. Sinon documenter une déclaration de configuration souhaitée à partir des valeurs cataloguées, sans prétendre qu'elle est l'originale; tester sur projet local jetable avant tout changement |
| `20260826014443` (migration initiale) | Timestamp/version Git et distant concordants | Nom/label divergent : remote `initial_application_schema_20260826014443`, suffixe Git différent; identité byte-for-byte du SQL exécuté | Consigner l'écart de métadonnées; ne pas renommer l'historique distant sans procédure officielle et décision explicite |

## Reconstitution Flash : limites

Les observations actuelles corroborent une frontière de confidentialité cohérente : `public.flashes` ne contient pas les colonnes legacy latitude/longitude/accuracy; `flash_private_locations` est RLS-protégée et SELECT authenticated est limité au propriétaire; le RPC de publication écrit la localisation privée et publie le Flash dans une opération transactionnelle.

Ces constats sont un **résumé de comportement observé**, pas un script de migration. Le catalogue peut exposer le corps de fonction actuel, mais ne reconstitue pas nécessairement les instructions initiales, les grants temporaires, les commentaires, ni les autres opérations de la migration. Aucun fichier SQL « reconstruit » ne doit être placé dans `supabase/migrations/` avec le timestamp historique : Supabase CLI pourrait le traiter comme une migration à exécuter ou créer une fausse provenance.

## Storage : déclaration souhaitée distincte de l'historique

Le stockage Supabase est géré par son schéma/configuration Storage et ses policies. Une migration SQL qui insère/replace des lignes dans `storage.buckets` ou `storage.objects` sans vérifier la voie supportée et les valeurs exactes peut être fragile ou destructive. Le backfill doit donc séparer :

1. preuve d'état actuel issue du catalogue;
2. source historique (à récupérer);
3. configuration déclarative future, validée par documentation Supabase applicable et testée localement;
4. migration de convergence éventuelle, datée comme nouvelle opération, revue et autorisée.

Ne pas supposer que l'entrée d'historique `media_storage_bucket` signifie que les buckets ont été créés par une migration SQL standard.

## Procédure de clôture P0-01

1. Récupérer les deux scripts originaux auprès de l'auteur/opérateur, des artefacts CI/CD, backups ou exports contrôlés; vérifier provenance et hash si possible.
2. Si les originaux sont introuvables, accepter formellement la limite de provenance. Maintenir un dossier « reconstruction des effets » et non « migration historique restaurée ».
3. Définir les états souhaités Flash/Storage dans une source déclarative adaptée, sans reprendre l'ancien timestamp.
4. Générer une migration additive **nouvelle** seulement si un drift est prouvé et que le besoin est autorisé; la rendre idempotente lorsque pertinent et documenter rollback/risques.
5. Rejouer la chaîne canonique sur base Supabase locale jetable, exécuter pgTAP et tests de policies/RPC, puis comparer le schéma et ACL à l'export hosted.
6. Mettre à jour TECH-001 et le registre maître avec liens, SHA, résultats et limites. Ne jamais appliquer sur le projet hébergé dans le cadre de ce chantier documentaire.

## Garde-fous

- Ne pas supprimer, renommer ou réécrire l'historique de migrations hosted.
- Ne pas ajouter des fichiers SQL spéculatifs dans `supabase/migrations/`.
- Ne pas lancer `supabase db push`, `migration repair`, `drizzle-kit migrate/push`, ni aucune commande mutante.
- Une éventuelle convergence remote requiert un mandat distinct, un diff exact, sauvegarde, plan de rollback et approbation.
- P0-02 reste distinct : le constat de default ACL/TRUNCATE est suivi dans son chantier sécurité, pas corrigé ici.

## Conclusion

P0-01 est **documenté plus précisément mais toujours ouvert**. Les deux entrées orphelines sont reliées à des effets hébergés observés, sans falsifier leur provenance. La prochaine étape technique sûre est l'obtention de sources originales ou, à défaut, une conception explicite de convergence nouvelle, suivie d'un replay local et d'une revue — pas la restauration fictive de migrations historiques.


## Tentative de replay local — blocage d'environnement (2026-12-15)

Le replay n'a pas pu démarrer dans l'exécution de travail disponible :

- `git clone` de la branche a échoué, le runtime ne résolvant pas `github.com` (pas d'accès réseau DNS depuis le shell);
- binaires `docker`, `supabase` CLI et `psql` absents du PATH;
- le runtime fournit Node.js/npm, mais sans dépôt cloné ni moteur PostgreSQL/Docker il ne peut pas exécuter la chaîne Supabase CLI/pgTAP.

**Aucun replay n'a été simulé ni déclaré réussi.** Aucun fichier SQL n'a été exécuté et aucune base distante n'a été contactée par le shell. Les tests Vitest/CI ne remplacent pas le replay de migrations.

### Conditions pour reprendre

Disposer d'un runner/repository workspace avec checkout exact de la branche, Docker disponible, version Supabase CLI vérifiée via `supabase --version` et `supabase --help`, puis démarrer uniquement la stack locale Supabase (jamais l'instance hébergée). Vérifier d'abord les instructions et scripts CI du dépôt; exécuter `supabase start`, `supabase db reset`/tests DB seulement dans la stack locale jetable, collecter les versions, logs, résultat pgTAP et arrêter la stack. Avant tout reset, confirmer explicitement que le contexte CLI pointe sur le local et ne possède aucune liaison vers l'environnement distant.

**Statut : bloqué par les prérequis du runner, non par un échec SQL.**


## Revue statique ciblée — migration Flash lifecycle / Scan (2026-12-15)

**Méthode :** lecture du SQL versionné via GitHub à la révision de base consultée; aucun PostgreSQL local disponible, donc conclusions statiques seulement. Fichiers revus :
- `supabase/migrations/20261113008000_flash_lifecycle_hardening.sql`
- `supabase/migrations/20261113003000_flash_public_rpcs.sql`
- `supabase/migrations/20261113009000_flash_scan_author_scope.sql`
- `supabase/migrations/20261213000000_scan_radius_cap_2km.sql`
- `drizzle/migrations/0000_flash_scan_public_functions.sql`

### Finding statique — validation NULL de scope/urgency dans publish_flash

**Sévérité proposée : P1 (publication métier / intégrité de validation; à confirmer par test DB).** Les colonnes `scope` et `urgency` sont intentionnellement nullable, et les CHECK constraints n'interdisent pas NULL (un CHECK SQL accepte UNKNOWN). Dans `publish_flash`, les gardes utilisent `flash_row.scope NOT IN (...)` et `flash_row.urgency NOT IN (...)` sans `IS NULL`. Si les autres prédicats sont faux et l'une de ces valeurs est NULL, l'expression composée peut devenir UNKNOWN; PL/pgSQL `IF` n'entre pas dans le bloc lorsque sa condition est UNKNOWN. Le draft pourrait alors être promu sans scope/urgency valides, tandis que la RPC de scan exclut le scope NULL. Cela compromet le contrat de publication complète, même si le résultat ne devient pas publiquement découvrable par cette RPC.

**Correction candidate (à tester localement avant PR de code)** : expliciter `flash_row.scope IS NULL OR flash_row.scope NOT IN (...)` et `flash_row.urgency IS NULL OR flash_row.urgency NOT IN (...)`, ou utiliser des validations positives enveloppées dans `IS NOT TRUE`. Ajouter des cas pgTAP couvrant scope NULL, urgency NULL, valeurs invalides et valeurs valides; s'assurer que chaque cas invalide lève `flash_content_incomplete` et que l'atomicité (aucune location/transition live) est conservée.

### Finding statique — robustesse numérique du calcul Haversine

**Sévérité proposée : P2 (robustesse / cas limite).** Dans la version scope-aware de `scan_public_flashes`, l'expression `asin(sqrt(...))` ne borne pas explicitement l'argument Haversine entre 0 et 1, contrairement à une version antérieure du calcul qui utilisait `least(1.0, greatest(0.0, ...))`. Les erreurs d'arrondi près des antipodes peuvent théoriquement produire une valeur légèrement hors domaine et faire échouer l'appel. Recommander de restaurer le clamp autour de la somme Haversine, puis test SQL des coordonnées extrêmes et antipodales; ne pas classer comme incident observé.

### Verdict statique

Aucun replay, pgTAP, benchmark ou test de comportement n'a été exécuté. Le finding NULL est une anomalie logique plausible et directement déductible des semantics SQL; le clamp Haversine est une recommandation de robustesse. Ils doivent être confirmés/corrigés dans un changement applicatif distinct, avec test local, et ne justifient aucune mutation de l'environnement hébergé.
