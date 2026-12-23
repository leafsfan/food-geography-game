// Keeps the whole game on the phone, so it opens with no internet.
// tools/build-web.mjs fills in __VERSION__ and __FILES__.
const PREFIX = 'food-game-';
const CACHE = PREFIX + "6a02bf6fec3f";
const FILES = [
  "./",
  "./favicon.ico",
  "./icon-192.png",
  "./index.html",
  "./manifest.json",
  "./_expo/static/js/web/index-84b462a2e8baa40b2087281ed9af3c02.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  // Other pages can share this web address, so only this game's old copies go.
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    // The newest page when online, the saved one when not.
    event.respondWith(fetch(request).catch(() => caches.match('./index.html', { cacheName: CACHE })));
    return;
  }
  event.respondWith(caches.match(request, { cacheName: CACHE }).then((hit) => hit || fetch(request)));
});
