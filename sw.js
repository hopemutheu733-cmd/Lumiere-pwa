const CACHE = 'lumiere-v25';
const FILES = [
  './',
  './index.html',
  './student.html',
  './style.css',
  './app.js',
  './weekly-plan.js',
  './cloud.js',
  './profiles.js',
  './student.js',
  './curriculum.js',
  './progress.js',
  './notes.js',
  './styles.css',
  './manifest.webmanifest',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

// Remove old Lumiere caches after an update
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('lumiere-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Serve the saved copy at once, then refresh it in the background
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  const cache = caches.open(CACHE);
  const network = fetch(e.request.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await cache).put(e.request, res.clone());
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  e.respondWith(cache.then(async c =>
    (await c.match(e.request, { ignoreSearch: true })) || network));
});
