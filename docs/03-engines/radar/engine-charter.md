# Radar — fiche de cadrage du moteur

## Statut
Document de cadrage produit et métier. Il distingue les décisions de conception, les points à confirmer et les capacités effectivement vérifiées dans le runtime. Il ne certifie pas à lui seul l'exécution automatique d'une recherche.

## Rôle du moteur
Radar transforme une intention de recherche en **mission suivie dans le temps**. L'utilisateur lui délègue un objectif, définit une stratégie et valide le lancement. La cible produit est de pouvoir analyser les possibilités, comparer les correspondances et surveiller les évolutions jusqu'à la fin ou l'arrêt de la mission.

Cette continuité est le comportement cible de Radar ; elle ne signifie pas que le traitement automatique en arrière-plan est déjà actif. L'état d'implémentation V1 indique que l'enregistrement et la synchronisation des critères sont raccordés, mais que la recherche automatique, les correspondances et les alertes ne sont pas encore actives.

## Frontières avec les autres moteurs
- **En direct** montre les présences proches et les interactions disponibles maintenant ; il ne suit pas une recherche d'opportunités.
- **Flash** diffuse une intention, un besoin, une proposition ou une information courte et temporaire.
- **Scan** explore à la demande les lieux, activités, services et informations disponibles autour d'un point de référence choisi, dans un périmètre ponctuel ; plusieurs zones peuvent être explorées dans une session sans fusionner leurs résultats. Une autorisation temporaire de signalement après Scan reste distincte du suivi durable Radar.
- **Radar** conserve une intention et un ensemble de critères pour une recherche suivie dans le temps.
- **Veille** supervise la progression des missions Radar et présente des signaux collectifs anonymisés ; Veille n'exécute pas à la place de Radar la stratégie de recherche de la mission.
- **Mission** peut représenter un engagement concret entre un auteur et un intervenant ; une correspondance Radar ne crée jamais automatiquement un tel engagement.

L'utilisateur peut démarrer une mission Radar directement, sans devoir effectuer un Scan préalable.

## Application du principe Vitalis aux intentions Radar partielles

Référence obligatoire : [principe fondamental de traitement des demandes partielles](../../00-foundation/vitalis-core-principles.md).

- Une intention exploitable doit pouvoir être enregistrée comme brouillon privé même si certains critères de recherche restent inconnus ou à préciser.
- Radar distingue les éléments nécessaires pour sauvegarder l'intention de ceux qui seront nécessaires pour qualifier, activer ou exécuter une mission réelle.
- Les critères facultatifs sont proposés comme améliorations de pertinence ; ils ne doivent pas empêcher la sauvegarde du brouillon.
- Radar ne doit jamais prétendre qu'une recherche ou une surveillance est active si les paramètres indispensables, les sources et le traitement planifié ne sont pas réellement disponibles et validés.
- Si une information indispensable à l'activation manque, le brouillon est conservé et Radar demande uniquement le complément requis avant cette activation.

## Repères d'interface déjà établis
- En-tête propre à Radar : icône et nom du moteur à gauche, commandes propres à Radar à droite.
- Aucun titre, icône ou décor au centre de l'en-tête.
- L'action principale au centre de la page est le démarrage ou la validation d'une mission Radar.
- Les informations, paramètres et résultats propres à Radar se placent sous l'en-tête.

## Qualification et validation d'une mission
Le parcours cible est progressif :
1. l'utilisateur exprime son besoin ou son intention ;
2. Radar clarifie les éléments nécessaires sans imposer un long formulaire ;
3. l'utilisateur configure et examine une fiche de mission ;
4. Radar explique l'objectif, la stratégie, le périmètre et la durée ;
5. l'utilisateur valide explicitement le lancement ;
6. Radar exécute la mission et présente les résultats ainsi que les évolutions importantes, lorsque les services correspondants sont disponibles.

