self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // ネットワーク優先でそのまま通す（データ鮮度を保つ）
  event.respondWith(fetch(event.request));
});
