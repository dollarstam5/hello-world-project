# Audit PWA / expérience native — Vitalis

**Type :** audit documentaire et code ciblé, sans changement fonctionnel  
**Base examinée :** `main` au moment de l'inspection  
**Portée :** manifeste, installation, service worker/cache, cycle de mise à jour, notifications, haptique et instrumentation navigation/performance.  
**Limite :** inspection statique de fichiers sélectionnés. Aucun test automatisé, build, test sur appareil physique ni audit exhaustif de toutes les routes n'a été exécuté dans ce travail. Les recommandations ci-dessous ne sont pas des constats de régression confirmée.

## 1. Synthèse

Vitalis possède déjà une fondation PWA réelle : manifeste, service worker, shell pré-caché, stratégie de repli offline, bannière d'installation, mécanisme de mise à jour, couche haptique et instrumentation de performance. Le travail à privilégier est donc la **fiabilisation, la validation et l'alignement UX**, pas une réécriture « native ».

Le document d'adaptation PWA indique explicitement que son contenu est une référence de conception et que l'implémentation/validation sur appareils reste à poursuivre. Il faut préserver cette distinction.

## 2. Inventaire observé

| Domaine | Éléments observés | État prudent |
|---|---|---|
| Manifest | `public/manifest.webmanifest` : standalone, start_url/scope '/', icons 192/512/maskable, raccourcis Flash/Radar/Espace | Présent ; validation visuelle et appareil à faire |
| Installation | `src/platform/pwa/install.ts`, `InstallBanner.tsx` : capture beforeinstallprompt, appinstalled, instructions manuelles iOS/Android, bannière dismiss persistante | Fonctionnel côté code ; parcours réels à tester |
| Service worker | `public/sw.js` : shell routes, pré-cache, navigation network-first, fallback route/root/offline, asset cache-first + refresh, exclusions API | Stratégies présentes ; vérification de cache/version nécessaire |
| Updates | `src/platform/pwa/update.ts` : updatefound, worker waiting, update périodique, SKIP_WAITING, reload sur controllerchange | Flux prévu ; lifecycle/multi-tab à tester |
| Notifications | module plateforme minimal de types/sink ; doc API décrit runtime de session en mémoire | In-app documenté ; Push/Web Push non implémenté dans ce flux |
| Haptique | vibration tap/toggle/pulse avec garde API et try/catch | Progressive enhancement ; support limité selon navigateur/OS |
| Navigation/perf | Event Timing, événements custom, mesure transitions ; alias lib deprecated vers platform | Couche plateforme centralisée ; instrumentation et route tracking à valider |
| Motion | utilitaires de réduction de mouvement identifiés dans l'arborescence | Vérifier usage cohérent, ne pas conclure à conformité sans parcours/test |

## 3. Constats et recommandations priorisés

### P1 — Vérifier l'hypothèse « hashed assets » avant d'étendre le cache

**Fichier :** `public/sw.js`  
La fonction `isHashedAsset()` accepte les extensions JS/CSS/fonts/images mais ne vérifie pas qu'un nom contient un hash. Les assets ainsi détectés sont cache-first, avec actualisation en arrière-plan. Le commentaire les qualifie de hashed, mais le filtre observé ne prouve pas cette propriété.

**Risque potentiel :** si un asset non fingerprinté conserve la même URL après déploiement, une ancienne copie pourrait être servie en cache. Ce risque dépend de la configuration réelle du bundler et de ses noms de fichiers.

**Action recommandée :** inspecter les outputs de build et config Vite/adapter; confirmer fingerprinting pour chaque type; ajouter test de contrat sur les URLs de production. Si certains assets ne sont pas versionnés, les exclure du cache-first ou leur donner une stratégie/version adaptée. Ne pas changer la stratégie sans cette preuve.

### P1 — Vérifier la capture tardive de beforeinstallprompt et l'état partagé

**Fichier :** `src/platform/pwa/install.ts`  
Le hook ajoute `beforeinstallprompt` dans un `useEffect`. Un singleton mémorise l'événement capturé, mais aucun listener global n'est installé au niveau module. Si l'événement est émis avant le montage du hook, il peut ne pas être intercepté par cette instance.

**Risque potentiel :** l'invite native n'est pas proposée à l'utilisateur dans certains ordres de chargement/montage. La disponibilité exacte de l'événement est de toute façon contrôlée par le navigateur.

**Action recommandée :** tracer le montage du composant AppShell et le moment d'enregistrement; test unitaire avec événement avant/après montage; vérifier qu'une seule source de listener et une UX de repli restent cohérentes. Ne pas prétendre pouvoir forcer le prompt Android ni proposer un prompt natif universel sur iOS.

### P1 — Lifecycle du watcher de mise à jour et multi-tab

**Fichier :** `src/platform/pwa/update.ts`  
Chaque appel à `watchForUpdates` crée un intervalle horaire et un listener pagehide. Le contrat de commentaire dit « Called once », et la couche registration a un garde `registrationScheduled`; il faut confirmer qu'il est unique à l'échelle de l'application, y compris remount/HMR et tests. Le flux d'application dépend de `controllerchange`.

**Action recommandée :** vérifier le point d'entrée et l'unicité effective; tests de double appel, fermeture de page, update en attente déjà présent, updatefound, timeout et plusieurs onglets. Garder le reload seulement après prise de contrôle confirmée, sauf stratégie alternative documentée.

### P2 — Installation : UX de bannière et persistance

**Fichier :** `src/components/experience/InstallBanner.tsx`  
Le dismiss est persisté dans localStorage sans expiration et la bannière est positionnée au-dessus d'une zone basse estimée (`6rem + safe-bottom`). Le stockage privé restreint est géré en fallback. Les instructions manuelles iOS/Android sont présentées à partir des capacités de plateforme/contexte.