Radar peut proposer des précisions, élargissements ou ajustements, mais ne modifie pas la mission de sa propre initiative. Toute modification importante requiert la validation de l'utilisateur.

## Configuration avant chaque mission
Avant le lancement, l'utilisateur choisit ou confirme :
- **Zones à explorer** : une ou plusieurs zones d'intérêt choisies par l'utilisateur, indépendantes de sa position actuelle ; chaque zone peut avoir un rayon associé si le mode retenu le permet.
- **Position de l'utilisateur** : elle n'est pas le centre obligatoire de la recherche. L'utilisateur peut surveiller une zone éloignée ou différente de l'endroit où il se trouve.
- **Critères de recherche** : catégories, types d'opportunités et caractéristiques attendues.
- **Durée de mission / de surveillance** : période pendant laquelle la mission doit poursuivre son objectif.

Le contrat technique V1 actuellement documenté autorise les rayons de **1, 3, 5, 10, 25 et 50 km** et une durée de **3 à 90 jours**. Ces valeurs constituent les limites documentées actuelles, et non une règle commune aux autres moteurs. Toute évolution exige une décision produit, une mise à jour du contrat et, si nécessaire, une migration.

Distinguer les préférences par défaut enregistrées dans les paramètres Radar des paramètres propres à la mission en cours. L'utilisateur doit pouvoir vérifier les paramètres effectifs avant validation. Les zones choisies (et non la position actuelle par défaut), rayons, critères et durée doivent être transmis aux services et réellement appliqués avant qu'une interface puisse prétendre que la mission les respecte.

La durée correspond à la période de mission, pas seulement au temps pendant lequel l'application reste ouverte. Toutefois, tant que le traitement planifié et les sources de correspondance ne sont pas raccordés et vérifiés, l'interface doit présenter la capacité comme une cible non disponible, et non comme une surveillance active en arrière-plan.

## Cycle métier cible
- créée / en préparation ;
- qualifiée ;
- validée par l'utilisateur ;
- exécutée et suivie ;
- complétée, suspendue ou arrêtée.

Les états techniques déjà définis dans `RADAR_MODULE.md` (draft, active, watching, matched, paused, expired, cancelled) restent le contrat opérationnel existant tant qu'une évolution explicite n'est pas validée. Ne pas confondre ces états techniques avec les étapes métier ci-dessus. Un statut enregistré ne prouve pas à lui seul qu'une recherche automatique est en cours.

## Sources et résultats
Les sources autorisées pour les correspondances Radar doivent être définies explicitement. Les Flash peuvent constituer une source, mais la recherche automatique dans les Flash et les autres domaines n'est pas déclarée active dans l'état V1 documenté.

Pour chaque résultat ou évolution importante, Radar devra permettre de comprendre :
- la source et la ressource d'origine ;
- pourquoi la possibilité correspond aux critères ;
- quels critères sont satisfaits ou non ;
- quelle zone et quelle période sont concernées ;
- si la recherche a été élargie et pourquoi ;
- quelles limites empêchent une correspondance exacte.

Une absence de résultat doit être expliquée. Radar peut proposer une alternative ou un élargissement, sans l'appliquer sans accord.

## Utilisation du profil et confidentialité
Radar définit sa propre projection du profil selon le type d'opportunité et les interactions nécessaires. Il ne doit pas afficher automatiquement le profil complet ni réutiliser le réglage de visibilité d'En direct ou de Flash.

Les informations nécessaires, les règles membre/invité et l'éventuel accès au profil complet doivent être définis par des autorisations propres à Radar. Les critères et détails d'une mission personnelle restent privés. Les résultats ne doivent exposer que les informations autorisées par leur propriétaire et par le contexte de la mise en relation.

## Relation avec Veille
Radar est responsable de la création, de la qualification, de l'exécution et des résultats de la mission de recherche. Veille est responsable de la supervision et de la présentation de son évolution dans l'espace personnel de l'utilisateur, lorsque ces capacités sont raccordées.

