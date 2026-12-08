/* Phi — cache hors connexion. À chaque publication : changer VERSION ici ET APP_VERSION dans app.js (même date). */
const VERSION = 'phi-2026-12-08a';
const FICHIERS = [
  './', 'index.html', 'style.css', 'app.js', 'moteur.js', 'manifest.webmanifest',
  'contenu/materiaux.js', 'contenu/bases.js', 'contenu/hygrothermie.js', 'contenu/biosources.js', 'contenu/bioclimatique.js',
  'icons/favicon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req).catch(() => caches.match('index.html'))));
});
