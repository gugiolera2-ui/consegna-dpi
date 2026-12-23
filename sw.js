/* tiene una copia della pagina sul telefono: prima la rete, senza rete la copia */
const NOME = 'consegna-dpi-3';
self.addEventListener('install', e => e.waitUntil(caches.open(NOME).then(c => c.addAll(['./', 'index.html', 'comuni.js', 'manifest.webmanifest', 'icona-192.png', 'icona-512.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== NOME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const copia = r.clone(); caches.open(NOME).then(c => c.put(e.request, copia)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