Veille peut également analyser des signaux agrégés et anonymisés provenant de Flash et d'autres activités compatibles pour révéler des besoins émergents, des opportunités latentes et des tendances. Ces analyses ne donnent pas accès aux missions individuelles ni à l'identité des personnes concernées.

## Sujets à confirmer avant implémentation complète
- Stratégie de recherche et sources de données autorisées.
- Confirmation de la sémantique des zones multiples, de leur sélection indépendante de la position actuelle et du rayon par zone.
- Comportement en arrière-plan, fréquence de traitement et coûts.
- Critères de correspondance, comparaison et élargissement.
- Notifications et événements transmis à Veille.
- Conditions de clôture, reprise, suspension et archivage.
- Règles de confidentialité, consentement et mise en relation.
- Critères de tests et preuves de fonctionnement réel.

## Garde-fous
- Ne pas confondre Radar avec En direct ou Scan.
- Ne pas prétendre qu'une mission travaille en arrière-plan si le service planifié n'est pas raccordé et vérifié.
- Ne pas présenter un état `active` comme preuve suffisante d'une recherche automatique.
- Ne jamais créer une mission ou une mise en relation concrète à partir d'une simple correspondance sans action explicite de l'utilisateur.
- L'utilisateur garde le contrôle des paramètres et des modifications importantes.


## Évolution produit — Recherche et Veille dans une interface unifiée

Décision produit confirmée : **Recherche et Veille sont deux modes complémentaires réunis dans une seule interface Radar**, pas deux espaces ou moteurs indépendants exposés séparément.

### Mode Recherche
L'utilisateur exprime son besoin. Radar interprète la demande, propose une reformulation et des critères explicites (dont catégories, temporalité, sources et zones/rayons), puis attend la validation avant de lancer. Il recherche dans les sources autorisées, y compris les contenus anciens lorsque ces sources et leur rétention le permettent, présente les résultats avec provenance et explication de pertinence, et suggère des affinages. L'utilisateur décide d'accepter, modifier ou rejeter chaque suggestion et peut relancer.

### Mode Veille
Depuis la même demande et le même contexte, l'utilisateur peut convertir ou enregistrer les critères en veille programmable. La veille surveille les sources réellement raccordées selon une fréquence, une durée et des règles de notification explicites. Les nouvelles correspondances sont présentées dans le même espace Radar, distinguées des résultats de recherche ponctuelle.

### Continuité et contrôle
- Une intention/fiche de recherche commune conserve les critères et l'historique des exécutions.
- Recherche ponctuelle et surveillance programmée ont des états d'exécution distincts ; l'une ne doit pas être déduite de l'autre.
- La conversion Recherche → Veille requiert confirmation des paramètres de planification et notifications.
- La modification de zones, rayons, sources ou critères est soumise à validation utilisateur ; Radar peut recommander des alternatives sans les appliquer silencieusement.
- La longue portée peut signifier historique, distance géographique ou couverture de sources : l'interface et le contrat doivent expliciter ces dimensions plutôt que les confondre.
- Les résultats incluent source, date, zone, critères matchés, score/raison et limites connues.
- Une mise en relation n'est proposée qu'à partir d'une ressource vérifiable et avec consentement des parties. Radar ne révèle pas les coordonnées privées et ne crée pas automatiquement une conversation.

Cette section décrit la cible produit approuvée, pas une capacité runtime déjà livrée. Le statut réel demeure celui du document V1 et des vérifications du code.


## Spécification complète et critères de livraison

La cible détaillée, les parcours, les garanties et les critères d'acceptation sont consolidés dans :
- [Spécification produit unifiée](./radar-unified-product-spec.md)
- [Parcours et cycle de vie Recherche/Veille](./radar-search-watch-lifecycle.md)
- [Alertes, consentement et sécurité](./radar-alerts-consent-security.md)
- [Roadmap et critères d'acceptation](./radar-acceptance-roadmap.md)
