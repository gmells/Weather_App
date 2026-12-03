// App shell cache. Bump CACHE_NAME when the cached files change.
const CACHE_NAME = "weather-v2";
const APP_SHELL = ["/", "/index.html", "/offline.html", "/manifest.json", "/images/logo.png", "/images/bg.jpg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // Weather data is always fetched live; the app shows its own error offline.
  if (url.origin !== self.location.origin) return;

  // Pages: network first, then the cached page, then the offline page.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match(request).then((hit) => hit || caches.match("/offline.html"))
      )
    );
    return;
  }

  // Static files (hashed JS/CSS, images): cache first, filling the cache as we go.
  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ||
        fetch(request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        })
    )
  );
});
