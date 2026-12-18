// Built with a per-release asset list by Vite. Never cache requests to the order service.
const scope = self.registration.scope;
const prefix = 'vijetha:' + new URL(scope).pathname + ':';
const cacheName = prefix + revision;
const root = new URL('index.html', scope).href;
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll([
          root,
          ...files,
          'manifest.webmanifest',
          'images/vijetha-header.webp',
          'images/pasture-mobile.webp',
          'images/pasture-medium.webp',
          'images/pasture.webp',
          'images/flock-poses.webp',
          'images/vijetha-icon-192.png',
          'images/vijetha-icon-512.png',
        ]),
      ),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith(prefix) && k !== cacheName).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const path = request.url.slice(scope.length);
  if (path.startsWith('api/') || request.headers.has('authorization')) return;
  const page = request.mode === 'navigate';
  if (!page && !/^(assets|images)\//.test(path)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const cached = await cache.match(page ? root : request);
      if (cached && !page) return cached;
      try {
        const response = await fetch(request);
        if (response.ok && !page && !response.headers.get('content-type')?.includes('text/html')) {
          await cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch {
        return cached || Response.error();
      }
    })(),
  );
});
