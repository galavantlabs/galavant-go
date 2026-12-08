// Keeps the page opening with no signal. Browsers require this to be its own file.
const CACHE = "galavant-go";
const PAGE = new URL("./", location).href;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(c => c.add(PAGE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.mode !== "navigate") return;   // forecast requests go straight to the network
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(c => c.put(PAGE, copy));
        }
        return response;
      })
      .catch(() => caches.match(PAGE))
  );
});
