// Service worker for the web version (#39). Keeps the game's code, art and music cached so it opens fast
// and still opens without a connection. Each release gets its own cache; installing a new one clears the
// old. version.json is never cached, so the update check always sees the newest release.
const VERSION = "0.12.1";
const CACHE = `heirs-of-aethra-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-CsG1qZdl.js","./assets/dist-js-BLGxobin.js","./assets/dist-js-CltcPGcX.js","./assets/dist-js-N9IkOZBh.js","./assets/window-DACwpsbt.js","./assets/index-DForMDns.css"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('heirs-of-aethra-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) return; // always from the network
  // The page itself: network first, so a reload picks up a new release; the cache when offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match(new URL('./', self.registration.scope).href))),
    );
    return;
  }
  // Code, art and music: from the cache, else the network (and keep a copy).
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
