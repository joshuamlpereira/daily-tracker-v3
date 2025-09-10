self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("tracker-cache").then(cache => {
      return cache.addAll([
        "index.html",
        "day.html",
        "style.css",
        "day.js",
        "manifest.json"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(resp => {
      return resp || fetch(e.request);
    })
  );
});
