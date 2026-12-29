// Garde toute l'app dans le téléphone. Changer VERSION à chaque mise à jour.
const VERSION = 'guide-photo-7';
const FILES = ['./', 'index.html', 'style.css', 'data.js', 'progres.js', 'comprendre.js', 'schema.js', 'app.js',
  'manifest.webmanifest', 'icone-sauge-180.png', 'icone-sauge-192.png', 'icone-sauge-512.png',
  'img/foc0.jpg', 'img/foc1.jpg', 'img/foc2.jpg', 'img/iso0.jpg', 'img/iso1.jpg', 'img/iso2.jpg', 'img/lum0.jpg', 'img/lum1.jpg', 'img/lum2.jpg', 'img/ouv0.jpg', 'img/ouv1.jpg', 'img/ouv2.jpg', 'img/vit0.jpg', 'img/vit1.jpg', 'img/vit2.jpg', 'img/zoom0.jpg', 'img/zoom1.jpg', 'img/zoom2.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('guide-photo-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c =>
    await c.match(e.request, {ignoreSearch: true})
    || (e.request.mode === 'navigate' && await c.match('./'))
    || fetch(e.request)));
});
