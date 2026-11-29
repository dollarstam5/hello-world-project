# Parcours du profil — V1

## Principe

**Le profil n'est jamais une condition d'accès à Vitalis.** L'utilisateur peut accéder aux moteurs et aux fonctionnalités sans avoir rempli son profil, sans être redirigé vers un formulaire et sans perdre une action en cours pour compléter son identité. La complétion du profil est progressive, facultative et peut se faire à tout moment.

Vita et les services peuvent aider à recueillir puis à transmettre des informations utiles au profil. Une information issue d'un échange n'est toutefois enregistrée qu'après présentation claire du champ et de la valeur, puis confirmation explicite de l'utilisateur. Celui-ci peut aussi consulter son profil et compléter lui-même les informations manquantes. Les données absentes restent absentes tant qu'elles ne sont pas fournies ou confirmées.

## Accès et sections

Le tableau de bord personnel `/espace` donne accès à des pages distinctes :

- **Mon profil** (`/espace/profil`) : nom affiché facultatif, handle facultatif, biographie facultative, progression UDI en lecture seule, photo personnelle privée et préférence de langue.
- **Mes informations** (`/espace/informations`) : informations de compte disponibles, dont l'adresse de connexion ; elles ne sont pas publiques.
- **Paramètres de l'application** (`/espace/parametres/application`) : langue et apparence persistées sur l'appareil.

Il n'existe pas de page de visibilité publique globale du profil ni de route de profil public accessible par un identifiant global.

## Identité du profil

- Le nom affiché, le handle et la biographie sont facultatifs ; leur absence ne bloque aucun moteur.
- La biographie est limitée à 500 caractères.
- Les niveaux UDI (`guest`, `identified`, `verified`, `trusted`), la confiance et les champs système restent pilotés par Vitalis ; l'interface les consulte mais ne peut pas les modifier.
- Vita peut proposer une mise à jour uniquement à partir d'informations fournies explicitement par l'utilisateur. La personne confirme ou refuse avant toute écriture.
- La photo existante peut être consultée en privé via une URL signée ; l'import et le remplacement ne sont pas activés dans cette V1.

## Visibilité et autorisations par moteur

- **En direct :** l'icône œil de la page En direct active/désactive uniquement la présence dans les recherches de proximité. Ce n'est pas une visibilité générale du profil.
- **Flash, Scan et Radar :** aperçu limité de l'auteur attaché au contenu consulté, puis demande d'autorisation pour lire le profil complet. L'accord est explicite, propre au moteur et révocable.
- **Veille et assistant :** aucun réglage de présence ni visibilité de profil n'est nécessaire.
- Une autorisation dans Flash ne donne aucun droit dans Scan ou Radar.
- La boîte de réception des demandes d'accès au profil est disponible dans Mon profil.

## État technique V1

La page Mon profil lit et met à jour les champs autorisés de `profiles` : `display_name`, `handle`, `locale` et `bio`. Le nom et le handle peuvent rester vides. Vita peut proposer une modification de ces champs, mais seule la confirmation de la personne déclenche l'écriture.

Les demandes d'accès sont stockées dans `profile_access_requests`. Les rôles clients n'ont aucun droit direct de lecture ou de modification de cette table : les RPC dédiées appliquent l'identité du participant et renvoient uniquement les métadonnées nécessaires. Le propriétaire est seul à pouvoir accepter/refuser/révoquer, et le RPC de lecture du profil complet vérifie le consentement actif et le moteur demandé. La projection V1 du profil complet se limite au nom affiché, au handle et à la biographie.

L'aperçu auteur Flash/Scan utilise une référence opaque `profile_ref` ; il ne dépend pas de la présence En direct. Le raccordement du parcours d'aperçu Radar reste à réaliser.

## Règles d'interface

- Sections aérées, actions visibles sans surcharge.
- Pas de long formulaire : chaque modification se fait dans la section concernée.
- Distinguer l'enregistrement confirmé de l'erreur.
- Les valeurs absentes restent réellement absentes : ne jamais afficher de faux nom, avatar, statut, score ou activité.
- Aucun moteur ne doit imposer la complétion du profil.
