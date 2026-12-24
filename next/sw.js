// Service worker for the web version (#39). Keeps the game's code, art and music cached so it opens fast
// and still opens without a connection. Each release gets its own cache; installing a new one clears the
// old. version.json is never cached, so the update check always sees the newest release.
const VERSION = "0.20.0-ptr-d3ebf28";
// The PTR (test server, #PTR) lives at <base>/next/ on the same site, with its own worker and caches, so
// the live game and the PTR never clear each other's caches or serve each other's files.
const IS_PTR = new URL(self.registration.scope).pathname.endsWith('/next/');
const PREFIX = IS_PTR ? 'heirs-of-aethra-ptr-' : 'heirs-of-aethra-';
const CACHE = `${PREFIX}${VERSION}`;
const OWNS = (k) => (IS_PTR ? k.startsWith('heirs-of-aethra-ptr-') : k.startsWith('heirs-of-aethra-') && !k.startsWith('heirs-of-aethra-ptr-'));
const PRECACHE = ["./","./index.html","./assets/index-BUJzFIQ9.js","./assets/debugMenu-DHl11ftv.js","./assets/dist-js-CeZHgrcZ.js","./assets/dist-js-DM0DBBDz.js","./assets/dist-js-Da3GcMvB.js","./assets/dist-js-TsZaI6Ky.js","./assets/era1-hearthwork-test-i_0jWg76.js","./assets/era1-research-99-BQ6dDqIf.js","./assets/era2-fresh-ZxNHnv5D.js","./assets/era2-max-test-DG4qwxXy.js","./assets/legacy-v0.12.1-BSvRP1bM.js","./assets/window-B9I-YClZ.js","./assets/index-9T2Dekdn.css"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => OWNS(k) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) return; // always from the network
  // The live game's worker never touches the PTR's pages.
  if (!IS_PTR && url.pathname.startsWith(new URL(self.registration.scope).pathname + 'next/')) return;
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
