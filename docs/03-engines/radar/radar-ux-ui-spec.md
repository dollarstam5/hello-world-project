# Radar — Spécification UX/UI

> Statut : décisions UX validées en échange, documentées ici pour préparation.
> Cette spécification décrit une cible produit. Elle ne prouve pas que le runtime l'implémente.
> Aucun changement de code applicatif, schéma, migration, worker, feature flag ou déploiement n'est autorisé par ce document.

## 1. Principes

- Mobile-first, simple, rapide, accessible et lisible.
- L'action principale est de rechercher une opportunité ou de résoudre un besoin immédiat.
- Recherche libre comme point d'entrée universel : aucune catégorie obligatoire avant expression du besoin.
- Radar interprète l'intention, reformule et rend les critères visibles; l'utilisateur peut corriger, ajouter ou retirer des contraintes.
- Ne pas inventer de données ni de capacités de source. Demander seulement les précisions indispensables.
- Recherche et Suivi sont les deux modes UX Radar. Veille reste un moteur distinct.
- La localisation est facultative lorsque la source le permet; ne jamais remplacer silencieusement un lieu choisi par la position GPS.
- Options géographiques conceptuelles (lieu nommé, coordonnées, multi-zones) ne sont pas déclarées disponibles en V1 sans adaptateur réellement implémenté et testé. Le chemin V1 établi reste Flash ponctuel avec position navigateur et permission explicite.

## 2. Architecture de l'écran moteur

- En-tête minimal, avec deux ou trois icônes au maximum.
- Titre et description courte.
- Action principale occupant la majeure partie de l'écran.
- Actions secondaires et raccourcis en bas, accompagnés d'explications succinctes.
- Recherche est l'action principale; « Me tenir informé »/Suivi est une extension facultative et explicitement confirmée.
- Structure conceptuelle commune aux moteurs Vitalis (navigation, composants, responsive, interactions), avec identité et accent propres à chaque moteur.
- Animations discrètes, fluides et utiles; elles ne doivent ni ralentir ni bloquer.
- Accessibilité : contraste, lisibilité, cibles tactiles, lecteurs d'écran, information non fondée sur la couleur seule et respect de la réduction des mouvements.
- Adaptation progressive à visiteur, nouveau compte et utilisateur habitué; ne demander une connexion que pour une action qui la nécessite.
- Langage court, humain, naturel, bienveillant et sans jargon. Une question à la fois, seulement si utile.

## 3. Point d'entrée Radar

- Champ de recherche libre, par exemple « Que recherchez-vous ? ».
- Les critères de localisation et autres précisions apparaissent progressivement et restent facultatifs si la source le permet.
- Radar reformule l'intention et affiche les critères compris avant lancement; l'utilisateur peut les modifier et confirmer.
- Sources, périmètre et permissions doivent être réellement exécutables avant de lancer la recherche.
- Les limites de couverture et sources consultées/indisponibles sont exposées honnêtement; ne jamais prétendre à l'exhaustivité.

## 4. Visualisation spatiale des résultats

### 4.1 Pendant la recherche

- Un centre lumineux représente le point de référence de la recherche.
- Une animation signature diffuse des rayons du centre vers l'extérieur.
- Des informations courtes peuvent apparaître progressivement, uniquement si elles correspondent à une progression réelle.
- Les résultats apparaissent progressivement et se dispersent autour du centre.
- L'animation ne doit pas simuler une recherche ou une progression inexistante.

### 4.2 Après la recherche

- L'animation laisse place à une disposition stable et calme.
- Les résultats restent dispersés autour du centre, avec positions et distances variables, sans grille rigide.
- La disposition est automatique : l'utilisateur ne peut pas déplacer manuellement les résultats.
- La pertinence influence la géométrie : les résultats les mieux classés sont plus proches du centre et légèrement plus grands; les moins pertinents sont plus éloignés et plus petits.
- La géométrie exprime le classement choisi, mais ne remplace pas les informations explicites, les critères ni les explications. Ne pas laisser croire que la distance visuelle représente une probabilité ou une certitude.

