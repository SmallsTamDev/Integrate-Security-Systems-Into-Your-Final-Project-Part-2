// Versioning for cache
const CACHE_VERSION = 'v1';
const PRECACHE = `precache-${CACHE_VERSION}`;
const RUNTIME = `runtime-${CACHE_VERSION}`;

// Files to precache (your app shell)
const PRECACHE_URLS = [
  '/', 
  '/index.html',
  '/manifest.json',
  '/icons/android-chrome-192x192.png',
  '/icons/android-chrome-512x512.png',
  '/icons/apple-touch-icon.png',
  '/icons/favicon-32x32.png',
  '/icons/favicon-16x16.png'
  // Add built asset paths like /static/js/main.[hash].js and /static/css/main.[hash].css if not injected automatically
];

// Install event: cache app shell
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(PRECACHE).then(cache => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

// Activate event: clean up old caches
self.addEventListener('activate', event => {
  const keep = [PRECACHE, RUNTIME];
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => (keep.includes(k) ? null : caches.delete(k))))
    )
  );
  self.clients.claim();
});

// Fetch event: runtime caching
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle GET requests
  if (request.method !== 'GET') return;

  // Example: cache-first for images
  if (url.pathname.endsWith('.png') || url.pathname.endsWith('.jpg')) {
    event.respondWith(
      caches.open(RUNTIME).then(cache =>
        cache.match(request).then(cached =>
          cached ||
          fetch(request).then(response => {
            cache.put(request, response.clone());
            return response;
          }).catch(() => cached)
        )
      )
    );
    return;
  }

  // Network-first for API calls
  if (url.hostname.includes('api.themoviedb.org')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          return caches.open(RUNTIME).then(cache => {
            cache.put(request, response.clone());
            return response;
          });
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Default: stale-while-revalidate
  event.respondWith(
    caches.open(RUNTIME).then(cache =>
      cache.match(request).then(cached => {
        const fetchPromise = fetch(request).then(response => {
          cache.put(request, response.clone());
          return response;
        }).catch(() => cached);
        return cached || fetchPromise;
      })
    )
  );
});