// Cache public data and static responses for offline reading.
const VERSION = "v15";
const SHELL = `ss-shell-${VERSION}`;
const DATA = `ss-data-${VERSION}`;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(SHELL).then(cache => cache.addAll(["/manifest.webmanifest", "/icon.svg"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => /^ss-(shell|data)-/.test(key) && key !== SHELL && key !== DATA).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

function canCache(response) {
  return response.ok && !/(?:private|no-store)/i.test(response.headers.get("cache-control") ?? "");
}

function remember(event, cacheName, key, response) {
  const copy = response.clone();
  event.waitUntil(caches.open(cacheName).then(cache => cache.put(key, copy)).catch(() => {}));
  return response;
}

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  const path = url.pathname;
  if (request.method !== "GET" || request.headers.has("range") || url.origin !== location.origin) return;
  if (/^\/(?:admin(?:\/|$)|api\/(?:access(?:\/|$)|books\/file\/|v1\/(?:admin|account|library)(?:\/|$)))/.test(path)) return;
  if (path.startsWith("/api/")) {
    event.respondWith(fetch(request).then(response => canCache(response) && response.headers.get("content-type")?.includes("application/json")
      ? remember(event, DATA, request, response) : response).catch(async error => {
      const saved = await caches.match(request);
      if (saved) return saved;
      throw error;
    }));
    return;
  }
  if (request.mode === "navigate") {
    const key = /\.[^/]+$/.test(path) ? request : "/";
    event.respondWith(fetch(request).then(response => canCache(response) && response.headers.get("content-type")?.includes("text/html")
      ? remember(event, SHELL, key, response) : response).catch(async error => {
      const saved = await caches.match(key);
      if (saved) return saved;
      throw error;
    }));
    return;
  }
  if (path.startsWith("/assets/")) {
    event.respondWith(caches.match(request).then(saved => saved || fetch(request).then(response => canCache(response) &&
      !response.headers.get("content-type")?.includes("text/html") ? remember(event, SHELL, request, response) : response)));
  }
});
