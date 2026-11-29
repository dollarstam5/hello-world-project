# Profil — séparation technique et couverture V1

## Références produit

- `docs/product/profile-experience-v1.md`
- `docs/product/personal-and-engine-management-v1.md`
- `docs/modules/visibility-and-profile-policy.md`
- `docs/architecture/public-profile-preview-v1.md`

## Architecture retenue

| Couche | Emplacement | Responsabilité |
|---|---|---|
| Interface | `src/modules/profile/ui/`, `src/app/shell/ProfileQuickPreview.tsx` | Affichage, édition locale, états de chargement et retours utilisateur |
| Application | `src/modules/profile/services/profile.service.ts` | Cas d'usage Profile et orchestration par contrat |
| Port | `src/shared/types/profile.ts` | Contrats neutres de lecture, mutation et dépôt |
| Injection | `src/app/providers/ProfileServiceProvider.tsx` | Composition de l'implémentation concrète |
| Infrastructure | `src/platform/backend/adapters/supabase/profile.repository.ts` | Authentification et persistance du profil |
| Média | `src/platform/backend/adapters/supabase/profile-avatar.repository.ts` | Résolution sécurisée de l'avatar privé du membre |
| API de plateforme | `src/platform/profile/profile-avatar.ts` | Capacité média exposée aux modules |
| Assistant | `src/modules/assistant/ui/AssistantTab.tsx`, `src/modules/assistant/services/profile-proposal-parser.ts`, `src/lib/ai/assistant-personality.ts` | Guidance UDI et propositions de champs facultatifs avec confirmation explicite |

Les composants Profile ne doivent pas importer le client Supabase. Les services Profile ne doivent dépendre ni de React, ni du client Supabase. L'adaptateur Supabase est injecté au niveau de la composition de l'application.

Les mutations sont liées à la session authentifiée : le contrat applicatif ne prend plus d'identifiant de compte fourni par l'interface. L'adaptateur relit l'utilisateur authentifié avant chaque écriture, cible uniquement son profil et vérifie qu'une ligne a effectivement été mise à jour. Le service applicatif normalise les espaces et accepte un nom affiché vide : il représente un profil incomplet valide, pas une erreur. L'inscription accepte également un nom affiché vide. Le handle reste facultatif.

Le chargement distingue désormais explicitement l'absence normale de session (`AuthSessionMissingError`) d'une erreur d'authentification inattendue : le premier cas mène à l'écran de connexion, le second reste une erreur réessayable. Les tests de l'adaptateur couvrent ces deux états.

Le header hydrate aussi les initiales depuis `useProfileService().loadCurrentProfile()` dès que la session est disponible ; l'aperçu rapide utilise le même service pour le handle et le détail du profil. Aucun des deux composants ne contacte Supabase directement. L'ancien composant de gestion sous `components/experience` est désormais une façade de compatibilité, et non une seconde implémentation. Le module Reel utilise l'API de plateforme pour l'avatar et ne dépend pas de l'adaptateur concret.

Les routes du profil et le tableau de bord personnel utilisent maintenant les points d'entrée publics des modules Profile, Auth et Internationalisation au lieu des anciens chemins de compatibilité. La page « Mes informations » reste séparée du profil public ; elle distingue elle aussi une session absente d'une erreur réseau et propose un accès à la connexion.

## Principe produit — profil facultatif et progressif

Le profil ne constitue jamais un prérequis d'accès aux moteurs ni aux fonctionnalités de Vitalis. Aucun contrôle de complétion, nom affiché, handle ou score de profil ne doit bloquer la navigation. Le parcours de découverte/onboarding peut être ignoré et n'est pas un formulaire de profil.

L'assistant Vita et les services transversaux peuvent aider à recueillir des informations au fil des échanges et proposer de les transmettre aux champs du profil. Cette capacité doit passer par le service Profile injecté, sans accès direct de l'assistant à Supabase. Avant toute écriture issue d'une conversation, l'utilisateur doit voir le champ et la valeur proposés puis confirmer explicitement. Un refus, une absence de réponse ou un report ne doit pas bloquer la demande en cours ni l'accès aux moteurs. L'utilisateur garde toujours l'accès direct à Mon profil pour consulter et compléter les champs manquants.

Ce lot n'implémente pas encore les procédures officielles de passage de `guest` à `identified` puis `verified` : aucune action de vérification simulée ni écriture client n'est ajoutée. Ces parcours devront être fournis par un processus serveur dédié, auditable et sécurisé. Tant qu'il n'est pas connecté, Vita peut expliquer uniquement les étapes documentées et ne doit jamais prétendre lancer ou terminer une vérification.

La progression d'identité est séparée des champs modifiables du profil. L'adaptateur lit uniquement `udi.level` et `udi.verified_at` pour le membre authentifié. `nextIdentityStep` détermine la prochaine étape possible, mais le client n'écrit jamais dans `udi` et ne change jamais le niveau. Lorsque l'étape suivante calculée est `trusted`, l'interface la présente comme une progression gérée par Vitalis et ne la propose pas comme une action manuelle. Vita reçoit le niveau et l'étape uniquement lorsque la personne lui demande un accompagnement ; il pose une question à la fois et peut expliquer la démarche. La vérification et le passage de niveau restent sous l'autorité des processus de Vitalis.

Le dépôt UDI est lu par l'adaptateur Profile avec la session courante. La politique RLS existante autorise la lecture de sa propre ligne et interdit aux membres les écritures directes sur UDI ; le client ne modifie donc jamais `udi.level`. Le service applicatif utilise la fonction métier `nextIdentityStep` pour produire une guidance non autoritaire à partir du niveau existant. L'interface Mon profil affiche les étapes et Vita peut consulter le même service pour expliquer la prochaine étape à la demande de l'utilisateur.