**Action recommandée :** vérifier le placement avec bottom nav, clavier virtuel, safe-area et petits écrans; définir une politique de réapparition (jamais, session, délai ou après changement majeur) produitement explicite. Tester traduction, focus, lecteur d'écran, dismiss et état installé. Éviter une bannière intrusive ou répétitive.

### P2 — Manifest : valider assets, raccourcis et orientation

**Fichier :** `public/manifest.webmanifest`  
Manifeste en standalone, scope/start_url racine, orientation portrait, icons 192/512 et maskable, shortcuts Flash/Radar/Espace.

**Action recommandée :** vérifier présence, dimensions, transparence et safe-zone de l'icône maskable; tester les raccourcis et leurs deep links; vérifier nom/branding/splash sur Android. Reconsidérer l'orientation portrait uniquement si la restriction apporte une valeur UX démontrée; ne pas la retirer automatiquement sans vérifier les écrans et usages tablette.

### P2 — Notifications : définir la frontière actuelle et le vrai chantier Push

**Sources :** `src/platform/notifications/index.ts`, `docs/03-api/14. Notification API.md`  
Le module plateforme expose types et sink noop, avec les canaux déclarés in-app/push/email. Le contrat documente un runtime de session en mémoire et affirme explicitement que Push/Web Push, email/SMS, historique durable, préférences de canaux et API REST persistante ne sont pas implémentés dans ce flux V1.

**Action recommandée :** ne pas activer ni afficher un opt-in système « notifications » tant qu'un flux de livraison réel n'est pas défini. Pour un chantier Push futur : consentement contextuel, VAPID, stockage sécurisé des subscriptions, serveur d'envoi, expiration/révocation, permissions RLS/auth, déduplication, deep links, confidentialité du payload, préférences et tests multi-appareils. Documenter séparément notification in-app et notification système.

### P2 — Offline : tester la réalité de la promesse

**Fichier :** `public/sw.js`  
Les pages de navigation sont network-first; le fallback ne sert une route précise que si elle figure dans `SHELL_ROUTES`, sinon root puis offline.html. Les API sont exclues. Le shell pré-cache les routes listées et assets d'identité.

**Action recommandée :** tester cold install offline, route profonde non pré-cachée, cache absent/corrompu, requête API hors réseau, reconnect et mise à jour cache. Clarifier les fonctionnalités réellement utilisables hors connexion (shell ≠ données métier offline). Vérifier que le HTML produit pour chaque route est compatible avec la stratégie SPA/SSR de production.

### P3 — Haptique et adaptation aux capacités

**Fichier :** `src/platform/device/haptics.ts`  
Vibration est gardée par détection API et exceptions silencieuses. Cela reste une amélioration progressive; ce n'est pas une garantie de retour haptique, notamment sur iOS.

**Action recommandée :** inventorier les appels et limiter aux actions de confirmation pertinentes; ne pas utiliser comme seul feedback; vérifier préférences/accessibilité et éviter répétition sur actions fréquentes. Fournir toujours un retour visuel/audible accessible.

### P3 — Navigation/performance : garder une seule source canonique

**Fichiers :** `src/platform/performance/interaction-navigation.ts`, `src/lib/performance/interaction-navigation.ts`  
Le fichier lib est un alias deprecated ré-exportant la couche platform, donc pas une duplication d'implémentation dans les fichiers observés. L'observateur publie des métriques minimales sans texte de cible/URL/user id; la mesure navigation repose sur click/popstate puis completion fournie par le routeur.

**Action recommandée :** vérifier que monitoring est démarré une fois et arrêté au bon lifecycle; valider événements Event Timing sur navigateurs qui ne supportent pas interactionId; mesurer back/forward, clics router interceptés, changements de query et transitions annulées. Ne pas envoyer de métriques sans gouvernance/consentement applicable.

## 4. Matrice docs / implementation

| Sujet | Document de référence | Conclusion de l'audit ciblé |
|---|---|---|
| Adaptation capacité-first | `docs/00-foundation/pwa-platform-adaptation.md` | Le document est un contrat de conception; appareil réel restant requis |
| Navigation mobile | `docs/02-architecture/mobile-navigation-standards.md` | À confronter aux layouts/routes et tests e2e; conformité non revendiquée |
| Notification API | `docs/03-api/14. Notification API.md` | Le texte distingue clairement V1 session et canaux futurs; conserver cette vérité |
| Lifecycle/cache PWA | `docs/06-operations/pwa-cache-lifecycle.md`, `PERFORMANCE_PWA.md` | Faire la revue croisée avant toute modification de SW ou politique cache |

## 5. Plan d'exécution recommandé — sans implémentation dans cet audit

1. **Validation statique/build** : inspecter configuration de build, assets fingerprintés et fichiers d'icônes.
2. **Tests ciblés** : install event ordering; registration singleton; update lifecycle; cache versioning/eviction; route fallback.
3. **Parcours device** : Android Chrome install/update/offline; iOS Safari ajout écran d'accueil, safe areas, gestes retour; tablette portrait/paysage; desktop standalone.
4. **Décisions produit** : fréquence d'affichage install banner; orientation; politique de notifications et consentement; offline scope.
5. **PRs d'implémentation séparées** : uniquement après validation des findings, une priorité à la fois, tests/CI et revue avant merge.

## 6. Critères de clôture de l'audit

- Les écarts code/docs sont reliés à des chemins précis.
- Les hypothèses de risque sont marquées comme hypothèses et confirmées par build/tests avant correction.
- Aucun Push ou offline métier n'est présenté comme livré sans preuve.
- Les tests CI et les essais physiques sont rapportés séparément.
- Aucun changement de comportement ni merge ne fait partie de ce document.
