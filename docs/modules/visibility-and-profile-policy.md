# Visibilité et confidentialité propres à chaque moteur

## Principe directeur

La visibilité n'est pas un réglage public global du profil. Elle est définie par moteur et par contexte. Une autorisation donnée dans un moteur ne vaut jamais autorisation dans un autre.

Le seul contrôle de présence dans les recherches de proximité est celui d'**En direct**, dans la page **En direct**, via l'icône en forme d'œil. Flash, Scan, Radar, la veille et l'assistant ne dépendent pas de ce réglage.

## En direct — présence de proximité

- L'utilisateur active ou désactive lui-même sa présence depuis l'icône œil de la page En direct.
- Ce contrôle détermine uniquement si sa présence est publiée et découverte dans les recherches de proximité d'En direct.
- L'activation/désactivation est indépendante de la complétion du profil et des autorisations des autres moteurs.
- Les données minimales de présence sont définies par le contrat En direct : nom, photo/avatar autorisé et description contextuelle de présence.
- La description de présence ne remplace jamais la biographie générale du compte.
- Le contrôle œil n'accorde aucun accès au profil complet. Aucun parcours de consultation du profil complet depuis En direct n'est inclus dans le périmètre V1 actuel.

La fiche détaillée est [En direct — périmètre du profil et visibilité](./reel/instant-profile-visibility.md).

## Flash, Scan et Radar — aperçu et demande d'accès

Ces moteurs ne lisent pas et ne modifient pas le réglage de présence d'En direct.

Dans chacun de ces moteurs :
- l'utilisateur peut consulter un aperçu limité de l'auteur attaché au contenu qu'il est autorisé à voir ; cet aperçu ne dépend d'aucun réglage de présence ni d'une publication globale du profil ;
- l'aperçu ne vaut pas accès au profil complet ;
- une action distincte permet de demander à l'auteur l'autorisation de consulter son profil complet ;
- l'accès complet reste fermé tant que l'auteur n'a pas donné son accord explicite ;
- l'autorisation est propre au moteur et ne se propage pas aux deux autres ;
- le refus, l'absence de réponse ou le retrait d'autorisation ne doivent jamais être contournés par l'interface ou une donnée mise en cache ;
- le serveur/API doit contrôler l'autorisation à chaque lecture du profil complet.

L'aperçu transporte un identifiant opaque de profil (`profile_ref`), jamais l'identifiant Auth interne. La projection du profil complet V1 se limite au nom affiché, au handle et à la biographie ; elle exclut la langue de l'application, l'UDI et les identifiants Auth. Aucun moteur ne doit exposer par défaut des champs privés simplement parce qu'il connaît l'auteur du contenu.

## Veille et assistant

- La veille n'utilise pas le réglage de présence d'En direct.
- L'assistant Vita fonctionne indépendamment de la visibilité de proximité.
- Vita et les services peuvent proposer à l'utilisateur de compléter son profil, mais toute écriture nécessite la présentation explicite du champ et de la valeur, puis une confirmation.
- Refuser une proposition ne modifie aucune donnée et ne limite aucune fonctionnalité.

## Profil facultatif

Le profil peut rester incomplet. Aucun moteur ni fonctionnalité Vitalis ne doit exiger un nom, une biographie, une photo, un handle ou un score de complétion pour être accessible. Une donnée absente reste absente ; elle ne doit jamais être inventée.

## Périmètres à distinguer

1. **Présence de proximité** : possibilité d'être découvert dans les recherches En direct.
2. **Aperçu d'auteur** : projection minimale visible dans le contexte d'une annonce, d'un scan ou d'un élément Radar.
3. **Demande d'accès** : demande adressée à l'auteur pour consulter son profil complet.
4. **Autorisation de profil complet** : permission explicite, révocable et limitée à Flash, Scan ou Radar.
5. **Visibilité d'un contenu** : règles propres à l'annonce, au scan ou à l'élément Radar ; elles ne donnent pas automatiquement accès au profil de son auteur.

Le public cible et la zone de découverte déterminent où et par qui un contenu peut être découvert ; ils ne donnent jamais, à eux seuls, accès à des données privées.

## Exigences techniques et tests

- Appliquer les règles à la lecture des données, dans les API et politiques d'accès, pas seulement dans les composants UI.
- Tester séparément les permissions En direct, Flash, Scan et Radar.
- Vérifier qu'une autorisation accordée dans un moteur ne donne aucun droit dans un autre.
- Tester les états demande en attente, acceptée, refusée et révoquée.
- Vérifier l'invalidation des données mises en cache après retrait d'autorisation.
- Vérifier les parcours membre et invité.
- Ne jamais exposer d'identifiants temporaires ou de champs privés dans les réponses réseau.
- Documenter séparément les décisions validées, les questions ouvertes et les fonctions réellement déployées.
