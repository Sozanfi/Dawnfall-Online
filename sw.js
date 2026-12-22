const CACHE_NAME = "dawnfall-dominion-b11-general-instanced-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./config.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(c => c.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const url = e.request.url || "";
  // Never cache live Firebase, PeerJS, or non-GET requests!
  if (
    e.request.method !== "GET" ||
    url.includes("firebaseio.com") ||
    url.includes("firebasedatabase.app") ||
    url.includes("peerjs")
  ) {
    return;
  }
  // Network-first for config.js & index.html so updates reach friends automatically, with offline fallback!
  if (url.endsWith("config.js") || url.endsWith("index.html") || url.endsWith("/")) {
    e.respondWith(
      fetch(e.request).then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        }
        return resp;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  // Cache-first for static icons & manifest
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request))
  );
});
