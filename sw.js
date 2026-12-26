const CACHE = 'lumiere-v32';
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
  './timer-ui.js',
  './timer-ui-adult.js',
  './styles.css',
  './manifest.webmanifest',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(new Request(f, { cache: 'reload' })))).then(() => c.addAll(['./', './index.html', './style.css', './app.js']))).then(() => self.skipWaiting()));
});

// Remove old Lumiere caches after an update
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('lumiere-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Prefer fresh HTML on navigation, and fall back to the saved copy offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  const cachePromise = caches.open(CACHE);
  const networkPromise = cachePromise.then(cache =>
    fetch(e.request, { cache: 'no-cache' }).then(async response => {
      if (response.ok) await cache.put(e.request, response.clone());
      return response;
    })
  );
  if (e.request.mode !== 'navigate') e.waitUntil(networkPromise.catch(() => {}));

  e.respondWith((async () => {
    const cache = await cachePromise;
    const cached = await cache.match(e.request, { ignoreSearch: true });
    if (e.request.mode === 'navigate' || !cached) {
      try {
        return await networkPromise;
      } catch {
        if (cached) return cached;
        // Offline and this exact address was not saved: open the matching page
        if (e.request.mode === 'navigate') {
          const page = e.request.url.includes('student') ? './student.html' : './index.html';
          const fallback = await cache.match(page);
          if (fallback) return fallback;
        }
        throw new Error('No network response or cached page is available.');
      }
    }
    return cached;
  })());
});
