const CACHE_NAME = 'civica-play-v1';
const STATIC_ASSETS = [
  '/CEFRESA-NEW-APP-2/',
  '/CEFRESA-NEW-APP-2/index.html',
  '/CEFRESA-NEW-APP-2/manifest.json',
  '/CEFRESA-NEW-APP-2/icon-72.png',
  '/CEFRESA-NEW-APP-2/icon-96.png',
  '/CEFRESA-NEW-APP-2/icon-128.png',
  '/CEFRESA-NEW-APP-2/icon-144.png',
  '/CEFRESA-NEW-APP-2/icon-192.png',
  '/CEFRESA-NEW-APP-2/icon-512.png',
  '/CEFRESA-NEW-APP-2/maskable-icon-192.png',
  '/CEFRESA-NEW-APP-2/maskable-icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).then(() => {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200) return response;
        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('/CEFRESA-NEW-APP-2/index.html');
        }
      });
    })
  );
});