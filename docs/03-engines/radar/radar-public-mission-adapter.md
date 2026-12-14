# Radar — adaptateur serveur Mission publique V1

**Statut :** implémentation serveur proposée par PR ; non activée dans l'interface Radar tant que la PR, les migrations et les tests ne sont pas validés/déployés.

## Découvrabilité explicite

Une Mission ouverte n'est pas publique par défaut. La migration ajoute une table non exposée `radar_private.radar_mission_publications`. Seul l'auteur peut publier explicitement sa Mission au moyen de `publish_mission_for_radar`, et seulement si elle est ouverte, non assignée, non supprimée et non expirée. Le retrait passe par `revoke_mission_radar_publication`.

La publication n'est jamais déduite de `status = open`. Les Missions existantes restent non découvrables jusqu'à une action explicite de leur auteur.

## Frontière de lecture

- Les Server Functions exigent le middleware Supabase Auth et transmettent le client lié au JWT de l'appelant ; aucun client service-role n'est utilisé.
- Les RPC internes vérifient `auth.uid()`. Les privilèges d'exécution sont accordés à `authenticated` seulement.
- La table de publication est dans un schéma dédié non exposé, RLS activée, sans privilège direct pour `anon` ou `authenticated`.
- La requête matérialise d'abord l'ensemble des publications valides après vérification du propriétaire, de l'état ouvert, de l'absence d'assignation, de suppression et d'expiration. La recherche textuelle ne s'applique qu'à ce sous-ensemble autorisé.
- Aucun compteur global, extrait de brief, auteur/assignee, identifiant de profil ou champ privé n'est renvoyé.
- La projection se limite à l'ID, au titre, à la récompense, à la devise, à la date de création et à l'échéance.
- `get_radar_public_mission` répète les contrôles au moment de l'ouverture ; un retrait, une assignation, une fermeture ou une expiration fait disparaître le résultat immédiatement.

## Limites assumées

- Matching texte V1 uniquement sur le titre public ; le brief n'est jamais exposé ni utilisé.
- Pas de cache de candidats, d'index privé, de compteurs, de snippets, d'alertes ou de contact automatique.
- L'adaptateur retourne des candidats ; il ne déclare pas à lui seul le moteur Radar global actif.
- La publication n'est pas encore raccordée à un bouton d'interface Mission. Les Server Functions permettent le raccordement explicite ultérieur, mais aucun contenu n'est publié automatiquement.
- Les tests SQL couvrent publication, refus d'états non éligibles, recherche après autorisation, projection minimale, revalidation, privilèges, retrait et invalidation après assignation. Ils restent à exécuter sur la base de test.

## Activation

La PR doit passer les contrôles CI et les tests DB. Après fusion, la migration doit être appliquée via le pipeline de migration approuvé. L'activation UI reste une tâche distincte et nécessite une revue de consentement et de présentation du statut public.
