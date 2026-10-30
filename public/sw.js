const CACHE = 'dp800-sprint-v11';
const APP_SHELL = ['/', '/manifest.webmanifest', '/microsoft-certified-associate-badge.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('dp800-sprint-') && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Next.js runtime chunks and HMR endpoints must always come from the active server.
  if (url.pathname.startsWith('/_next/')) return;

  if (url.pathname === '/') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) caches.open(CACHE).then((cache) => cache.put('/', response.clone()));
          return response;
        })
        .catch(() => caches.match('/')),
    );
    return;
  }

  if (url.pathname === '/manifest.webmanifest' || url.pathname === '/microsoft-certified-associate-badge.svg') {
    event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
  }
});
