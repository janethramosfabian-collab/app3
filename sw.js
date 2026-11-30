/* MyBlasting · service worker: deja la app disponible sin internet después de la primera visita. */
const C = 'myblasting-1.3.0';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(m => {
    const red = fetch(e.request).then(r => { if (r && r.ok) { const c2 = r.clone(); caches.open(C).then(c => c.put(e.request, c2)); } return r; }).catch(() => m);
    return m || red;
  }));
});
