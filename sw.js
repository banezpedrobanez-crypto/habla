/* Diseñado y desarrollado por Pedro Bañez Paucar (PB) - 2026 */
const CACHE = 'habla-v6', BIG = 'habla-vendor-v1';
const FILES = ['./', './index.html', './styles.css', './core.js', './gaze.js', './hablar.js', './expresar.js', './ingles.js', './cero.js', './app.js', './manifest.json', './icon-192.png', './icon-512.png', './fonts/sora.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('habla-') && k !== CACHE && k !== BIG).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Los archivos grandes de la cámara se bajan una sola vez
  if (url.pathname.includes('/vendor/')) {
    e.respondWith(caches.open(BIG).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  // Red primero (para recibir mejoras), caché si no hay internet
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
