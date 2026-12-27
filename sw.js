// Holmgard and beyond - service worker: the whole game precached for offline play,
// fresh copies from the network when there is one. Only same-origin GETs are touched:
// the shared skippers' board (Supabase) and anything else cross-origin sails past
// untouched, so the board is never served stale and its errors are never cached.
var CACHE = 'holmgard-0.13';   // PWA hardening: full app-shell precache + same-origin-only fetch (was 0.12, round 72)
var SHELL = [
  './',
  './index.html',
  './game1.js',
  './game2.js',
  './art-a.js',
  './art-b.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;   // Supabase board, APIs, anything foreign: never intercept
  e.respondWith(
    fetch(e.request).then(function (r) {
      if (r && r.ok && r.type === 'basic') {   // cache only good same-origin responses, never errors
        var copy = r.clone();
        caches.open(CACHE).then(function (c) { return c.put(e.request, copy); });
        return r;
      }
      if (e.request.mode === 'navigate') return caches.match('./index.html').then(function (hit) { return hit || r; });
      return r;
    }).catch(function () {
      // No network: the precached shell carries the whole game.
      return caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
