/* AKME English service worker (patch13).
   Siempre pide a la red primero (así llegan las actualizaciones). Sin conexión usa lo descargado
   con el botón "Use without internet" (caché akme-offline-v1). */
const OFFC = 'akme-offline-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== OFFC) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(OFFC);
    try {
      const r = await fetch(req);
      if (r.ok && r.status === 200 && (req.mode === 'navigate' || await c.match(req, { ignoreSearch: true })))
        c.put(req.mode === 'navigate' ? 'index.html' : new URL(req.url).pathname.slice(1), r.clone());
      return r;
    } catch (err) {
      const hit = await c.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' && await c.match('index.html'));
      if (hit) return hit;
      throw err;
    }
  })());
});