## 5. Résultat et fiche

- Chaque résultat est représenté par une petite photo de profil, une image ou une icône appropriée et autorisée.
- Au toucher, l'élément sélectionné grandit depuis sa position et se transforme en fiche complète (transition morphologique/zoom), plutôt que d'ouvrir un panneau remontant du bas.
- Les autres résultats restent visibles en arrière-plan, légèrement atténués.
- La fiche s'affiche normalement et permet de consulter les informations autorisées.
- À la fermeture, elle se réduit vers sa position d'origine; l'utilisateur retrouve la disposition, les filtres et le contexte.
- Les détails ou actions sensibles doivent revalider côté serveur les permissions et la disponibilité. Une vignette ou un match n'accorde aucun droit d'accès implicite.

## 6. Compteur et vue Liste

- Un compteur compact est visible en bas, par exemple « +99 », pour indiquer qu'il existe des résultats empilés/disponibles; il ne contient pas les fiches individuelles.
- Le compteur est cliquable et ouvre une vue complète alternative sous forme de liste.
- Dans la liste, l'utilisateur peut changer le mode d'affichage, filtrer et trier selon les critères effectivement disponibles.
- Retour à la vue spatiale sans perdre recherche, filtres, priorités ou contexte de consultation.
- Les filtres sont contextuels et dynamiques : ne proposer que les critères appuyés par des données réellement présentes et exploitables. Retirer/masquer les filtres indisponibles plutôt que de suggérer une capacité inexistante.
- Les filtres appliqués dans un mode sont synchronisés dans l'autre.
- Pagination et volume sont contrôlés côté serveur lorsque nécessaire; ne pas exposer un compteur trompeur ni une exhaustivité non démontrée.

## 7. Classement et personnalisation

- L'utilisateur garde le contrôle des priorités de classement et peut choisir l'ordre/importance des critères disponibles (ex. pertinence, distance, prix, fraîcheur).
- Radar propose aussi un classement recommandé, que l'utilisateur peut accepter ou personnaliser.
- Le recommandé est une suggestion, pas une obligation; l'utilisateur peut passer d'un mode à l'autre.
- Radar explique brièvement et en langage naturel les raisons réellement utilisées, par exemple : « J'ai privilégié la proximité pour te proposer des opportunités faciles d'accès. »
- Toute explication doit être fidèle aux critères et données effectivement disponibles; ne pas inventer une justification.
- Les changements de critères reclassent et redisposent les résultats sans perdre la recherche.
- Si une instruction est ambiguë ou entraîne un changement important, Radar reformule et demande confirmation avant application.

## 8. Interaction conversationnelle intégrée

- Un champ de saisie discret est intégré en bas de l'écran, près du compteur.
- L'utilisateur peut modifier la recherche, les filtres et les priorités en langage naturel sans ouvrir un espace de conversation séparé.
- Exemples : « Privilégie les moins chers », « Montre-moi d'abord les plus proches », « Je préfère la qualité à la distance », « Mets les nouveautés en avant ».
- L'interface conversationnelle reste compacte et ne monopolise pas l'espace des résultats.
- Les changements sont appliqués au contexte en cours; les préférences de vue et filtres sont préservés.

## 9. Voix — compréhension entrante, réponse textuelle

- Radar doit comprendre les instructions vocales de l'utilisateur; l'entrée vocale est une option, non une obligation.
- Icône microphone intégrée au champ discret.
- L'activation démarre l'écoute après autorisation microphone requise.
- Un indicateur/animation visible et subtil signale explicitement l'écoute, avec libellé accessible (« Je t'écoute… »).
- Un bouton d'arrêt distinct termine l'écoute. Retoucher le microphone ne sert pas à arrêter l'écoute; aucun geste d'arrêt ambigu.
- Après arrêt, Radar interprète la demande et affiche ce qu'il a compris afin que l'utilisateur puisse corriger avant application.
- L'utilisateur a choisi de ne pas exiger de réponse orale : Radar répond par écrit, sans synthèse vocale.
- Une transcription en direct n'est pas actée comme exigence. Elle reste une option de conception à décider; ne pas la présumer.
- Permission refusée, erreur ou indisponibilité du microphone : saisie textuelle reste fonctionnelle, avec explication concise.
- Indiquer clairement l'état d'écoute et arrêter la capture au terme de l'interaction. Respecter les permissions, la confidentialité et l'accessibilité.

