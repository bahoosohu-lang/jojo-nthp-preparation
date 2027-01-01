// Jojo NTHP — offline cache (keeps the app working without internet)
const CACHE = 'jojo-nthp-v5';
const PRECACHE = [
  './',
  './index.html',
  './materials/english.html',
  './materials/practice.html',
  './materials/maths.html',
  './materials/other.html',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Inter:wght@300;400;500;600;700;800&family=Noto+Naskh+Arabic:wght@500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(PRECACHE.map(async url => {
      try {
        const isLocal = !url.startsWith('http');
        const res = await fetch(new Request(url, isLocal ? {} : { mode: 'no-cors' }));
        await cache.put(url, res);
      } catch (e) { /* skip, will be cached on first use */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('jojo-nthp-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Database traffic is handled by Firebase itself (it has its own offline storage)
  if (url.hostname === 'firestore.googleapis.com' || url.hostname.endsWith('firebaseio.com')) return;

  // Pages: try the internet first (to get updates), fall back to saved copy when offline
  if (req.mode === 'navigate' && !url.pathname.includes('/materials/')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put('./index.html', res.clone());
        return res;
      } catch (e) {
        return (await cache.match(req)) || (await cache.match('./index.html')) || (await cache.match('./'));
      }
    })());
    return;
  }

  // Everything else: use saved copy instantly, refresh it in the background
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    const network = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => cached);
    return cached || network;
  })());
});
