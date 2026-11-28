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

## Accès au profil complet depuis En direct

La consultation du profil complet est une permission distincte de la présence dans les recherches :
- elle est facultative et désactivée par défaut ;
- être visible dans les recherches de proximité ne donne pas automatiquement accès au profil complet ;
- l'utilisateur peut autoriser ou retirer explicitement cette consultation dans le périmètre En direct ;
- le retrait doit être respecté par les lectures serveur/API suivantes et par les données mises en cache ;
- cette permission n'accorde aucun droit dans Flash, Scan ou Radar.

## Séparation des données

- Le profil complet reste la source canonique des informations de compte.
- La description de présence est une donnée contextuelle En direct ; elle ne remplace ni n'écrase la biographie générale.
- Le serveur/API retourne uniquement les champs autorisés pour le mode d'accès courant.
- Les modes membre et invité restent distincts. Un profil temporaire invité ne devient pas un profil membre et ne reçoit pas ses droits.

## Critères d'acceptation

- [ ] L'icône œil active et désactive la présence dans les recherches de proximité En direct.
- [ ] Désactiver la présence retire l'utilisateur des recherches En direct suivantes.
- [ ] Le contrôle œil n'a aucun effet sur Flash, Scan, Radar, la veille ou Vita.
- [ ] Sans permission distincte, la fiche En direct reste limitée à la projection minimale.
- [ ] Le serveur refuse la lecture du profil complet sans autorisation En direct.
- [ ] Le retrait d'autorisation est respecté pour les requêtes suivantes et les données mises en cache.
- [ ] Les parcours invité et membre restent séparés.

## Points à préciser pendant la conception détaillée

- Liste exacte des champs du profil complet consultable depuis En direct.
- Durée et stratégie d'invalidation des données mises en cache.
- Comportement si l'autorisation est retirée pendant qu'une fiche est ouverte.
