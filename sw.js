// Hawi's Daily News — service worker
// Strategy:
//   - Cache the app shell (HTML/manifest/icons) on install
//   - For same-origin requests (the app itself): cache-first with background revalidate
//   - For everything else (anything else): pass through to the network
//     so news content is always fresh when online.
//
// Bump CACHE_VERSION whenever you change the app shell — old caches get cleaned up.

const CACHE_VERSION = "v10";
const CACHE_NAME = "hawi-news-shell-" + CACHE_VERSION;

// Files that make up the offline-capable app shell.
// We don't list the Google Fonts CSS here because it can change; we rely on
// runtime caching for fonts instead (cached opportunistically on first use).
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  // Only handle GET. POST/PUT etc. always go to the network.
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // News must always be fresh, so never answer a feed from the cache.
  if (url.origin === self.location.origin && url.pathname.includes("/feeds/")) return;
  const sameOrigin = url.origin === self.location.origin;
  const isFontStylesheet = url.hostname === "fonts.googleapis.com";
  const isFontFile = url.hostname === "fonts.gstatic.com";

  // === App shell (same-origin): cache-first, with background update ===
  if (sameOrigin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req).then((res) => {
          // Only cache successful, basic responses
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // === Google Fonts: cache-first (fonts are large, change rarely) ===
  if (isFontStylesheet || isFontFile) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
      })
    );
    return;
  }

  // === Everything else (feeds read directly) ===
  // Pass through to the network. We don't cache these because they're news
  // content that should always be fresh when online. The app's own
  // localStorage cache handles staleness at the data layer.
  // Default browser fetch behavior applies.
});
