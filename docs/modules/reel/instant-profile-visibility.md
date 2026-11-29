# En direct — présence de proximité et accès au profil

## Statut

Règle produit validée. Le contrôle de présence appartient à la page En direct et ne constitue pas une visibilité publique globale du profil.

## Contrôle œil — présence dans les recherches de proximité

- L'utilisateur active et désactive sa présence depuis l'icône en forme d'œil au centre de la page En direct.
- Lorsque la présence est activée, son profil de présence peut apparaître dans les recherches de proximité En direct, sous réserve des autorisations de localisation et des règles du moteur.
- Lorsque la présence est désactivée, il n'est plus proposé dans les recherches de proximité En direct.
- Ce contrôle n'active ni ne désactive aucune visibilité dans Flash, Scan ou Radar.
- Il ne modifie pas l'accès à la veille, à l'assistant Vita ou aux autres fonctionnalités.
- Il ne dépend pas de la complétion du profil.

Le contrôle œil porte sur la présence active, pas sur une publication générale du profil. Les aperçus d'auteur associés aux contenus Flash, Scan et Radar sont indépendants de ce réglage.

## Projection minimale de présence

En direct utilise uniquement les éléments prévus par son contrat de présence :
1. **Nom** : nom d'affichage choisi ou autorisé par l'utilisateur.
2. **Photo** : photo/avatar autorisé.
3. **Description de présence** : texte contextuel défini pour En direct, distinct de la biographie générale.

Les cartes de proximité, disques regroupés, fiches rapides et vues de présence respectent cette projection.

## Profil complet depuis En direct

Le contrôle œil ne donne aucun droit de lecture du profil complet : il active ou désactive uniquement la présence de proximité. Aucun mécanisme d'accès au profil complet propre à En direct n'est inclus dans le périmètre V1 actuel. Toute permission supplémentaire dans ce moteur devra faire l'objet d'une décision produit et d'un contrat serveur séparés.

Les demandes de profil complet actuellement prévues concernent Flash, Scan et Radar, avec des autorisations isolées par moteur.

## Séparation des données

- Le profil complet reste la source canonique des informations de compte.
- La description de présence est une donnée contextuelle En direct ; elle ne remplace ni n'écrase la biographie générale.
- Le serveur/API retourne uniquement les champs autorisés pour le mode d'accès courant.
- Les modes membre et invité restent distincts. Un profil temporaire invité ne devient pas un profil membre et ne reçoit pas ses droits.

## Critères d'acceptation

- [ ] L'icône œil active et désactive la présence dans les recherches de proximité En direct.
- [ ] Désactiver la présence retire l'utilisateur des recherches En direct suivantes.
- [ ] Le contrôle œil n'a aucun effet sur Flash, Scan, Radar, la veille ou Vita.
- [ ] Les parcours invité et membre restent séparés.

## Hors périmètre V1

Aucun accès au profil complet depuis En direct n'est défini ou autorisé par cette spécification. Si ce besoin est retenu ultérieurement, il nécessitera une décision produit explicite et un contrat de consentement propre à En direct ; les autorisations Flash, Scan et Radar ne pourront pas être réutilisées.
