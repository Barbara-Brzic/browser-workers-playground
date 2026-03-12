
const CACHE_NAME = "particles-demo-v2";
const FILES_TO_CACHE = ["/", "index.html", "style.css", "main.js", "worker.js"];

self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE_NAME)
        .then((cache) => cache.addAll(FILES_TO_CACHE)));
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then(key => {
            return Promise.all(key.map(key => {
                if (key !== CACHE_NAME) {
                    return caches.delete(key);
                }
            }));
        })
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) =>
    event.respondWith(caches.match(event.request)
        .then(res => res || fetch(event.request))));