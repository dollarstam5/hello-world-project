# Parcours du profil — V1

## Principe

**Le profil n'est jamais une condition d'accès à Vitalis.** L'utilisateur peut accéder aux moteurs et aux fonctionnalités sans avoir rempli son profil, sans être redirigé vers un formulaire et sans perdre une action en cours pour compléter son identité. La complétion du profil est progressive, facultative et peut se faire à tout moment.

La communication de Vitalis est humaine et contextuelle : Vita, l'assistant et les services peuvent aider à recueillir puis à transmettre des informations utiles au profil. Une information issue d'un échange n'est toutefois enregistrée dans le profil qu'après présentation claire du champ et confirmation de l'utilisateur. L'utilisateur peut aussi consulter son profil et compléter lui-même les informations manquantes, quand il le souhaite. Les données absentes restent absentes tant qu'elles ne sont pas fournies ou confirmées.

Le profil s'ouvre en deux temps afin de donner accès aux informations utiles sans interrompre la navigation.

1. **Aperçu rapide** : un appui sur l'avatar du header ouvre une feuille légère avec les initiales, le nom affiché et, lorsqu'il existe, l'identifiant public. Un accès explicite mène au profil complet.
2. **Profil complet** : « Voir le profil complet » ouvre la page Mon profil depuis l'espace personnel.

Le profil est une partie de l'espace personnel, mais il ne doit pas absorber « Mes informations » ni les paramètres généraux de l'application. Voir [Espaces personnels et gestion indépendante des moteurs — V1](./personal-and-engine-management-v1.md).

## Accès et sections

Le tableau de bord personnel `/espace` donne accès à des pages distinctes :

- **Mon profil** (`/espace/profil`) : nom affiché facultatif, identifiant public facultatif, progression UDI en lecture seule, photo personnelle privée et préférence de langue.
- **Mes informations** (`/espace/informations`) : informations de compte actuellement disponibles, dont l'adresse de connexion ; elles ne sont pas publiques.
- **Paramètres du profil** (`/espace/parametres/profil`) : page de statut qui explique que les réglages de visibilité ne sont pas encore disponibles et que le profil reste privé par défaut.
- **Aperçu du profil** (`/espace/apercu`) : page de statut honnête ; aucun aperçu public fictif n'est généré.
- **Paramètres de l'application** (`/espace/parametres/application`) : langue et apparence (sombre, clair ou automatique), persistées sur l'appareil.

## Identité du profil

- Le nom affiché est un champ d'identité proposé dans le profil ; son absence ne bloque ni la navigation ni l'accès aux moteurs. Il peut être renseigné directement par l'utilisateur ou avec l'aide d'un service après confirmation.
- Identifiant public facultatif, ajoutable, modifiable et supprimable après confirmation.
- Les niveaux UDI (`guest`, `identified`, `verified`, `trusted`), la confiance et les champs système restent pilotés par Vitalis ; l'interface les consulte mais ne peut pas les modifier.
- Vita peut expliquer la prochaine étape UDI à partir du niveau courant, une question à la fois. Les procédures officielles de passage entre niveaux restent à connecter à un service serveur sécurisé ; Vita ne peut ni lancer ni valider une vérification.
- La photo existante peut être consultée en privé via une URL signée ; l'import et le remplacement ne sont pas encore proposés. La biographie et les informations de présentation attendent un contrat de données, un consentement et des règles de visibilité sécurisés.

## Règles d'interface

- Sections aérées, titres simples, cartes sobres et actions visibles sans surcharge.
- Pas de long formulaire : chaque modification se fait directement dans la section concernée.
- Enregistrer les changements avec un retour clair ; distinguer l'enregistrement confirmé de l'erreur.
- Les valeurs absentes restent réellement absentes : ne jamais afficher de faux nom, avatar, statut, score ou activité.
- L'aperçu rapide ne montre que des informations utiles et non sensibles.
- Les données publiques ne sont montrées que selon les consentements et règles de visibilité du profil.
- L'aperçu public ne doit jamais reprendre automatiquement les informations privées du compte.

## État technique V1

Le header ouvre l'aperçu rapide et le lien « Voir le profil complet » mène à `/espace/profil`. La page lit et met à jour les champs autorisés de `profiles` : `display_name`, `handle` et `locale`. Le nom affiché et le handle sont facultatifs ; le nom peut être laissé vide, ajouté, modifié ou effacé. Vita peut proposer un nom, un handle ou une langue explicitement communiqués par la personne. La conversation affiche la valeur et son champ, puis demande de confirmer ou de refuser. Seule la confirmation appelle le service Profile et enregistre la valeur ; le refus ne modifie rien.

La langue reste disponible dans les paramètres généraux et dans les préférences du profil connecté : le choix est appliqué à l'interface et enregistré dans `profiles.locale` pour le membre. Le thème utilise le magasin de préférences existant et persiste sur l'appareil.

Les informations du compte sont lues depuis la session authentifiée. La page de visibilité du profil n'offre pas de bascule fictive : tant que les contrats serveur, le consentement et les règles de projection publique ne sont pas prêts, elle explique clairement que le profil reste privé par défaut.

La photo d'avatar existante peut être affichée dans Mon profil au moyen d'une URL signée réservée au membre connecté. Elle n'est pas publique et aucun parcours d'import ou de remplacement n'est activé dans cette V1.
