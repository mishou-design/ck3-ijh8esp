const CACHE = "ck3saga-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=2",
  "./content.js?v=2",
  "./handbook.js?v=2",
  "./app.js?v=2",
  "./manifest.webmanifest?v=2",
  "./icon-192.png?v=2",
  "./icon-512.png?v=2",
  "./icon-maskable-512.png?v=2",
  "./apple-touch-icon.png?v=2",
  "./favicon-32.png?v=2",
  "./favicon.ico?v=2",
  "./fonts/cinzel-latin.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS.map((a) => new Request(a, { cache: "reload" })))).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    // Only clean up old CK3 Saga caches. Other apps on this same site keep theirs.
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("ck3saga-") && k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const p = url.pathname;
  // Code + page: network first so updates show right away; cache is the offline fallback.
  if (req.mode === "navigate" || p.endsWith("/") || /\.(html|js|css|webmanifest)$/.test(p)) {
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match("./index.html")))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetched = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
