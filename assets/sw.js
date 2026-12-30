/* Coco & Cats service worker.
   Standalone (GitHub) site: this file sits at the site root as sw.js,
   next to index.html, so it controls the whole page and Android can
   install the app to the home screen. Inside Muse it is served from
   assets/sw.js as a fallback; BASE below makes the cache list correct
   from either place. */
var CACHE = "coco-cats-v4";
var BASE = self.location.pathname.replace(/assets\/sw\.js$/, "").replace(/sw\.js$/, "");
var CORE = ["", "index.html", "assets/coco-black.webp", "assets/feeder.webp",
  "assets/fountain.webp", "assets/litter.webp",
  "assets/purr.wav", "assets/meow.mp3", "assets/chirp.mp3",
  "assets/icon-180.png", "assets/icon-192.png", "assets/icon-512.png",
  "assets/icon-maskable-512.png", "assets/manifest.webmanifest"]
  .map(function (p) { return BASE + p; });
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); })
    .then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(function (res) {
    if (res.ok && res.status === 200) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      if (e.request.mode === "navigate") return caches.match(BASE + "index.html");
      return Response.error();
    });
  }));
});