## 10. Suivi

- « Me tenir informé » est une action secondaire facultative.
- Avant confirmation, présenter sources/périmètre réellement supportés, cadence, expiration et permissions nécessaires.
- Le suivi planifié n'est pas déduit d'une permission GPS ponctuelle.
- Inbox persistante in-app est la destination normative des alertes de Suivi; les canaux externes restent opt-in séparés et ne sont pas présumés disponibles.

## 11. États, feedback et erreurs

Prévoir des états compréhensibles et distincts : saisie, clarification, confirmation, recherche en cours, résultats partiels, recherche terminée, aucun résultat, source indisponible, permission refusée, limitation, erreur récupérable et résultats périmés.

- Ne jamais afficher un état « terminé » si l'exécution ne l'est pas.
- Distinguer zéro résultat d'une source indisponible ou d'une couverture partielle.
- Donner une action de reprise pertinente (modifier critères, élargir, relancer si possible, ou conserver en Suivi si supporté).
- Afficher les informations de fraîcheur et de couverture sans jargon.

## 12. Accessibilité et performance

- Respecter prefers-reduced-motion : remplacer morphing/dispersion animés par transitions simples ou instantanées sans perte de sens.
- Éviter chevauchements; garantir sélection clavier/lecteur d'écran et ordre logique.
- Chaque résultat a un libellé accessible, son rang/pertinence et les critères explicatifs; ne dépendre ni de la position ni de la taille seule.
- Maintenir cibles tactiles adéquates et lisibilité; préserver une solution liste pour les utilisateurs qui préfèrent un affichage linéaire.
- Animations interrompables et non bloquantes; préserver la performance mobile et éviter les recalculs de disposition incessants.

## 13. Limites et distinction avec le runtime

Cette spécification décrit une cible UX approuvée, pas une déclaration d'implémentation. Le runtime actuel établi par l'inventaire reste limité : RadarRecord legacy, formulaire query/areaLabel, découverte Flash publique ponctuelle via Scan et position navigateur, matcher lexical local. Il n'existe pas de preuve que la visualisation spatiale, la fiche morphique, les filtres synchronisés, le classement personnalisable, la saisie conversationnelle intégrée ou la compréhension vocale soient implémentés.

Mission reste exclue de Radar V1 conformément à la décision C10. Les projections de source doivent rester minimales et autorisées; aucune intention privée ne devient découvrable publiquement par défaut.

## 14. Points restant à spécifier avant conception détaillée

- Transcription vocale en direct : option à arbitrer, non décidée.
- Règles de placement et anti-chevauchement pour grand nombre de résultats, densité, zoom/pan et accessibilité.
- Définition des critères de pertinence disponibles par source et explication fidèle des scores.
- Comportement exact du compteur (total filtré/non filtré, pagination, résultats partiels) et limites de comptage.
- États visuels et transitions détaillées, timings, réduction motion et tests appareils.
- Confirmation explicite des changements de périmètre, permissions et démarrage du Suivi.
- Validation de la faisabilité technique, des sources et des preuves runtime avant d'annoncer toute fonctionnalité.

## 15. Gouvernance

- Les décisions UX ici consignées sont des arbitrages produit, pas une autorisation d'implémenter.
- Toute modification runtime, migration, déploiement ou activation exige une autorisation explicite distincte.
- Toute fonctionnalité doit être reliée aux décisions C1–C10, aux contrats normatifs, aux critères d'acceptation et aux preuves de tests.
