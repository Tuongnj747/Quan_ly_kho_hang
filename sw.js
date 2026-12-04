const CACHE_NAME = 'tuongnj747-pwa-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Ưu tiên mạng trực tiếp để dữ liệu Firebase & Drive luôn mới nhất
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
