# Cycle de vie des caches PWA Vitalis

## Propriété des caches

Le Service Worker Vitalis utilise exclusivement des caches dont le nom commence par `vitalis-`. À l'activation d'une nouvelle version, il supprime uniquement les anciens caches de ce namespace et conserve les caches appartenant à d'autres applications hébergées sur la même origine.

La version courante est déclarée dans `public/sw.js`. Toute modification de la stratégie de cache ou du shell précaché doit incrémenter cette version afin que le nouveau worker prépare un espace distinct avant de prendre le contrôle.

## Données et confidentialité

- IndexedDB / Dexie reste la source locale des brouillons et de la file outbox.
- Le Service Worker ne stocke pas les réponses HTML de navigation venant du réseau : elles peuvent contenir des données propres à une session.
- Le shell précaché est demandé sans cookies de session.
- Les routes API et Server Functions ne sont pas mises en cache par la stratégie de navigation.
- Les ressources statiques peuvent être mises en cache avec une limite de 80 entrées.

## Limites fonctionnelles à ne pas masquer

- La synchronisation de l'outbox est assurée par le moteur applicatif et son worker dédié ; elle ne doit pas être annoncée comme garantie lorsque le navigateur a suspendu ou fermé l'application.
- Le support Background Sync varie selon le navigateur et le système. La reprise au retour dans l'application et à la reconnexion reste le chemin de référence.
- Les notifications Web Push ne sont pas activées dans cette version. Ne pas afficher de réglage ou de promesse de notifications push avant la mise en place du serveur d'abonnement, des clés VAPID, des préférences et du traitement de révocation.
- L'installation iOS passe par les instructions Safari ; le prompt natif Android dépend du navigateur et de ses critères d'éligibilité.

## Validation ultérieure

Après intégration, vérifier sur Android et iOS :
1. Installation et icônes de l'application.
2. Ouverture hors ligne des routes précachées et écran de secours pour les routes non disponibles.
3. Conservation des données locales après fermeture et réouverture.
4. Reprise de synchronisation lorsque l'application revient au premier plan et que le réseau est disponible.
5. Mise à jour du Service Worker sans suppression des données IndexedDB ni des caches d'autres applications.