Le service Profile expose `proposeProfileUpdate` et `confirmProfileUpdate`. Le modèle Vita peut émettre un marqueur structuré limité à `display_name`, `handle` et `locale` lorsqu'une valeur a été explicitement donnée par la personne. Le parseur client valide strictement ce marqueur et le retire du texte visible ; l'interface présente ensuite une carte avec la valeur, une action de confirmation et une action de refus. Seule la confirmation appelle le service Profile et la persistance. Le refus ne modifie rien. La langue et les initiales du header sont synchronisées après confirmation. Aucun remplissage silencieux n'est activé ; aucune proposition ne peut modifier UDI, la confiance, la localisation ou des champs système.

## Couverture fonctionnelle V1

| Fonction documentée | État du code |
|---|---|
| Aperçu rapide depuis l'avatar | Présent : initiales, nom disponible, identifiant public disponible |
| Accès explicite à « Mon profil » | Présent : lien vers `/espace/profil` |
| Nom affiché facultatif | Présent : l'inscription et l'édition acceptent une valeur vide ; l'interface affiche « Pas encore renseigné » |
| Identifiant public facultatif | Présent : ajout, modification et suppression après confirmation |
| Champs système protégés | Présents en lecture seule |
| Informations de compte séparées | Route et page distinctes sous le module Auth, avec état déconnecté explicite |
| Paramètres du profil | Page de statut privé par défaut, sans faux interrupteur |
| Aperçu public du profil | Page de statut honnête, sans projection publique fictive |
| Avatar personnel | Aperçu privé via URL signée ; pas d'édition/upload dans la V1 |
| Préférence de langue | Lecture/écriture de `profiles.locale`, limitée à `fr` et `en`, avec synchronisation du choix d'interface |
| Présentation/biographie publique | Non proposée en V1 tant que stockage, contrat et consentement ne sont pas sécurisés |
| Visibilité publique par moteur | Non activée sans contrat serveur, consentement et contrôle d'accès correspondant |

## Autres dimensions de l'identité numérique — propriétaires et limites

L'UDI cible regroupe plusieurs vues, mais elle ne devient pas propriétaire des données de chaque domaine. Les dimensions ci-dessous ne sont donc pas ajoutées artificiellement à `profiles` ni écrites dans `udi.attributes` par l'interface :

| Dimension UDI | Propriétaire attendu | Traitement dans ce chantier |
|---|---|---|
| Capacités : compétences, expertises, expériences, certifications, intérêts | Modules métier qui gèrent les compétences, talents et expériences | Pas de champs fictifs dans le profil ; intégration via contrats métier à définir |
| Contexte : localisation, disponibilité, mobilité, fuseau horaire | Services de contexte, présence et moteurs concernés | Données sensibles, collectées uniquement à la demande et avec permissions adaptées |
| Intentions : recherche, proposition, réseau, recrutement, partenariat | Moteur concerné par l'intention | Informations dynamiques, non assimilées à des champs d'identité statiques |
| Préférences propres aux moteurs | Chaque moteur (Flash, Scan, Réel, Radar, etc.) | Restent dans les paramètres de leur moteur ; la langue globale est le seul réglage de profil synchronisé ici |
| Confidentialité et visibilité | Service de confidentialité et règles serveur | Profil privé par défaut ; aucun contrôle client simulé |
| Activité et confiance | Domaines Activity et Trust | Vues calculées par les domaines propriétaires, jamais éditées par Vita ou par le profil |
| Recommandations, Radar et Veille | Moteurs correspondants | Projections filtrées par autorisations ; non éditables depuis Mon profil |

Vita peut aider à clarifier ces informations dans une conversation, mais ne doit pas les enregistrer tant qu'un domaine propriétaire, un contrat de persistance, une permission et un parcours de confirmation ne sont pas disponibles. L'extension des propositions assistant à ces dimensions nécessitera des contrats propres à chaque domaine ; le mécanisme actuel n'autorise que le nom affiché, le handle et la langue.

## Garde-fous

- Ne pas confondre publication publique et découverte de l'auteur.
- Ne pas rendre les informations privées du compte visibles dans un aperçu public.
- Ne pas exposer d'identifiant interne, de coordonnées précises, de présence, de confiance ou d'activité dans une projection publique.
- Ne pas ajouter de réglage de visibilité purement visuel : les décisions doivent être appliquées côté API/serveur.
- Ne pas transformer l'avatar signé pour le membre en URL publique.
- Les changements de schéma, migrations et politiques RLS sont hors de ce chantier et nécessitent une revue de sécurité distincte.

## Validation restante

- Exécuter le typecheck, lint, tests Profile et tests globaux sur le commit final du lot. Les tests unitaires couvrent le chargement par port, la normalisation, l'acceptation d'un nom vide, les propositions assistant sans écriture avant consentement, la guidance UDI et les états de session de l'adaptateur Supabase.
- Vérifier le parcours du header vers l'aperçu rapide puis vers le profil complet.
- Vérifier l'édition du nom, l'ajout/modification/suppression du handle et les erreurs réseau.
- Vérifier les cas membre déconnecté, profil absent et avatar absent.
- Faire une revue dédiée des RPC et projections publiques avant toute activation de visibilité réelle.

Ce document décrit le périmètre V1 réellement implémenté et les fonctions explicitement différées par la documentation. Il ne déclare pas les contrôles CI réussis.
