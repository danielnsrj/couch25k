const CACHE_NAME = 'c25k-v1';
const ASSETS_TO_CACHE = [
  './',
  './c25k.html',
  './script.js',
  './manifest.json',
  './favicon_io/android-chrome-192x192.png',
  './favicon_io/android-chrome-512x512.png'
];
// Instalação: Salva arquivos no cache
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Ativação: Limpa caches antigos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Estratégia: Tenta o Cache primeiro, se falhar vai para a Rede
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});