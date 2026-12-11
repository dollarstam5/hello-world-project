/**
 * Centralized i18n message catalog (FR / EN).
 * Foundation only — domain-specific strings will be added per module.
 * Rule: NEVER hardcode user-facing strings in components. Always go through t().
 */

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const messages = {
  fr: {
    "app.name": "Vitalis",
    "language.switch": "Changer de langue",
    "theme.switchToLight": "Activer le mode clair",
    "theme.switchToDark": "Activer le mode sombre",
    "app.tagline": "Vivant, calme, intelligent.",
    "app.loading": "Chargement…",
    "app.offline": "Hors ligne",
    "reel.network.standby": "Connexion interrompue • Radar en veille",
    "app.online": "En ligne",
    "app.lowData": "Mode économie de données",
    "common.retry": "Réessayer",
    "common.continue": "Continuer",
    "common.cancel": "Annuler",
    "common.close": "Fermer",
    "common.soon": "Bientôt",
    "common.confirm": "Confirmer",
    "common.save": "Enregistrer",
    "common.search": "Rechercher",
    "common.location.unspecified": "Lieu non précisé",
    "common.empty": "Rien à afficher",
    "common.empty.desc": "Cet espace est encore calme. Revenez bientôt.",
    "common.error": "Une pause inattendue",
    "common.error.desc": "Quelque chose n'a pas répondu. Réessayez doucement.",
    "status.live": "En direct",
    "status.new": "Nouveau",
    "status.verified": "Vérifié",
    "status.pending": "En attente",
    "demo.label": "Exemple",
    "assistant.placeholder": "Posez une question…",
    "assistant.thinking": "Réflexion…",
    "assistant.greeting": "Bonjour. Que cherchez-vous aujourd'hui ?",
    "assistant.cta": "Demander à l'assistant",
    "assistant.notice.welcome":
      "Bonjour, je suis là si vous avez besoin d’aide ou si vous avez une question.",
    "settings.assistant.title": "Assistant Vitalis",
    "settings.assistant.desc":
      "Activez l’assistant uniquement si vous souhaitez recevoir ses messages ponctuels. Il reste absent de l’écran lorsqu’il est désactivé.",
    "settings.assistant.enabled": "Activé",
    "settings.assistant.disabled": "Désactivé",
    "settings.assistant.turnOn": "Activer l’assistant",
    "settings.assistant.turnOff": "Désactiver l’assistant",
    "assistant.send": "Envoyer la question",
    "assistant.reset": "Effacer la conversation",
    "assistant.privacy":
      "Ne partagez jamais de mot de passe, code secret ou document confidentiel.",
    "assistant.source.instant": "⚡ Réponse instantanée",
    "assistant.source.ai": "🤖 IA",
    "update.title": "Une nouvelle version est prête",
    "update.subtitle": "Rechargez pour profiter des dernières améliorations.",
    "update.action": "Recharger maintenant",
    "update.dismiss": "Plus tard",
    "assistant.error.offline": "Cette réponse n'est pas encore disponible hors ligne.",
    "assistant.error.auth": "Connectez-vous pour discuter avec Vita.",
    "assistant.signInRequired":
      "Bonjour, je suis Vita ! Connectez-vous pour discuter avec moi : je vous répondrai en direct.",
    "assistant.error.busy": "Vita reçoit beaucoup de demandes. Réessayez dans un instant.",
    "assistant.error.daily":
      "Votre limite IA du jour est atteinte. Les réponses locales restent disponibles.",
    "assistant.error.sensitive":
      "Pour votre sécurité, retirez les codes ou informations confidentielles.",
    "assistant.error.generic": "Vita ne peut pas répondre maintenant. Réessayez plus tard.",
    "communication.open": "Ouvrir les communications",
    "communication.title": "Communications",
    "communication.notifications": "Notifications",
    "communication.assistant": "Assistant",
    "communication.messages": "Messages",
    "communication.reel": "En direct",
    "communication.notifications.empty":
      "Les nouvelles liées à vos actions apparaîtront ici, sans faux compteur.",
    "communication.messages.empty":
      "Vos échanges apparaîtront ici après une mise en relation ou une action acceptée.",
    "communication.reel.empty":
      "Les bips reçus apparaîtront ici pendant votre présence active. Aucun bip fictif n’est ajouté.",
    "communication.reel.pendingBips": "Bips en attente",
    "communication.reel.activeConnections": "Mises en relation actives",
    "communication.reel.open": "Voir En direct",
    "communication.offline":
      "Vous êtes hors ligne. Les informations déjà reçues restent disponibles ; les nouvelles reprendront au retour du réseau.",
    "communication.reel.notLoaded": "Ouvrez En direct pour charger vos dernières activités.",
    "communication.reel.offline":
      "Les activités En direct ne peuvent pas être actualisées hors ligne. Revenez en ligne pour les consulter.",
    "communication.events.markRead": "Marquer comme lu",
    "communication.events.empty": "Aucune nouvelle pour le moment.",
    "communication.events.openFlash": "Ouvrir Flash",
    "communication.events.openRadar": "Ouvrir Radar",
    "communication.events.openReel": "Ouvrir En direct",
    "communication.event.reel.title": "En direct",
    "communication.event.reel.bipReceived": "Une personne à proximité vous a fait signe.",
    "communication.event.reel.bipAccepted":
      "Votre signe a été accepté. Une mise en relation est établie.",
    "communication.event.reel.bipDeclined": "Votre signe n’a pas été accepté.",
    "communication.event.reel.connectionClosed": "Une mise en relation a été terminée.",
    "communication.event.flash.title": "Flash",
    "communication.event.flash.draftSaved":
      "Votre brouillon est enregistré sur cet appareil. Il sera synchronisé dès que possible.",
    "communication.event.flash.updated": "Votre Flash a bien été modifié sur cet appareil.",
    "communication.event.flash.archived": "Votre Flash a bien été archivé.",
    "communication.event.flash.deleted": "Votre Flash a bien été supprimé de cet appareil.",
    "communication.event.radar.title": "Radar",
    "communication.event.radar.saved": "Votre veille a bien été enregistrée.",
    "communication.event.radar.updated": "Votre veille a bien été modifiée.",
    "communication.event.radar.cancelled": "Votre veille a bien été annulée.",

    "home.welcome": "Bienvenue dans Vitalis",
    "home.hero.eyebrow": "Des rencontres et des coups de main, tout près de vous",
    "home.hero.photoAlt":
      "Cinq amies souriantes réunies en plein air, serrées les unes contre les autres.",
    "home.welcome.guest": "Bonjour et bienvenue chez Vitalis !",
    "home.welcome.named": "Bonjour, {name} !",
    "home.greeting.veryLate": "Bonsoir{name}. Prenez votre temps.",
    "home.greeting.earlyMorning": "Bonjour{name} !",
    "home.greeting.morning": "Bonjour{name} ! Belle journée à vous.",
    "home.greeting.lateMorning": "Bonjour{name} ! Que souhaitez-vous faire ?",
    "home.greeting.midday": "Bonjour{name} !",
    "home.greeting.afternoon": "Bon après-midi{name} !",
    "home.greeting.evening": "Bonne fin de journée{name} !",
    "home.greeting.night": "Bonsoir{name} !",
    "home.greeting.late": "Bonsoir{name}.",
    "home.demo.title": "Un petit aperçu de Vitalis",
    "home.demo.desc": "Voici quelques exemples de ce que vous pouvez découvrir avec Flash.",
    "home.demo.childcare": "Une personne de confiance pour garder les enfants ce week-end",
    "home.demo.moving": "Un coup de main pour un déménagement dans deux heures",
    "home.demo.meeting":
      "Deux personnes pour aider à faire la vaisselle après la réunion de dimanche, vers 15 h à Dakar",
    "home.demo.fallback": "Découvrez un exemple de publication Flash.",
    "profile.preview.open": "Consulter ce profil",
    "profile.preview.demoDescription":
      "Un profil fictif pour vous montrer les informations visibles.",
    "profile.preview.publicDescription":
      "Les informations que cette personne a choisi de partager.",
    "profile.preview.about": "En quelques mots",
    "profile.quickPreview.open": "Ouvrir mon aperçu de profil",
    "profile.quickPreview.hint":
      "Retrouvez ici votre identité en un coup d’œil. Vous gardez la main sur les informations que vous partagez.",
    "profile.quickPreview.cardHint": "Votre profil personnel",
    "profile.quickPreview.full": "Voir le profil complet",
    "profile.avatarFallback": "Moi",
    "home.subtitle":
      "Découvrez ce qui vous entoure, partagez ce qui compte et créez des liens utiles, à votre rythme.",
    "home.engines.title": "Par où souhaitez-vous commencer ?",
    "home.engines.desc":
      "Choisissez un espace. Vous pourrez passer de l’un à l’autre à tout moment.",
    "home.engine.flash.title": "Flash",
    "home.engine.exampleLabel": "Exemple",
    "home.engine.flash.desc":
      "Préparez un besoin ou une proposition, enregistrez votre brouillon et découvrez les Flashs publics disponibles.",
    "home.engine.flash.example": "Proposer de préparer un repas pour une réunion.",
    "home.engine.scan.title": "Scan",
    "home.engine.scan.desc":
      "Repérez les publications Flash actives dans la zone que vous choisissez.",
    "home.engine.scan.example": "Rechercher une aide pour un déménagement près de vous.",
    "home.engine.reel.title": "En direct",
    "home.engine.reel.desc":
      "Découvrez les personnes à proximité et choisissez séparément si vous souhaitez rendre votre présence visible.",
    "home.engine.reel.example":
      "Signaler votre présence lors d’un événement pour voir qui est aussi présent.",
    "home.engine.radar.title": "Radar",
    "home.engine.radar.desc":
      "Enregistrez une intention de recherche privée et retrouvez-la dans votre espace, même hors ligne.",
    "home.engine.radar.example": "Suivre une recherche de garde pour les prochains week-ends.",
    "home.engine.action": "Voir cet espace",
    "home.menuHint":
      "Les espaces complémentaires et les autres fonctionnalités de Vitalis sont accessibles depuis le menu 2×2 en bas de l’écran.",
    "home.journey.guest.title": "Commencez librement",
    "home.journey.guest.body":
      "Vous pouvez découvrir En direct sans compte. Un compte vous permettra d’enregistrer vos brouillons Flashs et de retrouver votre profil.",
    "home.journey.guest.live": "Découvrir En direct",
    "home.journey.guest.signup": "Créer mon compte",
    "home.journey.member.title": "Votre espace Vitalis",
    "home.journey.member.body":
      "Votre compte vous permet d’enregistrer vos brouillons Flashs et de gérer votre profil. Vous pouvez avancer à votre rythme.",
    "home.journey.member.profile": "Voir mon profil",
    "onboarding.title": "Bienvenue dans Vitalis",
    "onboarding.desc": "Quelques repères pour découvrir l'essentiel, à votre rythme.",
    "onboarding.stepLabel": "Découverte",
    "onboarding.progress": "Progression de la découverte",
    "onboarding.skip": "Découvrir plus tard",
    "onboarding.back": "Retour",
    "onboarding.next": "Suivant",
    "onboarding.enter": "C'est parti !",
    "onboarding.intro.title": "Vitalis, des liens utiles au quotidien",
    "onboarding.intro.body":
      "Vitalis vous aide à découvrir ce qui vous entoure, à repérer ce qui compte et à créer des liens utiles, simplement.",
    "onboarding.intro.moreTitle": "Choisissez votre premier pas",
    "onboarding.intro.moreBody":
      "Commencez par un besoin, une recherche ou la présence autour de vous. Vous choisissez ce que vous partagez.",
    "onboarding.discovery.title": "Découvrez et explorez",
    "onboarding.discovery.body":
      "Deux moteurs pour partager ce qui se passe et trouver ce que vous cherchez.",
    "onboarding.flash.title": "Flash",
    "onboarding.flash.body":
      "Préparez un besoin ou une proposition, enregistrez votre brouillon et découvrez les Flashs publics disponibles.",
    "onboarding.scan.title": "Scan",
    "onboarding.scan.body":
      "Lancez une recherche volontaire de Flash publics dans une zone choisie. Votre GPS précis n’est pas affiché.",
    "onboarding.connection.title": "Rapprochez-vous de ce qui compte",
    "onboarding.connection.body":
      "En direct vous permet de découvrir les personnes à proximité. Vous choisissez séparément si votre présence est visible ; Radar sert à enregistrer une recherche privée.",
    "onboarding.spaces.title": "Et tout un monde à explorer",
    "onboarding.spaces.body":
      "Le menu 2×2 vous ouvre les espaces et fonctionnalités complémentaires de Vitalis. Vous pouvez les découvrir quand vous en avez besoin.",
    "onboarding.reel.title": "En direct",
    "onboarding.reel.body":
      "Autorisez la découverte pour voir les personnes proches ; activez séparément votre présence si vous souhaitez être visible. Vous pouvez commencer en invité.",
    "onboarding.radar.title": "Radar",
    "onboarding.radar.body":
      "Enregistrez une recherche privée et retrouvez-la dans votre espace. Les correspondances automatiques ne sont pas encore disponibles.",
    "onboarding.ready.title": "Prêt à faire votre premier pas ?",
    "onboarding.ready.body":
      "Choisissez un premier espace et prenez vos marques. Vous pourrez revenir aux autres quand vous en aurez besoin.",
    "onboarding.ready.guest":
      "Vous pouvez découvrir Vitalis sans compte. En direct propose un accès invité ; certaines actions, comme enregistrer un brouillon Flash, demandent un compte.",
    "onboarding.ready.member":
      "Votre compte est reconnu. Vous pouvez gérer votre profil, enregistrer vos brouillons Flashs et découvrir les autres espaces à votre rythme.",

    "identity.guest": "Invité",
    "identity.member": "Membre",
    "identity.identified": "Identifié",
    "identity.verified": "Vérifié",
    "identity.trusted": "De confiance",
    "trust.placeholder": "Réputation à venir",
    "referral.placeholder": "Invitations bientôt disponibles",
    "offline.banner.title": "Hors ligne",
    "offline.banner.desc": "Vos actions seront synchronisées dès le retour du réseau.",
    "offline.banner.pending": "action(s) gardée(s) sur cet appareil.",
    "nav.home": "Accueil",
    "page.notFound.title": "Page introuvable",
    "page.notFound.desc": "La page demandée n’existe pas ou a été déplacée.",
    "page.error.title": "Cette page n’a pas pu se charger",
    "page.error.desc": "Une erreur est survenue. Réessayez ou revenez à l’accueil.",
    "page.error.retry": "Réessayer",
    "nav.primary": "Navigation principale",
    "nav.reel": "En direct",
    "nav.flash": "Flash",
    "nav.scan": "Scan",
    "nav.radar": "Radar",
    "nav.menu": "2x2",
    "nav.open_menu": "Ouvrir le menu",
    "menu.title": "Explorer",
    "menu.subtitle": "Retrouvez ici les espaces complémentaires de Vitalis.",
    "menu.profile": "Mon profil",
    "menu.profile.desc": "Votre identité, vos préférences et votre accompagnement.",
    "menu.espace": "Espace",
    "menu.espace.open": "Ouvrir mon espace",
    "menu.espace.desc": "Gérez votre profil, vos informations et vos préférences.",
    "menu.talents": "Talents — Savoirs Vivants",
    "menu.talents.desc": "Ce que les gens savent faire, et veulent partager.",
    "profile.open": "Ouvrir mon profil",
    "profile.eyebrow": "Votre identité",
    "profile.title": "Mon profil",
    "profile.subtitle": "Choisissez comment Vitalis doit vous reconnaître et vous accompagner.",
    "profile.identity": "Progression d’identité",
    "profile.identity.progress": "Étapes de progression de l’identité",
    "profile.name": "Nom affiché",
    "profile.handle": "Identifiant public",
    "profile.audience": "Vous utilisez Vitalis comme",
    "profile.audience.individual": "Particulier",
    "profile.audience.professional": "Professionnel",
    "profile.audience.association": "Association",
    "profile.audience.company": "Entreprise",
    "profile.environment": "Environnement principal",
    "profile.environment.rural": "Zone rurale",
    "profile.environment.urban": "Zone urbaine",
    "profile.guidance": "Mode d’accompagnement",
    "profile.guidance.autonomous": "Autonome",
    "profile.guidance.guided": "Guidé pas à pas",
    "profile.guidance.audio": "Priorité à l’audio",
    "profile.locale": "Langue",
    "profile.saving": "Enregistrement…",
    "profile.saved": "Votre profil est enregistré.",
    "profile.error": "Impossible d’enregistrer. Vérifiez les informations et réessayez.",
    "profile.error.title": "Votre profil n’est pas disponible pour le moment",
    "profile.systemFields":
      "Le niveau d’identité et la confiance sont vérifiés par Vitalis et ne peuvent pas être modifiés ici.",
    "profile.section.identity": "Votre identité",
    "profile.section.preferences": "Vos préférences",
    "profile.section.protection": "Informations protégées",
    "profile.signInHint":
      "Connectez-vous pour consulter et mettre à jour les informations de votre profil.",
    "profile.notProvided": "Pas encore renseigné",
    "profile.edit": "Modifier",
    "profile.nameRequired": "Votre nom affiché ne peut pas être vide.",
    "profile.handle.remove": "Supprimer l’identifiant public",
    "profile.handle.removeTitle": "Supprimer cet identifiant ?",
    "profile.handle.removeConfirm":
      "Supprimer votre identifiant public ? Cette action ne supprime pas votre compte.",
    "profile.localeHint": "Choisissez la langue utilisée dans Vitalis.",
    "page.flash.title": "Flash",
    "flash.screen.label": "Moteur Flash",
    "flash.home": "Accueil",
    "flash.hero.eyebrow": "À partager maintenant",
    "flash.hero.title": "Un besoin à faire connaître ?",
    "flash.hero.description": "Dites simplement ce qu’il vous faut ou ce que vous pouvez proposer.",
    "flash.hero.action": "Démarrer un Flash",
    "flash.hero.voiceHint": "Écrivez ou dictez votre message.",
    "flash.hero.dashboardHint":
      "Après avoir enregistré votre premier Flash, votre espace de gestion s’ouvrira pour le retrouver et le suivre.",
    "flash.tabs.label": "Votre espace Flash",
    "flash.tabs.discover": "Découvrir",
    "flash.tabs.mine": "Mes Flashs",
    "flash.discover.title": "À découvrir",
    "flash.discover.description": "Des besoins et des propositions partagés dans la communauté.",
    "flash.discover.locationHint":
      "Pour trouver les Flash autour de vous, Vitalis utilise votre position le temps de calculer les distances. Votre GPS précis ne sera jamais affiché.",
    "flash.discover.locationAction": "Voir les Flash près de moi",
    "flash.discover.refresh": "Actualiser les Flash",
    "flash.composer.step1": "Étape 1 sur 2",
    "flash.composer.step2": "Étape 2 sur 2",
    "flash.composer.title": "Qu’aimeriez-vous partager ?",
    "flash.composer.description":
      "Expliquez-le avec vos mots. Flash vous aide à organiser votre message.",
    "flash.composer.reviewTitle": "Vérifiez votre Flash",

    "flash.composer.reviewDescription":
      "Vérifiez les informations proposées. Vous pouvez tout ajuster avant d’enregistrer le brouillon.",
    "flash.composer.yourMessage": "Votre message",
    "flash.composer.editMessage": "Modifier le message",
    "flash.composer.kind": "Type de Flash",
    "flash.composer.category": "Catégorie",
    "flash.composer.when": "Quand ?",
    "flash.composer.scope": "Où souhaitez-vous diffuser ?",
    "flash.composer.scopeHint":
      "Choisissez une portée prédéfinie. Votre position précise ne sera pas affichée.",
    "flash.location.title": "Votre lieu de publication",
    "flash.location.description":
      "Votre position sert à calculer la zone de diffusion. Elle ne sera pas visible publiquement.",
    "flash.location.optionalDraft":
      "Vous pouvez enregistrer le brouillon sans localisation. Elle sera nécessaire avant toute publication.",
    "flash.location.detect": "Détecter ma position",
    "flash.location.detecting": "Recherche du lieu…",
    "flash.location.refresh": "Actualiser ma position",
    "flash.location.confirm": "Vérifiez ou corrigez le quartier, village ou la ville",
    "flash.location.placeholder": "Saisissez le lieu reconnu",
    "flash.location.accuracy":
      "La précision GPS peut varier selon votre appareil et votre environnement.",
    "flash.location.unavailable": "La localisation n’est pas disponible sur cet appareil.",
    "flash.location.manual":
      "Le lieu n’a pas été reconnu automatiquement. Saisissez-le vous-même, sans inventer de nom.",
    "flash.location.permission": "Autorisez la localisation pour continuer.",
    "flash.location.timeout":
      "La recherche GPS a pris trop de temps. Réessayez dans un endroit dégagé.",
    "flash.location.error": "Impossible de récupérer votre position. Réessayez.",
    "flash.location.privateNotice":
      "Votre GPS exact reste privé. Seul le lieu que vous confirmez sera affiché.",
    "flash.location.saveDraft": "Enregistrer le brouillon",
    "flash.location.publishPaused":
      "Le brouillon peut être enregistré sur cet appareil. La publication publique reste suspendue tant que le serveur n’autorise pas encore la commande atomique de publication.",
    "flash.scope.current_area": "Ma zone actuelle (500 m)",
    "flash.scope.expanded_area": "Zone élargie (2 km)",
    "flash.scope.half_city": "Grand secteur (5 km)",
    "flash.scope.whole_city": "Large diffusion (15 km)",
    "flash.composer.urgency": "Quel est le niveau d’urgence ?",
    "flash.urgency.urgent": "Urgent",
    "flash.urgency.very_urgent": "Très urgent",
    "flash.urgency.today": "Aujourd’hui",
    "flash.urgency.as_soon_as_possible": "Le plus tôt possible",
    "flash.urgency.anytime": "À n’importe quel moment",
    "flash.composer.pendingScopeUrgency":
      "La portée et l’urgence sont en préparation. La publication reste désactivée tant que Vitalis ne peut pas enregistrer et appliquer ces choix correctement.",
    "flash.composer.confirmHint":
      "Votre Flash sera enregistré sur cet appareil et synchronisé lorsque la connexion sera disponible.",
    "flash.composer.confirmPublish": "Publier mon Flash",
    "flash.voice.action": "Dicter",
    "flash.voice.stop": "Arrêter",
    "flash.voice.unsupported":
      "La dictée vocale n’est pas disponible dans ce navigateur. Vous pouvez écrire votre message.",
    "flash.voice.permission": "Autorisez le microphone pour dicter votre message.",
    "flash.voice.error": "La dictée n’a pas fonctionné. Réessayez ou écrivez votre message.",
    "flash.voice.listening": "Je vous écoute…",
    "flash.voice.received": "Votre message dicté a été ajouté. Relisez-le avant de continuer.",
    "page.flash.desc":
      "Partagez un besoin ou une proposition et découvrez les publications utiles près de vous.",
    "page.flash.eyebrow": "En direct",
    "page.flash.section.now": "En ce moment",
    "page.flash.section.soon": "Bientôt visible",
    "flash.create": "Enregistrer un besoin",
    "flash.empty": "Aucun Flash actif autour de vous.",
    "flash.feed.loading": "Chargement des Flash…",
    "flash.feed.remote": "Flash publics actualisés",
    "flash.feed.offline": "Mode hors ligne",
    "flash.feed.error":
      "Flux distant indisponible. Les données disponibles localement sont affichées.",
    "flash.composer.placeholder": "Exprimez votre besoin ou votre offre, simplement…",
    "flash.composer.publish": "Diffuser",
    "flash.composer.published":
      "Flash enregistré sur cet appareil. Il sera transmis dès que possible.",
    "flash.composer.draftSaved":
      "Votre brouillon est enregistré sur cet appareil. Il sera synchronisé dès que possible.",
    "flash.composer.error": "Impossible d’enregistrer ce Flash. Réessayez.",
    "flash.composer.signIn": "Connectez-vous pour diffuser un Flash.",
    "flash.composer.understood": "Quelques suggestions à vérifier :",
    "flash.kind.offer": "Offre",
    "flash.kind.need": "Besoin",
    "flash.slot.now": "Maintenant",
    "flash.slot.today": "Aujourd'hui",
    "flash.slot.tomorrow": "Demain",
    "flash.slot.this_week": "Cette semaine",
    "flash.category.personal": "Personnel",
    "flash.category.professional": "Professionnel",
    "flash.category.commercial": "Commerce",
    "flash.category.home": "Maison",
    "flash.category.transport": "Transport",
    "flash.category.food": "Cuisine",
    "flash.category.education": "Éducation",
    "flash.category.health": "Santé",
    "flash.category.events": "Événement",
    "flash.category.other": "Autre",
    "scan.vision.card.eyebrow": "Explorer Scan",
    "scan.vision.card.title": "La vision et le fonctionnement de Scan",
    "scan.vision.card.desc":
      "Une page dédiée pour comprendre le parcours, les résultats, la localisation, la confidentialité et les limites de Scan, en détail.",
    "scan.vision.card.action": "Découvrir Scan en détail",
    "scan.vision.back": "Retour à Scan",
    "scan.vision.page.scope": "Cette page est consacrée exclusivement à Scan",
    "scan.vision.page.footerTitle": "Prêt à faire une recherche ?",
    "scan.vision.page.footerDesc":
      "Revenez à Scan pour décrire votre besoin et lancer une recherche ponctuelle lorsque vous le souhaitez.",
    "scan.vision.backToScan": "Revenir à Scan",
    "scan.detail.eyebrow": "Guide complet",
    "scan.detail.title": "Comprendre Scan, du besoin aux résultats",
    "scan.detail.subtitle":
      "Le parcours, les niveaux de preuve, la localisation, la confidentialité et les limites expliqués clairement.",
    "scan.detail.open": "Lire le guide",
    "scan.detail.what.title": "Scan part de la vie réelle, pas d’un catalogue",
    "scan.detail.what.body":
      "Scan part d’une idée simple : avant de chercher dans des catégories, il faut écouter ce que la personne essaie de faire. Trouver de l’aide aujourd’hui, répondre à un besoin personnel, réaliser une envie, rencontrer quelqu’un ou vendre quelque chose près de chez soi… chacun devrait pouvoir le dire avec ses mots.\\n\\nL’objectif est de faire ressortir des pistes concrètes et proches, sans obliger la personne à maîtriser les codes d’un moteur de recherche. C’est la direction que nous voulons donner à Scan. Aujourd’hui, la recherche porte sur les Flash publics actifs accessibles et s’appuie sur le texte et des critères structurés : elle ne comprend pas encore toutes les demandes ni leurs sous-entendus.",
    "scan.detail.introNote":
      "Ce guide distingue le fonctionnement actuel de Scan, ses limites et les évolutions qui ne sont pas encore actives.",
    "scan.detail.sectionLabel": "Repère",
    "scan.detail.needs.card.label": "Les intentions humaines",
    "scan.detail.needs.card.help.title": "Un besoin immédiat",
    "scan.detail.needs.card.help.body":
      "« J’aurais besoin d’un coup de main aujourd’hui » ou « je cherche ça pour maintenant ». Scan veut aider à repérer les pistes qui correspondent au moment présent. Mais une annonce ne confirme pas, à elle seule, que la personne est encore disponible.",
    "scan.detail.needs.card.goods.title": "Un besoin personnel",
    "scan.detail.needs.card.goods.body":
      "Un souci à régler, quelque chose qui manque ou une difficulté du quotidien : chacun devrait pouvoir l’expliquer simplement, sans devoir raconter toute sa vie pour être compris.",
    "scan.detail.needs.card.services.title": "Une envie à satisfaire",
    "scan.detail.needs.card.services.body":
      "Envie de découvrir un endroit, de faire une activité ou de concrétiser une idée ? La recherche doit aussi laisser une place aux envies, pas seulement aux urgences et aux besoins pratiques.",
    "scan.detail.needs.card.timing.title": "Trouver de la compagnie",
    "scan.detail.needs.card.timing.body":
      "Parfois, on aimerait simplement discuter, sortir ou partager une activité avec quelqu’un. Toute mise en relation doit se faire dans le respect, avec un consentement clair et des intentions honnêtes.",
    "scan.detail.needs.card.place.title": "Vendre rapidement à proximité",
    "scan.detail.needs.card.place.body":
      "Quelqu’un peut vouloir vendre un produit près de chez lui, et assez vite. Scan vise à rendre cette offre visible dans une zone ciblée auprès de personnes qui pourraient être intéressées — sans promettre qu’il y aura un acheteur.",
    "scan.detail.needs.card.clarity.title": "Proximité et ciblage",
    "scan.detail.needs.card.clarity.body":
      "Le quartier, la distance, le moment et les critères qui comptent aident à chercher au bon endroit. Le but est de faire ressortir des pistes accessibles, plutôt que d’afficher indistinctement tout ce qui existe.",
    "scan.detail.needs.card.unusual.title": "Même les demandes les plus inattendues",
    "scan.detail.needs.card.unusual.body":
      "Une idée un peu différente ou difficile à classer mérite aussi d’être formulée. Scan veut pouvoir chercher des pistes, tout en disant franchement lorsqu’aucun résultat fiable ne semble correspondre.",
    "scan.detail.needs.card.details.title": "Les détails qui affinent la recherche",
    "scan.detail.needs.card.details.body":
      "Si c’est important, indiquez le moment, la quantité, le budget, le type de produit ou de service, le lieu et les conditions souhaitées. Les détails manquants ne doivent pas être devinés ni inventés.",
    "scan.detail.needs.title": "Des besoins humains, des envies et des opportunités",
    "scan.detail.needs.body":
      "On ne cherche pas tous la même chose : un coup de main, une réponse à un besoin personnel, une envie à réaliser, de la compagnie ou une occasion de vendre près de chez soi. Scan veut permettre à chacun de décrire sa situation avec ses propres mots, sans devoir choisir une catégorie qui ne lui ressemble pas.\\n\\nLa proximité compte aussi : chercher dans une zone adaptée, au bon moment et selon les critères exprimés. C’est l’ambition de Scan, pas encore une capacité acquise. Aujourd’hui, la recherche connectée porte uniquement sur les Flash publics actifs accessibles et s’appuie sur le texte et des critères structurés.",
    "scan.detail.needs.takeaway":
      "Une demande ne devrait pas être mise de côté simplement parce qu’elle sort des habitudes. Scan veut aider à trouver des pistes proches et utiles, avec respect et transparence, sans faire de promesses en l’air.",
    "scan.detail.interpretation.title": "Comprendre et interpréter le besoin",
    "scan.detail.interpretation.body":
      "Ici, on regarde comment Scan lit une demande, sans refaire le parcours déjà expliqué. Le texte d’origine reste intact ; Scan en relève quelques indices avec des règles précises et les affiche à part. Vous pouvez ainsi voir ce qu’il a repéré et vérifier si cela correspond à votre intention.",
    "scan.detail.interpretation.card.label": "Élément de lecture",
    "scan.detail.interpretation.card.source.title": "Conserver la demande d’origine",
    "scan.detail.interpretation.card.source.body":
      "Vos mots restent la référence. Les repères affichés ne remplacent pas votre demande : ils en donnent seulement une lecture partielle, à comparer avec ce que vous vouliez dire.",
    "scan.detail.interpretation.card.extraction.title": "Extraire des repères déterministes",
    "scan.detail.interpretation.card.extraction.body":
      "Scan applique des règles locales pour reconnaître certaines intentions et relever des informations écrites dans votre demande. Il ne comprend pas librement toutes les façons de s’exprimer et peut passer à côté de nuances.",
    "scan.detail.interpretation.card.context.title": "Distinguer les repères de contexte",
    "scan.detail.interpretation.card.context.body":
      "Selon les règles prévues, Scan peut repérer une date ou un moment, un lieu, une distance ou une quantité. Ce qu’il extrait de vos mots n’est pas pour autant vérifié auprès d’une source extérieure.",
    "scan.detail.interpretation.card.uncertainty.title": "Identifier ce qui reste incertain",
    "scan.detail.interpretation.card.uncertainty.body":
      "Si une information manque, reste vague ou n’est pas reconnue, Scan ne doit pas la deviner. Et s’il ne repère pas un critère, cela ne veut pas dire que ce critère ne compte pas pour vous.",
    "scan.detail.interpretation.card.correction.title":
      "Permettre la vérification et la correction",
    "scan.detail.interpretation.card.correction.body":
      "Avant de chercher, vous devez pouvoir relire votre texte, vérifier les indices relevés et rectifier ce qui ne traduit pas votre intention.",
    "scan.detail.interpretation.card.explicit.title": "Séparer les critères explicitement fournis",
    "scan.detail.interpretation.card.explicit.body":
      "Un service demandé, une quantité ou une préférence doit rester fidèle à ce que vous avez écrit. Scan ne doit pas y ajouter une valeur qu’il aurait imaginée.",
    "scan.detail.interpretation.card.limits.title": "Ne pas inventer ce qui manque",
    "scan.detail.interpretation.card.limits.body":
      "Vous devez pouvoir corriger ou compléter ce que Scan a relevé. Il ne prétend pas tout comprendre et ne déduit pas des informations personnelles ou des critères que vous n’avez pas donnés.",
    "scan.detail.interpretation.guardrail.label": "Limite à garder en tête",
    "scan.detail.interpretation.guardrail.body":
      "Un indice repéré ne signifie pas que Scan a saisi toutes les nuances. Il ne transforme pas une supposition en certitude et n’invente ni budget, ni préférence, ni disponibilité, ni donnée personnelle.",
    "scan.detail.interpretation.current.label": "Capacités disponibles aujourd’hui",
    "scan.detail.interpretation.current.body":
      "Aujourd’hui, Scan utilise une interprétation locale et déterministe. Le composant affiche le texte d’origine, une intention choisie parmi les catégories reconnues et les repères détectés : contexte temporel, lieu, distance, quantité, critères requis et préférences. Cette extraction dépend des règles existantes ; elle ne garantit pas la détection de toutes les formulations ni la compréhension de leurs nuances.",
    "scan.detail.interpretation.takeaway":
      "Scan vous montre quelques indices qu’il a repérés. À vous de vérifier qu’ils reflètent bien ce que vous vouliez dire.",
    "scan.detail.sources.principle.label": "La source actuelle",
    "scan.detail.sources.principle.title": "Une source publique précise, pas une recherche partout",
    "scan.detail.sources.card.label": "Périmètre de la source",
    "scan.detail.sources.card.origin.title": "Les Flash publics actifs",
    "scan.detail.sources.card.origin.body":
      "Scan passe par son API serveur et le service partagé de découverte des Flash publics. La requête appelle la fonction de base de données scan_public_flashes ; elle ne lit pas directement un flux général de tables depuis le navigateur.",
    "scan.detail.sources.card.scope.title": "Des publications accessibles et encore valides",
    "scan.detail.sources.card.scope.body":
      "La fonction retient les Flash publiés et actifs, non supprimés et non expirés, avec un type, une catégorie, un créneau temporel et une portée de publication reconnus.",
    "scan.detail.sources.card.fields.title": "Les informations renvoyées",
    "scan.detail.sources.card.fields.body":
      "Les résultats exposent l’identifiant de publication, le type, la catégorie, le titre, le créneau temporel, la zone déclarée, une distance arrondie, ainsi que les dates de création et d’expiration. Le corps complet de la publication n’est pas renvoyé par cette projection.",
    "scan.detail.sources.card.location.title": "Les coordonnées restent protégées",
    "scan.detail.sources.card.location.body":
      "La fonction utilise les coordonnées précises conservées dans la table privée des localisations pour calculer la distance. Elles ne sont pas renvoyées au client : seul un repère de distance arrondi est retourné.",
    "scan.detail.sources.card.filters.title": "Une recherche géographique encadrée",
    "scan.detail.sources.card.filters.body":
      "Le texte est comparé au titre et au contenu de la publication, la catégorie peut être filtrée et la distance doit respecter à la fois le rayon demandé et la portée choisie par l’auteur. Les résultats sont ordonnés par distance, puis par date de création.",
    "scan.detail.sources.card.excluded.title": "Ce que Scan ne consulte pas",
    "scan.detail.sources.card.excluded.body":
      "Cette source ne donne pas accès aux messages privés, aux brouillons, aux profils complets ni aux contenus externes non raccordés. Le flux public général historique n’est pas le point d’entrée utilisé par cette recherche.",
    "scan.detail.sources.current.label": "Capacités disponibles aujourd’hui",
    "scan.detail.sources.current.body":
      "Le code relie l’API Scan au service serveur partagé, qui appelle la RPC scan_public_flashes. Le contrat limite le rayon demandé à 1–50 km et le nombre de résultats à 50 au maximum. Les aperçus publics d’auteur ne figurent pas dans la projection SQL actuelle. La présence de ces migrations dans le dépôt ne prouve toutefois pas, à elle seule, leur déploiement sur chaque environnement.",
    "scan.detail.sources.vision.label": "Vision cible",
    "scan.detail.sources.vision.body":
      "De nouvelles sources ne pourront enrichir Scan que si elles sont réellement intégrées, autorisées et capables de fournir des données exploitables. Chaque source devra être identifiable, ses limites explicites et ses informations distinguées des résultats issus des Flash publics.",
    "scan.detail.sources.title": "Les sources effectivement consultées",
    "scan.detail.sources.body":
      "Scan s’appuie aujourd’hui sur une source précise : les Flash publics actifs accessibles par le service serveur de découverte. La recherche passe par une fonction dédiée qui applique les critères textuels, catégoriels et géographiques avant de renvoyer une projection publique limitée.\n\nCette section distingue les données retournées, les informations utilisées uniquement pour le calcul et les sources qui ne sont pas consultées.",
    "scan.detail.sources.takeaway":
      "Aujourd’hui, Scan interroge les Flash publics actifs via une RPC dédiée ; les coordonnées précises restent internes et les sources externes non raccordées ne sont pas consultées.",
    "scan.detail.qualification.principle.label": "La règle de sélection",
    "scan.detail.qualification.principle.title":
      "Un résultat admissible n’est pas automatiquement une réponse pertinente",
    "scan.detail.qualification.card.label": "Étape de qualification",
    "scan.detail.qualification.card.eligibility.title": "Écarter les publications non admissibles",
    "scan.detail.qualification.card.eligibility.body":
      "La recherche retient les Flash publiés et actifs, non supprimés et non expirés, avec un type, une catégorie, un créneau temporel et une portée reconnus. Une publication qui ne respecte pas ces conditions n’entre pas dans les candidats.",
    "scan.detail.qualification.card.criteria.title": "Vérifier les critères fournis",
    "scan.detail.qualification.card.criteria.body":
      "Le texte saisi est recherché par comparaison de sous-chaîne dans le titre ou le contenu. Si une catégorie est précisée, elle doit correspondre exactement à celle du Flash. Ces filtres ne comprennent pas à eux seuls toutes les nuances d’une intention.",
    "scan.detail.qualification.card.distance.title": "Respecter les deux limites géographiques",
    "scan.detail.qualification.card.distance.body":
      "La distance réelle doit rester dans le rayon demandé par la personne et dans la portée de publication choisie par l’auteur. La limite la plus restrictive s’applique avant l’arrondi de la distance affichée.",
    "scan.detail.qualification.card.ordering.title": "Classer selon des critères mesurables",
    "scan.detail.qualification.card.ordering.body":
      "Les candidats sont ordonnés par distance croissante, puis par date de création décroissante. Un identifiant sert ensuite de dernier critère stable. La réponse est plafonnée à 50 résultats.",
    "scan.detail.qualification.card.relevance.title":
      "Ne pas confondre correspondance et pertinence",
    "scan.detail.qualification.card.relevance.body":
      "Un Flash peut respecter les filtres textuels et géographiques sans répondre parfaitement au besoin. La proximité et la présence de mots communs ne prouvent ni la disponibilité réelle ni l’adéquation complète.",
    "scan.detail.qualification.card.limits.title": "Rendre les limites visibles",
    "scan.detail.qualification.card.limits.body":
      "Quand les informations disponibles ne permettent pas de confirmer un critère, Scan ne doit pas transformer cette absence de preuve en certitude ni inventer une correspondance. La personne doit pouvoir examiner le résultat et juger s’il lui convient.",
    "scan.detail.qualification.current.label": "Capacités disponibles aujourd’hui",
    "scan.detail.qualification.current.body":
      "La RPC filtre les Flash publics admissibles et peut trier les candidats initiaux par distance puis date de création, avec un plafond serveur de 50 lignes. Ensuite, le hook Scan applique la qualification et réordonne les résultats par niveau, puis par un score combinant proximité, fraîcheur et temps restant. L’écran présente au plus 20 résultats. Les filtres initiaux ne constituent donc pas à eux seuls l’ordre final affiché.",
    "scan.detail.qualification.vision.label": "Vision cible",
    "scan.detail.qualification.vision.body":
      "La qualification pourra croiser plus finement l’intention, les critères explicites, le contexte et la fraîcheur des publications. Chaque proposition devra expliquer pourquoi elle apparaît, quels critères sont satisfaits et quels points restent incertains, sans présenter une hypothèse comme un fait.",
    "scan.detail.qualification.title": "Sélection et qualification des résultats",
    "scan.detail.qualification.body":
      "Après avoir identifié les sources consultées, Scan doit appliquer des règles explicites pour déterminer quelles publications peuvent être présentées. Cette étape sépare l’admissibilité technique d’une véritable réponse au besoin : un résultat peut respecter les filtres sans être parfaitement pertinent.",
    "scan.detail.qualification.takeaway":
      "La recherche serveur filtre les candidats ; Scan les qualifie ensuite et les reclasse par niveau puis par un score explicable de proximité, fraîcheur et temps restant.",
    "scan.detail.alternatives.title":
      "Suggestions et alternatives : élargir sans déformer la demande",
    "scan.detail.alternatives.body":
      "Quand aucune correspondance exacte n’est établie, Scan doit aider à examiner d’autres pistes sans les faire passer pour une réponse équivalente. Les correspondances proches, les alternatives et les résultats non vérifiés ont des statuts différents : chacun doit être présenté séparément, avec la raison connue et les limites de preuve. L’élargissement reste une décision de la personne, jamais une modification silencieuse de sa demande.",
    "scan.detail.alternatives.principle.label": "Élargir avec transparence",
    "scan.detail.alternatives.principle.title":
      "Proposer une autre piste sans prétendre qu’elle répond exactement au besoin",
    "scan.detail.alternatives.card.label": "Les différentes pistes",
    "scan.detail.alternatives.card.exact.title": "Mettre les correspondances exactes en premier",
    "scan.detail.alternatives.card.exact.body":
      "Une correspondance exacte exige que le besoin principal et tous les critères obligatoires soient confirmés par des données de source fiables. Une ressemblance de titre ou de catégorie ne suffit pas.",
    "scan.detail.alternatives.card.close.title": "Présenter les correspondances proches à part",
    "scan.detail.alternatives.card.close.body":
      "Une piste proche répond au besoin principal mais présente une différence établie. Cette différence doit être nommée clairement, sans la masquer dans le classement.",
    "scan.detail.alternatives.card.alternative.title":
      "Garder les alternatives dans un groupe distinct",
    "scan.detail.alternatives.card.alternative.body":
      "Une alternative ne satisfait pas suffisamment la demande initiale, mais peut être utile pour une autre voie. Elle doit rester secondaire et expliquer en quoi elle diffère.",
    "scan.detail.alternatives.card.unverified.title":
      "Ne pas transformer l’inconnu en suggestion confirmée",
    "scan.detail.alternatives.card.unverified.body":
      "Si les données ne permettent pas de savoir si le résultat répond au besoin, il doit rester non vérifié. L’absence de preuve n’est ni une correspondance exacte ni la preuve d’une alternative.",
    "scan.detail.alternatives.card.explain.title": "Expliquer pourquoi la piste apparaît",
    "scan.detail.alternatives.card.explain.body":
      "Chaque explication doit s’appuyer sur les champs réellement retournés : critère satisfait, différence constatée, donnée manquante et source. Aucune raison ne doit être inventée.",
    "scan.detail.alternatives.card.refine.title": "Laisser la personne décider d’élargir",
    "scan.detail.alternatives.card.refine.body":
      "Reformuler la demande ou modifier le rayon lance une nouvelle recherche. Scan ne doit ni assouplir un critère strict, ni étendre la zone, ni démarrer une veille sans accord explicite.",
    "scan.detail.alternatives.current.label": "Capacités disponibles aujourd’hui",
    "scan.detail.alternatives.current.body":
      "L’interface Scan sait afficher séparément les groupes exact, proche, alternative et non vérifié, et masque les groupes vides. Mais la source Flash publique ne fournit pas la preuve sémantique du besoin principal : `needMatch` reste inconnu. Le moteur ne peut donc pas établir une correspondance exacte ni une alternative sur cette seule source ; certains critères obligatoires explicitement contredits peuvent conduire au niveau proche, sinon le résultat reste non vérifié. L’écran n’invente pas de suggestion et la personne doit reformuler ou ajuster le rayon puis relancer.",
    "scan.detail.alternatives.vision.label": "Vision cible",
    "scan.detail.alternatives.vision.body":
      "La cible produit prévoit une présentation hybride : correspondances exactes en premier, proches visibles dans un groupe distinct, alternatives moins proches séparées et secondaires. Si aucune correspondance exacte n’existe, Scan le dit clairement, explique chaque différence et propose seulement des pistes fondées sur des sources réelles. Tout assouplissement des critères ou du périmètre exige l’accord de la personne.",
    "scan.detail.alternatives.takeaway":
      "Une suggestion ouvre une piste ; elle ne remplace pas la demande initiale et ne devient jamais une correspondance sans preuve.",
    "scan.detail.roadmap.title": "Scan V1 et vision du moteur complet d’opportunités",
    "scan.detail.roadmap.body":
      "Cette feuille de route sépare le périmètre opérationnel de la V1 de l’ambition du moteur complet. La V1 doit offrir un parcours simple, fiable et compréhensible pour rechercher des Flash publics proches, relire sa demande et examiner les pistes retournées. Le moteur complet doit aller plus loin : comprendre des intentions variées, croiser plusieurs sources autorisées, détecter des opportunités et accompagner la personne vers une action choisie.",
    "scan.detail.roadmap.intro.label": "Deux horizons, deux niveaux de capacité",
    "scan.detail.roadmap.intro.title":
      "Une V1 de recherche utile, puis un moteur de découverte beaucoup plus large",
    "scan.detail.roadmap.v1.label": "Périmètre V1",
    "scan.detail.roadmap.v1.title": "Fonctionnalités et actions du parcours Scan",
    "scan.detail.roadmap.v1.status": "Fonctions vérifiées dans le code actuel",
    "scan.detail.roadmap.v1.card.label": "Fonction V1",
    "scan.detail.roadmap.v1.card.text.title": "Décrire le besoin par écrit",
    "scan.detail.roadmap.v1.card.text.body":
      "Saisir une demande libre dans un champ limité à 160 caractères, la relire et la corriger. La demande est conservée telle qu’écrite pour lancer la recherche ; Scan ne demande pas de choisir une catégorie dans le parcours actuel.",
    "scan.detail.roadmap.v1.card.voice.title": "Dicter la demande",
    "scan.detail.roadmap.v1.card.voice.body":
      "Utiliser la reconnaissance vocale du navigateur lorsqu’elle est disponible, arrêter l’écoute et ajouter la transcription au texte saisi. Si le navigateur ne la prend pas en charge ou refuse le microphone, la saisie écrite reste possible.",
    "scan.detail.roadmap.v1.card.flow.title": "Suivre un parcours guidé en quatre étapes",
    "scan.detail.roadmap.v1.card.flow.body":
      "Décrire le besoin, relire les repères détectés, régler le rayon, puis vérifier le récapitulatif et lancer soi-même la recherche. Il est possible de revenir modifier la demande ou les paramètres avant le lancement.",
    "scan.detail.roadmap.v1.card.interpretation.title": "Relire une interprétation déterministe",
    "scan.detail.roadmap.v1.card.interpretation.body":
      "Voir le texte d’origine, une intention reconnue parmi un ensemble limité de catégories, ainsi que certains repères temporels, géographiques, de distance, de quantité, critères obligatoires ou préférences extraits par règles. Cette lecture n’est ni une conversation IA ni une compréhension exhaustive.",
    "scan.detail.roadmap.v1.card.location.title": "Autoriser la position et choisir un rayon",
    "scan.detail.roadmap.v1.card.location.body":
      "Lancer la géolocalisation du navigateur au moment de la recherche et choisir l’un des deux rayons actuellement proposés : 1 km ou 2 km. Si la position est refusée, indisponible ou non prise en charge, Scan affiche un état d’erreur ; aucun lieu manuel n’est encore proposé dans ce parcours.",
    "scan.detail.roadmap.v1.card.search.title": "Lancer une recherche ponctuelle de Flash publics",
    "scan.detail.roadmap.v1.card.search.body":
      "Envoyer au serveur le texte, les coordonnées, le rayon et les paramètres de recherche. La recherche connectée ne requiert pas de compte et interroge les Flash publics actifs accessibles au moteur ; le parcours actuel utilise la recherche sans filtre de catégorie et demande au plus 20 résultats.",
    "scan.detail.roadmap.v1.card.results.title": "Examiner les informations renvoyées",
    "scan.detail.roadmap.v1.card.results.body":
      "Consulter le titre, la distance, le type offre/besoin, la catégorie, le créneau temporel et la zone déclarée. Un aperçu de profil public peut apparaître lorsqu’il est fourni par la source. Le parcours ne présente pas encore une fiche complète ni un bouton universel pour contacter ou réserver.",
    "scan.detail.roadmap.v1.card.ranking.title":
      "Lire les groupes de qualification et le classement",
    "scan.detail.roadmap.v1.card.ranking.body":
      "Les résultats sont répartis entre exact, proche, alternative et non vérifié, puis ordonnés dans chaque groupe par un score déterministe combinant proximité (50 %), fraîcheur depuis la création (30 %) et temps restant avant expiration (20 %). Ce score n’est pas une mesure sémantique du besoin : la projection Flash actuelle ne prouve pas l’adéquation du besoin principal.",
    "scan.detail.roadmap.v1.card.actions.title":
      "Agir sur la recherche et récupérer après un problème",
    "scan.detail.roadmap.v1.card.actions.body":
      "Avant le lancement, revenir modifier le texte ou le rayon. Après un résultat vide, reformuler ou ajuster le rayon ; après une erreur de localisation ou de recherche, réessayer. Un navigateur sans géolocalisation prise en charge est signalé. Il n’existe pas encore d’état hors connexion dédié pour Scan.",
    "scan.detail.roadmap.v1.card.refresh.title":
      "Actualiser les résultats pendant que Scan est ouvert",
    "scan.detail.roadmap.v1.card.refresh.body":
      "L’écran s’abonne aux changements de la table des Flash publics. Lorsqu’un changement est reçu, la dernière recherche peut être exécutée à nouveau sans ajouter une entrée à l’historique. Ce mécanisme n’est pas une veille persistante après fermeture de l’écran.",
    "scan.detail.roadmap.v1.card.history.title": "Consulter et effacer un historique local minimal",
    "scan.detail.roadmap.v1.card.history.body":
      "Afficher jusqu’à dix entrées contenant uniquement la date et le nombre de résultats, puis effacer cet historique stocké sur l’appareil. Le texte recherché, les coordonnées et les détails des résultats ne sont pas conservés dans ces entrées.",
    "scan.detail.roadmap.v1.boundary.label":
      "Ce qui ne fait pas encore partie du parcours V1 actuel",
    "scan.detail.roadmap.v1.boundary.body":
      "Pas de saisie manuelle d’adresse ou de point sur carte, pas de rayon au-delà de 2 km dans l’interface, pas de filtres utilisateur avancés (budget, quantité, catégorie, disponibilité ou préférences), pas de recherche multi-sources, pas de pagination complète dans l’écran, pas d’alertes persistantes ni de surveillance après fermeture. Scan ne contacte pas un auteur, ne réserve pas, n’achète pas et ne publie pas de Flash à la place de la personne.",
    "scan.detail.roadmap.future.label": "Vision du moteur complet",
    "scan.detail.roadmap.future.title":
      "Les capacités futures pour découvrir de nouvelles opportunités",
    "scan.detail.roadmap.future.intro":
      "L’objectif est de passer d’une recherche dans un flux défini à un moteur d’opportunités qui rapproche des besoins, des offres, des personnes, des services et des situations utiles, à partir de sources réellement connectées et autorisées.",
    "scan.detail.roadmap.future.card.label": "Capacité cible",
    "scan.detail.roadmap.future.card.understanding.title":
      "Comprendre les intentions en langage naturel",
    "scan.detail.roadmap.future.card.understanding.body":
      "Interpréter des formulations variées, implicites ou atypiques, reconnaître le but réel derrière les mots et tenir compte du contexte, sans forcer la demande dans une catégorie rigide.",
    "scan.detail.roadmap.future.card.dialogue.title": "Clarifier par un dialogue court et utile",
    "scan.detail.roadmap.future.card.dialogue.body":
      "Poser uniquement les questions nécessaires lorsqu’un point essentiel manque ou reste ambigu, proposer une reformulation et laisser la personne confirmer ou corriger ce que le moteur a compris.",
    "scan.detail.roadmap.future.card.criteria.title":
      "Structurer les critères sans perdre la demande initiale",
    "scan.detail.roadmap.future.card.criteria.body":
      "Distinguer exigences indispensables et préférences, puis exploiter selon le besoin le budget, la quantité, le type, la qualité, le moment, la durée, les conditions et les contraintes. Ne jamais transformer une préférence en obligation sans confirmation.",
    "scan.detail.roadmap.future.card.geography.title":
      "Adapter la recherche à la géographie réelle",
    "scan.detail.roadmap.future.card.geography.body":
      "Permettre un lieu manuel, plusieurs zones, un rayon souple et des repères de temps de trajet ou d’accessibilité lorsque les données le permettent. Expliquer l’effet d’un élargissement et respecter les autorisations de localisation.",
    "scan.detail.roadmap.future.card.sources.title": "Croiser plusieurs sources et moteurs Vitalis",
    "scan.detail.roadmap.future.card.sources.body":
      "Rassembler, sous des droits d’accès explicites, les Flash, les offres et demandes de services, les opportunités commerciales, les activités et événements, les besoins d’entraide, les possibilités professionnelles et les autres sources Vitalis ou partenaires réellement raccordées.",
    "scan.detail.roadmap.future.card.matching.title":
      "Faire correspondre besoins, offres et contextes",
    "scan.detail.roadmap.future.card.matching.body":
      "Comparer le sens de la demande aux informations des sources, rapprocher des formulations différentes qui décrivent la même opportunité, dédupliquer les pistes et détecter les relations entre une demande, une offre et les conditions nécessaires.",
    "scan.detail.roadmap.future.card.evidence.title":
      "Évaluer la fiabilité et expliquer chaque piste",
    "scan.detail.roadmap.future.card.evidence.body":
      "Présenter la source, la fraîcheur, les critères confirmés, les informations manquantes, la disponibilité réellement vérifiée et le niveau de confiance. Séparer clairement fait, estimation, hypothèse et information à confirmer.",
    "scan.detail.roadmap.future.card.opportunities.title":
      "Détecter des opportunités nouvelles ou émergentes",
    "scan.detail.roadmap.future.card.opportunities.body":
      "Faire ressortir des possibilités qui ne correspondent pas seulement à une annonce exacte : besoins locaux non couverts, offres complémentaires, occasions limitées dans le temps, rapprochements utiles et alternatives pertinentes, sans inventer de disponibilité.",
    "scan.detail.roadmap.future.card.alerts.title": "Créer une veille et des alertes choisies",
    "scan.detail.roadmap.future.card.alerts.body":
      "Permettre d’enregistrer une recherche ou un besoin, de surveiller les nouvelles correspondances et de recevoir des alertes selon une fréquence, une zone et des critères définis. La veille doit être activée volontairement, réglable et désactivable.",
    "scan.detail.roadmap.future.card.actions.title":
      "Accompagner jusqu’à l’action, avec confirmation",
    "scan.detail.roadmap.future.card.actions.body":
      "Selon la source et les intégrations disponibles, proposer d’ouvrir une fiche, poser une question, contacter une personne, demander un devis, réserver, acheter ou publier une offre. Toute action engageante doit rester visible et confirmée par l’utilisateur.",
    "scan.detail.roadmap.future.card.personalization.title":
      "Personnaliser sans enfermer la recherche",
    "scan.detail.roadmap.future.card.personalization.body":
      "Tenir compte des préférences et retours explicitement autorisés, de l’accessibilité et des habitudes utiles, avec des réglages transparents. La personnalisation doit rester modifiable et ne pas réduire silencieusement les possibilités.",
    "scan.detail.roadmap.future.card.orchestration.title":
      "Orchestrer les moteurs et les parcours Vitalis",
    "scan.detail.roadmap.future.card.orchestration.body":
      "Faire de Scan un point d’entrée capable d’orienter vers le moteur Vitalis le plus adapté, de transmettre le contexte nécessaire avec consentement et de poursuivre le parcours sans perdre la demande initiale.",
    "scan.detail.roadmap.guardrail.label": "Principe de livraison",
    "scan.detail.roadmap.guardrail.body":
      "Cette vision décrit la direction du moteur complet, pas des fonctionnalités déjà disponibles ni un engagement de calendrier. Chaque source, chaque automatisation et chaque action devra être intégrée, autorisée, vérifiable et présentée avec ses limites. La V1 doit rester utile sans faire croire que ces capacités futures sont déjà actives. Les moteurs restent distincts : Scan consulte les Flash publics, mais ne publie pas à la place de Flash, n’active pas En direct, ne rend pas le profil visible et ne crée pas de veille Radar. Autoriser la localisation dans Scan ne vaut pas consentement à la visibilité dans un autre espace.",
    "scan.detail.roadmap.takeaway":
      "La V1 doit rendre la recherche locale de Flash publics simple et transparente. Le moteur complet de Scan ira plus loin : comprendre, croiser, qualifier et révéler des opportunités, puis aider à agir sans jamais décider à la place de la personne.",
    "scan.detail.examples.title": "Exemples concrets de demandes",
    "scan.detail.examples.principle.label": "Des situations humaines",
    "scan.detail.examples.principle.title":
      "20 besoins du quotidien, exprimés avec des mots simples",
    "scan.detail.examples.body":
      "Ces exemples viennent de situations ordinaires : une famille, une maison, un bureau, un chantier, un commerce ou une cérémonie. Ce ne sont pas des annonces copiées d’un catalogue ni des recherches de produits. Ce sont des personnes qui décrivent avec leurs propres mots le coup de main, le service, la présence ou l’échange dont elles ont besoin. Ces situations peuvent se présenter dans toutes les régions et toutes les villes du pays.",
    "scan.detail.examples.card.childcare.title": "Garde d’enfants",
    "scan.detail.examples.card.childcare.quote":
      "“Je cherche une personne sérieuse pour garder mes deux enfants à la maison pendant mes heures de travail.”",
    "scan.detail.examples.card.eldercare.title": "Accompagnement d’une personne âgée",
    "scan.detail.examples.card.eldercare.quote":
      "“J’ai besoin de quelqu’un pour tenir compagnie à ma mère, l’aider à se déplacer et l’accompagner pendant la journée.”",
    "scan.detail.examples.card.surrogacy.title": "Projet de gestation pour autrui",
    "scan.detail.examples.card.surrogacy.quote":
      "“Nous souhaitons échanger avec une personne intéressée par un projet de gestation pour autrui, dans un cadre légal, médical et accompagné.”",
    "scan.detail.examples.card.cooking.title": "Aide à la cuisine pour une réunion",
    "scan.detail.examples.card.cooking.quote":
      "“Nous organisons une réunion familiale samedi et cherchons deux personnes pour nous aider à préparer les repas.”",
    "scan.detail.examples.card.cleanup.title": "Nettoyage après une cérémonie",
    "scan.detail.examples.card.cleanup.quote":
      "“Après notre cérémonie de dimanche, nous aurons besoin de trois personnes pour nettoyer la salle et remettre les lieux en ordre.”",
    "scan.detail.examples.card.household.title": "Aide à domicile ponctuelle",
    "scan.detail.examples.card.household.quote":
      "“Je cherche quelqu’un pour faire le ménage, laver et repasser à la maison deux fois cette semaine.”",
    "scan.detail.examples.card.office.title": "Renfort dans un bureau",
    "scan.detail.examples.card.office.quote":
      "“Nous avons besoin d’une personne pour classer des dossiers et remettre notre petit bureau en ordre pendant deux jours.”",
    "scan.detail.examples.card.construction.title": "Renfort sur un chantier",
    "scan.detail.examples.card.construction.quote":
      "“Il me faut deux ou trois personnes pour aider sur un chantier pendant une semaine.”",
    "scan.detail.examples.card.errands.title": "Courses et petites commissions",
    "scan.detail.examples.card.errands.quote":
      "“Je cherche quelqu’un dans le quartier pour faire quelques courses et m’aider à transporter des provisions.”",
    "scan.detail.examples.card.repair.title": "Petit dépannage à domicile",
    "scan.detail.examples.card.repair.quote":
      "“Mon robinet fuit et je cherche quelqu’un qui puisse passer aujourd’hui pour le réparer.”",
    "scan.detail.examples.card.sewing.title": "Travail de couture ponctuel",
    "scan.detail.examples.card.sewing.quote":
      "“J’ai plusieurs tenues à terminer avant vendredi. Je cherche une couturière disponible pour un travail ponctuel.”",
    "scan.detail.examples.card.serving.title": "Service pendant une réception",
    "scan.detail.examples.card.serving.quote":
      "“Nous avons une réception familiale et cherchons quatre personnes pour servir les invités pendant la soirée.”",
    "scan.detail.examples.card.garden.title": "Entretien d’une cour ou d’un jardin",
    "scan.detail.examples.card.garden.quote":
      "“J’ai besoin de deux personnes pour nettoyer la cour, couper les herbes et ranger les alentours de la maison.”",
    "scan.detail.examples.card.moving.title": "Aide pour un déménagement",
    "scan.detail.examples.card.moving.quote":
      "“Je déménage samedi et il me faudrait trois personnes pour porter les meubles et les cartons.”",
    "scan.detail.examples.card.tutoring.title": "Accompagnement scolaire",
    "scan.detail.examples.card.tutoring.quote":
      "“Je cherche quelqu’un pour aider mon fils à faire ses devoirs après l’école, trois soirs par semaine.”",
    "scan.detail.examples.card.shop.title": "Renfort dans une petite boutique",
    "scan.detail.examples.card.shop.quote":
      "“J’ai besoin d’une personne pour accueillir les clients et ranger les marchandises pendant trois jours.”",
    "scan.detail.examples.card.event.title": "Installation avant un événement",
    "scan.detail.examples.card.event.quote":
      "“Nous préparons une rencontre dans notre quartier. Il nous faut quelques personnes pour installer les chaises, les tables et les bâches la veille.”",
    "scan.detail.examples.card.family-meals.title": "Préparation des repas à la maison",
    "scan.detail.examples.card.family-meals.quote":
      "“Nous recevons de la famille pendant plusieurs jours et cherchons quelqu’un qui puisse venir cuisiner à la maison.”",
    "scan.detail.examples.card.accompaniment.title": "Accompagnement pour des déplacements",
    "scan.detail.examples.card.accompaniment.quote":
      "“J’ai besoin d’une personne pour m’accompagner à plusieurs rendez-vous cette semaine et m’aider dans mes déplacements.”",
    "scan.detail.examples.card.neighbour-help.title": "Coup de main entre particuliers",
    "scan.detail.examples.card.neighbour-help.quote":
      "“Je dois déplacer quelques affaires lourdes chez moi. Est-ce que deux personnes du quartier seraient disponibles pour m’aider demain ?”",
    "scan.detail.examples.current.label": "Ce que Scan V1 peut faire aujourd’hui",
    "scan.detail.examples.current.body":
      "Dans la V1, Scan peut rechercher parmi les Flash publics actifs accessibles. Le texte peut aider à extraire certains repères simples, mais l’interpréteur actuel ne comprend pas nécessairement ces demandes complexes. Un résultat ne prouve ni la compétence, ni le consentement, ni la disponibilité d’une personne. Beaucoup de ces situations ne seront donc pas reconnues ou résolues automatiquement aujourd’hui.",
    "scan.detail.examples.future.label": "Ce que le moteur complet devra permettre",
    "scan.detail.examples.future.body":
      "Le moteur complet devra comprendre le contexte humain, demander les précisions utiles (lieu, dates, horaires, durée, nombre de personnes, rémunération ou échange, compétences et conditions), puis rapprocher la demande de propositions réelles et autorisées. Il devra distinguer les services rémunérés, l’entraide et les échanges, vérifier les informations disponibles et laisser les personnes accepter ou refuser librement. Pour les situations sensibles, notamment la garde d’enfants, l’accompagnement de personnes vulnérables ou la gestation pour autrui, le consentement, la sécurité, le cadre légal et l’accompagnement approprié sont indispensables.",
    "scan.detail.examples.takeaway":
      "Derrière chaque demande, il y a une situation de vie réelle. Scan doit comprendre la personne avant de chercher une catégorie.",
    "scan.vision.cta.title": "Une question, un besoin ou une idée à explorer ?",
    "scan.vision.cta.description":
      "Parle librement à Vitalis de ta situation. Tu peux expliquer ce que tu cherches avec tes propres mots et découvrir comment Vitalis peut t’accompagner. L’assistant s’ouvrira dans l’espace de conversation.",
    "scan.vision.cta.button": "1. Discute avec Vitalis ?",
    "scan.detail.engines.title": "Interactions avec les autres moteurs Vitalis",
    "scan.detail.engines.body":
      "Scan consulte des Flash publics : Flash est la source de publications, mais Scan ne crée, ne modifie ni ne diffuse ces publications. Une recherche Scan n’active pas En direct, ne rend pas votre profil visible et n’envoie pas de signal de présence. Elle ne crée pas non plus une veille Radar ni des alertes suivies dans le temps.\n\nLes autorisations et les actions restent séparées entre les moteurs. Utiliser la localisation dans Scan ne vaut pas consentement à la visibilité dans un autre espace. Cette page reste consacrée exclusivement à Scan.",
    "scan.detail.engines.takeaway":
      "Scan consulte des Flash publics ; il ne se substitue à aucun autre moteur et ne déclenche pas leurs actions.",
    "scan.detail.subcard.context": "Le contexte",
    "scan.detail.subcard.detail": "À comprendre",
    "scan.detail.subcard.keepInMind": "À garder en tête",
    "scan.detail.backToIndex": "Revenir au sommaire",
    "scan.detail.index.title": "Les repères de cette page",
    "scan.detail.index.count": "14 sections",
    "scan.detail.takeaway.label": "À retenir",
    "scan.detail.what.eyebrow": "01 · L’esprit de Scan",
    "scan.detail.what.card.label": "Le principe",
    "scan.detail.what.card.conversation.title": "Parlez comme dans la vraie vie",
    "scan.detail.what.card.conversation.body":
      "« J’en aurais besoin aujourd’hui », « je cherche quelqu’un pour m’accompagner », « ça me ferait plaisir de trouver… » : la personne devrait pouvoir expliquer simplement ce qu’elle vit ou ce qu’elle souhaite, sans jargon.",
    "scan.detail.what.card.intent.title": "L’intention avant la catégorie",
    "scan.detail.what.card.intent.body":
      "Parfois, on cherche une solution à un problème ; parfois, on a une envie, une proposition ou simplement besoin de compagnie. Scan doit partir de cette intention, plutôt que demander à la personne de choisir une case qui ne lui correspond pas.",
    "scan.detail.what.card.signal.title": "Des possibilités proches et pertinentes",
    "scan.detail.what.card.signal.body":
      "Le lieu, la distance souhaitée et les critères qui comptent aident à repérer les pistes vraiment accessibles. L’idée n’est pas de tout montrer, mais d’aider à voir ce qui mérite un regard.",
    "scan.detail.what.card.catalog.title": "De la découverte, pas une avalanche",
    "scan.detail.what.card.catalog.body":
      "Une bonne recherche ne se mesure pas au nombre de résultats. Scan veut faire émerger quelques possibilités utiles, même inattendues, et expliquer clairement pourquoi elles apparaissent.",
    "scan.detail.what.card.guarantee.title": "Une piste n’est pas une garantie",
    "scan.detail.what.card.guarantee.body":
      "Voir une annonce ne veut pas dire que la personne est encore disponible, que l’article est toujours à vendre ou que l’offre répond exactement au besoin. Scan doit dire ce qu’il sait — et ce qu’il reste à vérifier.",
    "scan.detail.what.card.trust.title": "La liberté d’expression, avec transparence",
    "scan.detail.what.card.trust.body":
      "Une demande personnelle ou inhabituelle mérite d’être accueillie avec respect, pas jugée. La recherche doit aussi protéger la vie privée, respecter le consentement et rester honnête sur ce qu’elle peut réellement établir.",
    "scan.detail.what.takeaway":
      "Derrière chaque recherche, il y a une personne et une situation. Scan veut l’aider à découvrir des pistes proches et utiles, sans inventer de réponse ni promettre ce qui n’est pas vérifié.",
    "scan.detail.flow.eyebrow": "02 · De la demande à la recherche",
    "scan.detail.flow.takeaway":
      "Pas besoin de trouver la bonne catégorie ni de savoir comment chercher : dites ce que vous avez en tête, explorez les pistes et décidez vous-même de la suite.",
    "scan.detail.flow.principle.label": "Le principe de Scan",
    "scan.detail.flow.principle.title":
      "Vous n’avez pas besoin d’avoir les mots parfaits pour commencer.",
    "scan.detail.flow.principle.body":
      "Dites simplement ce que vous cherchez, à votre façon. Scan veut vous aider à regarder les possibilités, sans vous imposer une catégorie toute faite.",
    "scan.detail.flow.current.label": "Ce qui existe aujourd’hui",
    "scan.detail.flow.current.body":
      "Aujourd’hui, la recherche porte sur les Flash publics actifs accessibles, à partir du texte et de critères comme la position ou le rayon. Scan ne comprend pas encore toutes les formulations ni ne propose automatiquement toutes les alternatives envisagées. Un résultat ne garantit pas que l’offre soit toujours disponible.",
    "scan.detail.flow.card.express.title": "Exprimer librement son intention",
    "scan.detail.flow.card.express.body":
      "Un coup de main, une envie, une demande personnelle ou un produit à vendre : chacun devrait pouvoir le dire simplement, sans choisir d’abord une catégorie ni connaître les habitudes d’un moteur de recherche.",
    "scan.detail.flow.card.intent.title": "Comprendre ce qui se cache derrière les mots",
    "scan.detail.flow.card.intent.body":
      "À terme, Scan cherchera à comprendre ce que la personne veut vraiment, ce qu’elle propose et les critères qui comptent — pas seulement à repérer quelques mots identiques.",
    "scan.detail.flow.card.clarify.title": "Clarifier sans compliquer",
    "scan.detail.flow.card.clarify.body":
      "Si un détail peut changer les résultats — la quantité, le moment ou une contrainte importante — Scan pourra demander une précision. Quelques questions utiles, pas un long formulaire.",
    "scan.detail.flow.card.target.title": "Cibler la bonne proximité",
    "scan.detail.flow.card.target.body":
      "Le lieu, le rayon et vos critères aident à chercher dans la zone qui vous intéresse. Scan ne devrait pas élargir la recherche en douce ni faire passer une piste éloignée pour une option toute proche.",
    "scan.detail.flow.card.explore.title": "Explorer les possibilités accessibles",
    "scan.detail.flow.card.explore.body":
      "La recherche actuelle consulte les Flash publics actifs accessibles. À terme, Scan voudrait différencier ce qui répond directement à la demande de ce qui pourrait s’en rapprocher, sans inventer d’annonce ni de disponibilité.",
    "scan.detail.flow.card.explain.title": "Expliquer les pistes et les alternatives",
    "scan.detail.flow.card.explain.body":
      "Pour chaque piste, il faudrait comprendre ce qui correspond, ce qui est différent et ce qu’il reste à vérifier. Si rien ne colle vraiment, Scan pourrait aider à reformuler ou présenter une alternative en la nommant clairement.",
    "scan.detail.flow.card.choose.title": "Garder la liberté de décision",
    "scan.detail.flow.card.choose.body":
      "Scan aide à explorer, mais ne contacte personne et ne conclut aucune vente à votre place. Vous choisissez ce que vous ouvrez et ce que vous souhaitez faire ensuite.",

    "scan.detail.read.eyebrow": "08 · Proximité et pertinence",
    "scan.detail.read.takeaway":
      "La proximité est un facteur du classement, pas une preuve de pertinence. Aujourd’hui, Scan classe d’abord par niveau de qualification, puis combine distance, fraîcheur de publication et temps restant ; il ne prouve pas l’adéquation sémantique au besoin.",
    "scan.detail.area.eyebrow": "05 · Position géographique et rayon",
    "scan.detail.area.takeaway":
      "La localisation doit aider à trouver des possibilités accessibles, sans imposer une proximité non demandée, masquer les limites de la position ni donner une fausse impression de précision.",
    "scan.detail.privacy.eyebrow": "05 · Vos choix et vos données",
    "scan.detail.privacy.takeaway":
      "La recherche démarre à votre initiative. Votre position sert au calcul de proximité et n'est pas affichée aux autres dans les résultats.",
    "scan.detail.limits.eyebrow": "06 · Lire avec discernement",
    "scan.detail.limits.takeaway":
      "Un résultat peut être une piste utile, pas une disponibilité confirmée ni une garantie de réponse.",
    "scan.detail.flow.step1.title": "Décrire votre besoin",
    "scan.detail.flow.step1.body":
      "Saisissez quelques mots qui expliquent ce que vous recherchez. La dictée peut aussi être utilisée si elle est proposée sur votre appareil.",
    "scan.detail.flow.step2.title": "Relire la demande comprise",
    "scan.detail.flow.step2.body":
      "Prenez le temps de vérifier les éléments interprétés. Corrigez-les si nécessaire avant de continuer.",
    "scan.detail.flow.step3.title": "Définir la zone",
    "scan.detail.flow.step3.body":
      "Choisissez le rayon proposé pour limiter la recherche à la zone qui vous intéresse.",
    "scan.detail.flow.step4.title": "Confirmer et lancer",
    "scan.detail.flow.step4.body":
      "Vérifiez le récapitulatif puis déclenchez vous-même la recherche. Elle n'est pas lancée en continu en arrière-plan.",
    "scan.detail.flow.step5.title": "Examiner les résultats",
    "scan.detail.flow.step5.body":
      "Parcourez les groupes et les informations affichées. Distinguez les éléments étayés de ceux qui restent à vérifier.",
    "scan.detail.flow.step6.title": "Ajuster si besoin",
    "scan.detail.flow.step6.body":
      "Si la liste ne répond pas à votre besoin, reformulez la demande ou modifiez le rayon, puis lancez une nouvelle recherche.",
    "scan.detail.flow.title": "De l’intention à la découverte",
    "scan.detail.flow.body":
      "Scan accompagne le cheminement qui mène d’une intention exprimée librement à des possibilités concrètes à explorer. La personne garde la maîtrise de sa recherche et de ses décisions.",
    "scan.detail.read.title": "Proximité et pertinence : deux repères différents",
    "scan.detail.read.body":
      "La proximité indique où se trouve une publication par rapport au point de recherche. La pertinence concerne son adéquation réelle avec le besoin exprimé. Un résultat proche peut être peu utile ; une piste un peu plus éloignée peut mieux répondre aux critères importants. Ces deux dimensions doivent être lues séparément, sans laisser la distance décider seule de la valeur d’un résultat.",
    "scan.detail.read.principle.label": "Deux notions à ne pas confondre",
    "scan.detail.read.principle.title":
      "Le résultat le plus proche n’est pas nécessairement le meilleur",
    "scan.detail.read.card.label": "Lire un résultat",
    "scan.detail.read.card.proximity.title": "La distance mesure l’accès géographique",
    "scan.detail.read.card.proximity.body":
      "La distance aide à savoir si une possibilité se trouve dans le périmètre choisi. Elle ne dit rien, à elle seule, sur la qualité, la disponibilité ou l’adéquation de la proposition.",
    "scan.detail.read.card.fit.title": "L’adéquation dépend du besoin",
    "scan.detail.read.card.fit.body":
      "La pertinence se juge à partir de ce que la personne cherche réellement : type de réponse, usage, conditions et contexte. Une simple proximité géographique ne suffit pas.",
    "scan.detail.read.card.constraints.title": "Distinguer l’indispensable du souhaitable",
    "scan.detail.read.card.constraints.body":
      "Un critère obligatoire doit être traité comme une condition à respecter. Une préférence peut orienter le choix sans éliminer automatiquement les autres possibilités. Scan ne doit pas inventer cette distinction si elle n’a pas été établie.",
    "scan.detail.read.card.freshness.title":
      "Tenir compte du moment, sans supposer la disponibilité",
    "scan.detail.read.card.freshness.body":
      "Une publication récente ou un créneau proche peut être plus utile dans certains cas. Sa date ne confirme toutefois pas que l’offre est encore disponible ni que l’auteur peut répondre.",
    "scan.detail.read.card.tradeoffs.title": "Assumer les compromis plutôt qu’un score opaque",
    "scan.detail.read.card.tradeoffs.body":
      "Plusieurs critères peuvent tirer dans des directions différentes : distance, moment, type de proposition ou conditions. La vision cible doit rendre ces compromis compréhensibles, plutôt que produire un classement présenté comme une vérité.",
    "scan.detail.read.card.evidence.title": "Montrer les éléments connus et ceux qui manquent",
    "scan.detail.read.card.evidence.body":
      "Chaque résultat devrait préciser les critères qu’il semble satisfaire et les informations qui restent à vérifier. Une hypothèse, un mot commun ou une distance courte ne constitue pas une preuve de correspondance.",
    "scan.detail.read.current.label": "Capacités disponibles aujourd’hui",
    "scan.detail.read.current.body":
      "Aujourd’hui, après la recherche initiale côté serveur, Scan qualifie les candidats en quatre niveaux (exact, proche, alternative, non vérifié), puis les ordonne par niveau. À l’intérieur de chaque niveau, un score déterministe combine trois facteurs : proximité (50 %), fraîcheur calculée depuis la date de création (30 %) et temps restant avant expiration (20 %). Ce score ne mesure pas la compréhension sémantique du besoin et ne confirme pas la disponibilité. La source Flash actuelle fournit une preuve de besoin inconnue ; une correspondance exacte ou une alternative ne peut donc pas être déduite d’un titre seul.",
    "scan.detail.read.vision.label": "Vision cible",
    "scan.detail.read.vision.body":
      "À terme, Scan devra distinguer les critères indispensables des préférences, évaluer l’adéquation à partir d’informations réellement disponibles et expliquer les compromis entre proximité, contexte temporel et réponse attendue. La personne devra pouvoir comprendre pourquoi une piste est proposée, ce qui la rend intéressante et ce qui reste incertain. Aucun score ne devra masquer l’absence de preuve.",
    "scan.detail.area.principle.label": "Le principe",
    "scan.detail.area.principle.title": "La proximité doit servir le besoin, pas le limiter",
    "scan.detail.area.card.label": "Repère géographique",
    "scan.detail.area.card.reference.title": "La position comme point de référence",
    "scan.detail.area.card.reference.body":
      "La recherche peut s’appuyer sur la position de l’appareil lorsqu’elle est autorisée et disponible, ou sur un lieu indiqué manuellement. Le point de départ doit rester compréhensible et modifiable.",
    "scan.detail.area.card.radius.title": "Le choix du rayon",
    "scan.detail.area.card.radius.body":
      "Le rayon définit l’étendue géographique autour du point de référence. Il doit pouvoir être choisi ou ajusté selon la portée réellement utile à la demande.",
    "scan.detail.area.card.adaptation.title": "Une proximité adaptée à la demande",
    "scan.detail.area.card.adaptation.body":
      "Un dépannage urgent peut demander une zone très proche, tandis qu’une recherche de produit, de service ou d’opportunité peut justifier un périmètre plus large. La zone doit accompagner le besoin.",
    "scan.detail.area.card.distance.title": "Comprendre les distances",
    "scan.detail.area.card.distance.body":
      "Une distance affichée donne un repère pratique. Elle ne garantit ni la durée réelle du trajet, ni l’accessibilité du lieu, ni la disponibilité de ce qui est proposé.",
    "scan.detail.area.card.adjustment.title": "Modifier facilement la zone",
    "scan.detail.area.card.adjustment.body":
      "La personne doit pouvoir réduire ou élargir le rayon, changer le lieu de référence et relancer la recherche sans devoir reformuler toute sa demande.",
    "scan.detail.area.card.limits.title": "Respecter les limites de localisation",
    "scan.detail.area.card.limits.body":
      "Si la position est refusée, indisponible ou imprécise, Scan doit le signaler clairement. Lorsque le parcours le permet, un lieu saisi manuellement doit rester une solution de remplacement.",
    "scan.detail.area.card.relevance.title": "Ne pas confondre proximité et pertinence",
    "scan.detail.area.card.relevance.body":
      "Un résultat proche n’est pas nécessairement le plus adapté. La distance est un critère parmi d’autres et ne doit pas être présentée comme une preuve de qualité ou de correspondance.",
    "scan.detail.area.current.label": "Capacités disponibles aujourd’hui",
    "scan.detail.area.current.body":
      "Le moteur Scan dispose de critères structurés de lieu et de distance qu’il peut utiliser pour cadrer une recherche. Cela ne signifie pas que chaque parcours bénéficie déjà d’une position GPS disponible, autorisée et précise, ni que toutes les distances affichées correspondent à un trajet réel.",
    "scan.detail.area.vision.label": "Vision cible",
    "scan.detail.area.vision.body":
      "La vision prévoit une gestion plus souple du point de référence et du rayon, une adaptation plus fine de la zone aux différents besoins et des explications claires sur les conséquences d’un élargissement ou d’une réduction du périmètre.",
    "scan.detail.area.title": "Position géographique et rayon",
    "scan.detail.area.body":
      "Le rayon choisi encadre cette recherche et n’est pas élargi automatiquement. La position est sollicitée pour calculer la proximité et n’est pas affichée aux autres utilisateurs dans les résultats. Si le navigateur refuse ou ne peut pas fournir la position, Scan explique l’erreur et propose de réessayer ; il n’invente pas de position.",
    "scan.detail.privacy.title": "Confidentialité et contrôle",
    "scan.detail.privacy.body":
      "Vous décidez quand lancer Scan. Il s’agit d’une recherche à la demande, pas d’une présence visible ni d’une surveillance continue en arrière-plan. Scan ne publie pas de Flash à votre place. Les autorisations de localisation sont liées à l’usage demandé et peuvent être gérées dans les réglages du navigateur.",
    "scan.detail.privacy.principle.label": "Vos données, dans le cadre de la recherche",
    "scan.detail.privacy.principle.title":
      "La confidentialité dépend aussi de ce qui est transmis et conservé",
    "scan.detail.privacy.card.label": "Repère de confidentialité",
    "scan.detail.privacy.card.position.title": "La position sert au calcul de proximité",
    "scan.detail.privacy.card.position.body":
      "Lorsque vous lancez Scan, le navigateur fournit les coordonnées nécessaires à la recherche. Elles sont transmises au serveur pour calculer la distance ; les coordonnées précises ne sont pas renvoyées dans les résultats affichés.",
    "scan.detail.privacy.card.request.title": "La demande est envoyée au service de recherche",
    "scan.detail.privacy.card.request.body":
      "Le texte saisi, les coordonnées, le rayon et les paramètres de recherche sont transmis au serveur pour interroger les Flash publics. Cette recherche n’équivaut pas à publier un Flash.",
    "scan.detail.privacy.card.sources.title": "Les sources consultées restent encadrées",
    "scan.detail.privacy.card.sources.body":
      "La recherche actuelle porte sur les Flash publics actifs accessibles au moteur. Elle ne consulte pas les messages privés ni les brouillons privés.",
    "scan.detail.privacy.card.history.title": "L’historique local conserve peu d’informations",
    "scan.detail.privacy.card.history.body":
      "Sur cet appareil, Scan conserve au maximum dix entrées contenant la date de recherche et le nombre de résultats. Le texte recherché, les coordonnées et le détail des résultats n’y sont pas enregistrés ; vous pouvez effacer cet historique.",
    "scan.detail.privacy.card.permission.title": "L’autorisation de localisation reste révocable",
    "scan.detail.privacy.card.permission.body":
      "La géolocalisation est demandée par le navigateur au moment de l’usage. Vous pouvez refuser l’autorisation ou la modifier dans les réglages du navigateur ; Scan ne remplace pas une position refusée par une position supposée.",
    "scan.detail.privacy.card.control.title": "Une actualisation liée aux Flash publics",
    "scan.detail.privacy.card.control.body":
      "Tant que l’écran Scan reste ouvert, les changements des Flash publics peuvent déclencher une nouvelle exécution de la dernière recherche. Il s’agit d’une actualisation des résultats liés aux publications, pas d’un suivi continu de votre position ou de votre présence.",
    "scan.detail.privacy.current.label": "Capacités disponibles aujourd’hui",
    "scan.detail.privacy.current.body":
      "La recherche transmet au serveur le texte et les paramètres nécessaires, dont les coordonnées et le rayon. Le serveur utilise les coordonnées précises pour calculer la proximité ; la projection des résultats ne les renvoie pas au navigateur. L’historique conservé localement est limité à dix dates et nombres de résultats et peut être effacé. L’écran ouvert est abonné aux changements des Flash publics, qui peuvent relancer la dernière requête. Le code audité ne permet pas d’affirmer une durée de conservation serveur, une politique d’effacement distant ou l’absence de journaux techniques.",
    "scan.detail.privacy.vision.label": "Vision cible",
    "scan.detail.privacy.vision.body":
      "Présenter clairement les données transmises, leur finalité, les sources consultées, les durées de conservation et les mécanismes d’effacement. Donner un contrôle explicite sur l’actualisation en temps réel et permettre de comprendre quelles données restent sur l’appareil ou sont traitées côté serveur.",
    "scan.detail.limits.title": "Sans résultat, erreur et hors connexion",
    "scan.detail.limits.body":
      "Un état sans résultat, une erreur ou une connexion interrompue ne racontent pas la même chose. Scan doit rendre la situation compréhensible, indiquer ce qui peut être tenté et ne jamais laisser croire qu’une recherche a abouti lorsqu’elle n’a pas été menée à terme.",
    "scan.detail.limits.principle.label": "Lire correctement la situation",
    "scan.detail.limits.principle.title":
      "Une absence de résultat n’est pas une absence de solution",
    "scan.detail.limits.card.label": "État à reconnaître",
    "scan.detail.limits.card.empty.title": "Aucun résultat dans le périmètre",
    "scan.detail.limits.card.empty.body":
      "Aucun Flash public actif n’a été retourné pour cette recherche et ce rayon à cet instant. Cela ne prouve pas qu’aucune aide n’existe ailleurs ou sous une autre forme.",
    "scan.detail.limits.card.location.title": "Quand la position ne peut pas être obtenue",
    "scan.detail.limits.card.location.body":
      "L’autorisation peut être refusée, la position indisponible ou le délai dépassé. Scan indique l’erreur de localisation et permet de relancer après avoir vérifié les réglages ou la disponibilité du service.",
    "scan.detail.limits.card.unsupported.title":
      "Un navigateur sans géolocalisation prise en charge",
    "scan.detail.limits.card.unsupported.body":
      "Si la géolocalisation n’est pas disponible dans l’environnement utilisé, Scan signale cette limite. Il ne remplace pas silencieusement la position par une localisation supposée.",
    "scan.detail.limits.card.query.title": "Une recherche qui échoue",
    "scan.detail.limits.card.query.body":
      "Une erreur pendant l’appel de recherche est présentée comme une erreur, pas comme une liste vide. Les résultats ne sont pas inventés pour masquer l’échec.",
    "scan.detail.limits.card.retry.title": "Réessayer ou ajuster la demande",
    "scan.detail.limits.card.retry.body":
      "Lorsque l’action est proposée, la personne peut relancer la recherche, reformuler son besoin ou revenir au choix du rayon. La reprise reste déclenchée par elle.",
    "scan.detail.limits.card.offline.title": "Une connexion interrompue",
    "scan.detail.limits.card.offline.body":
      "Une recherche distante ne peut pas être confirmée hors connexion. L’interface actuelle ne détecte pas un état hors ligne distinct : l’échec éventuel remonte comme une erreur de recherche générique.",
    "scan.detail.limits.current.label": "Capacités disponibles aujourd’hui",
    "scan.detail.limits.current.body":
      "Le statut Scan distingue l’attente, la recherche en cours, l’absence de résultat, l’erreur de recherche, l’erreur de localisation et la géolocalisation non prise en charge. En cas d’erreur de recherche ou de localisation, l’interface propose de réessayer ; sans résultat, elle propose de reformuler ou d’ajuster le rayon. Il n’existe pas de statut hors connexion dédié ni de cache de résultats présenté comme actualisé.",
    "scan.detail.limits.vision.label": "Vision cible",
    "scan.detail.limits.vision.body":
      "Distinguer clairement absence de résultat, critères non vérifiables, refus ou indisponibilité de localisation, erreur serveur et perte de connexion. Expliquer les conséquences de chaque état, préserver la demande et les paramètres utiles, proposer une reprise explicite lorsque la connexion revient et indiquer la date de fraîcheur de toute donnée conservée. Aucun résultat ancien ne doit être présenté comme actuel.",
    "scan.detail.engines":
      "Flash publie une information ; Scan lance une recherche ponctuelle ; En direct concerne la présence volontaire ; Radar est destiné au suivi dans le temps lorsque ses sources et alertes sont réellement raccordées.",
    "scan.detail.visionLink": "Explorer la Vision Vitalis",
    "scan.title": "Scanner les Flash",
    "scan.door.eyebrow": "Une porte vers la découverte",
    "scan.door.title": "Qu’est-ce qui pourrait vous aider aujourd’hui ?",
    "scan.door.desc":
      "Exprimez votre besoin avec vos mots. Scan explore les possibilités et vous rapproche de ce qui peut vous être utile.",
    "scan.door.privacy":
      "Votre position est utilisée pour cette exploration et n’est pas affichée aux autres.",
    "scan.guide.examples.title": "Pour vous lancer, voici quelques idées",
    "scan.guide.examples.desc":
      "Choisissez un exemple pour le reprendre, ou écrivez simplement ce qui vous vient à l’esprit.",
    "scan.guide.example.repair": "Je cherche un plombier pour une fuite",
    "scan.guide.example.food": "Où trouver un repas près de moi ?",
    "scan.guide.example.help": "J’aurais besoin d’un coup de main pour déménager",
    "scan.guide.how.title": "Comment ça se passe ?",
    "scan.guide.how.desc":
      "Vous gardez la main à chaque étape : Scan vous accompagne, sans décider à votre place.",
    "scan.guide.how.step1.title": "Dites ce qu’il vous faut",
    "scan.guide.how.step1.desc":
      "Écrivez votre besoin ou dictez-le. Pas besoin de mots-clés particuliers.",
    "scan.guide.how.step2.title": "Vérifiez ce que Scan a compris",
    "scan.guide.how.step2.desc":
      "Relisez l’interprétation proposée et corrigez votre demande si nécessaire.",
    "scan.guide.how.step3.title": "Choisissez la proximité et lancez",
    "scan.guide.how.step3.desc":
      "Ajustez le rayon, puis consultez les Flash publics actifs trouvés autour de vous.",
    "scan.guide.privacy.title": "Une recherche ponctuelle, à votre initiative",
    "scan.guide.privacy.desc":
      "Scan utilise votre position pour cette recherche de proximité. Elle n’est pas affichée aux autres et aucun suivi en arrière-plan n’est effectué.",
    "scan.preferences.title": "Ajuster ma recherche",
    "scan.preferences.optional": "Facultatif",
    "scan.preferences.radiusNote":
      "Scan reste dans le rayon choisi et ne l’élargit pas sans votre accord.",
    "scan.need.label": "Quel est votre besoin ?",
    "scan.need.placeholder": "Décrivez ce que vous cherchez…",
    "scan.clarification.title": "Précisons votre demande",
    "scan.clarification.helper": "Une seule précision peut aider Scan à mieux cibler la recherche.",
    "scan.clarification.work_type.prompt": "Quel type de travail ou de mission recherchez-vous ?",
    "scan.clarification.work_type.reason":
      "La nature du travail détermine les résultats pertinents.",
    "scan.clarification.help_task.prompt": "Pour quelle tâche avez-vous besoin d'aide ?",
    "scan.clarification.help_task.reason": "La tâche permet d'identifier l'aide adaptée.",
    "scan.clarification.repair_target.prompt":
      "Quel objet ou équipement souhaitez-vous faire réparer ?",
    "scan.clarification.repair_target.reason":
      "L'objet à réparer détermine le type de prestataire à rechercher.",
    "scan.clarification.answerLabel": "Votre précision",
    "scan.clarification.answerPlaceholder": "Ajoutez une précision…",
    "scan.clarification.continue": "Continuer",
    "scan.clarification.edit": "Modifier ma demande",
    "scan.conversation.summaryTitle": "Précisions confirmées",
    "scan.conversation.slot.location": "Lieu",
    "scan.conversation.slot.time": "Moment",
    "scan.conversation.slot.distance": "Distance",
    "scan.conversation.slot.quantity": "Quantité",
    "scan.conversation.slot.task": "Tâche",
    "scan.conversation.slot.object": "Objet",
    "scan.conversation.slot.work_type": "Type de travail",
    "scan.conversation.slot.help_task": "Aide recherchée",
    "scan.conversation.slot.repair_target": "Objet à réparer",
    "scan.interpretation.title": "Scan a compris",
    "scan.interpretation.originalLabel": "Vous recherchez",
    "scan.interpretation.detected": "Les éléments repérés dans votre demande",
    "scan.interpretation.noDetails": "Aucun détail supplémentaire n’a été détecté automatiquement.",
    "scan.interpretation.honestyNote":
      "Cette lecture aide à préparer la recherche. Elle ne reformule pas encore votre demande et ne transforme pas les éléments repérés en filtres actifs.",
    "scan.flow.progress": "Progression de la préparation",
    "scan.flow.step.need": "Votre demande",
    "scan.flow.step.clarification": "Précision",
    "scan.flow.step.confirmation": "Confirmation",
    "scan.flow.step.criteria": "Critères",
    "scan.flow.step.final": "Avant de lancer",
    "scan.flow.continueNeed": "Comprendre ma demande",
    "scan.flow.confirmNeed": "Oui, c’est bien mon besoin",
    "scan.flow.editNeed": "Modifier ma demande",
    "scan.flow.criteriaNote":
      "Le rayon choisi sera appliqué. Les détails détectés restent des repères : les filtres supplémentaires ne sont pas encore appliqués par la recherche.",
    "scan.flow.continueCriteria": "Continuer",
    "scan.flow.finalTitle": "Tout est prêt pour la recherche",
    "scan.flow.radiusLabel": "Rayon de recherche",
    "scan.flow.launch": "Lancer la recherche",
    "scan.flow.editCriteria": "Revoir les critères",
    "scan.results.unverified": "Correspondance non vérifiée",
    "scan.results.unverified.description":
      "La publication peut être utile, mais les informations publiques disponibles ne permettent pas de confirmer qu’elle répond à votre besoin.",
    "scan.results.rankingNote":
      "Les groupes distinguent le niveau de preuve disponible. Dans chaque groupe, l’ordre privilégie la proximité et la fraîcheur ; il ne constitue pas une garantie de réponse.",
    "scan.results.group.unverified": "Résultats à vérifier",
    "scan.results.group.close": "Résultats proches",
    "scan.results.group.alternative": "Autres pistes",
    "scan.results.group.exact": "Correspondances confirmées",
    "scan.results.eyebrow": "Votre recherche",
    "scan.results.title": "Voici ce que Scan a trouvé",
    "scan.results.intro":
      "Les publications sont regroupées selon les éléments réellement confirmés. Voici les pistes qui peuvent vous aider à avancer.",
    "scan.results.requestLabel": "Votre demande",
    "scan.results.radius": "Recherche dans un rayon de {radius} km",
    "scan.results.found": "résultat(s) repéré(s)",
    "scan.results.suggestionsTitle": "Quelques pistes pour avancer",
    "scan.results.suggestion.exact":
      "Commencez par les correspondances confirmées, puis vérifiez les détails de la publication avant de contacter son auteur.",
    "scan.results.suggestion.close":
      "Comparez la distance, la catégorie et le créneau indiqué pour choisir les résultats les plus adaptés.",
    "scan.results.suggestion.alternative":
      "Les autres pistes peuvent ouvrir une possibilité différente : consultez leur contenu avant d’écarter une option.",
    "scan.results.suggestion.unverified":
      "Certaines informations restent à confirmer. Vérifiez directement auprès de l’auteur que la publication répond bien à votre besoin.",
    "scan.results.nextActions": "Et maintenant ?",
    "scan.results.refineTitle": "Les résultats ne sont pas tout à fait ce que vous cherchez ?",
    "scan.results.refineDescription":
      "Ajoutez une précision, changez un critère dans votre demande ou élargissez votre recherche. Vous pourrez relancer Scan avec vos nouvelles indications.",
    "scan.results.refineAction": "Modifier ou élargir ma demande",
    "scan.results.newSearch": "Effectuer un nouveau scan",
    "scan.interpretation.intentLabel": "Votre besoin semble concerner :",
    "scan.interpretation.intent.repair": "une réparation ou un dépannage",
    "scan.interpretation.intent.transport": "un déplacement ou un transport",
    "scan.interpretation.intent.work": "un travail ou une mission",
    "scan.interpretation.intent.buy": "un achat ou un produit",
    "scan.interpretation.intent.food": "un repas ou de la nourriture",
    "scan.interpretation.intent.learning": "un apprentissage ou une formation",
    "scan.interpretation.intent.health": "la santé ou des soins",
    "scan.interpretation.intent.activity": "une activité ou une sortie",
    "scan.interpretation.intent.place": "un lieu ou un endroit",
    "scan.interpretation.intent.social": "une rencontre ou un échange",
    "scan.interpretation.intent.help": "un coup de main ou de l'aide",
    "scan.interpretation.intent.service": "un service",
    "scan.interpretation.intent.unknown": "une exploration générale",
    "scan.voice.action": "Parler mon besoin",
    "scan.voice.stop": "Arrêter l’écoute",
    "scan.voice.hint": "Ou dites-le à voix haute",
    "scan.voice.listening": "Je vous écoute…",
    "scan.voice.received": "Votre parole a été ajoutée au texte.",
    "scan.voice.unsupported":
      "La dictée vocale n’est pas disponible dans ce navigateur. Vous pouvez écrire votre besoin.",
    "scan.voice.permission": "L’accès au micro est refusé. Autorisez-le ou écrivez votre besoin.",
    "scan.voice.error": "La dictée n’a pas fonctionné. Réessayez ou écrivez votre besoin.",

    "scan.privacy":
      "Votre position sert à rechercher les Flash proches. Elle n’est pas montrée aux autres personnes.",
    "scan.radius": "Jusqu’où chercher ? ",
    "scan.radius.unit": "km",
    "scan.start": "Explorer avec Scan",
    "scan.locating": "Je vous situe…",
    "scan.busy": "Je cherche les Flashs autour de vous…",
    "scan.progress.title": "Scan est en route",
    "scan.progress.helper": "Encore un instant, nous préparons les résultats à proximité.",
    "scan.progress.locating": "Localisation de votre position",
    "scan.progress.searching": "Recherche des Flashs à proximité",
    "scan.progress.done": "Terminé",
    "scan.empty": "Aucun Flash actif dans cette zone pour le moment.",
    "scan.recovery.retry": "Relancer la recherche",
    "scan.recovery.rephrase": "Reformuler ma demande",
    "scan.recovery.radius": "Élargir ou ajuster la zone",
    "scan.location.permission":
      "L’accès à la position est refusé. Modifiez l’autorisation du navigateur puis réessayez.",
    "scan.location.unavailable":
      "Votre position est momentanément indisponible. Réessayez dans un instant.",
    "scan.location.timeout": "La recherche de position a pris trop de temps. Réessayez.",
    "scan.location.unknown":
      "Votre position n’a pas pu être obtenue. Vérifiez les réglages de localisation puis réessayez.",
    "scan.error": "Le scan a échoué. Réessayez.",
    "scan.unsupported":
      "Ce navigateur ne permet pas d’obtenir votre position. Essayez un navigateur compatible.",
    "page.scan.eyebrow": "Proximité",
    "page.scan.title": "Scan",
    "page.scan.desc":
      "Exprimez votre besoin simplement. Scan explore les possibilités autour de vous, sans jamais révéler votre position.",
    "page.scan.section.scan": "Scanner",
    "page.reel.eyebrow": "Votre présence",
    "page.reel.title": "En direct",
    "page.reel.desc":
      "Cet espace se prépare. Vous pourrez bientôt signaler votre présence et découvrir les personnes à proximité.",
    "page.radar.title": "Radar",
    "page.radar.desc":
      "Cet espace se prépare. Vous pourrez bientôt repérer les possibilités autour de vous.",
    "page.radar.eyebrow": "Autour de vous",
    "page.radar.section.near": "Tout près",
    "page.radar.section.area": "Dans votre zone",
    "page.espace.title": "Espace",
    "page.espace.desc": "Votre espace personnel arrive bientôt.",
    "page.espace.eyebrow": "Votre espace",
    "page.espace.section.you": "Vous",
    "page.espace.section.circles": "Vos cercles",
    "space.title": "Mon espace",
    "space.subtitle": "Retrouvez vos informations et les réglages de votre application.",
    "space.welcome": "Bonjour {name}, bienvenue dans votre espace.",
    "space.management.title": "Votre espace personnel",
    "space.management.desc":
      "Tout est rangé au même endroit, sans mélanger vos informations et les moteurs.",
    "space.card.profile.title": "Mon profil",
    "space.card.profile.desc": "Modifier votre nom et votre identifiant public.",
    "space.card.info.title": "Mes informations",
    "space.card.info.desc": "Consulter les informations liées à votre compte.",
    "space.card.profileSettings.title": "Paramètres du profil",
    "space.card.profileSettings.desc": "Gérer les règles de visibilité de votre profil.",
    "space.card.preview.title": "Aperçu du profil",
    "space.card.preview.desc":
      "Voir ce que les autres pourront consulter, lorsque cette option sera disponible.",
    "space.card.settings.title": "Paramètres de l'application",
    "space.card.settings.desc": "Choisir la langue et l'apparence de Vitalis.",
    "space.preview.title": "Aperçu du profil",
    "space.preview.public.title": "Aperçu public",
    "space.preview.public.desc":
      "Il sera disponible lorsque les règles de visibilité et de confidentialité seront prêtes. Rien n'est publié automatiquement.",
    "profile.visibility.title": "Paramètres du profil",
    "profile.visibility.desc": "Les réglages de visibilité ne sont pas encore disponibles.",
    "profile.visibility.private.title": "Votre profil reste privé par défaut",
    "profile.visibility.private.desc":
      "Aucun réglage de visibilité n'est activé pour le moment. Vos informations personnelles ne sont pas publiées par cette page.",
    "profile.visibility.guardrail":
      "Les options apparaîtront ici lorsque Vitalis pourra garantir leur application côté serveur et vous montrer précisément ce qui sera visible.",
    "profile.preview.desc":
      "Consultez le rendu de votre profil tel que les autres personnes pourront le voir.",
    "profile.preview.unavailable.title": "L'aperçu public n'est pas encore disponible",
    "profile.preview.unavailable.desc":
      "Vitalis doit d'abord finaliser les autorisations, les règles de visibilité et la présentation sécurisée des informations. Aucun aperçu fictif ne vous est montré.",
    "space.engines.title": "Accéder à vos moteurs",
    "space.engines.desc": "Chaque moteur garde ses propres contenus et ses propres règles.",
    "space.engines.open": "Ouvrir l'espace",
    "space.back": "Retour à mon espace",
    "space.info.title": "Mes informations",
    "space.info.desc": "Les informations de compte actuellement disponibles.",
    "space.info.email": "Adresse de connexion",
    "space.info.created": "Compte créé le",
    "space.info.error": "Vos informations de compte ne sont pas accessibles pour le moment.",
    "space.info.protected.title": "Vos informations restent protégées",
    "space.info.protected.desc":
      "Cette page affiche uniquement les informations de votre compte. Elles ne sont pas visibles dans votre profil public.",
    "settings.title": "Paramètres de l'application",
    "settings.desc": "Réglez l'apparence et la langue de Vitalis.",
    "settings.language.title": "Langue",
    "settings.language.desc": "Choisissez la langue utilisée dans toute l'application.",
    "settings.theme.title": "Apparence",
    "settings.theme.desc": "Choisissez comment Vitalis s'affiche sur cet appareil.",
    "settings.theme.dark": "Sombre",
    "settings.theme.light": "Clair",
    "settings.theme.system": "Automatique",
    "settings.more.title": "Les autres réglages",
    "settings.more.desc":
      "Les préférences détaillées de notifications et d'accessibilité seront ajoutées lorsqu'elles seront réellement prises en charge.",
    "flash.mine.title": "Mes Flash",
    "flash.mine.desc": "Retrouvez les Flash que vous avez créés sur cet appareil.",
    "flash.mine.signIn": "Connectez-vous pour retrouver les Flash associés à votre compte.",
    "flash.mine.empty.title": "Aucun Flash disponible ici",
    "flash.mine.empty.desc":
      "Cet espace est votre carnet de Flash. Dès que vous en créez un, il apparaît ici, rangé par date et avec son état. Vous pourrez l’ouvrir pour retrouver son contenu et gérer ce qui est disponible.",
    "flash.mine.empty.action": "Créer mon premier Flash",
    "flash.mine.empty.step1Title": "1. Écrivez simplement",
    "flash.mine.empty.step1Body":
      "Expliquez votre besoin ou ce que vous proposez avec vos propres mots.",
    "flash.mine.empty.step2Title": "2. Vérifiez avant d’enregistrer",
    "flash.mine.empty.step2Body":
      "Relisez votre Flash et ajustez les informations. Vous pouvez garder un brouillon.",
    "flash.mine.empty.step3Title": "3. Retrouvez-le ici",
    "flash.mine.empty.step3Body":
      "Vos Flash seront classés par date. Vous pourrez ouvrir chaque fiche et gérer ses actions.",
    "flash.mine.empty.statusGuideTitle": "Comprendre les états",
    "flash.mine.empty.statusGuideBody":
      "Un brouillon est en préparation ; un Flash actif est publié ; un Flash expiré a dépassé sa durée ; un Flash archivé a été rangé ou retiré de la publication.",
    "flash.mine.empty.timelineHint":
      "Vos Flashs seront regroupés : Aujourd’hui · Hier · Il y a 2 jours · Cette semaine · Plus anciens",

    "flash.mine.localHint":
      "Cette liste reprend les Flash de votre compte disponibles sur cet appareil. Les changements en attente seront synchronisés au retour du réseau.",
    "flash.mine.period.today": "Aujourd’hui",
    "flash.mine.period.yesterday": "Hier",
    "flash.mine.period.twoDays": "Il y a 2 jours",
    "flash.mine.period.week": "Cette semaine",
    "flash.mine.period.lastWeek": "La semaine dernière",
    "flash.mine.viewDetails": "Voir les détails",
    "flash.mine.hideDetails": "Masquer les détails",
    "flash.mine.detailCreated": "Créé le",
    "flash.mine.detailExpires": "Expire le",
    "flash.mine.detailArea": "Zone",
    "flash.mine.detailContent": "Contenu",
    "flash.mine.detailActions": "Actions disponibles",
    "flash.mine.period.older": "Plus anciens",
    "flash.mine.timeline.statusSummary": "Répartition des statuts",
    "flash.mine.actionError": "Cette action n'a pas pu être effectuée. Réessayez.",
    "flash.mine.archive": "Archiver",
    "flash.mine.edit": "Modifier",
    "flash.mine.delete": "Supprimer",
    "flash.mine.deleteTitle": "Supprimer ce Flash ?",
    "flash.mine.deleteConfirm":
      "Ce Flash sera retiré de votre espace. Si vous êtes hors ligne, le changement sera synchronisé au retour du réseau.",
    "flash.mine.filters.title": "Rechercher et filtrer mes Flash",
    "flash.mine.filters.searchPlaceholder": "Un titre ou un contenu…",
    "flash.mine.filters.clearSearch": "Effacer la recherche",
    "flash.mine.filters.statusLabel": "Filtrer par statut",
    "flash.mine.filters.periodLabel": "Période",
    "flash.mine.filters.reset": "Tout effacer",
    "flash.mine.filters.noResults":
      "Aucun Flash ne correspond à ces critères. Essayez d’élargir votre recherche.",
    "flash.mine.filters.status.all": "Tous",
    "flash.mine.filters.status.live": "Actifs",
    "flash.mine.filters.status.draft": "Brouillons",
    "flash.mine.filters.status.expired": "Expirés",
    "flash.mine.filters.status.archived": "Archivés",
    "flash.mine.filters.period.all": "Tout",
    "flash.mine.filters.period.today": "Aujourd’hui",
    "flash.mine.filters.period.week": "7 derniers jours",
    "flash.mine.filters.period.month": "30 derniers jours",
    "flash.mine.status.draft": "Brouillon",
    "flash.mine.status.live": "En cours",
    "flash.mine.status.expired": "Expiré",
    "flash.mine.status.archived": "Archivé",
    "scan.history.title": "Recherches récentes",
    "scan.history.privacy":
      "Cet historique reste sur cet appareil. Il conserve seulement la date et le nombre de résultats, jamais votre position ni le détail des résultats.",
    "scan.history.empty": "Vos recherches réussies apparaîtront ici.",
    "scan.history.clear": "Effacer",
    "scan.history.results": "{count} résultat(s)",

    "reel.ui.screenLabel": "Présence à proximité",
    "reel.ui.disableDiscovery": "Désactiver la découverte à proximité",
    "reel.ui.settingsHelp": "Comprendre les commandes et les fonctionnalités",
    "reel.ui.settingsHelpEyebrow": "Guide des commandes",
    "reel.ui.settingsHelpTitle": "Comment fonctionne En direct ?",
    "reel.ui.helpDiscoveryTitle": "1. L’œil — découvrir les autres",
    "reel.ui.helpDiscoveryBody":
      "L’œil active ou met en pause la découverte de proximité. Activée, cette fonction permet de voir les personnes qui partagent réellement leur présence dans votre rayon. Elle ne rend jamais votre propre profil visible.",
    "reel.ui.helpPresenceTitle": "2. Votre profil au centre — partager votre présence",
    "reel.ui.helpPresenceBody":
      "Touchez votre profil au centre du radar pour activer votre présence, après avoir donné votre accord et renseigné les informations demandées. Une fois active, touchez-le à nouveau pour arrêter votre présence. Le point rouge clignotant confirme que votre présence est active.",
    "reel.ui.helpRadarTitle": "3. Le radar — se repérer",
    "reel.ui.helpRadarBody":
      "Le radar représente les présences réellement disponibles dans votre rayon. Touchez un profil autour de vous pour consulter uniquement les informations que cette personne a choisi de partager. Si personne n’est disponible, En direct vous le signale sans inventer de profil.",
    "reel.ui.helpRadiusTitle": "4. Rayon et durée",
    "reel.ui.helpRadiusBody":
      "Le rayon règle la distance de découverte et la durée détermine combien de temps votre présence peut rester active. Vous pouvez les ajuster dans les paramètres.",
    "reel.ui.helpPrivacyTitle": "5. Votre choix et votre confidentialité",
    "reel.ui.helpPrivacyBody":
      "Découverte et présence sont deux réglages indépendants. Vous pouvez regarder autour de vous sans être visible, être visible sans lancer la découverte, ou désactiver les deux. Rien ne s’active sans votre action et votre consentement.",
    "reel.ui.tour.open": "Visite guidée",
    "reel.ui.tour.close": "Fermer la visite guidée",
    "reel.ui.tour.eyebrow": "En direct, en quelques mots",
    "reel.ui.tour.step1": "Étape 1 sur 4",
    "reel.ui.tour.step2": "Étape 2 sur 4",
    "reel.ui.tour.step3": "Étape 3 sur 4",
    "reel.ui.tour.step4": "Étape 4 sur 4",
    "reel.ui.tour.progress": "Progression de la visite guidée",
    "reel.ui.tour.title1": "Découvrez les présences autour de vous",
    "reel.ui.tour.description1":
      "En activant la découverte, vous voyez uniquement les personnes qui partagent réellement leur présence à proximité.",
    "reel.ui.tour.title2": "Le radar vous aide à vous repérer",
    "reel.ui.tour.description2":
      "Les points représentent les présences disponibles dans votre rayon. S’il n’y en a pas, nous vous le disons simplement.",
    "reel.ui.tour.title3": "Ouvrez une fiche pour en savoir plus",
    "reel.ui.tour.description3":
      "Touchez une présence affichée pour consulter les informations que cette personne a choisi de partager.",
    "reel.ui.tour.title4": "Votre visibilité reste votre choix",
    "reel.ui.tour.description4":
      "Découvrir les autres ne vous rend pas visible. Vous pouvez activer votre propre présence séparément, quand vous le souhaitez.",
    "reel.ui.tour.skip": "Passer",
    "reel.ui.tour.back": "Retour",
    "reel.ui.tour.next": "Suivant",
    "reel.ui.tour.finish": "C’est compris",
    "reel.ui.home": "Retour à l’accueil Vitalis",
    "reel.ui.homeTitle": "Accueil",
    "reel.ui.subtitle": "Les personnes présentes autour de vous",
    "reel.ui.notifications": "Notifications, bips et mises en relation",
    "reel.ui.notificationsPaused":
      "Les notifications En direct sont en pause sans autorisation de proximité",
    "reel.quickPeek.options": "Options pour",
    "reel.quickPeek.title": "Profil rapide de",
    "reel.quickPeek.guest": "Invité temporaire",
    "reel.quickPeek.member": "Membre",
    "reel.quickPeek.bip": "Faire signe",
    "reel.quickPeek.fullProfile": "Profil complet",
    "reel.ui.activity": "Activité",
    "reel.ui.notificationsPausedShort": "Notifications en pause",
    "reel.ui.preferences": "Personnaliser mes préférences",
    "reel.ui.preferencesTitle": "Mes préférences",
    "reel.ui.location": "Accès à la position",
    "reel.ui.guestTitle": "Vous découvrez En direct en invité",
    "reel.ui.visitorTitle": "Découvrez En direct sans créer de compte",
    "reel.ui.noAccessTitle": "Votre compte n’a pas encore accès à En direct",
    "reel.ui.promptTitle": "Envie de découvrir ce qui se passe près de vous ?",
    "reel.ui.requestingTitle": "Nous vérifions votre position…",
    "reel.ui.privateTitle": "Votre position reste privée",
    "reel.ui.calmTitle": "Vous découvrez En direct à votre rythme",
    "reel.ui.guestDescription":
      "Votre session est temporaire. Vous pouvez découvrir les présences autour de vous sans créer de compte.",
    "reel.ui.visitorDescription":
      "Commencez avec une session temporaire. Elle ne crée pas de compte ni de profil permanent.",
    "reel.ui.noAccessDescription":
      "L’accès à En direct sera disponible lorsque votre profil Vitalis sera actif.",
    "reel.ui.permissionDescription":
      "Autorisez En direct à utiliser votre position pour observer les personnes et les activités autour de vous. Votre choix reste libre.",
    "reel.ui.waitingDescription": "Cela ne prend que quelques instants.",
    "reel.ui.locationPausedDescription":
      "Vous pouvez parcourir En direct sans localisation. Les découvertes proches, les bips et les réactions resteront en pause.",
    "reel.ui.seeNearby": "Démarrer la découverte",
    "reel.ui.retry": "Réessayer",
    "reel.ui.guestLoading": "Ouverture de votre accès…",
    "reel.ui.guestContinue": "Continuer en invité",
    "reel.ui.notNow": "Pas maintenant",
    "reel.ui.profileOf": "Voir le profil de {name}",
    "reel.ui.managePresence": "Gérer ma présence",
    "reel.ui.me": "Moi",
    "reel.ui.myPresence": "Ma présence",
    "reel.ui.discoveryPaused": "La découverte à proximité est en pause",
    "reel.ui.noNearby": "Aucune présence réelle ne se trouve dans votre rayon pour le moment",
    "reel.ui.nearbyCount": "{count} personne(s) à proximité",
    "reel.ui.seeAllPeople": "Voir toutes les personnes",
    "reel.ui.otherWays": "Autres façons de découvrir En direct",

    "reel.ui.close": "Fermer",
    "reel.ui.settingsHeading": "Ma présence et mes préférences",
    "reel.ui.discovery": "Découverte à proximité",
    "reel.ui.discoveryActive":
      "La découverte est active pour cette visite. Elle vous permet d’observer les activités autour de vous, sans publier votre propre présence.",
    "reel.ui.discoveryInactive":
      "Vous pouvez activer la découverte pour observer les activités autour de vous. Cela ne rend pas votre propre présence visible.",
    "reel.ui.enableDiscovery": "Activer la découverte",
    "reel.settings.radiusContext": "Portée :",
    "reel.settings.radius.10": "Même table ou même pièce",
    "reel.settings.radius.25": "Même café ou boutique",
    "reel.settings.radius.50": "Bâtiment ou cour intérieure",
    "reel.settings.radius.100": "Rond-point ou carrefour",
    "reel.settings.radius.1000": "Tout le quartier",
    "reel.settings.duration.30": "Discrétion max",
    "reel.settings.duration.60": "Pause café",
    "reel.settings.duration.120": "Recommandé",
    "reel.settings.duration.180": "Demi-journée",
    "reel.settings.duration.360": "Après-midi",
    "reel.settings.duration.720": "Journée",
    "reel.settings.duration.1440": "Continue",
    "reel.settings.duration.active": "Actif",
    "reel.settings.duration.hint":
      "Votre présence s'arrête automatiquement à la fin du délai choisi.",
    "reel.ui.radius": "Rayon de proximité",
    "reel.ui.radiusNote":
      "Le rayon est une préférence de proximité. La zone actuelle repose sur un découpage approximatif : elle ne garantit pas une distance exacte en mètres. Les positions GPS précises restent privées et temporaires.",
    "reel.ui.radiusNextTime":
      "Votre présence est déjà active : les changements de rayon ou de durée s’appliqueront à la prochaine activation, pas à celle-ci.",
    "reel.ui.duration": "Durée souhaitée",
    "reel.ui.guestDuration":
      "Votre accès invité dure au maximum une heure. Votre présence s’arrêtera à la fin de cette session.",
    "reel.ui.visibility": "Ma visibilité",
    "reel.ui.visibilityNote":
      "La découverte vous permet d’observer les activités autour de vous. Activer votre présence est un choix séparé : les autres personnes pourront alors vous voir dans votre secteur approximatif, pendant la durée choisie.",
    "reel.ui.stopPresence": "Arrêter ma présence",
    "reel.ui.showMyPresence": "Activer ma présence",
    "reel.ui.hideMyPresence": "Désactiver ma présence",
    "reel.ui.openAllPresences": "Afficher les {count} présences à proximité",
    "reel.ui.displayName": "Le prénom à afficher",
    "reel.ui.displayNameHint": "Un prénom ou un nom court, sans créer de compte.",
    "reel.ui.area": "Mon secteur",
    "reel.ui.areaHint": "Un repère général, jamais votre adresse exacte.",
    "reel.ui.avatar": "Mon avatar",
    "reel.ui.avatarHint": "Choisissez une couleur pour vous reconnaître.",
    "reel.ui.blue": "Bleu",
    "reel.ui.violet": "Violet",
    "reel.ui.green": "Vert",
    "reel.ui.orange": "Orange",
    "reel.ui.publicDescription": "Ce que les autres verront",
    "reel.ui.publicDescriptionHint": "Une phrase courte pour expliquer votre présence.",
    "reel.ui.visibleConsent": "Je souhaite être visible",
    "reel.ui.privatePosition":
      "Ma position précise reste privée. Seule ma présence dans le rayon choisi sera proposée aux personnes proches.",
    "reel.ui.activate": "Activer ma présence",
    "reel.ui.activateLoading": "Activation…",
    "reel.ui.makeVisible": "Rendre ma présence visible",
    "reel.ui.finish": "Terminé",
    "reel.ui.global": "Propositions globales",
    "reel.ui.globalHeading": "Les découvertes générales arrivent ici",
    "reel.ui.activityHeading": "Notifications et rencontres",
    "reel.ui.bips": "Bips reçus",
    "reel.ui.bipsLoading": "Chargement de vos bips…",
    "reel.ui.connectionsLoading": "Chargement de vos rencontres…",
    "reel.ui.peopleNearby": "À proximité",
    "reel.ui.allNearby": "Toutes les personnes proches",
    "reel.ui.noPeople": "Personne à afficher pour le moment",
    "reel.ui.closeConnection": "Terminer cette mise en relation ?",
    "reel.ui.backPreview": "Retour à l’aperçu",
    "reel.ui.fullProfile": "Voir la fiche complète",
    "reel.ui.receivedBips": "Bips reçus",
    "reel.ui.publishToReceive":
      "Publiez votre présence pour recevoir les signes des personnes proches.",
    "reel.ui.noBips": "Aucun bip reçu pour le moment",
    "reel.ui.noBipsHint": "Les signes reçus pendant votre présence apparaîtront ici.",
    "reel.ui.someoneSignaled": "Une personne vous a fait signe",
    "reel.ui.acceptOrDecline": "Vous pouvez accepter ou refuser cette mise en relation.",
    "reel.ui.noConnections": "Vous n’avez pas encore de mise en relation",
    "reel.ui.noConnectionsHint": "Les personnes qui acceptent votre signe apparaîtront ici.",
    "reel.ui.noNotifications": "Tout est calme pour le moment",
    "reel.ui.notificationsHint":
      "Les notifications liées à En direct apparaîtront ici lorsqu’un événement réel sera disponible.",
    "reel.ui.nearbyProfile": "Profil à proximité",
    "reel.ui.noExtraProfile":
      "Cette personne n’a pas encore ajouté d’autres informations à son profil.",
    "reel.ui.endConnectionNotice":
      "Elle sera fermée pour vous deux et ne sera plus active dans En direct.",
    "reel.ui.closeProfile": "Fermer le profil",
    "reel.ui.alerts": "Alertes",
    "reel.ui.connectionsTab": "Historique",
    "reel.ui.accept": "Accepter",
    "reel.ui.decline": "Refuser",
    "reel.ui.end": "Terminer",
    "reel.chat.title": "Discussion éphémère",
    "reel.chat.ephemeral": "Messages non conservés, effacés à la fin",
    "reel.chat.close": "Fermer la discussion",
    "reel.chat.empty": "Dites bonjour : rien n'est enregistré.",
    "reel.chat.unavailable": "Discussion indisponible pour le moment.",
    "reel.chat.connecting": "Connexion…",
    "reel.chat.sendFailed": "Message non envoyé, réessayez.",
    "reel.chat.placeholder": "Votre message",
    "reel.chat.send": "Envoyer",
    "reel.chat.open": "Discuter",
    "reel.ui.keepConnection": "Garder la relation",
    "reel.ui.activeConnection": "Mise en relation active",
    "reel.ui.endedConnection": "Mise en relation terminée",
    "reel.ui.temporaryConnection": "Mise en relation temporaire",
    "reel.ui.guestNoConnections": "Aucune rencontre pour le moment",
    "reel.ui.guestConnectionsHint":
      "Les personnes qui acceptent votre signe apparaîtront ici pendant votre session invitée.",
    "reel.ui.guestConnectionActive": "Votre rencontre est active pendant la session invitée.",
    "reel.ui.connectionEnded": "Cette mise en relation est terminée.",
    "reel.ui.connectToView":
      "Ouvrez une session invitée ou connectez-vous pour accéder à vos mises en relation.",
    "reel.ui.profileDetailsHint": "Consultez les informations disponibles sur ce profil.",
    "reel.ui.makeSign": "Faire signe",
    "reel.ui.allPeople": "Voir toutes les personnes",
    "reel.ui.calmNotifications":
      "En mode calme, les alertes sont suspendues. Vos mises en relation restent consultables.",
    "reel.ui.radiusApplied":
      "Le rayon choisi est appliqué côté serveur en mètres. Les positions précises restent privées et temporaires ; aucune distance exacte n’est affichée. La précision dépend aussi du GPS de votre appareil.",
    "reel.ui.guestPresenceActive":
      "Votre présence est déjà active : les changements de rayon ou de durée s’appliqueront à la prochaine activation, pas à celle-ci.",
    "reel.ui.guestActiveDuration":
      "Votre accès invité dure au maximum une heure. Votre présence s’arrêtera à la fin de votre session invitée.",
    "reel.ui.guestPresenceSummary":
      "Votre présence est visible sous le nom {name}, dans le secteur « {area} », jusqu’à la fin de votre session invitée.",
    "reel.ui.guestStartPresence":
      "Pour publier votre présence, commencez par ouvrir une session invitée ou connectez-vous à votre compte.",
    "reel.ui.presenceActiveUntil": "Votre présence est active jusqu’à la fin de la durée choisie.",
    "reel.ui.visiblePosition":
      "Ma position sera indiquée de façon approximative, jamais sous forme de coordonnées GPS exactes.",
    "reel.ui.visibilityConfirmed":
      "Les réglages de visibilité sont appliqués uniquement lorsqu’ils sont confirmés par Vitalis. Vous gardez le contrôle sur l’activation et l’arrêt de votre présence.",
    "reel.ui.noProfilesHint": "Les profils disponibles apparaîtront ici au fur et à mesure.",
    "reel.ui.namePlaceholder": "Ex. Awa",
    "reel.ui.areaPlaceholder": "Ex. Bonamoussadi",
    "reel.ui.personalization": "Personnalisation",
    "reel.ui.settingsIntro":
      "Choisissez comment vous souhaitez rencontrer les personnes autour de vous.",
    "reel.ui.memberNotActive":
      "Vos mises en relation seront accessibles lorsque votre profil Vitalis sera actif.",
    "reel.controller.nearby": "À proximité",
    "reel.ambiance.scanning": "Recherche à proximité…",
    "reel.ambiance.dense": "{count} personnes autour de vous",
    "reel.ambiance.live": "Votre présence est visible à proximité",
    "reel.ambiance.nearbyPeople": "Personnes détectées à proximité",
    "reel.ambiance.calm": "Aucune personne à proximité",
    "reel.ambiance.disabled": "Découverte désactivée",
    "reel.controller.guestName": "Invité",
    "reel.controller.actionFailed": "Cette action n’a pas pu aboutir.",
    "reel.controller.presenceDescription": "Disponible pour échanger autour de moi",
    "reel.controller.guestPresenceMissing": "Votre présence invitée n’a pas pu être retrouvée.",
    "reel.controller.presenceCheckFailed": "Votre présence actuelle n’a pas pu être vérifiée.",
    "reel.controller.bipsLoadFailed": "Vos bips n’ont pas pu être chargés.",
    "reel.controller.connectionsLoadFailed": "Votre historique n’a pas pu être chargé.",
    "reel.controller.deviceSecurityUnavailable":
      "Votre appareil ne permet pas de sécuriser cette demande.",
    "reel.controller.publishBeforeBip": "Publiez d’abord votre présence pour faire signe.",
    "reel.controller.presenceBeforeBip": "Publiez votre présence avant de faire signe.",
    "reel.controller.bipSent": "Votre signe a bien été envoyé.",
    "reel.controller.bipSendFailed": "Votre signe n’a pas pu être envoyé.",
    "reel.controller.connectionEstablished": "La mise en relation est établie.",
    "reel.controller.bipDeclined": "Le bip a été refusé.",
    "reel.controller.connectionEnded": "Cette mise en relation est maintenant terminée.",
    "reel.controller.connectionCloseFailed": "La mise en relation n’a pas pu être fermée.",
    "reel.controller.consentRequired":
      "Confirmez d’abord que vous acceptez d’être visible dans votre secteur approximatif.",
    "reel.controller.presencePermissionFailed":
      "Votre autorisation de présence n’a pas pu être préparée. Réessayez.",
    "reel.controller.presenceVisible":
      "Votre présence est maintenant visible dans votre secteur approximatif.",
    "reel.controller.presenceActivationFailed": "Votre présence n’a pas pu être activée.",
    "reel.controller.visibilityConsent":
      "Confirmez d’abord que vous acceptez de rendre votre présence visible.",
    "reel.controller.guestFieldsRequired":
      "Ajoutez un prénom, un secteur et une courte description.",
    "reel.controller.presenceConfirmFailed": "Votre présence n’a pas pu être confirmée. Réessayez.",
    "reel.controller.presenceVisibleNearby":
      "Votre présence est maintenant visible autour de vous.",
    "reel.controller.presenceNotActive": "Cette présence n’est déjà plus active.",
    "reel.controller.presenceHidden": "Votre présence n’est plus visible.",
    "reel.controller.presenceStopFailed": "Votre présence n’a pas pu être arrêtée.",
    "reel.controller.guestSessionReady":
      "Votre accès invité est prêt. Vous pouvez maintenant découvrir les présences autour de vous.",
    "reel.controller.guestSessionOpenFailed": "Votre accès invité n’a pas pu être ouvert.",
    "reel.controller.discoveryUnavailable":
      "La découverte à proximité n’est pas disponible pour le moment.",
    "reel.section.management": "Gérer En direct",
    "reel.section.presence": "Ma présence",
    "reel.section.bips": "Bips reçus",
    "reel.section.connections": "Mes mises en relation",
    "reel.section.history": "Historique",
    "reel.section.presence.desc":
      "Préparer et gérer votre présence autour de vous lorsque cette fonction sera prête.",
    "reel.section.bips.desc": "Retrouver les bips reçus pendant vos présences actives.",
    "reel.section.connections.desc":
      "Retrouver les personnes avec qui vous avez accepté une mise en relation.",
    "reel.section.history.desc":
      "Retrouver vos anciennes mises en relation et conversations, selon les règles de conservation.",
    "reel.section.unavailable":
      "Cette partie sera disponible quand En direct pourra partager les présences et gérer les interactions en toute sécurité. Aucune présence ni relation n'est simulée.",
    "radar.manage.intro":
      "Enregistrez votre intention dans votre espace privé. La recherche automatique et les alertes ne sont pas encore activées.",
    "radar.manage.edit.title": "Modifier ma veille",
    "radar.manage.edit": "Modifier",
    "radar.manage.edit.action": "Enregistrer les changements",
    "radar.manage.create.title": "Enregistrer une intention",
    "radar.manage.optional": "facultatif",
    "radar.manage.settings.summary": "Préciser les paramètres (facultatif)",
    "radar.manage.settings.help":
      "Valeurs proposées au départ : 5 km et 7 jours. Vous pouvez les ajuster.",
    "radar.manage.area.unspecified": "Zone à préciser",
    "radar.manage.query.label": "Que souhaitez-vous trouver ?",
    "radar.manage.query.placeholder": "Ex. : Une garde d'enfants pour les prochains week-ends",
    "radar.manage.area.label": "Dans quelle zone ?",
    "radar.manage.area.placeholder": "Ex. : Bonamoussadi, Douala",
    "radar.manage.radius.label": "Jusqu'où chercher ?",
    "radar.manage.duration.label": "Combien de temps garder cette veille ?",
    "radar.manage.duration.days": "{count} jours",
    "radar.manage.create.action": "Enregistrer l’intention",
    "radar.manage.mine.title": "Mes veilles enregistrées",
    "radar.manage.empty": "Vous n'avez pas encore enregistré de veille.",
    "radar.manage.signIn": "Connectez-vous pour enregistrer et retrouver vos veilles Radar.",
    "radar.manage.actionError": "Impossible d'enregistrer cette modification. Réessayez.",
    "radar.manage.saved": "Votre intention a bien été enregistrée dans votre espace privé.",
    "radar.manage.updated": "Votre veille a bien été modifiée.",
    "radar.manage.cancelled": "Votre veille a bien été annulée.",
    "radar.manage.until": "Jusqu'au {date}",
    "radar.manage.cancel": "Annuler la veille",
    "radar.manage.cancel.title": "Annuler cette veille ?",
    "radar.manage.cancel.confirm":
      "Cette veille sera marquée comme annulée. Vous pourrez en créer une nouvelle si besoin.",
    "radar.manage.status.draft": "Enregistrée",
    "radar.manage.status.active": "Programmée",
    "radar.manage.status.watching": "Surveillance",
    "radar.manage.status.matched": "Correspondance",
    "radar.manage.status.paused": "En pause",
    "radar.manage.status.expired": "Terminée",
    "radar.manage.status.cancelled": "Annulée",
    "radar.manage.results.title": "Résultats et alertes",
    "radar.discover.action": "Rechercher les Flashs publics maintenant",
    "radar.discover.loading": "Recherche des Flashs publics…",
    "radar.discover.privacy":
      "Recherche ponctuelle autour de votre position GPS actuelle. Le libellé de zone enregistré n’est pas appliqué. Votre position n’est pas affichée et aucun suivi en arrière-plan n’a lieu.",
    "radar.discover.error":
      "Recherche impossible : vérifiez l’autorisation de localisation et votre connexion, puis réessayez.",
    "radar.manage.results.desc":
      "La recherche ponctuelle de Flashs publics est disponible sur les veilles actives. Aucun traitement automatique en arrière-plan ni aucune alerte n'est exécuté.",
    "radar.manage.alerts.desc": "Aucune alerte n'est envoyée pour le moment.",
    "radar.matches.title": "Correspondances détectées",
    "radar.matches.loading": "Chargement des correspondances autorisées…",
    "radar.matches.error":
      "Impossible de charger les sources de correspondance. Réessayez plus tard.",
    "radar.matches.empty":
      "Aucune correspondance pertinente dans les sources consultées. Cela ne signifie pas qu'aucune opportunité n'existe.",
    "radar.matches.source.flash": "Flash",
    "radar.matches.source.mission": "Mission",
    "radar.matches.sourceId": "Référence {id}",
    "radar.matches.reason": "Termes communs : {terms}",
    "radar.matches.updated": "Publié le {date}",
    "radar.section.management": "Gérer Radar",
    "radar.section.followed": "Mes suivis",
    "radar.section.alerts": "Alertes",
    "radar.section.results": "Résultats",
    "radar.section.followed.desc": "Retrouver les recherches que vous choisissez de suivre.",
    "radar.section.alerts.desc": "Gérer les alertes liées à vos recherches suivies.",
    "radar.section.results.desc": "Consulter les nouvelles correspondances de vos recherches.",
    "radar.section.unavailable":
      "Cette partie sera accessible lorsque les suivis et les alertes Radar seront réellement disponibles. Aucun résultat n'est inventé.",
    "page.talents.title": "Talents — Savoirs Vivants",
    "page.talents.desc":
      "Découvrez bientôt les savoir-faire et les talents que chacun peut partager.",
    "page.talents.eyebrow": "Savoirs vivants",
    "page.talents.section.offer": "Ce que l'on offre",
    "page.talents.section.seek": "Ce que l'on cherche",
    "page.talents.example.title": "Partager un savoir-faire",
    "page.talents.example.desc":
      "Exemple : proposer d’apprendre quelques gestes de cuisine à des voisins avant une rencontre.",
    "sync.saved": "Tout est enregistré",
    "sync.updating": "Mise à jour en cours…",
    "sync.sending": "Envoi de vos changements…",
    "sync.offlineSaved": "Hors ligne — vos actions sont gardées ici",
    "sync.waiting": "En attente du réseau",
    "sync.retrying": "Nouvelle tentative dans un instant",
    "sync.pending.one": "1 action en attente",
    "sync.pending.many": "actions en attente",
    "sync.never": "Pas encore synchronisé",
    "sync.signInNeeded": "Connectez-vous pour synchroniser",
    "sync.needsAttention": "action(s) à vérifier",
    "admin.title": "Gestion",
    "admin.subtitle": "Le poste de pilotage de l'écosystème",
    "admin.nav.open": "Ouvrir la navigation",
    "admin.nav.close": "Fermer la navigation",
    "admin.group.overview": "Vue d'ensemble",
    "admin.group.people": "Personnes",
    "admin.group.activity": "Activité",
    "admin.group.system": "Système",
    "admin.group.governance": "Gouvernance",
    "admin.role.member": "Membre",
    "admin.role.moderator": "Modération",
    "admin.role.admin": "Administration",
    "admin.role.owner": "Propriétaire",
    "admin.error.title": "Impossible d'afficher ces données",
    "admin.error.desc": "La demande n'a pas abouti. Réessayez dans un instant.",
    "admin.empty.title": "Rien à afficher ici",
    "admin.empty.desc": "Aucune donnée pour l'instant dans cette section.",
    "admin.denied.title": "Accès réservé",
    "admin.denied.desc": "Votre rôle ne permet pas d'ouvrir cette section.",
    "admin.updatedAt": "Mis à jour",
    "admin.search.placeholder": "Rechercher…",
    "admin.rows.count": "Total :",
    "admin.page.previous": "Précédent",
    "admin.page.next": "Suivant",
    "admin.audit.recent": "Derniers gestes",
    "admin.audit.empty": "Aucun geste enregistré pour l'instant.",
    "install.title": "Gardez l'app sous la main",
    "install.subtitle": "Retrouvez Vitalis directement depuis votre écran d'accueil.",
    "install.action": "Installer",
    "install.ios.instructions":
      "Ouvrez le menu de partage puis choisissez « Sur l’écran d’accueil » pour ajouter Vitalis.",
    "install.android.instructions":
      "Dans le menu de votre navigateur, choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».",
    "install.dismiss": "Plus tard",
    "admin.kpi.tables": "Tables",
    "admin.kpi.rows": "Lignes",
    "admin.kpi.roles": "Droits",
    "auth.title": "Connexion",
    "auth.subtitle": "Retrouvez votre espace Vitalis en toute sécurité.",
    "auth.signUpTitle": "Créer votre espace Vitalis",
    "auth.signUpSubtitle":
      "Quelques informations pour commencer. Vous pourrez compléter votre profil ensuite.",
    "auth.displayName": "Nom affiché",
    "auth.displayNameRequired": "Saisissez un nom affiché d’au moins deux caractères.",
    "auth.email": "Adresse e-mail",
    "auth.password": "Mot de passe",
    "auth.signIn": "Se connecter",
    "auth.signUp": "Créer un compte",
    "auth.toSignIn": "J'ai déjà un compte",
    "auth.toSignUp": "Créer un compte",
    "auth.checkEmail": "Vérifiez votre boîte mail pour confirmer votre adresse.",
    "auth.forgot": "Mot de passe oublié ?",
    "auth.forgotTitle": "Réinitialiser le mot de passe",
    "auth.forgotSubtitle": "Recevez un lien pour choisir un nouveau mot de passe.",
    "auth.sendReset": "Envoyer le lien",
    "auth.resetSent": "Si ce compte existe, un lien de réinitialisation vient d'être envoyé.",
    "auth.error.generic": "Une erreur est survenue. Réessayez.",
    "auth.resetTitle": "Nouveau mot de passe",
    "auth.resetSubtitle": "Choisissez un nouveau mot de passe pour votre compte.",
    "auth.newPassword": "Nouveau mot de passe",
    "auth.confirmPassword": "Confirmer le mot de passe",
    "auth.resetSubmit": "Enregistrer le mot de passe",
    "auth.passwordMismatch": "Les deux mots de passe ne correspondent pas.",
    "auth.signOut": "Se déconnecter",
    "auth.error.invalid_credentials": "Connexion impossible. Vérifiez vos informations.",
    "auth.error.email_pending": "Confirmez votre adresse e-mail pour continuer.",
    "auth.error.rate_limited": "Trop de tentatives. Réessayez dans quelques minutes.",
    "auth.error.weak_password": "Choisissez un mot de passe plus difficile à deviner.",
    "auth.error.unavailable": "Le service de connexion est momentanément indisponible.",
    "admin.kpi.people": "Personnes",
    "admin.kpi.identities": "Identités",
    "admin.kpi.flashes": "Flash",
    "admin.kpi.missions": "Missions",
    "admin.kpi.posts": "Publications",
    "admin.kpi.media": "Médias",
    "admin.kpi.notifications": "Messages",
    "admin.kpi.audit": "Gestes journalisés",
    "admin.kpi.activeWeek": "Personnes actives cette semaine",
    "admin.kpi.storage": "Espace occupé",
    "admin.kpi.revision": "Point de synchronisation",
    "admin.field.name": "Nom",
    "admin.field.handle": "Identifiant public",
    "admin.field.status": "État",
    "admin.field.locale": "Langue",
    "admin.field.trust": "Confiance",
    "admin.field.created": "Créé le",
    "admin.field.updated": "Mis à jour le",
    "admin.field.person": "Personne",
    "admin.field.level": "Niveau",
    "admin.field.verified": "Vérifié le",
    "admin.field.title": "Titre",
    "admin.field.author": "Auteur",
    "admin.field.expires": "Expire le",
    "admin.field.reward": "Récompense",
    "admin.field.assignee": "Assigné à",
    "admin.field.due": "Échéance",
    "admin.field.body": "Contenu",
    "admin.field.visibility": "Visibilité",
    "admin.field.reactions": "Réactions",
    "admin.field.replies": "Réponses",
    "admin.field.kind": "Type",
    "admin.field.state": "État",
    "admin.field.mime": "Format",
    "admin.field.size": "Taille",
    "admin.field.owner": "Propriétaire",
    "admin.field.channel": "Canal",
    "admin.field.read": "Lu le",
    "admin.field.action": "Geste",
    "admin.field.target": "Concerne",
    "admin.field.summary": "Résumé",
    "admin.field.actor": "Auteur",
    "admin.field.role": "Rôle",
    "admin.home.label": "Accueil",
    "admin.home.description": "Vue d'ensemble de la plateforme",
    "admin.users.label": "Personnes",
    "admin.users.description": "Les comptes et leurs profils",
    "admin.udi.label": "Identité",
    "admin.udi.description": "Niveaux d'identité et vérifications",
    "admin.flash.label": "Flash",
    "admin.flash.description": "Les moments éphémères publiés",
    "admin.missions.label": "Missions",
    "admin.missions.description": "Les demandes d'entraide et leurs récompenses",
    "admin.social.label": "Échanges",
    "admin.social.description": "Les publications et leurs réactions",
    "admin.trust.label": "Confiance",
    "admin.trust.description": "La réputation des personnes",
    "admin.intelligence.label": "Intelligence",
    "admin.intelligence.description": "Ce que l'assistant comprend de la plateforme",
    "admin.media.label": "Médias",
    "admin.media.description": "Les fichiers déposés par les personnes",
    "admin.notifications.label": "Messages",
    "admin.notifications.description": "Les envois faits aux personnes",
    "admin.sync.label": "Synchronisation",
    "admin.sync.description": "L'état des échanges entre appareils et serveur",
    "admin.analytics.label": "Mesures",
    "admin.analytics.description": "Ce que la plateforme observe au quotidien",
    "admin.security.label": "Sécurité",
    "admin.security.description": "Les protections en place",
    "admin.audit.label": "Journal",
    "admin.audit.description": "Ce qui a été fait, par qui et quand",
    "admin.configuration.label": "Réglages",
    "admin.configuration.description": "Les choix qui pilotent la plateforme",
    "admin.database.label": "Données",
    "admin.database.description": "Les tables et leur volume",
    "admin.api.label": "Interfaces",
    "admin.api.description": "Les points d'entrée ouverts aux autres services",
    "admin.infrastructure.label": "Infrastructure",
    "admin.infrastructure.description": "Où et comment la plateforme tourne",
    "admin.support.label": "Accompagnement",
    "admin.support.description": "Les demandes venues des personnes",
    "admin.administration.label": "Administration",
    "admin.administration.description": "Qui a le droit de faire quoi",
    "vision.card.eyebrow": "Comprendre Vitalis",
    "vision.card.title": "Découvrez la vision réelle de Vitalis",
    "vision.card.description":
      "Comprenez à quoi sert l’application, comment ses quatre moteurs fonctionnent ensemble, ce que vous pouvez faire et les règles qui protègent vos échanges.",
    "vision.card.action": "Explorer la vision complète",
  },
  en: {
    "app.name": "Vitalis",
    "language.switch": "Change language",
    "theme.switchToLight": "Switch to light mode",
    "theme.switchToDark": "Switch to dark mode",
    "app.tagline": "Alive, calm, intelligent.",
    "app.loading": "Loading…",
    "app.offline": "Offline",
    "reel.network.standby": "Connection lost • Radar on standby",
    "app.online": "Online",
    "app.lowData": "Data-saver mode",
    "common.retry": "Retry",
    "common.continue": "Continue",
    "common.cancel": "Cancel",
    "common.close": "Close",
    "common.soon": "Soon",
    "common.confirm": "Confirm",
    "common.save": "Save",
    "common.search": "Search",
    "common.location.unspecified": "Location not specified",
    "common.empty": "Nothing to show",
    "common.empty.desc": "This space is still quiet. Come back soon.",
    "common.error": "An unexpected pause",
    "common.error.desc": "Something didn't respond. Try again gently.",
    "status.live": "Live",
    "status.new": "New",
    "status.verified": "Verified",
    "status.pending": "Pending",
    "demo.label": "Example",
    "assistant.placeholder": "Ask anything…",
    "assistant.thinking": "Thinking…",
    "assistant.greeting": "Hello. What are you looking for today?",
    "assistant.cta": "Ask the assistant",
    "assistant.notice.welcome": "Hello, I’m here if you need help or have a question.",
    "settings.assistant.title": "Vitalis assistant",
    "settings.assistant.desc":
      "Enable the assistant only if you want to receive its occasional messages. It stays out of the interface when disabled.",
    "settings.assistant.enabled": "Enabled",
    "settings.assistant.disabled": "Disabled",
    "settings.assistant.turnOn": "Enable assistant",
    "settings.assistant.turnOff": "Disable assistant",
    "assistant.send": "Send question",
    "assistant.reset": "Clear conversation",
    "assistant.privacy": "Never share a password, secret code or confidential document.",
    "assistant.source.instant": "⚡ Instant answer",
    "assistant.source.ai": "🤖 AI",
    "update.title": "A new version is ready",
    "update.subtitle": "Reload to get the latest improvements.",
    "update.action": "Reload now",
    "update.dismiss": "Later",
    "assistant.error.offline": "This answer is not available offline yet.",
    "assistant.error.auth": "Sign in to chat with Vita.",
    "assistant.signInRequired":
      "Hi, I am Vita! Sign in to chat with me and I will answer you live.",
    "assistant.error.busy": "Vita is receiving many requests. Try again shortly.",
    "assistant.error.daily": "Your daily AI limit is reached. Local answers remain available.",
    "assistant.error.sensitive":
      "For your safety, remove secret codes or confidential information.",
    "assistant.error.generic": "Vita cannot answer right now. Try again later.",
    "communication.open": "Open communications",
    "communication.title": "Communications",
    "communication.notifications": "Notifications",
    "communication.assistant": "Assistant",
    "communication.messages": "Messages",
    "communication.reel": "Live",
    "communication.notifications.empty":
      "Updates related to your actions will appear here. No artificial counters.",
    "communication.messages.empty":
      "Your conversations will appear here after a connection or an accepted action.",
    "communication.reel.empty":
      "Received signals will appear here while your presence is active. No sample signals are added.",
    "communication.reel.pendingBips": "Pending signals",
    "communication.reel.activeConnections": "Active connections",
    "communication.reel.open": "Open Live",
    "communication.offline":
      "You are offline. Information already received remains available; new updates resume when the connection returns.",
    "communication.reel.notLoaded": "Open Live to load your latest activity.",
    "communication.reel.offline":
      "Live activity cannot be refreshed offline. Reconnect to view it.",
    "communication.events.markRead": "Mark as read",
    "communication.events.empty": "Nothing new for now.",
    "communication.events.openFlash": "Open Flash",
    "communication.events.openRadar": "Open Radar",
    "communication.events.openReel": "Open Live",
    "communication.event.reel.title": "Live",
    "communication.event.reel.bipReceived": "Someone nearby sent you a signal.",
    "communication.event.reel.bipAccepted": "Your signal was accepted. A connection is now active.",
    "communication.event.reel.bipDeclined": "Your signal was not accepted.",
    "communication.event.reel.connectionClosed": "A connection has been ended.",
    "communication.event.flash.title": "Flash",
    "communication.event.flash.draftSaved":
      "Your draft is saved on this device. It will sync as soon as possible.",
    "communication.event.flash.updated": "Your Flash has been updated on this device.",
    "communication.event.flash.archived": "Your Flash has been archived.",
    "communication.event.flash.deleted": "Your Flash has been removed from this device.",
    "communication.event.radar.title": "Radar",
    "communication.event.radar.saved": "Your watch has been saved.",
    "communication.event.radar.updated": "Your watch has been updated.",
    "communication.event.radar.cancelled": "Your watch has been cancelled.",

    "home.welcome": "Welcome to Vitalis",
    "home.hero.eyebrow": "Real people. Useful connections. Nearby.",
    "home.hero.photoAlt": "Five smiling friends gathered outdoors, huddled close together.",
    "home.welcome.guest": "Hello, and welcome to Vitalis!",
    "home.welcome.named": "Hello, {name}!",
    "home.greeting.veryLate": "Good evening{name}. Take your time.",
    "home.greeting.earlyMorning": "Good morning{name}!",
    "home.greeting.morning": "Good morning{name}! Have a lovely day.",
    "home.greeting.lateMorning": "Good morning{name}! What would you like to do?",
    "home.greeting.midday": "Hello{name}!",
    "home.greeting.afternoon": "Good afternoon{name}!",
    "home.greeting.evening": "Enjoy the rest of your day{name}!",
    "home.greeting.night": "Good evening{name}!",
    "home.greeting.late": "Good evening{name}.",
    "home.demo.title": "A little look at Vitalis",
    "home.demo.desc": "Here are a few examples of what you can discover with Flash.",
    "home.demo.childcare": "A trusted person to look after the children this weekend",
    "home.demo.moving": "A helping hand needed for a move in two hours",
    "home.demo.meeting":
      "Two people to help with the washing-up after Sunday's meeting, around 3 pm in Dakar",
    "home.demo.fallback": "Discover an example of a Flash post.",
    "profile.preview.open": "View this profile",
    "profile.preview.demoDescription":
      "A fictional profile showing the information people may choose to share.",
    "profile.preview.publicDescription": "Information this person has chosen to make public.",
    "profile.preview.about": "A little about them",
    "profile.quickPreview.open": "Open my profile preview",
    "profile.quickPreview.hint":
      "A quick look at your identity. You stay in control of the information you share.",
    "profile.quickPreview.cardHint": "Your personal profile",
    "profile.quickPreview.full": "View full profile",
    "profile.avatarFallback": "Me",
    "home.subtitle":
      "Discover what is around you, share what matters and build useful connections at your own pace.",
    "home.engines.title": "Where would you like to start?",
    "home.engines.desc": "Choose a space. You can move between them whenever you like.",
    "home.engine.flash.title": "Flash",
    "home.engine.exampleLabel": "Example",
    "home.engine.flash.desc":
      "Prepare a need or an offer, save your draft and discover available public Flashes.",
    "home.engine.flash.example": "Offer to prepare a meal for a gathering.",
    "home.engine.scan.title": "Scan",
    "home.engine.scan.desc": "Find active Flash posts in the area you choose.",
    "home.engine.scan.example": "Look for help with a move near you.",
    "home.engine.reel.title": "Live",
    "home.engine.reel.desc":
      "Discover people nearby and choose separately whether you want your presence to be visible.",
    "home.engine.reel.example": "Share your presence at an event to see who else is there.",
    "home.engine.radar.title": "Radar",
    "home.engine.radar.desc":
      "Save a private search intention and find it in your space, even offline.",
    "home.engine.radar.example": "Keep track of a search for weekend childcare.",
    "home.engine.action": "View this space",
    "home.menuHint":
      "Explore additional spaces and other Vitalis features from the 2x2 menu at the bottom of the screen.",
    "home.journey.guest.title": "Start at your own pace",
    "home.journey.guest.body":
      "You can explore Live without an account. An account lets you save Flash drafts and manage your profile.",
    "home.journey.guest.live": "Explore Live",
    "home.journey.guest.signup": "Create my account",
    "home.journey.member.title": "Your Vitalis space",
    "home.journey.member.body":
      "Your account lets you save Flash drafts and manage your profile. Take things at your own pace.",
    "home.journey.member.profile": "View my profile",
    "onboarding.title": "Welcome to Vitalis",
    "onboarding.desc": "A few quick landmarks to discover the essentials, at your own pace.",
    "onboarding.stepLabel": "Discover",
    "onboarding.progress": "Discovery progress",
    "onboarding.skip": "Explore later",
    "onboarding.back": "Back",
    "onboarding.next": "Next",
    "onboarding.enter": "Let's go!",
    "onboarding.intro.title": "Vitalis, useful connections for everyday life",
    "onboarding.intro.body":
      "Vitalis helps you discover what's around you, spot what matters and create useful connections, simply.",
    "onboarding.intro.moreTitle": "Choose your first step",
    "onboarding.intro.moreBody":
      "Start with a need, a search or nearby presence. You choose what you share.",
    "onboarding.discovery.title": "Discover and explore",
    "onboarding.discovery.body":
      "Two engines to share what's happening and find what you're looking for.",
    "onboarding.flash.title": "Flash",
    "onboarding.flash.body":
      "Prepare a need or an offer, save your draft and discover available public Flashes.",
    "onboarding.scan.title": "Scan",
    "onboarding.scan.body":
      "Choose when to search public Flashes in an area. Your precise GPS location is not displayed.",
    "onboarding.connection.title": "Get closer to what matters",
    "onboarding.connection.body":
      "Live lets you discover people nearby. You separately choose whether your presence is visible; Radar lets you save a private search.",
    "onboarding.spaces.title": "More places to explore",
    "onboarding.spaces.body":
      "The 2x2 menu opens Vitalis spaces and extra features. You can explore them whenever you need them.",
    "onboarding.reel.title": "Live",
    "onboarding.reel.body":
      "Allow discovery to see nearby people; activate your presence separately if you want to be visible. You can start as a guest.",
    "onboarding.radar.title": "Radar",
    "onboarding.radar.body":
      "Save a private search and find it in your space. Automatic matching is not available yet.",
    "onboarding.ready.title": "Ready to take your first step?",
    "onboarding.ready.body":
      "Choose a first space and get comfortable. You can explore the others whenever you need them.",
    "onboarding.ready.guest":
      "You can explore Vitalis without an account. Live offers guest access; some actions, such as saving a Flash draft, require an account.",
    "onboarding.ready.member":
      "Your account is recognized. You can manage your profile, save Flash drafts and explore the other spaces at your own pace.",

    "identity.guest": "Guest",
    "identity.member": "Member",
    "identity.identified": "Identified",
    "identity.verified": "Verified",
    "identity.trusted": "Trusted",
    "trust.placeholder": "Reputation coming soon",
    "referral.placeholder": "Invitations coming soon",
    "offline.banner.title": "Offline",
    "offline.banner.desc": "Your actions will sync as soon as the network returns.",
    "offline.banner.pending": "action(s) safely kept on this device.",
    "nav.home": "Home",
    "page.notFound.title": "Page not found",
    "page.notFound.desc": "The page you requested does not exist or has been moved.",
    "page.error.title": "This page could not load",
    "page.error.desc": "Something went wrong. Try again or return home.",
    "page.error.retry": "Try again",
    "nav.primary": "Main navigation",
    "nav.reel": "Live",
    "nav.flash": "Flash",
    "nav.scan": "Scan",
    "nav.radar": "Radar",
    "nav.menu": "2x2",
    "nav.open_menu": "Open menu",
    "menu.title": "Explore",
    "menu.subtitle": "Find Vitalis's complementary spaces here.",
    "menu.profile": "My profile",
    "menu.profile.desc": "Your identity, preferences and guidance mode.",
    "menu.espace": "Space",
    "menu.espace.open": "Open my space",
    "menu.espace.desc": "Manage your profile, information and preferences.",
    "menu.talents": "Talents — Living Knowledge",
    "menu.talents.desc": "What people know how to do, and want to share.",
    "profile.open": "Open my profile",
    "profile.eyebrow": "Your identity",
    "profile.title": "My profile",
    "profile.subtitle": "Choose how Vitalis should recognize and guide you.",
    "profile.identity": "Identity progress",
    "profile.identity.progress": "Identity progress steps",
    "profile.name": "Display name",
    "profile.handle": "Public handle",
    "profile.audience": "You use Vitalis as",
    "profile.audience.individual": "Individual",
    "profile.audience.professional": "Professional",
    "profile.audience.association": "Association",
    "profile.audience.company": "Company",
    "profile.environment": "Main environment",
    "profile.environment.rural": "Rural area",
    "profile.environment.urban": "Urban area",
    "profile.guidance": "Guidance mode",
    "profile.guidance.autonomous": "Autonomous",
    "profile.guidance.guided": "Step-by-step guidance",
    "profile.guidance.audio": "Audio first",
    "profile.locale": "Language",
    "profile.saving": "Saving…",
    "profile.saved": "Your profile is saved.",
    "profile.error": "Unable to save. Check the information and try again.",
    "profile.error.title": "Your profile is not available right now",
    "profile.systemFields":
      "Identity and trust levels are verified by Vitalis and cannot be changed here.",
    "profile.section.identity": "Your identity",
    "profile.section.preferences": "Your preferences",
    "profile.section.protection": "Protected information",
    "profile.signInHint": "Sign in to view and update your profile information.",
    "profile.notProvided": "Not added yet",
    "profile.edit": "Edit",
    "profile.nameRequired": "Your display name cannot be empty.",
    "profile.handle.remove": "Remove public handle",
    "profile.handle.removeTitle": "Remove this handle?",
    "profile.handle.removeConfirm": "Remove your public handle? This will not delete your account.",
    "profile.localeHint": "Choose the language used in Vitalis.",
    "page.flash.title": "Flash",
    "flash.screen.label": "Flash engine",
    "flash.home": "Home",
    "flash.hero.eyebrow": "Share something now",
    "flash.hero.title": "Something you need to share?",
    "flash.hero.description": "Tell people what you need or what you can offer.",
    "flash.hero.action": "Start a Flash",
    "flash.hero.voiceHint": "Write or dictate your message.",
    "flash.hero.dashboardHint":
      "Save your first Flash to unlock your management space and keep track of it.",
    "flash.tabs.label": "Your Flash space",
    "flash.tabs.discover": "Discover",
    "flash.tabs.mine": "My Flash",
    "flash.discover.title": "Discover",
    "flash.discover.description": "Needs and offers shared by the community.",
    "flash.discover.locationHint":
      "To find Flash nearby, Vitalis uses your location to calculate distances. Your precise GPS position is never displayed.",
    "flash.discover.locationAction": "Show Flash near me",
    "flash.discover.refresh": "Refresh Flash",
    "flash.composer.step1": "Step 1 of 2",
    "flash.composer.step2": "Step 2 of 2",
    "flash.composer.title": "What would you like to share?",
    "flash.composer.description":
      "Say it in your own words. Flash will help organize your message.",
    "flash.composer.reviewTitle": "Review your Flash",

    "flash.composer.reviewDescription":
      "Review the suggested details. You can adjust everything before saving your draft.",
    "flash.composer.yourMessage": "Your message",
    "flash.composer.editMessage": "Edit message",
    "flash.composer.kind": "Flash type",
    "flash.composer.category": "Category",
    "flash.composer.when": "When?",
    "flash.composer.scope": "Where should this Flash reach?",
    "flash.composer.scopeHint":
      "Choose a predefined area. Your precise location will not be shown.",
    "flash.location.title": "Your publication area",
    "flash.location.description":
      "Your position is used to calculate the reach. It will never be shown publicly.",
    "flash.location.optionalDraft":
      "You can save the draft without location. Location will be needed before any public publishing.",
    "flash.location.detect": "Detect my location",
    "flash.location.detecting": "Finding your area…",
    "flash.location.refresh": "Refresh my location",
    "flash.location.confirm": "Check or correct the neighbourhood, village or city",
    "flash.location.placeholder": "Enter the recognized place",
    "flash.location.accuracy": "GPS accuracy can vary depending on your device and surroundings.",
    "flash.location.unavailable": "Location is not available on this device.",
    "flash.location.manual":
      "The place could not be recognized automatically. Enter it yourself; do not invent a place name.",
    "flash.location.permission": "Allow location access to continue.",
    "flash.location.timeout": "GPS lookup took too long. Try again in a more open area.",
    "flash.location.error": "We could not retrieve your location. Please try again.",
    "flash.location.privateNotice":
      "Your exact GPS position stays private. Only the place you confirm will be shown.",
    "flash.location.saveDraft": "Save draft",
    "flash.location.publishPaused":
      "Your draft can be saved on this device. Public publishing remains paused until the server authorizes the atomic publish command.",
    "flash.scope.current_area": "My current area (500 m)",
    "flash.scope.expanded_area": "Expanded area (2 km)",
    "flash.scope.half_city": "Large sector (5 km)",
    "flash.scope.whole_city": "Wide distribution (15 km)",
    "flash.composer.urgency": "How urgent is it?",
    "flash.urgency.urgent": "Urgent",
    "flash.urgency.very_urgent": "Very urgent",
    "flash.urgency.today": "Today",
    "flash.urgency.as_soon_as_possible": "As soon as possible",
    "flash.urgency.anytime": "Anytime",
    "flash.composer.pendingScopeUrgency":
      "Area reach and urgency are being prepared. Publishing stays disabled until Vitalis can save and apply these choices correctly.",
    "flash.composer.confirmHint":
      "Your Flash will be saved on this device and synced when a connection is available.",
    "flash.composer.confirmPublish": "Publish my Flash",
    "flash.voice.action": "Dictate",
    "flash.voice.stop": "Stop",
    "flash.voice.unsupported":
      "Voice dictation is not available in this browser. You can type your message instead.",
    "flash.voice.permission": "Allow microphone access to dictate your message.",
    "flash.voice.error": "Voice dictation did not work. Try again or type your message.",
    "flash.voice.listening": "I’m listening…",
    "flash.voice.received": "Your dictated message was added. Review it before continuing.",
    "page.flash.desc": "Share a need or an offer and discover useful posts nearby.",
    "page.flash.eyebrow": "Live",
    "page.flash.section.now": "Right now",
    "page.flash.section.soon": "Coming into view",
    "flash.create": "Record a need",
    "flash.empty": "No active Flash nearby.",
    "flash.feed.loading": "Loading Flash…",
    "flash.feed.remote": "Public Flash refreshed",
    "flash.feed.offline": "Offline mode",
    "flash.feed.error": "Remote feed unavailable. Offline data is shown.",
    "flash.composer.placeholder": "Share your need or offer, simply…",
    "flash.composer.publish": "Broadcast",
    "flash.composer.published": "Flash saved on this device. It will be sent as soon as possible.",
    "flash.composer.draftSaved":
      "Your draft is saved on this device. It will sync as soon as possible.",
    "flash.composer.error": "This Flash could not be saved. Please try again.",
    "flash.composer.signIn": "Sign in to broadcast a Flash.",
    "flash.composer.understood": "A few suggestions to review:",
    "flash.kind.offer": "Offer",
    "flash.kind.need": "Need",
    "flash.slot.now": "Right now",
    "flash.slot.today": "Today",
    "flash.slot.tomorrow": "Tomorrow",
    "flash.slot.this_week": "This week",
    "flash.category.personal": "Personal",
    "flash.category.professional": "Professional",
    "flash.category.commercial": "Commerce",
    "flash.category.home": "Home",
    "flash.category.transport": "Transport",
    "flash.category.food": "Food",
    "flash.category.education": "Education",
    "flash.category.health": "Health",
    "flash.category.events": "Event",
    "flash.category.other": "Other",
    "scan.vision.card.eyebrow": "Explore Scan",
    "scan.vision.card.title": "The vision and workings of Scan",
    "scan.vision.card.desc":
      "A dedicated page to understand the flow, results, location, privacy and Scan's current boundaries in detail.",
    "scan.vision.card.action": "Explore Scan in detail",
    "scan.vision.back": "Back to Scan",
    "scan.vision.page.scope": "This page is exclusively about Scan",
    "scan.vision.page.footerTitle": "Ready to search?",
    "scan.vision.page.footerDesc":
      "Return to Scan to describe your need and launch a one-time search whenever you choose.",
    "scan.vision.backToScan": "Return to Scan",
    "scan.detail.eyebrow": "Complete guide",
    "scan.detail.title": "Understand Scan, from your need to results",
    "scan.detail.subtitle":
      "A clear explanation of the flow, evidence levels, location, privacy and current boundaries.",
    "scan.detail.open": "Read the guide",
    "scan.detail.what.title": "Scan starts with real life, not a catalogue",
    "scan.detail.what.body":
      "Scan starts with a simple idea: before sorting someone into categories, listen to what they are trying to do. Find help today, meet a personal need, fulfil a wish, meet someone, or sell something nearby… people should be able to say it in their own words.\\n\\nThe goal is to surface practical, nearby leads without asking people to master the conventions of a search engine. That is the direction we want for Scan. Today, search covers accessible active public Flash posts and relies on text and structured criteria; it does not yet understand every request or its unspoken nuances.",
    "scan.detail.introNote":
      "This guide separates how Scan works today from its limits and improvements that are not active yet.",
    "scan.detail.sectionLabel": "Guide point",
    "scan.detail.needs.card.label": "Human intentions",
    "scan.detail.needs.card.help.title": "An immediate need",
    "scan.detail.needs.card.help.body":
      "“I could use a hand today” or “I’m looking for this right now”. Scan aims to help surface possibilities that fit the moment. But a post alone does not confirm that someone is still available.",
    "scan.detail.needs.card.goods.title": "A personal need",
    "scan.detail.needs.card.goods.body":
      "A problem to solve, something missing or an everyday difficulty: people should be able to explain it plainly without having to share their whole story to be understood.",
    "scan.detail.needs.card.services.title": "A desire to fulfil",
    "scan.detail.needs.card.services.body":
      "Want to discover a place, try an activity or make an idea happen? Search should leave room for aspirations, not just urgent or practical needs.",
    "scan.detail.needs.card.timing.title": "Find company",
    "scan.detail.needs.card.timing.body":
      "Sometimes, you simply want someone to talk to, go out with or share an activity. Any connection should be respectful, consensual and based on honest intentions.",
    "scan.detail.needs.card.place.title": "Sell quickly nearby",
    "scan.detail.needs.card.place.body":
      "Someone may want to sell a product nearby, and soon. Scan aims to show that offer in a focused area to people who might be interested — without promising a buyer.",
    "scan.detail.needs.card.clarity.title": "Proximity and targeting",
    "scan.detail.needs.card.clarity.body":
      "Neighbourhood, distance, timing and the criteria that matter help search in the right place. The goal is to surface accessible possibilities, not indiscriminately show everything.",
    "scan.detail.needs.card.unusual.title": "Even the most unexpected requests",
    "scan.detail.needs.card.unusual.body":
      "An unusual idea or a request that is hard to categorise still deserves to be expressed. Scan aims to explore possible leads while being honest when no reliable match appears.",
    "scan.detail.needs.card.details.title": "Details that refine the search",
    "scan.detail.needs.card.details.body":
      "If they matter, include timing, quantity, budget, product or service type, location and conditions. Missing details should never be guessed or made up.",
    "scan.detail.needs.title": "Human needs, desires and opportunities",
    "scan.detail.needs.body":
      "People look for all kinds of things: a helping hand, a personal need, something they would love to do, company, or a chance to sell nearby. Scan aims to let everyone describe their situation in their own words, without forcing them into a category that does not fit.\\n\\nLocation matters too: search in a suitable area, at the right time and using the criteria people give. That is Scan’s ambition, not a capability it has fully reached yet. Today, connected search is limited to accessible active public Flash posts and uses text and structured criteria.",
    "scan.detail.needs.takeaway":
      "A request shouldn’t be dismissed just because it doesn’t fit familiar categories. Scan aims to help find nearby, useful leads with respect and transparency — without making empty promises.",
    "scan.detail.interpretation.title": "Understanding and interpreting the request",
    "scan.detail.interpretation.body":
      "Here we look at how Scan reads a request, without repeating the journey described earlier. The original wording stays untouched; Scan picks out a few cues using specific rules and shows them separately, so you can review what it found.",
    "scan.detail.interpretation.card.label": "Reading element",
    "scan.detail.interpretation.card.source.title": "Keep the original request",
    "scan.detail.interpretation.card.source.body":
      "Your own words remain the reference. The cues shown do not replace your request; they offer only a partial reading for you to compare with what you meant.",
    "scan.detail.interpretation.card.extraction.title": "Extract deterministic cues",
    "scan.detail.interpretation.card.extraction.body":
      "Scan applies local rules to recognize some intents and pick out information written in your request. It does not freely understand every way of phrasing something and may miss nuances.",
    "scan.detail.interpretation.card.context.title": "Separate contextual cues",
    "scan.detail.interpretation.card.context.body":
      "Depending on its rules, Scan may spot a time, place, distance, or quantity. Extracting something from your words does not mean it has been checked against an external source.",
    "scan.detail.interpretation.card.uncertainty.title": "Identify what remains uncertain",
    "scan.detail.interpretation.card.uncertainty.body":
      "If information is missing, vague, or not recognized, Scan must not guess. And if it misses a cue, that does not mean the criterion is unimportant to you.",
    "scan.detail.interpretation.card.correction.title": "Allow review and correction",
    "scan.detail.interpretation.card.correction.body":
      "Before searching, you should be able to reread your text, check the cues found, and correct anything that does not reflect what you meant.",
    "scan.detail.interpretation.card.explicit.title": "Keep stated criteria distinct",
    "scan.detail.interpretation.card.explicit.body":
      "A requested service, quantity, or preference must stay true to what you wrote. Scan must not add a value it has made up.",
    "scan.detail.interpretation.card.limits.title": "Never invent missing information",
    "scan.detail.interpretation.card.limits.body":
      "You should be able to correct or add to what Scan picked up. It does not claim to understand everything or infer personal details or criteria you never supplied.",
    "scan.detail.interpretation.guardrail.label": "Important limitation",
    "scan.detail.interpretation.guardrail.body":
      "A cue it spots does not mean Scan caught every nuance. It must not turn a guess into fact or invent a budget, preference, availability, or personal detail.",
    "scan.detail.interpretation.current.label": "What is available today",
    "scan.detail.interpretation.current.body":
      "Today, Scan uses local, deterministic interpretation. The component displays the original text, an intent selected from recognized categories, and detected cues: time context, place, distance, quantity, required criteria, and preferences. This extraction depends on existing rules; it does not guarantee detection of every phrasing or understanding of every nuance.",
    "scan.detail.interpretation.takeaway":
      "Scan shows you a few cues it picked up. You remain the one to check that they reflect what you meant.",
    "scan.detail.sources.principle.label": "The current source",
    "scan.detail.sources.principle.title": "One defined public source, not a search everywhere",
    "scan.detail.sources.card.label": "Source scope",
    "scan.detail.sources.card.origin.title": "Active public Flash posts",
    "scan.detail.sources.card.origin.body":
      "Scan goes through its server API and the shared public Flash discovery service. The request calls the scan_public_flashes database function; the browser does not directly read a general table feed.",
    "scan.detail.sources.card.scope.title": "Accessible and still-valid publications",
    "scan.detail.sources.card.scope.body":
      "The function selects published and active Flash posts that have not been deleted or expired, with a recognized type, category, time slot, and publication scope.",
    "scan.detail.sources.card.fields.title": "Information returned",
    "scan.detail.sources.card.fields.body":
      "Results expose the publication ID, type, category, title, time slot, declared area, rounded distance, and creation and expiry dates. The full publication body is not returned by this projection.",
    "scan.detail.sources.card.location.title": "Coordinates remain protected",
    "scan.detail.sources.card.location.body":
      "The function uses precise coordinates stored in the private location table to calculate distance. They are not returned to the client; only a rounded distance reference is provided.",
    "scan.detail.sources.card.filters.title": "A bounded geographic search",
    "scan.detail.sources.card.filters.body":
      "Text is matched against the publication title and body, category can be filtered, and distance must satisfy both the requested radius and the scope selected by the author. Results are ordered by distance, then creation date.",
    "scan.detail.sources.card.excluded.title": "What Scan does not consult",
    "scan.detail.sources.card.excluded.body":
      "This source does not provide access to private messages, drafts, full profiles, or unconnected external content. The historical general public feed is not the entry point used by this search.",
    "scan.detail.sources.current.label": "Available today",
    "scan.detail.sources.current.body":
      "The code connects the Scan API to the shared server service, which calls the scan_public_flashes RPC. The contract limits the requested radius to 1–50 km and the result count to at most 50. Public author previews are not part of the current SQL projection. However, the presence of these migrations in the repository does not by itself prove that they are deployed in every environment.",
    "scan.detail.sources.vision.label": "Target vision",
    "scan.detail.sources.vision.body":
      "New sources can enrich Scan only when they are genuinely integrated, authorized, and able to provide usable data. Each source must be identifiable, its limitations explicit, and its information distinguished from results coming from public Flash posts.",
    "scan.detail.sources.title": "The sources actually consulted",
    "scan.detail.sources.body":
      "Today, Scan relies on one defined source: accessible active public Flash posts through the server-side discovery service. The search calls a dedicated function that applies text, category, and geographic criteria before returning a limited public projection.\n\nThis section distinguishes returned data, information used only for calculation, and sources that are not consulted.",
    "scan.detail.sources.takeaway":
      "Today, Scan queries active public Flash posts through a dedicated RPC; precise coordinates remain internal and unconnected external sources are not consulted.",
    "scan.detail.qualification.principle.label": "The selection rule",
    "scan.detail.qualification.principle.title":
      "An eligible result is not automatically a relevant answer",
    "scan.detail.qualification.card.label": "Qualification step",
    "scan.detail.qualification.card.eligibility.title": "Exclude ineligible publications",
    "scan.detail.qualification.card.eligibility.body":
      "The search keeps published and active Flash posts that are not deleted or expired and have a recognized type, category, time slot, and publication scope. A post that fails these conditions does not become a candidate.",
    "scan.detail.qualification.card.criteria.title": "Check the supplied criteria",
    "scan.detail.qualification.card.criteria.body":
      "The entered text is searched as a substring in the title or body. If a category is specified, it must exactly match the Flash category. These filters alone do not understand every nuance of a person's intent.",
    "scan.detail.qualification.card.distance.title": "Apply both geographic limits",
    "scan.detail.qualification.card.distance.body":
      "The actual distance must fit both the radius requested by the person and the publication scope chosen by the author. The stricter limit applies before the displayed distance is rounded.",
    "scan.detail.qualification.card.ordering.title": "Sort by measurable criteria",
    "scan.detail.qualification.card.ordering.body":
      "Candidates are ordered by increasing distance, then by descending creation date. An identifier provides a final stable tie-breaker. The response is capped at 50 results.",
    "scan.detail.qualification.card.relevance.title": "Do not confuse a match with relevance",
    "scan.detail.qualification.card.relevance.body":
      "A Flash post can pass the text and geographic filters without fully meeting the person's need. Proximity and shared words do not prove actual availability or complete suitability.",
    "scan.detail.qualification.card.limits.title": "Make qualification limits visible",
    "scan.detail.qualification.card.limits.body":
      "When the available information cannot confirm a criterion, Scan should not turn missing evidence into certainty or invent a match. The person must be able to review the result and decide whether it fits.",
    "scan.detail.qualification.current.label": "Available today",
    "scan.detail.qualification.current.body":
      "The RPC filters eligible public Flash posts and may initially order candidates by distance then creation date, with a server limit of 50 rows. The Scan hook then applies qualification and reorders results by level, followed by a score combining proximity, freshness, and remaining time. The screen displays at most 20 results. The initial filters therefore do not, by themselves, define the final displayed order.",
    "scan.detail.qualification.vision.label": "Target vision",
    "scan.detail.qualification.vision.body":
      "Qualification could more finely combine intent, explicit criteria, context, and publication freshness. Each suggestion should explain why it appears, which criteria are met, and what remains uncertain, without presenting a hypothesis as fact.",
    "scan.detail.qualification.title": "Result selection and qualification",
    "scan.detail.qualification.body":
      "After identifying the sources it consults, Scan must apply explicit rules to determine which publications can be shown. This step separates technical eligibility from a genuine answer to the need: a result may pass the filters without being fully relevant.",
    "scan.detail.qualification.takeaway":
      "The server search filters candidates; Scan then qualifies and reorders them by level and an explainable score combining proximity, freshness, and remaining time.",
    "scan.detail.alternatives.title":
      "Suggestions and alternatives: broaden without distorting the request",
    "scan.detail.alternatives.body":
      "When no exact match is established, Scan should help people consider other leads without presenting them as equivalent answers. Close matches, alternatives, and unverified results have different statuses: each must be shown separately, with the known reason and evidence limitations. Broadening the search remains the person's decision, never a silent change to the request.",
    "scan.detail.alternatives.principle.label": "Broaden transparently",
    "scan.detail.alternatives.principle.title":
      "Offer another lead without claiming it exactly meets the need",
    "scan.detail.alternatives.card.label": "Different kinds of leads",
    "scan.detail.alternatives.card.exact.title": "Put exact matches first",
    "scan.detail.alternatives.card.exact.body":
      "An exact match requires the primary need and every required criterion to be confirmed by reliable source data. A similar title or category is not enough.",
    "scan.detail.alternatives.card.close.title": "Keep close matches separate",
    "scan.detail.alternatives.card.close.body":
      "A close lead addresses the primary need but has an established difference. That difference must be clearly named, not hidden in the ranking.",
    "scan.detail.alternatives.card.alternative.title": "Keep alternatives in their own group",
    "scan.detail.alternatives.card.alternative.body":
      "An alternative does not sufficiently meet the original request, but may be useful as another path. It should remain secondary and explain how it differs.",
    "scan.detail.alternatives.card.unverified.title":
      "Do not turn unknown into confirmed suggestion",
    "scan.detail.alternatives.card.unverified.body":
      "If the data cannot establish whether a result meets the need, it must remain unverified. Missing evidence is neither an exact match nor proof of an alternative.",
    "scan.detail.alternatives.card.explain.title": "Explain why the lead appears",
    "scan.detail.alternatives.card.explain.body":
      "Every explanation must rely on fields actually returned: a satisfied criterion, an established difference, missing information, and the source. Do not invent a reason.",
    "scan.detail.alternatives.card.refine.title": "Let the person choose whether to broaden",
    "scan.detail.alternatives.card.refine.body":
      "Rephrasing the request or changing the radius starts a new search. Scan must not relax a strict criterion, expand the area, or start a watch without explicit agreement.",
    "scan.detail.alternatives.current.label": "Available capabilities today",
    "scan.detail.alternatives.current.body":
      "The Scan interface can display exact, close, alternative, and unverified groups separately, and hides empty groups. However, the public Flash source does not provide semantic evidence for the primary need: `needMatch` remains unknown. This source alone therefore cannot establish an exact match or an alternative; some explicitly contradicted required criteria can lead to the close level, otherwise the result remains unverified. The screen does not invent suggestions; the person must rephrase or adjust the radius and search again.",
    "scan.detail.alternatives.vision.label": "Target vision",
    "scan.detail.alternatives.vision.body":
      "The product target is a hybrid presentation: exact matches first, close matches visible in a separate group, and less-close alternatives separated and secondary. If no exact match exists, Scan says so clearly, explains each difference, and offers only leads grounded in real sources. Any relaxation of criteria or scope requires the person's agreement.",
    "scan.detail.alternatives.takeaway":
      "A suggestion opens another path; it does not replace the original request or become a match without evidence.",
    "scan.detail.roadmap.title": "Scan V1 and the vision for a complete opportunity engine",
    "scan.detail.roadmap.body":
      "This roadmap separates the V1 operational scope from the ambition for the complete engine. V1 should provide a simple, reliable, understandable way to search nearby public Flash posts, review the request and examine returned leads. The complete engine should go further: understand varied intentions, combine multiple authorized sources, detect opportunities and help people take an action they choose.",
    "scan.detail.roadmap.intro.label": "Two horizons, two levels of capability",
    "scan.detail.roadmap.intro.title":
      "A useful search V1, followed by a much broader discovery engine",
    "scan.detail.roadmap.v1.label": "V1 scope",
    "scan.detail.roadmap.v1.title": "Scan journey features and user actions",
    "scan.detail.roadmap.v1.status": "Features verified in the current code",
    "scan.detail.roadmap.v1.card.label": "V1 feature",
    "scan.detail.roadmap.v1.card.text.title": "Describe a need in writing",
    "scan.detail.roadmap.v1.card.text.body":
      "Enter a free-form request in a field limited to 160 characters, review it and edit it. The request is kept as written for the search; the current journey does not ask the user to choose a category.",
    "scan.detail.roadmap.v1.card.voice.title": "Dictate the request",
    "scan.detail.roadmap.v1.card.voice.body":
      "Use browser speech recognition where supported, stop listening and append the transcript to the entered text. If the browser does not support it or microphone access is denied, written input remains available.",
    "scan.detail.roadmap.v1.card.flow.title": "Follow a guided four-step journey",
    "scan.detail.roadmap.v1.card.flow.body":
      "Describe the need, review detected cues, set the radius, then review the summary and launch the search yourself. You can go back and edit the request or settings before launching.",
    "scan.detail.roadmap.v1.card.interpretation.title": "Review a deterministic interpretation",
    "scan.detail.roadmap.v1.card.interpretation.body":
      "See the original text, an intent recognized from a limited set of categories, and selected time, location, distance, quantity, required-criteria or preference cues extracted by rules. This is neither an AI conversation nor exhaustive understanding.",
    "scan.detail.roadmap.v1.card.location.title": "Grant location access and choose a radius",
    "scan.detail.roadmap.v1.card.location.body":
      "Request browser geolocation when the search is launched and choose one of the two currently offered radii: 1 km or 2 km. If location is denied, unavailable or unsupported, Scan displays an error state; manual place entry is not yet offered in this journey.",
    "scan.detail.roadmap.v1.card.search.title": "Run a one-time search of public Flash posts",
    "scan.detail.roadmap.v1.card.search.body":
      "Send the text, coordinates, radius and search parameters to the server. The connected search does not require an account and queries accessible active public Flash posts; the current journey uses no category filter and requests up to 20 results.",
    "scan.detail.roadmap.v1.card.results.title": "Review the returned information",
    "scan.detail.roadmap.v1.card.results.body":
      "See the title, distance, offer/need type, category, time slot and declared area. A public profile preview may appear when supplied by the source. The journey does not yet provide a full detail page or a universal contact or booking button.",
    "scan.detail.roadmap.v1.card.ranking.title": "Read qualification groups and ranking",
    "scan.detail.roadmap.v1.card.ranking.body":
      "Results are separated into exact, close, alternative and unverified groups, then ordered within each group by a deterministic score combining proximity (50%), freshness since creation (30%) and time remaining before expiry (20%). This score is not semantic need matching: the current public Flash projection does not prove that the primary need is fulfilled.",
    "scan.detail.roadmap.v1.card.actions.title": "Adjust the search and recover from problems",
    "scan.detail.roadmap.v1.card.actions.body":
      "Before launch, go back to edit the text or radius. After an empty result, rephrase or adjust the radius; after a location or search error, retry. A browser without geolocation support is identified. Scan does not yet have a dedicated offline state.",
    "scan.detail.roadmap.v1.card.refresh.title": "Refresh results while Scan is open",
    "scan.detail.roadmap.v1.card.refresh.body":
      "The screen subscribes to changes in the public Flash table. When a change is received, the last search can run again without adding a history entry. This is not persistent monitoring after the screen is closed.",
    "scan.detail.roadmap.v1.card.history.title": "Review and clear a minimal local history",
    "scan.detail.roadmap.v1.card.history.body":
      "Display up to ten entries containing only the date and result count, then clear the history stored on the device. Search text, coordinates and result details are not retained in these entries.",
    "scan.detail.roadmap.v1.boundary.label": "Not yet part of the current V1 journey",
    "scan.detail.roadmap.v1.boundary.body":
      "No manual address or map pin, no radius above 2 km in the interface, no advanced user filters (budget, quantity, category, availability or preferences), no multi-source search, no complete pagination in the screen, no persistent alerts or monitoring after closing the page. Scan does not contact an author, make a booking, purchase or publish a Flash on the user's behalf.",
    "scan.detail.roadmap.future.label": "Complete-engine vision",
    "scan.detail.roadmap.future.title": "Future capabilities to discover new opportunities",
    "scan.detail.roadmap.future.intro":
      "The goal is to move from searching a defined feed to an opportunity engine that connects needs, offers, people, services and useful situations through genuinely connected and authorized sources.",
    "scan.detail.roadmap.future.card.label": "Target capability",
    "scan.detail.roadmap.future.card.understanding.title":
      "Understand intentions in natural language",
    "scan.detail.roadmap.future.card.understanding.body":
      "Interpret varied, implicit or unusual phrasing, recognize the real goal behind the words and account for context without forcing the request into a rigid category.",
    "scan.detail.roadmap.future.card.dialogue.title": "Clarify through short, useful dialogue",
    "scan.detail.roadmap.future.card.dialogue.body":
      "Ask only the questions needed when an essential point is missing or ambiguous, suggest a reformulation and let the person confirm or correct what the engine understood.",
    "scan.detail.roadmap.future.card.criteria.title":
      "Structure criteria without losing the original request",
    "scan.detail.roadmap.future.card.criteria.body":
      "Separate must-haves from preferences, then use budget, quantity, type, quality, timing, duration, conditions and constraints as relevant. Never turn a preference into a requirement without confirmation.",
    "scan.detail.roadmap.future.card.geography.title": "Adapt discovery to real-world geography",
    "scan.detail.roadmap.future.card.geography.body":
      "Support manual places, multiple areas, flexible radii and travel-time or accessibility cues when data allows. Explain the effect of widening a search and respect location permissions.",
    "scan.detail.roadmap.future.card.sources.title": "Combine multiple sources and Vitalis engines",
    "scan.detail.roadmap.future.card.sources.body":
      "Bring together, with explicit access rights, Flash posts, service offers and requests, commercial opportunities, activities and events, mutual-help needs, professional opportunities and other genuinely connected Vitalis or partner sources.",
    "scan.detail.roadmap.future.card.matching.title": "Match needs, offers and context",
    "scan.detail.roadmap.future.card.matching.body":
      "Compare the meaning of a request with source information, connect different phrasings that describe the same opportunity, deduplicate leads and detect relationships between a request, an offer and its conditions.",
    "scan.detail.roadmap.future.card.evidence.title": "Assess reliability and explain every lead",
    "scan.detail.roadmap.future.card.evidence.body":
      "Show the source, freshness, confirmed criteria, missing information, genuinely verified availability and confidence level. Clearly separate facts, estimates, assumptions and information still to confirm.",
    "scan.detail.roadmap.future.card.opportunities.title": "Detect new and emerging opportunities",
    "scan.detail.roadmap.future.card.opportunities.body":
      "Surface possibilities beyond an exact listing: unmet local needs, complementary offers, time-limited opportunities, useful connections and relevant alternatives, without inventing availability.",
    "scan.detail.roadmap.future.card.alerts.title": "Create opt-in monitoring and alerts",
    "scan.detail.roadmap.future.card.alerts.body":
      "Let people save a search or need, monitor new matches and receive alerts based on chosen frequency, area and criteria. Monitoring must be explicitly enabled, configurable and easy to turn off.",
    "scan.detail.roadmap.future.card.actions.title": "Support the next action, with confirmation",
    "scan.detail.roadmap.future.card.actions.body":
      "Depending on the source and available integrations, offer to open a detail page, ask a question, contact someone, request a quote, book, buy or publish an offer. Any consequential action must be visible and confirmed by the user.",
    "scan.detail.roadmap.future.card.personalization.title":
      "Personalize without narrowing discovery",
    "scan.detail.roadmap.future.card.personalization.body":
      "Use explicitly authorized preferences and feedback, accessibility needs and useful habits, with transparent settings. Personalization must remain editable and must not silently reduce the available possibilities.",
    "scan.detail.roadmap.future.card.orchestration.title":
      "Orchestrate Vitalis engines and journeys",
    "scan.detail.roadmap.future.card.orchestration.body":
      "Make Scan an entry point that can route people to the most suitable Vitalis engine, pass along necessary context with consent and continue the journey without losing the original request.",
    "scan.detail.roadmap.guardrail.label": "Delivery principle",
    "scan.detail.roadmap.guardrail.body":
      "This describes the direction of the complete engine, not features already available or a delivery commitment. Every source, automation and action must be integrated, authorized, verifiable and presented with its limitations. V1 must remain useful without implying that future capabilities are already active. The engines remain separate: Scan consults public Flash posts but does not publish on Flash’s behalf, activate Live, make a profile visible or create a Radar watch. Granting location access in Scan is not consent to visibility in another space.",
    "scan.detail.roadmap.takeaway":
      "V1 should make local discovery of public Flash posts simple and transparent. The complete Scan engine will go further: understand, combine, qualify and reveal opportunities, then help people act without deciding on their behalf.",
    "scan.detail.examples.title": "Concrete request examples",
    "scan.detail.examples.principle.label": "Human situations",
    "scan.detail.examples.principle.title": "20 everyday needs, expressed in ordinary language",
    "scan.detail.examples.body":
      "These examples come from everyday situations: a family, home, office, building site, shop or ceremony. They are not catalogue listings or product searches. They are people describing, in their own words, the help, service, presence or exchange they need. These situations can arise in every region and city across the country.",
    "scan.detail.examples.card.childcare.title": "Childcare",
    "scan.detail.examples.card.childcare.quote":
      "“I’m looking for a reliable person to look after my two children at home while I’m at work.”",
    "scan.detail.examples.card.eldercare.title": "Support for an older person",
    "scan.detail.examples.card.eldercare.quote":
      "“I need someone to keep my mother company, help her get around and accompany her during the day.”",
    "scan.detail.examples.card.surrogacy.title": "Surrogacy arrangement",
    "scan.detail.examples.card.surrogacy.quote":
      "“We would like to speak with someone interested in a surrogacy arrangement, with appropriate legal, medical and professional support.”",
    "scan.detail.examples.card.cooking.title": "Cooking help for a gathering",
    "scan.detail.examples.card.cooking.quote":
      "“We’re hosting a family gathering on Saturday and need two people to help prepare the food.”",
    "scan.detail.examples.card.cleanup.title": "Cleaning after a ceremony",
    "scan.detail.examples.card.cleanup.quote":
      "“After our ceremony on Sunday, we’ll need three people to clean the hall and put everything back in order.”",
    "scan.detail.examples.card.household.title": "Occasional household help",
    "scan.detail.examples.card.household.quote":
      "“I’m looking for someone to clean, do laundry and iron at my home twice this week.”",
    "scan.detail.examples.card.office.title": "Temporary office assistance",
    "scan.detail.examples.card.office.quote":
      "“We need someone to sort documents and help organize our small office for two days.”",
    "scan.detail.examples.card.construction.title": "Extra help on a building site",
    "scan.detail.examples.card.construction.quote":
      "“I need two or three people to help on a building site for one week.”",
    "scan.detail.examples.card.errands.title": "Shopping and small errands",
    "scan.detail.examples.card.errands.quote":
      "“I’m looking for someone nearby to run a few errands and help carry groceries.”",
    "scan.detail.examples.card.repair.title": "Small home repair",
    "scan.detail.examples.card.repair.quote":
      "“My tap is leaking and I’m looking for someone who can come and fix it today.”",
    "scan.detail.examples.card.sewing.title": "Short-term sewing work",
    "scan.detail.examples.card.sewing.quote":
      "“I have several outfits to finish before Friday and need a seamstress for a one-off job.”",
    "scan.detail.examples.card.serving.title": "Serving at a reception",
    "scan.detail.examples.card.serving.quote":
      "“We’re hosting a family reception and need four people to serve guests during the evening.”",
    "scan.detail.examples.card.garden.title": "Yard or garden maintenance",
    "scan.detail.examples.card.garden.quote":
      "“I need two people to clear the yard, cut the grass and tidy up around the house.”",
    "scan.detail.examples.card.moving.title": "Moving assistance",
    "scan.detail.examples.card.moving.quote":
      "“I’m moving on Saturday and need three people to carry furniture and boxes.”",
    "scan.detail.examples.card.tutoring.title": "Help with schoolwork",
    "scan.detail.examples.card.tutoring.quote":
      "“I’m looking for someone to help my son with homework after school, three evenings a week.”",
    "scan.detail.examples.card.shop.title": "Extra help in a small shop",
    "scan.detail.examples.card.shop.quote":
      "“I need someone to welcome customers and organize stock for three days.”",
    "scan.detail.examples.card.event.title": "Setting up before an event",
    "scan.detail.examples.card.event.quote":
      "“We’re preparing a neighbourhood gathering and need a few people to set up chairs, tables and tents the day before.”",
    "scan.detail.examples.card.family-meals.title": "Cooking for a family at home",
    "scan.detail.examples.card.family-meals.quote":
      "“We’re hosting family for several days and need someone who can come and cook at our home.”",
    "scan.detail.examples.card.accompaniment.title": "Help getting to appointments",
    "scan.detail.examples.card.accompaniment.quote":
      "“I need someone to accompany me to several appointments this week and help me get around.”",
    "scan.detail.examples.card.neighbour-help.title": "A hand from people nearby",
    "scan.detail.examples.card.neighbour-help.quote":
      "“I need to move a few heavy things at home. Would two people nearby be available to help me tomorrow?”",
    "scan.detail.examples.current.label": "What Scan V1 can do today",
    "scan.detail.examples.current.body":
      "In V1, Scan can search accessible active public Flash posts. Text may help extract simple cues, but the current interpreter does not necessarily understand these complex requests. A result does not prove a person’s skills, consent or availability. Many of these situations therefore cannot be recognized or resolved automatically today.",
    "scan.detail.examples.future.label": "What the complete engine should enable",
    "scan.detail.examples.future.body":
      "The complete engine should understand the human context, ask useful follow-up questions (location, dates, hours, duration, number of people, payment or exchange, skills and conditions), then connect the request with real, authorized offers. It should distinguish paid services, mutual help and exchanges, verify available information, and let people freely accept or decline. For sensitive situations, including childcare, support for vulnerable people or surrogacy, consent, safety, legal requirements and appropriate professional support are essential.",
    "scan.detail.examples.takeaway":
      "Behind every request is a real-life situation. Scan should understand the person before looking for a category.",
    "scan.vision.cta.title": "A question, a need or an idea to explore?",
    "scan.vision.cta.description":
      "Talk to Vitalis about your situation in your own words. Explain what you are looking for and discover how Vitalis may help. The assistant will open in the conversation space.",
    "scan.vision.cta.button": "1. Talk to Vitalis?",
    "scan.detail.engines.title": "Interactions with the other Vitalis engines",
    "scan.detail.engines.body":
      "Scan consults public Flash posts: Flash is the publication source, but Scan does not create, edit, or distribute those posts. A Scan search does not activate Live, make your profile visible, or send a presence signal. It does not create a Radar watch or ongoing alerts either.\n\nPermissions and actions remain separate across engines. Using location in Scan is not consent to visibility in another space. This page remains exclusively about Scan.",
    "scan.detail.engines.takeaway":
      "Scan consults public Flash posts; it does not replace another engine or trigger its actions.",
    "scan.detail.subcard.context": "The context",
    "scan.detail.subcard.detail": "What to understand",
    "scan.detail.subcard.keepInMind": "Keep in mind",
    "scan.detail.backToIndex": "Back to the contents",
    "scan.detail.index.title": "Your guide at a glance",
    "scan.detail.index.count": "14 sections",
    "scan.detail.takeaway.label": "Key point",
    "scan.detail.what.eyebrow": "01 · The Scan mindset",
    "scan.detail.what.card.label": "The principle",
    "scan.detail.what.card.conversation.title": "Speak as you do in real life",
    "scan.detail.what.card.conversation.body":
      "“I could really use this today”, “I’m looking for someone to go with me”, “I’d love to find…”: people should be able to explain what is happening or what they want in plain language, without jargon.",
    "scan.detail.what.card.intent.title": "Intent before category",
    "scan.detail.what.card.intent.body":
      "Sometimes we need a solution to a problem; sometimes we have a wish, something to offer, or simply want company. Scan should start from that intention instead of asking people to choose a box that does not fit.",
    "scan.detail.what.card.signal.title": "Relevant possibilities nearby",
    "scan.detail.what.card.signal.body":
      "Place, preferred distance and the criteria that matter help bring genuinely accessible leads into view. The point is not to show everything, but to help people notice what is worth exploring.",
    "scan.detail.what.card.catalog.title": "Discovery, not an avalanche",
    "scan.detail.what.card.catalog.body":
      "A good search is not measured by how many results it returns. Scan aims to surface useful possibilities, including unexpected ones, and clearly explain why they appear.",
    "scan.detail.what.card.guarantee.title": "A lead is not a guarantee",
    "scan.detail.what.card.guarantee.body":
      "Seeing a post does not mean the person is still available, the item is still for sale, or the offer exactly meets the need. Scan should say what it knows—and what still needs checking.",
    "scan.detail.what.card.trust.title": "Freedom to express, with transparency",
    "scan.detail.what.card.trust.body":
      "A personal or unusual request deserves respect, not judgement. Search must also protect privacy, respect consent, and be honest about what it can actually establish.",
    "scan.detail.what.takeaway":
      "Every search comes from a person and a real situation. Scan aims to help them discover useful nearby leads without inventing answers or promising what has not been verified.",
    "scan.detail.flow.eyebrow": "02 · From request to search",
    "scan.detail.flow.takeaway":
      "You don’t need the right category or search know-how: say what’s on your mind, explore possible leads, and decide what to do next.",
    "scan.detail.flow.principle.label": "The Scan principle",
    "scan.detail.flow.principle.title": "You don’t need the perfect words to get started.",
    "scan.detail.flow.principle.body":
      "Simply say what you’re looking for, in your own words. Scan aims to help you explore possibilities without forcing you into a preset category.",
    "scan.detail.flow.current.label": "What exists today",
    "scan.detail.flow.current.body":
      "Today, search covers accessible active public Flash posts, using text and criteria such as location and radius. Scan doesn’t yet understand every phrasing or automatically offer all the alternatives envisioned here. A result also doesn’t guarantee that an offer is still available.",
    "scan.detail.flow.card.express.title": "Express your intention freely",
    "scan.detail.flow.card.express.body":
      "A helping hand, a wish, a personal request or something to sell: people should be able to say it plainly, without picking a category first or learning search-engine habits.",
    "scan.detail.flow.card.intent.title": "Understand the intention behind the words",
    "scan.detail.flow.card.intent.body":
      "Over time, Scan aims to understand what someone really wants, what they’re offering and which criteria matter — not just spot a few matching words.",
    "scan.detail.flow.card.clarify.title": "Clarify without making it complicated",
    "scan.detail.flow.card.clarify.body":
      "If a detail could change the results — quantity, timing or an important constraint — Scan may ask for clarification. A few useful questions, not a lengthy form.",
    "scan.detail.flow.card.target.title": "Target the right nearby area",
    "scan.detail.flow.card.target.body":
      "Your location, radius and criteria help search the area you care about. Scan shouldn’t quietly widen the search or make a distant lead look local.",
    "scan.detail.flow.card.explore.title": "Explore accessible possibilities",
    "scan.detail.flow.card.explore.body":
      "Current search checks accessible active public Flash posts. The longer-term vision is to separate direct matches from related leads, without making up posts or availability.",
    "scan.detail.flow.card.explain.title": "Explain leads and alternatives",
    "scan.detail.flow.card.explain.body":
      "Each lead should show what fits, what differs and what needs checking. If nothing is quite right, Scan could help rephrase the request or show a clearly labelled alternative.",
    "scan.detail.flow.card.choose.title": "Keep the freedom to decide",
    "scan.detail.flow.card.choose.body":
      "Scan helps you explore; it doesn’t contact anyone or complete a sale for you. You choose what to open and what to do next.",

    "scan.detail.read.eyebrow": "08 · Proximity and relevance",
    "scan.detail.read.takeaway":
      "Proximity is one ranking factor, not proof of relevance. Today, Scan ranks by qualification level first, then combines distance, post freshness, and remaining time; it does not prove semantic fit with the need.",
    "scan.detail.area.eyebrow": "05 · Location and search radius",
    "scan.detail.area.takeaway":
      "Location should help people find accessible possibilities without imposing unwanted proximity, hiding location limitations, or creating a false impression of precision.",
    "scan.detail.privacy.eyebrow": "05 · Your choices and data",
    "scan.detail.privacy.takeaway":
      "The search starts at your initiative. Your location is used to calculate proximity and is not shown to others in the results.",
    "scan.detail.limits.eyebrow": "06 · Read with care",
    "scan.detail.limits.takeaway":
      "A result can be a useful lead, not confirmed availability or a guarantee of response.",
    "scan.detail.flow.step1.title": "Describe what you need",
    "scan.detail.flow.step1.body":
      "Enter a few words explaining what you are looking for. Voice input may also be available on your device.",
    "scan.detail.flow.step2.title": "Review the interpreted request",
    "scan.detail.flow.step2.body":
      "Take a moment to check the interpreted details. Correct them if needed before continuing.",
    "scan.detail.flow.step3.title": "Set the search area",
    "scan.detail.flow.step3.body":
      "Choose the available radius to keep the search within the area that matters to you.",
    "scan.detail.flow.step4.title": "Confirm and launch",
    "scan.detail.flow.step4.body":
      "Review the summary, then deliberately start the search yourself. It does not run continuously in the background.",
    "scan.detail.flow.step5.title": "Review the results",
    "scan.detail.flow.step5.body":
      "Explore the groups and visible details. Distinguish information supported by available evidence from what still needs checking.",
    "scan.detail.flow.step6.title": "Refine if needed",
    "scan.detail.flow.step6.body":
      "If the list does not meet your need, rephrase the request or change the radius, then launch a new search.",
    "scan.detail.flow.title": "From intention to discovery",
    "scan.detail.flow.body":
      "Scan guides the journey from a freely expressed intention to concrete possibilities worth exploring. The person remains in control of the search and every decision.",
    "scan.detail.read.title": "Proximity and relevance are different signals",
    "scan.detail.read.body":
      "Proximity describes where a post is in relation to the search point. Relevance describes how well it actually fits the stated need. A nearby result may be of little use; a slightly farther option may better meet the important criteria. These dimensions should be read separately, rather than letting distance alone determine a result’s value.",
    "scan.detail.read.principle.label": "Two concepts to keep separate",
    "scan.detail.read.principle.title": "The closest result is not necessarily the best one",
    "scan.detail.read.card.label": "How to read a result",
    "scan.detail.read.card.proximity.title": "Distance measures geographic access",
    "scan.detail.read.card.proximity.body":
      "Distance helps show whether an option falls within the selected area. By itself, it says nothing about quality, availability, or how well the offer fits.",
    "scan.detail.read.card.fit.title": "Fit depends on the need",
    "scan.detail.read.card.fit.body":
      "Relevance should be judged against what the person is actually looking for: the type of response, intended use, conditions, and context. Geographic proximity alone is not enough.",
    "scan.detail.read.card.constraints.title": "Separate must-haves from preferences",
    "scan.detail.read.card.constraints.body":
      "A required criterion should be treated as a condition to meet. A preference can guide a choice without automatically excluding other options. Scan must not invent this distinction when it has not been established.",
    "scan.detail.read.card.freshness.title": "Consider timing without assuming availability",
    "scan.detail.read.card.freshness.body":
      "A recent post or a suitable time slot may be more useful in some situations. Its date does not confirm that the offer is still available or that its author can respond.",
    "scan.detail.read.card.tradeoffs.title": "Explain trade-offs instead of hiding them in a score",
    "scan.detail.read.card.tradeoffs.body":
      "Criteria can point in different directions: distance, timing, type of offer, or conditions. The target experience should make these trade-offs understandable instead of presenting a ranking as objective truth.",
    "scan.detail.read.card.evidence.title": "Show what is known and what is missing",
    "scan.detail.read.card.evidence.body":
      "Each result should explain which criteria it appears to meet and what still needs checking. A hypothesis, shared keyword, or short distance is not proof of a match.",
    "scan.detail.read.current.label": "Available capabilities today",
    "scan.detail.read.current.body":
      "Today, after the initial server-side search, Scan qualifies candidates into four levels (exact, close, alternative, unverified), then orders them by level. Within each level, a deterministic score combines three factors: proximity (50%), freshness calculated from creation time (30%), and time remaining before expiry (20%). This score does not measure semantic understanding of the need or confirm availability. The current public Flash source provides unknown evidence for the primary need, so an exact match or an alternative cannot be inferred from a title alone.",
    "scan.detail.read.vision.label": "Target vision",
    "scan.detail.read.vision.body":
      "Over time, Scan should distinguish must-have criteria from preferences, assess fit using information that is genuinely available, and explain trade-offs between proximity, timing, and the expected response. People should be able to understand why an option appears, what makes it useful, and what remains uncertain. No score should conceal missing evidence.",
    "scan.detail.area.principle.label": "The principle",
    "scan.detail.area.principle.title": "Proximity should serve the need, not restrict it",
    "scan.detail.area.card.label": "Geographic reference",
    "scan.detail.area.card.reference.title": "Location as a reference point",
    "scan.detail.area.card.reference.body":
      "Search can use the device location when permission is granted and it is available, or a place entered manually. The starting point should remain understandable and editable.",
    "scan.detail.area.card.radius.title": "Choosing the radius",
    "scan.detail.area.card.radius.body":
      "The radius defines the geographic reach around the reference point. It should be selectable or adjustable according to the range that is genuinely useful for the request.",
    "scan.detail.area.card.adaptation.title": "Proximity suited to the request",
    "scan.detail.area.card.adaptation.body":
      "An urgent repair may call for a very nearby area, while a search for a product, service, or opportunity may justify a wider range. The area should follow the need.",
    "scan.detail.area.card.distance.title": "Understanding distances",
    "scan.detail.area.card.distance.body":
      "A displayed distance is a practical reference. It does not guarantee actual travel time, accessibility of the place, or availability of what is offered.",
    "scan.detail.area.card.adjustment.title": "Adjusting the area easily",
    "scan.detail.area.card.adjustment.body":
      "People should be able to narrow or widen the radius, change the reference place, and run the search again without rewriting their entire request.",
    "scan.detail.area.card.limits.title": "Respecting location limitations",
    "scan.detail.area.card.limits.body":
      "If location is denied, unavailable, or imprecise, Scan should explain this clearly. Where the flow allows it, a manually entered place should remain an alternative.",
    "scan.detail.area.card.relevance.title": "Do not confuse proximity with relevance",
    "scan.detail.area.card.relevance.body":
      "A nearby result is not necessarily the most suitable one. Distance is one criterion among others and should not be presented as proof of quality or a match.",
    "scan.detail.area.current.label": "Available today",
    "scan.detail.area.current.body":
      "The Scan engine has structured place and distance criteria that it can use to scope a search. This does not mean every flow already has an available, authorized, and precise GPS position, or that every displayed distance reflects a real journey.",
    "scan.detail.area.vision.label": "Target vision",
    "scan.detail.area.vision.body":
      "The vision calls for more flexible management of the reference point and radius, finer adaptation of the geographic area to different needs, and clear explanations of what widening or narrowing the area changes.",
    "scan.detail.area.title": "Location and search radius",
    "scan.detail.area.body":
      "The chosen radius bounds this search and is not expanded automatically. Location is requested to calculate proximity and is not displayed to other users in results. If the browser refuses or cannot provide location, Scan explains the error and offers retry; it does not fabricate a position.",
    "scan.detail.privacy.title": "Privacy and control",
    "scan.detail.privacy.body":
      "You decide when to launch Scan. It is an on-demand search, not visible presence or continuous background monitoring. Scan does not publish a Flash on your behalf. Location permission is tied to the requested use and can be managed in browser settings.",
    "scan.detail.privacy.principle.label": "Your data, within the search",
    "scan.detail.privacy.principle.title": "Privacy also depends on what is sent and retained",
    "scan.detail.privacy.card.label": "Privacy checkpoint",
    "scan.detail.privacy.card.position.title": "Location is used to calculate proximity",
    "scan.detail.privacy.card.position.body":
      "When you launch Scan, the browser provides the coordinates needed for the search. They are sent to the server to calculate distance; precise coordinates are not returned in the displayed results.",
    "scan.detail.privacy.card.request.title": "Your request is sent to the search service",
    "scan.detail.privacy.card.request.body":
      "The text you enter, coordinates, radius, and search parameters are sent to the server to query public Flash posts. This search is not the same as publishing a Flash.",
    "scan.detail.privacy.card.sources.title": "The consulted sources are limited",
    "scan.detail.privacy.card.sources.body":
      "The current search covers active public Flash posts accessible to the engine. It does not consult private messages or private drafts.",
    "scan.detail.privacy.card.history.title": "Local history stores limited information",
    "scan.detail.privacy.card.history.body":
      "On this device, Scan stores up to ten entries containing the search date and result count. The search text, coordinates, and result details are not stored there; you can clear this history.",
    "scan.detail.privacy.card.permission.title": "Location permission can be revoked",
    "scan.detail.privacy.card.permission.body":
      "The browser requests geolocation when the feature is used. You can deny permission or change it in browser settings; Scan does not replace a denied position with an assumed one.",
    "scan.detail.privacy.card.control.title": "Updates are tied to public Flash changes",
    "scan.detail.privacy.card.control.body":
      "While the Scan screen remains open, changes to public Flash posts can trigger another execution of the last search. This refreshes results related to publications; it is not continuous tracking of your location or presence.",
    "scan.detail.privacy.current.label": "Available today",
    "scan.detail.privacy.current.body":
      "The search sends the text and required parameters, including coordinates and radius, to the server. The server uses precise coordinates to calculate proximity; the result projection does not return them to the browser. Local history is limited to ten dates and result counts and can be cleared. The open screen subscribes to public Flash changes, which can rerun the last request. The audited code does not establish a server-side retention period, remote deletion policy, or absence of technical logs.",
    "scan.detail.privacy.vision.label": "Target vision",
    "scan.detail.privacy.vision.body":
      "Clearly explain the data sent, its purpose, the sources consulted, retention periods, and deletion mechanisms. Provide explicit control over real-time refresh and make it understandable which data stays on the device or is processed on the server.",
    "scan.detail.limits.title": "No results, errors, and offline",
    "scan.detail.limits.body":
      "No results, an error, and an interrupted connection are not the same situation. Scan should make the state understandable, explain what can be tried, and never imply that a search completed when it did not.",
    "scan.detail.limits.principle.label": "Read the state correctly",
    "scan.detail.limits.principle.title": "No results does not mean no solution exists",
    "scan.detail.limits.card.label": "State to recognize",
    "scan.detail.limits.card.empty.title": "No results in the selected area",
    "scan.detail.limits.card.empty.body":
      "No active public Flash was returned for this search and radius at that moment. This does not prove that no help exists elsewhere or in another form.",
    "scan.detail.limits.card.location.title": "When location cannot be obtained",
    "scan.detail.limits.card.location.body":
      "Permission may be denied, the position may be unavailable, or the request may time out. Scan reports the location error and lets the person retry after checking settings or service availability.",
    "scan.detail.limits.card.unsupported.title": "A browser without supported geolocation",
    "scan.detail.limits.card.unsupported.body":
      "If geolocation is unavailable in the current environment, Scan reports that limitation. It does not silently substitute an assumed location.",
    "scan.detail.limits.card.query.title": "A search that fails",
    "scan.detail.limits.card.query.body":
      "An error during the search request is presented as an error, not as an empty list. Results are never invented to conceal a failure.",
    "scan.detail.limits.card.retry.title": "Retry or revise the request",
    "scan.detail.limits.card.retry.body":
      "Where the action is offered, the person can retry, rephrase the need, or return to the radius choice. Recovery remains user-initiated.",
    "scan.detail.limits.card.offline.title": "An interrupted connection",
    "scan.detail.limits.card.offline.body":
      "A remote search cannot be confirmed offline. The current interface has no distinct offline state: a resulting failure is surfaced as a generic search error.",
    "scan.detail.limits.current.label": "Available today",
    "scan.detail.limits.current.body":
      "Scan status distinguishes idle, locating, searching, no results, search error, location error, and unsupported geolocation. For search or location errors, the interface offers retry; when there are no results, it offers rephrasing or radius adjustment. There is no dedicated offline status or cached result list presented as current.",
    "scan.detail.limits.vision.label": "Target vision",
    "scan.detail.limits.vision.body":
      "Clearly distinguish no results, unverifiable criteria, denied or unavailable location, server errors, and lost connectivity. Explain the consequences of each state, preserve the request and useful settings, offer an explicit recovery when connectivity returns, and show the freshness of any retained data. Old results must never be presented as current.",
    "scan.detail.engines":
      "Flash publishes information; Scan runs a one-time search; Live concerns voluntary presence; Radar is intended for tracking over time when its sources and alerts are genuinely connected.",
    "scan.detail.visionLink": "Explore the Vitalis vision",
    "scan.title": "Scan Flash",
    "scan.door.eyebrow": "A doorway to discovery",
    "scan.door.title": "What could help you today?",
    "scan.door.desc":
      "Describe what you need in your own words. Scan explores what's available and helps you find what may be useful.",
    "scan.door.privacy": "Your location is used for this search and isn't shown to others.",
    "scan.guide.examples.title": "A few ideas to get you started",
    "scan.guide.examples.desc": "Choose an example to reuse, or simply write what comes to mind.",
    "scan.guide.example.repair": "I’m looking for a plumber for a leak",
    "scan.guide.example.food": "Where can I find a meal nearby?",
    "scan.guide.example.help": "I could use a hand moving house",
    "scan.guide.how.title": "How does it work?",
    "scan.guide.how.desc":
      "You stay in control at every step: Scan helps you along without deciding for you.",
    "scan.guide.how.step1.title": "Tell us what you need",
    "scan.guide.how.step1.desc": "Type your need or speak it. No special keywords are required.",
    "scan.guide.how.step2.title": "Check what Scan understood",
    "scan.guide.how.step2.desc":
      "Review the suggested interpretation and edit your request if needed.",
    "scan.guide.how.step3.title": "Set the distance and search",
    "scan.guide.how.step3.desc":
      "Adjust the radius, then review active public Flash posts found nearby.",
    "scan.guide.privacy.title": "A one-time search, started by you",
    "scan.guide.privacy.desc":
      "Scan uses your location for this nearby search. It is not shown to others, and no background tracking takes place.",
    "scan.preferences.title": "Adjust my search",
    "scan.preferences.optional": "Optional",
    "scan.preferences.radiusNote":
      "Scan stays within the chosen radius and won't expand it without your permission.",
    "scan.need.label": "What do you need?",
    "scan.need.placeholder": "Describe what you are looking for…",
    "scan.clarification.title": "Let's clarify your request",
    "scan.clarification.helper": "One detail can help Scan target the search more accurately.",
    "scan.clarification.work_type.prompt": "What kind of job or work are you looking for?",
    "scan.clarification.work_type.reason":
      "The type of work determines which results are relevant.",
    "scan.clarification.help_task.prompt": "What task do you need help with?",
    "scan.clarification.help_task.reason": "The task helps identify the right kind of assistance.",
    "scan.clarification.repair_target.prompt": "What item or equipment needs repair?",
    "scan.clarification.repair_target.reason":
      "The item being repaired determines the type of provider to look for.",
    "scan.clarification.answerLabel": "Your detail",
    "scan.clarification.answerPlaceholder": "Add a detail…",
    "scan.clarification.continue": "Continue",
    "scan.clarification.edit": "Edit my request",
    "scan.conversation.summaryTitle": "Confirmed details",
    "scan.conversation.slot.location": "Location",
    "scan.conversation.slot.time": "When",
    "scan.conversation.slot.distance": "Distance",
    "scan.conversation.slot.quantity": "Quantity",
    "scan.conversation.slot.task": "Task",
    "scan.conversation.slot.object": "Item",
    "scan.conversation.slot.work_type": "Type of work",
    "scan.conversation.slot.help_task": "Help needed",
    "scan.conversation.slot.repair_target": "Item to repair",
    "scan.interpretation.title": "Scan understood",
    "scan.interpretation.originalLabel": "You're looking for",
    "scan.interpretation.detected": "Details recognized in your request",
    "scan.interpretation.noDetails": "No additional details were detected automatically.",
    "scan.interpretation.honestyNote":
      "This helps prepare your search. It does not yet rewrite your request or turn the detected details into active filters.",
    "scan.flow.progress": "Preparation progress",
    "scan.flow.step.need": "Your request",
    "scan.flow.step.clarification": "Clarify",
    "scan.flow.step.confirmation": "Confirm",
    "scan.flow.step.criteria": "Criteria",
    "scan.flow.step.final": "Before searching",
    "scan.flow.continueNeed": "Review my request",
    "scan.flow.confirmNeed": "Yes, that's what I need",
    "scan.flow.editNeed": "Edit my request",
    "scan.flow.criteriaNote":
      "The selected radius will be applied. Detected details are only reference points; additional filters are not yet applied by the search.",
    "scan.flow.continueCriteria": "Continue",
    "scan.flow.finalTitle": "Ready to search",
    "scan.flow.radiusLabel": "Search radius",
    "scan.flow.launch": "Start search",
    "scan.flow.editCriteria": "Review criteria",
    "scan.results.unverified": "Unverified result",
    "scan.results.unverified.description":
      "The post may be useful, but the available public information cannot confirm that it meets your need.",
    "scan.results.rankingNote":
      "Groups distinguish the available evidence level. Within each group, ordering favors proximity and freshness; it does not guarantee that a post meets your need.",
    "scan.results.group.unverified": "Results to verify",
    "scan.results.group.close": "Close matches",
    "scan.results.group.alternative": "Other options",
    "scan.results.group.exact": "Confirmed matches",
    "scan.results.eyebrow": "Your search",
    "scan.results.title": "Here is what Scan found",
    "scan.results.intro":
      "Posts are grouped by the evidence actually confirmed. Here are some leads that may help you move forward.",
    "scan.results.requestLabel": "Your request",
    "scan.results.radius": "Search within {radius} km",
    "scan.results.found": "result(s) found",
    "scan.results.suggestionsTitle": "A few ideas for next steps",
    "scan.results.suggestion.exact":
      "Start with confirmed matches, then review each post's details before contacting its author.",
    "scan.results.suggestion.close":
      "Compare distance, category and the stated time slot to find the most suitable results.",
    "scan.results.suggestion.alternative":
      "Other leads may reveal a different possibility. Review their details before ruling them out.",
    "scan.results.suggestion.unverified":
      "Some details remain unconfirmed. Check directly with the author that the post meets your need.",
    "scan.results.nextActions": "What would you like to do next?",
    "scan.results.refineTitle": "Not quite what you were looking for?",
    "scan.results.refineDescription":
      "Add a detail, change a requirement in your request, or broaden your search. Then run Scan again with your updated instructions.",
    "scan.results.refineAction": "Edit or broaden my request",
    "scan.results.newSearch": "Start a new scan",
    "scan.interpretation.intentLabel": "Your need seems to be about:",
    "scan.interpretation.intent.repair": "a repair",
    "scan.interpretation.intent.transport": "transport or a trip",
    "scan.interpretation.intent.work": "work or a job",
    "scan.interpretation.intent.buy": "a product or purchase",
    "scan.interpretation.intent.food": "food or a meal",
    "scan.interpretation.intent.learning": "learning or training",
    "scan.interpretation.intent.health": "health or care",
    "scan.interpretation.intent.activity": "an activity or outing",
    "scan.interpretation.intent.place": "a place",
    "scan.interpretation.intent.social": "meeting or socializing",
    "scan.interpretation.intent.help": "help or a helping hand",
    "scan.interpretation.intent.service": "a service",
    "scan.interpretation.intent.unknown": "a general exploration",
    "scan.voice.action": "Speak my need",
    "scan.voice.stop": "Stop listening",
    "scan.voice.hint": "Or speak it out loud",
    "scan.voice.listening": "Listening…",
    "scan.voice.received": "Your speech was added to the text.",
    "scan.voice.unsupported":
      "Voice input isn't available in this browser. You can type your need.",
    "scan.voice.permission": "Microphone access is denied. Allow it or type your need.",
    "scan.voice.error": "Voice input didn't work. Try again or type your need.",

    "scan.privacy":
      "Your position helps find nearby Flash posts. It is never shown to other people.",
    "scan.radius": "How far should we search?",
    "scan.radius.unit": "km",
    "scan.start": "Explore with Scan",
    "scan.locating": "Finding your location…",
    "scan.busy": "Looking for Flash posts nearby…",
    "scan.progress.title": "Scan is on its way",
    "scan.progress.helper": "Just a moment while we prepare nearby results.",
    "scan.progress.locating": "Finding your location",
    "scan.progress.searching": "Looking for nearby Flash posts",
    "scan.progress.done": "Done",
    "scan.empty": "No active Flash in this area yet.",
    "scan.recovery.retry": "Try the search again",
    "scan.recovery.rephrase": "Rephrase my request",
    "scan.recovery.radius": "Adjust the search area",
    "scan.location.permission":
      "Location access was denied. Update your browser permission and try again.",
    "scan.location.unavailable":
      "Your location is temporarily unavailable. Please try again shortly.",
    "scan.location.timeout": "Getting your location took too long. Please try again.",
    "scan.location.unknown":
      "Your location could not be obtained. Check your location settings and try again.",
    "scan.error": "The scan failed. Please try again.",
    "scan.unsupported": "This browser cannot provide your location. Try a compatible browser.",
    "page.scan.eyebrow": "Nearby",
    "page.scan.title": "Scan",
    "page.scan.desc":
      "Describe what you need. Scan explores nearby possibilities without ever revealing your position.",
    "page.scan.section.scan": "Scan",
    "page.reel.eyebrow": "Your presence",
    "page.reel.title": "Live",
    "page.reel.desc":
      "This space is taking shape. Soon, you will be able to share your presence and discover people nearby.",
    "page.radar.title": "Radar",
    "page.radar.desc":
      "This space is taking shape. Soon, you will be able to spot useful opportunities around you.",
    "page.radar.eyebrow": "Around you",
    "page.radar.section.near": "Very close",
    "page.radar.section.area": "In your area",
    "page.espace.title": "Space",
    "page.espace.desc": "Your personal space is coming soon.",
    "page.espace.eyebrow": "Your space",
    "page.espace.section.you": "You",
    "page.espace.section.circles": "Your circles",
    "space.title": "My space",
    "space.subtitle": "Your information and app settings, all in one place.",
    "space.welcome": "Hello {name}, welcome to your space.",
    "space.management.title": "Your personal space",
    "space.management.desc":
      "Everything has its place, without mixing personal information and engine spaces.",
    "space.card.profile.title": "My profile",
    "space.card.profile.desc": "Update your name and public handle.",
    "space.card.info.title": "My information",
    "space.card.info.desc": "View the information linked to your account.",
    "space.card.profileSettings.title": "Profile settings",
    "space.card.profileSettings.desc": "Manage your profile visibility rules.",
    "space.card.preview.title": "Profile preview",
    "space.card.preview.desc": "See what others can view once this option is available.",
    "space.card.settings.title": "App settings",
    "space.card.settings.desc": "Choose Vitalis language and appearance.",
    "space.preview.title": "Profile preview",
    "space.preview.public.title": "Public preview",
    "space.preview.public.desc":
      "It will be available once visibility and privacy rules are ready. Nothing is published automatically.",
    "profile.visibility.title": "Profile settings",
    "profile.visibility.desc": "Visibility controls are not available yet.",
    "profile.visibility.private.title": "Your profile stays private by default",
    "profile.visibility.private.desc":
      "No visibility setting is active yet. This page does not publish your personal information.",
    "profile.visibility.guardrail":
      "Options will appear here once Vitalis can enforce them on the server and show you exactly what other people can see.",
    "profile.preview.desc": "See how your profile will look to other people.",
    "profile.preview.unavailable.title": "Public preview is not available yet",
    "profile.preview.unavailable.desc":
      "Vitalis must first finish permissions, visibility rules and secure information display. No made-up preview is shown.",
    "space.engines.title": "Open your engines",
    "space.engines.desc": "Each engine keeps its own content and rules.",
    "space.engines.open": "Open space",
    "space.back": "Back to my space",
    "space.info.title": "My information",
    "space.info.desc": "The account information currently available.",
    "space.info.email": "Sign-in email",
    "space.info.created": "Account created",
    "space.info.error": "Your account information is unavailable right now.",
    "space.info.protected.title": "Your information stays private",
    "space.info.protected.desc":
      "This page only shows information linked to your account. It is not part of your public profile.",
    "settings.title": "App settings",
    "settings.desc": "Choose how Vitalis looks and which language it uses.",
    "settings.language.title": "Language",
    "settings.language.desc": "Choose the language used throughout the app.",
    "settings.theme.title": "Appearance",
    "settings.theme.desc": "Choose how Vitalis looks on this device.",
    "settings.theme.dark": "Dark",
    "settings.theme.light": "Light",
    "settings.theme.system": "Automatic",
    "settings.more.title": "Other settings",
    "settings.more.desc":
      "Detailed notification and accessibility preferences will be added when they are genuinely supported.",
    "flash.mine.title": "My Flash",
    "flash.mine.desc": "Find the Flash posts you created on this device.",
    "flash.mine.signIn": "Sign in to find the Flash posts linked to your account.",
    "flash.mine.empty.title": "No Flash available here",
    "flash.mine.empty.desc":
      "This is your Flash space. When you create one, it appears here, grouped by date and status. Open it to review its content and manage the actions that are available.",
    "flash.mine.empty.action": "Create my first Flash",
    "flash.mine.empty.step1Title": "1. Write naturally",
    "flash.mine.empty.step1Body": "Describe what you need or what you can offer in your own words.",
    "flash.mine.empty.step2Title": "2. Review before saving",
    "flash.mine.empty.step2Body": "Check your Flash and adjust the details. You can keep a draft.",
    "flash.mine.empty.step3Title": "3. Find it here",
    "flash.mine.empty.step3Body":
      "Your Flash posts will be grouped by date. Open each one to view details and manage available actions.",
    "flash.mine.empty.statusGuideTitle": "Understand the statuses",
    "flash.mine.empty.statusGuideBody":
      "A draft is being prepared; an active Flash is published; an expired Flash has passed its validity period; an archived Flash has been put away or removed from publication.",
    "flash.mine.empty.timelineHint":
      "Your Flash posts will be grouped: Today · Yesterday · 2 days ago · This week · Older",

    "flash.mine.localHint":
      "This list shows your account Flash posts available on this device. Pending changes will sync when the connection returns.",
    "flash.mine.period.today": "Today",
    "flash.mine.period.yesterday": "Yesterday",
    "flash.mine.period.twoDays": "2 days ago",
    "flash.mine.period.week": "This week",
    "flash.mine.period.lastWeek": "Last week",
    "flash.mine.viewDetails": "View details",
    "flash.mine.hideDetails": "Hide details",
    "flash.mine.detailCreated": "Created",
    "flash.mine.detailExpires": "Expires",
    "flash.mine.detailArea": "Area",
    "flash.mine.detailContent": "Content",
    "flash.mine.detailActions": "Available actions",
    "flash.mine.period.older": "Older",
    "flash.mine.timeline.statusSummary": "Status breakdown",
    "flash.mine.actionError": "That action could not be completed. Please try again.",
    "flash.mine.archive": "Archive",
    "flash.mine.edit": "Edit",
    "flash.mine.delete": "Delete",
    "flash.mine.deleteTitle": "Delete this Flash?",
    "flash.mine.deleteConfirm":
      "This Flash post will be removed from your space. If you are offline, the change will sync when the connection returns.",
    "flash.mine.filters.title": "Search and filter my Flash",
    "flash.mine.filters.searchPlaceholder": "Title or content…",
    "flash.mine.filters.clearSearch": "Clear search",
    "flash.mine.filters.statusLabel": "Filter by status",
    "flash.mine.filters.periodLabel": "Period",
    "flash.mine.filters.reset": "Clear all",
    "flash.mine.filters.noResults": "No Flash matches these filters. Try broadening your search.",
    "flash.mine.filters.status.all": "All",
    "flash.mine.filters.status.live": "Active",
    "flash.mine.filters.status.draft": "Drafts",
    "flash.mine.filters.status.expired": "Expired",
    "flash.mine.filters.status.archived": "Archived",
    "flash.mine.filters.period.all": "Any time",
    "flash.mine.filters.period.today": "Today",
    "flash.mine.filters.period.week": "Last 7 days",
    "flash.mine.filters.period.month": "Last 30 days",
    "flash.mine.status.draft": "Draft",
    "flash.mine.status.live": "Active",
    "flash.mine.status.expired": "Expired",
    "flash.mine.status.archived": "Archived",
    "scan.history.title": "Recent searches",
    "scan.history.privacy":
      "This history stays on this device. It keeps only the date and number of results, never your location or result details.",
    "scan.history.empty": "Your successful searches will appear here.",
    "scan.history.clear": "Clear",
    "scan.history.results": "{count} result(s)",

    "reel.ui.screenLabel": "Nearby presence",
    "reel.ui.disableDiscovery": "Turn off nearby discovery",
    "reel.ui.settingsHelp": "Understand the controls and features",
    "reel.ui.settingsHelpEyebrow": "Control guide",
    "reel.ui.settingsHelpTitle": "How does Live work?",
    "reel.ui.helpDiscoveryTitle": "1. The eye — discover others",
    "reel.ui.helpDiscoveryBody":
      "The eye turns nearby discovery on or pauses it. When enabled, you can see people who are genuinely sharing their presence within your radius. It never makes your own profile visible.",
    "reel.ui.helpPresenceTitle": "2. Your central profile — share your presence",
    "reel.ui.helpPresenceBody":
      "Tap your profile in the centre of the radar to activate your presence, after giving consent and providing the requested details. Once active, tap it again to stop sharing your presence. The blinking red dot confirms that your presence is active.",
    "reel.ui.helpRadarTitle": "3. The radar — find your bearings",
    "reel.ui.helpRadarBody":
      "The radar represents real presences available within your radius. Tap a profile around you to see only the information that person chose to share. If nobody is available, Live tells you instead of inventing profiles.",
    "reel.ui.helpRadiusTitle": "4. Radius and duration",
    "reel.ui.helpRadiusBody":
      "The radius sets the discovery distance, while duration determines how long your presence can remain active. You can adjust both in settings.",
    "reel.ui.helpPrivacyTitle": "5. Your choice and privacy",
    "reel.ui.helpPrivacyBody":
      "Discovery and presence are independent settings. You can look around without being visible, be visible without starting discovery, or turn both off. Nothing activates without your action and consent.",
    "reel.ui.tour.open": "Guided tour",
    "reel.ui.tour.close": "Close guided tour",
    "reel.ui.tour.eyebrow": "En direct, in a few words",
    "reel.ui.tour.step1": "Step 1 of 4",
    "reel.ui.tour.step2": "Step 2 of 4",
    "reel.ui.tour.step3": "Step 3 of 4",
    "reel.ui.tour.step4": "Step 4 of 4",
    "reel.ui.tour.progress": "Guided tour progress",
    "reel.ui.tour.title1": "Discover who's nearby",
    "reel.ui.tour.description1":
      "When you turn on discovery, you only see people who are genuinely sharing their presence nearby.",
    "reel.ui.tour.title2": "The radar helps you find your way",
    "reel.ui.tour.description2":
      "The points represent available presences within your radius. If there are none, we'll tell you plainly.",
    "reel.ui.tour.title3": "Open a profile to learn more",
    "reel.ui.tour.description3":
      "Tap a displayed presence to see the information that person chose to share.",
    "reel.ui.tour.title4": "Your visibility is always your choice",
    "reel.ui.tour.description4":
      "Discovering others does not make you visible. You can activate your own presence separately, whenever you choose.",
    "reel.ui.tour.skip": "Skip",
    "reel.ui.tour.back": "Back",
    "reel.ui.tour.next": "Next",
    "reel.ui.tour.finish": "Got it",
    "reel.ui.home": "Back to the Vitalis home page",
    "reel.ui.homeTitle": "Home",
    "reel.ui.subtitle": "People who are here around you",
    "reel.ui.notifications": "Notifications, bips and connections",
    "reel.ui.notificationsPaused":
      "Live notifications are paused until proximity access is enabled",
    "reel.quickPeek.options": "Options for",
    "reel.quickPeek.title": "Quick profile for",
    "reel.quickPeek.guest": "Temporary guest",
    "reel.quickPeek.member": "Member",
    "reel.quickPeek.bip": "Send a signal",
    "reel.quickPeek.fullProfile": "Full profile",
    "reel.ui.activity": "Activity",
    "reel.ui.notificationsPausedShort": "Notifications paused",
    "reel.ui.preferences": "Personalize my preferences",
    "reel.ui.preferencesTitle": "My preferences",
    "reel.ui.location": "Location access",
    "reel.ui.guestTitle": "You’re exploring Live as a guest",
    "reel.ui.visitorTitle": "Explore Live without creating an account",
    "reel.ui.noAccessTitle": "Your account does not have access to Live yet",
    "reel.ui.promptTitle": "Would you like to discover what’s happening nearby?",
    "reel.ui.requestingTitle": "We’re checking your location…",
    "reel.ui.privateTitle": "Your location stays private",
    "reel.ui.calmTitle": "Explore Live at your own pace",
    "reel.ui.guestDescription":
      "Your session is temporary. You can discover nearby presence without creating an account.",
    "reel.ui.visitorDescription":
      "Start with a temporary session. It does not create an account or a permanent profile.",
    "reel.ui.noAccessDescription": "Live will be available when your Vitalis profile is active.",
    "reel.ui.permissionDescription":
      "Allow Live to use your location to discover people and activities nearby. It’s always your choice.",
    "reel.ui.waitingDescription": "This will only take a moment.",
    "reel.ui.locationPausedDescription":
      "You can explore Live without sharing your location. Nearby discovery, bips and reactions will stay paused.",
    "reel.ui.seeNearby": "Start nearby discovery",
    "reel.ui.retry": "Try again",
    "reel.ui.guestLoading": "Opening your access…",
    "reel.ui.guestContinue": "Continue as a guest",
    "reel.ui.notNow": "Not now",
    "reel.ui.profileOf": "View {name}’s profile",
    "reel.ui.managePresence": "Manage my presence",
    "reel.ui.me": "Me",
    "reel.ui.myPresence": "My presence",
    "reel.ui.discoveryPaused": "Nearby discovery is paused",
    "reel.ui.noNearby": "No real presence is within your radius right now",
    "reel.ui.nearbyCount": "{count} people nearby",
    "reel.ui.seeAllPeople": "See everyone nearby",
    "reel.ui.otherWays": "Other ways to explore Live",

    "reel.ui.close": "Close",
    "reel.ui.settingsHeading": "My presence and preferences",
    "reel.ui.discovery": "Nearby discovery",
    "reel.ui.discoveryActive":
      "Discovery is active for this visit. You can observe nearby activity without sharing your own presence.",
    "reel.ui.discoveryInactive":
      "You can turn on discovery to see activity nearby. This does not make your own presence visible.",
    "reel.ui.enableDiscovery": "Turn on discovery",
    "reel.settings.radiusContext": "Range:",
    "reel.settings.radius.10": "Same table or room",
    "reel.settings.radius.25": "Same café or shop",
    "reel.settings.radius.50": "Building or courtyard",
    "reel.settings.radius.100": "Roundabout or intersection",
    "reel.settings.radius.1000": "Neighborhood",
    "reel.settings.duration.30": "Max privacy",
    "reel.settings.duration.60": "Coffee break",
    "reel.settings.duration.120": "Recommended",
    "reel.settings.duration.180": "Half-day",
    "reel.settings.duration.360": "Afternoon",
    "reel.settings.duration.720": "Daytime",
    "reel.settings.duration.1440": "Continuous",
    "reel.settings.duration.active": "Active",
    "reel.settings.duration.hint": "Your presence automatically stops when the selected time ends.",
    "reel.ui.radius": "Nearby radius",
    "reel.ui.radiusNote":
      "Your chosen radius is applied by the server in metres. Precise locations stay private and temporary; exact distances are never shown. Accuracy also depends on your device’s GPS.",
    "reel.ui.radiusNextTime":
      "Your presence is already active. Radius or duration changes will apply the next time you activate it.",
    "reel.ui.duration": "How long",
    "reel.ui.guestDuration":
      "Your guest access lasts up to one hour. Your presence will stop when the session ends.",
    "reel.ui.visibility": "My visibility",
    "reel.ui.visibilityNote":
      "Discovery lets you observe nearby activity. Making your own presence visible is a separate choice: others can then see you in your approximate area for the time you choose.",
    "reel.ui.stopPresence": "Stop my presence",
    "reel.ui.showMyPresence": "Make my presence visible",
    "reel.ui.hideMyPresence": "Hide my presence",
    "reel.ui.openAllPresences": "Show all {count} nearby presences",
    "reel.ui.displayName": "Name to display",
    "reel.ui.displayNameHint": "A first name or short name, without creating an account.",
    "reel.ui.area": "My area",
    "reel.ui.areaHint": "A general landmark, never your exact address.",
    "reel.ui.avatar": "My avatar",
    "reel.ui.avatarHint": "Choose a colour to help people recognize you.",
    "reel.ui.blue": "Blue",
    "reel.ui.violet": "Violet",
    "reel.ui.green": "Green",
    "reel.ui.orange": "Orange",
    "reel.ui.publicDescription": "What others will see",
    "reel.ui.publicDescriptionHint": "A short sentence explaining why you’re here.",
    "reel.ui.visibleConsent": "I want to be visible",
    "reel.ui.privatePosition":
      "Your precise location stays private. Only your presence within the chosen radius is shown to nearby people.",
    "reel.ui.activate": "Activate my presence",
    "reel.ui.activateLoading": "Activating…",
    "reel.ui.makeVisible": "Make my presence visible",
    "reel.ui.finish": "Done",
    "reel.ui.global": "Global suggestions",
    "reel.ui.globalHeading": "General discoveries will appear here",
    "reel.ui.activityHeading": "Notifications and connections",
    "reel.ui.bips": "Bips received",
    "reel.ui.bipsLoading": "Loading your bips…",
    "reel.ui.connectionsLoading": "Loading your connections…",
    "reel.ui.peopleNearby": "Nearby",
    "reel.ui.allNearby": "Everyone nearby",
    "reel.ui.noPeople": "No one to show just yet",
    "reel.ui.closeConnection": "End this connection?",
    "reel.ui.backPreview": "Back to overview",
    "reel.ui.fullProfile": "View full profile",
    "reel.ui.receivedBips": "Bips received",
    "reel.ui.publishToReceive": "Share your presence to receive signals from people nearby.",
    "reel.ui.noBips": "No bips received just yet",
    "reel.ui.noBipsHint": "Signals you receive while your presence is active will appear here.",
    "reel.ui.someoneSignaled": "Someone sent you a bip",
    "reel.ui.acceptOrDecline": "You can accept or decline this connection.",
    "reel.ui.noConnections": "You don’t have any connections yet",
    "reel.ui.noConnectionsHint": "People who accept your bip will appear here.",
    "reel.ui.noNotifications": "All quiet for now",
    "reel.ui.notificationsHint":
      "Live notifications will appear here when a real event is available.",
    "reel.ui.nearbyProfile": "Nearby profile",
    "reel.ui.noExtraProfile": "This person hasn’t added any more information to their profile yet.",
    "reel.ui.endConnectionNotice":
      "It will close for both of you and will no longer be active in Live.",
    "reel.ui.closeProfile": "Close profile",
    "reel.ui.alerts": "Alerts",
    "reel.ui.connectionsTab": "History",
    "reel.ui.accept": "Accept",
    "reel.ui.decline": "Decline",
    "reel.ui.end": "End",
    "reel.chat.title": "Ephemeral chat",
    "reel.chat.ephemeral": "Messages are not kept, erased at the end",
    "reel.chat.close": "Close chat",
    "reel.chat.empty": "Say hello: nothing is saved.",
    "reel.chat.unavailable": "Chat unavailable right now.",
    "reel.chat.connecting": "Connecting…",
    "reel.chat.sendFailed": "Message not sent, try again.",
    "reel.chat.placeholder": "Your message",
    "reel.chat.send": "Send",
    "reel.chat.open": "Chat",
    "reel.ui.keepConnection": "Keep connection",
    "reel.ui.activeConnection": "Connection active",
    "reel.ui.endedConnection": "Connection ended",
    "reel.ui.temporaryConnection": "Temporary connection",
    "reel.ui.guestNoConnections": "No connections just yet",
    "reel.ui.guestConnectionsHint":
      "People who accept your bip will appear here during your guest session.",
    "reel.ui.guestConnectionActive": "Your connection is active during this guest session.",
    "reel.ui.connectionEnded": "This connection has ended.",
    "reel.ui.connectToView": "Start a guest session or sign in to access your connections.",
    "reel.ui.profileDetailsHint": "View the information available on this profile.",
    "reel.ui.makeSign": "Send a bip",
    "reel.ui.allPeople": "See everyone nearby",
    "reel.ui.calmNotifications":
      "In calm mode, alerts are paused. You can still view your connections.",
    "reel.ui.radiusApplied":
      "Your radius is a proximity preference. The current area lookup uses an approximate grid and does not guarantee an exact distance in metres. Precise GPS locations remain private and temporary.",
    "reel.ui.guestPresenceActive":
      "Your presence is already active. Radius or duration changes will apply the next time you activate it.",
    "reel.ui.guestActiveDuration":
      "Your guest access lasts up to one hour. Your presence will stop when your guest session ends.",
    "reel.ui.guestPresenceSummary":
      "Your presence is visible as {name}, in the area “{area}”, until your guest session ends.",
    "reel.ui.guestStartPresence":
      "To share your presence, start a guest session or sign in to your account.",
    "reel.ui.presenceActiveUntil":
      "Your presence will stay active until the selected duration ends.",
    "reel.ui.visiblePosition":
      "Your location is shown approximately, never as exact GPS coordinates.",
    "reel.ui.visibilityConfirmed":
      "Visibility settings are applied only after Vitalis confirms them. You stay in control of when your presence starts and stops.",
    "reel.ui.noProfilesHint": "Available profiles will appear here as they become available.",
    "reel.ui.namePlaceholder": "E.g. Awa",
    "reel.ui.areaPlaceholder": "E.g. Bonamoussadi",
    "reel.ui.personalization": "Personalization",
    "reel.ui.settingsIntro": "Choose how you would like to meet people around you.",
    "reel.ui.memberNotActive":
      "Your connections will be available when your Vitalis profile is active.",
    "reel.controller.nearby": "Nearby",
    "reel.ambiance.scanning": "Searching nearby…",
    "reel.ambiance.dense": "{count} people around you",
    "reel.ambiance.live": "Your presence is visible nearby",
    "reel.ambiance.nearbyPeople": "People detected nearby",
    "reel.ambiance.calm": "No one nearby",
    "reel.ambiance.disabled": "Discovery is off",
    "reel.controller.guestName": "Guest",
    "reel.controller.actionFailed": "This action could not be completed.",
    "reel.controller.presenceDescription": "Available to connect with people around me",
    "reel.controller.guestPresenceMissing": "Your guest presence could not be found.",
    "reel.controller.presenceCheckFailed": "Your current presence could not be checked.",
    "reel.controller.bipsLoadFailed": "Your bips could not be loaded.",
    "reel.controller.connectionsLoadFailed": "Your history could not be loaded.",
    "reel.controller.deviceSecurityUnavailable": "Your device cannot secure this request.",
    "reel.controller.publishBeforeBip": "Share your presence first to send a bip.",
    "reel.controller.presenceBeforeBip": "Share your presence before sending a bip.",
    "reel.controller.bipSent": "Your bip was sent.",
    "reel.controller.bipSendFailed": "Your bip could not be sent.",
    "reel.controller.connectionEstablished": "Your connection is now active.",
    "reel.controller.bipDeclined": "The bip was declined.",
    "reel.controller.connectionEnded": "This connection has now ended.",
    "reel.controller.connectionCloseFailed": "The connection could not be closed.",
    "reel.controller.consentRequired":
      "First confirm that you agree to be visible in your approximate area.",
    "reel.controller.presencePermissionFailed":
      "Your presence permission could not be prepared. Please try again.",
    "reel.controller.presenceVisible": "Your presence is now visible in your approximate area.",
    "reel.controller.presenceActivationFailed": "Your presence could not be activated.",
    "reel.controller.visibilityConsent":
      "First confirm that you agree to make your presence visible.",
    "reel.controller.guestFieldsRequired": "Add a first name, an area and a short description.",
    "reel.controller.presenceConfirmFailed":
      "Your presence could not be confirmed. Please try again.",
    "reel.controller.presenceVisibleNearby": "Your presence is now visible nearby.",
    "reel.controller.presenceNotActive": "This presence is no longer active.",
    "reel.controller.presenceHidden": "Your presence is no longer visible.",
    "reel.controller.presenceStopFailed": "Your presence could not be stopped.",
    "reel.controller.guestSessionReady":
      "Your guest access is ready. You can now discover nearby presence.",
    "reel.controller.guestSessionOpenFailed": "Your guest access could not be opened.",
    "reel.controller.discoveryUnavailable": "Nearby discovery is not available right now.",
    "reel.section.management": "Manage Live",
    "reel.section.presence": "My presence",
    "reel.section.bips": "Signals received",
    "reel.section.connections": "My connections",
    "reel.section.history": "History",
    "reel.section.presence.desc":
      "Prepare and manage your nearby presence when this feature is ready.",
    "reel.section.bips.desc": "Find the bips you receive while your presence is active.",
    "reel.section.connections.desc": "Find the people you have connected with.",
    "reel.section.history.desc":
      "Find past connections and conversations, according to the retention rules.",
    "reel.section.unavailable":
      "This section will be ready when Live can share presence and manage interactions securely. No presence or connection is simulated.",
    "radar.manage.intro":
      "Save your intent in your private space. Automatic matching and alerts are not enabled yet.",
    "radar.manage.edit.title": "Edit my watch",
    "radar.manage.edit": "Edit",
    "radar.manage.edit.action": "Save changes",
    "radar.manage.create.title": "Save a search intent",
    "radar.manage.optional": "optional",
    "radar.manage.settings.summary": "Refine parameters (optional)",
    "radar.manage.settings.help": "Initial values: 5 km and 7 days. You can adjust them.",
    "radar.manage.area.unspecified": "Area to be specified",
    "radar.manage.query.label": "What are you looking for?",
    "radar.manage.query.placeholder": "E.g. childcare for the coming weekends",
    "radar.manage.area.label": "In which area?",
    "radar.manage.area.placeholder": "E.g. Bonamoussadi, Douala",
    "radar.manage.radius.label": "How far should it reach?",
    "radar.manage.duration.label": "How long should this watch stay saved?",
    "radar.manage.duration.days": "{count} days",
    "radar.manage.create.action": "Save intent",
    "radar.manage.mine.title": "My saved watches",
    "radar.manage.empty": "You haven't saved a watch yet.",
    "radar.manage.signIn": "Sign in to save and find your Radar watches.",
    "radar.manage.actionError": "We couldn't save this change. Please try again.",
    "radar.manage.saved": "Your intent has been saved in your private space.",
    "radar.manage.updated": "Your watch has been updated.",
    "radar.manage.cancelled": "Your watch has been cancelled.",
    "radar.manage.until": "Until {date}",
    "radar.manage.cancel": "Cancel watch",
    "radar.manage.cancel.title": "Cancel this watch?",
    "radar.manage.cancel.confirm":
      "This watch will be marked as cancelled. You can create another one whenever you need.",
    "radar.manage.status.draft": "Saved",
    "radar.manage.status.active": "Scheduled",
    "radar.manage.status.watching": "Watching",
    "radar.manage.status.matched": "Match",
    "radar.manage.status.paused": "Paused",
    "radar.manage.status.expired": "Ended",
    "radar.manage.status.cancelled": "Cancelled",
    "radar.manage.results.title": "Results and alerts",
    "radar.discover.action": "Search public Flash posts now",
    "radar.discover.loading": "Searching public Flash posts…",
    "radar.discover.privacy":
      "One-time search around your current GPS location. The saved area label is not applied. Your location is not displayed and there is no background tracking.",
    "radar.discover.error":
      "Search failed. Check location permission and your connection, then try again.",
    "radar.manage.results.desc":
      "One-time public Flash searches are available for active watches. No background processing or alerts are running.",
    "radar.manage.alerts.desc": "No alerts are being sent yet.",
    "radar.matches.title": "Matching opportunities",
    "radar.matches.loading": "Loading permitted matching sources…",
    "radar.matches.error": "Matching sources could not be loaded. Please try again later.",
    "radar.matches.empty":
      "No relevant matches in the sources checked. This does not mean no opportunity exists.",
    "radar.matches.source.flash": "Flash",
    "radar.matches.source.mission": "Mission",
    "radar.matches.sourceId": "Reference {id}",
    "radar.matches.reason": "Shared terms: {terms}",
    "radar.matches.updated": "Published {date}",
    "radar.section.management": "Manage Radar",
    "radar.section.followed": "My followed searches",
    "radar.section.alerts": "Alerts",
    "radar.section.results": "Results",
    "radar.section.followed.desc": "Find the searches you choose to follow.",
    "radar.section.alerts.desc": "Manage alerts related to your followed searches.",
    "radar.section.results.desc": "Review new matches for your searches.",
    "radar.section.unavailable":
      "This section will be available when Radar follows and alerts are genuinely supported. No results are invented.",
    "page.talents.title": "Talents — Living Knowledge",
    "page.talents.desc": "Discover the skills and talents people will soon be able to share.",
    "page.talents.eyebrow": "Living knowledge",
    "page.talents.section.offer": "What people offer",
    "page.talents.section.seek": "What people seek",
    "page.talents.example.title": "Share a skill",
    "page.talents.example.desc":
      "Example: offer to show neighbours a few cooking basics before a get-together.",
    "sync.saved": "Everything is saved",
    "sync.updating": "Getting the latest…",
    "sync.sending": "Sending your changes…",
    "sync.offlineSaved": "Offline — your actions are kept here",
    "sync.waiting": "Waiting for the network",
    "sync.retrying": "Trying again in a moment",
    "sync.pending.one": "1 action waiting",
    "sync.pending.many": "actions waiting",
    "sync.never": "Not synced yet",
    "sync.signInNeeded": "Sign in to sync",
    "sync.needsAttention": "action(s) need attention",
    "admin.title": "Management",
    "admin.subtitle": "The ecosystem's control room",
    "admin.nav.open": "Open navigation",
    "admin.nav.close": "Close navigation",
    "admin.group.overview": "Overview",
    "admin.group.people": "People",
    "admin.group.activity": "Activity",
    "admin.group.system": "System",
    "admin.group.governance": "Governance",
    "admin.role.member": "Member",
    "admin.role.moderator": "Moderation",
    "admin.role.admin": "Administration",
    "admin.role.owner": "Owner",
    "admin.error.title": "These details can't be shown",
    "admin.error.desc": "The request didn't go through. Try again in a moment.",
    "admin.empty.title": "Nothing to show here",
    "admin.empty.desc": "No data in this section yet.",
    "admin.denied.title": "Restricted area",
    "admin.denied.desc": "Your role doesn't allow opening this section.",
    "admin.updatedAt": "Updated",
    "admin.search.placeholder": "Search…",
    "admin.rows.count": "Total:",
    "admin.page.previous": "Previous",
    "admin.page.next": "Next",
    "admin.audit.recent": "Latest actions",
    "admin.audit.empty": "No action recorded yet.",
    "install.title": "Keep the app close",
    "install.subtitle": "Open Vitalis directly from your home screen.",
    "install.action": "Install",
    "install.ios.instructions":
      "Open the share menu, then choose “Add to Home Screen” to add Vitalis.",
    "install.android.instructions":
      "In your browser menu, choose “Install app” or “Add to Home screen”.",
    "install.dismiss": "Later",
    "admin.kpi.tables": "Tables",
    "admin.kpi.rows": "Rows",
    "admin.kpi.roles": "Roles",
    "auth.title": "Sign in",
    "auth.subtitle": "Access your Vitalis space securely.",
    "auth.signUpTitle": "Create your Vitalis account",
    "auth.signUpSubtitle":
      "Just a few details to get started. You can complete your profile later.",
    "auth.displayName": "Display name",
    "auth.displayNameRequired": "Enter a display name with at least two characters.",
    "auth.email": "Email address",
    "auth.password": "Password",
    "auth.signIn": "Sign in",
    "auth.signUp": "Create an account",
    "auth.toSignIn": "I already have an account",
    "auth.toSignUp": "Create an account",
    "auth.checkEmail": "Check your inbox to confirm your address.",
    "auth.forgot": "Forgot password?",
    "auth.forgotTitle": "Reset your password",
    "auth.forgotSubtitle": "Receive a link to choose a new password.",
    "auth.sendReset": "Send the link",
    "auth.resetSent": "If this account exists, a reset link has just been sent.",
    "auth.error.generic": "Something went wrong. Please try again.",
    "auth.resetTitle": "New password",
    "auth.resetSubtitle": "Choose a new password for your account.",
    "auth.newPassword": "New password",
    "auth.confirmPassword": "Confirm password",
    "auth.resetSubmit": "Save password",
    "auth.passwordMismatch": "The two passwords do not match.",
    "auth.signOut": "Sign out",
    "auth.error.invalid_credentials": "Unable to sign in. Check your details.",
    "auth.error.email_pending": "Confirm your email address to continue.",
    "auth.error.rate_limited": "Too many attempts. Try again in a few minutes.",
    "auth.error.weak_password": "Choose a password that is harder to guess.",
    "auth.error.unavailable": "The sign-in service is temporarily unavailable.",
    "admin.kpi.people": "People",
    "admin.kpi.identities": "Identities",
    "admin.kpi.flashes": "Flash",
    "admin.kpi.missions": "Missions",
    "admin.kpi.posts": "Posts",
    "admin.kpi.media": "Media",
    "admin.kpi.notifications": "Messages",
    "admin.kpi.audit": "Recorded actions",
    "admin.kpi.activeWeek": "People active this week",
    "admin.kpi.storage": "Space used",
    "admin.kpi.revision": "Sync checkpoint",
    "admin.field.name": "Name",
    "admin.field.handle": "Public handle",
    "admin.field.status": "State",
    "admin.field.locale": "Language",
    "admin.field.trust": "Trust",
    "admin.field.created": "Created",
    "admin.field.updated": "Updated",
    "admin.field.person": "Person",
    "admin.field.level": "Level",
    "admin.field.verified": "Verified",
    "admin.field.title": "Title",
    "admin.field.author": "Author",
    "admin.field.expires": "Expires",
    "admin.field.reward": "Reward",
    "admin.field.assignee": "Assigned to",
    "admin.field.due": "Due",
    "admin.field.body": "Content",
    "admin.field.visibility": "Visibility",
    "admin.field.reactions": "Reactions",
    "admin.field.replies": "Replies",
    "admin.field.kind": "Kind",
    "admin.field.state": "State",
    "admin.field.mime": "Format",
    "admin.field.size": "Size",
    "admin.field.owner": "Owner",
    "admin.field.channel": "Channel",
    "admin.field.read": "Read",
    "admin.field.action": "Action",
    "admin.field.target": "Concerns",
    "admin.field.summary": "Summary",
    "admin.field.actor": "Author",
    "admin.field.role": "Role",
    "admin.home.label": "Home",
    "admin.home.description": "Platform overview",
    "admin.users.label": "People",
    "admin.users.description": "Accounts and their profiles",
    "admin.udi.label": "Identity",
    "admin.udi.description": "Identity levels and verifications",
    "admin.flash.label": "Flash",
    "admin.flash.description": "Ephemeral moments published",
    "admin.missions.label": "Missions",
    "admin.missions.description": "Help requests and their rewards",
    "admin.social.label": "Conversations",
    "admin.social.description": "Posts and their reactions",
    "admin.trust.label": "Trust",
    "admin.trust.description": "People's reputation",
    "admin.intelligence.label": "Intelligence",
    "admin.intelligence.description": "What the assistant understands about the platform",
    "admin.media.label": "Media",
    "admin.media.description": "Files uploaded by people",
    "admin.notifications.label": "Messages",
    "admin.notifications.description": "What gets sent to people",
    "admin.sync.label": "Sync",
    "admin.sync.description": "How devices and the server stay in step",
    "admin.analytics.label": "Insights",
    "admin.analytics.description": "What the platform observes day to day",
    "admin.security.label": "Security",
    "admin.security.description": "The protections in place",
    "admin.audit.label": "History",
    "admin.audit.description": "What was done, by whom and when",
    "admin.configuration.label": "Settings",
    "admin.configuration.description": "The choices that steer the platform",
    "admin.database.label": "Data",
    "admin.database.description": "Tables and their volume",
    "admin.api.label": "Interfaces",
    "admin.api.description": "Entry points open to other services",
    "admin.infrastructure.label": "Infrastructure",
    "admin.infrastructure.description": "Where and how the platform runs",
    "admin.support.label": "Support",
    "admin.support.description": "Requests coming from people",
    "admin.administration.label": "Administration",
    "admin.administration.description": "Who is allowed to do what",
    "vision.card.eyebrow": "Understand Vitalis",
    "vision.card.title": "Discover the real vision behind Vitalis",
    "vision.card.description":
      "Understand what the app is for, how its four engines work together, what you can do, and the rules that protect your interactions.",
    "vision.card.action": "Explore the full vision",
  },
} as const;

export type MessageKey = keyof (typeof messages)["fr"];
