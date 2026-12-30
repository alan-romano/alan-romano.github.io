// Service Worker — Cache-first for assets, Network-first for HTML
const CACHE_VERSION = 'v3';
const CACHE_NAME = `alan-romano-site-${CACHE_VERSION}`;

const ASSET_EXTENSIONS = ['.css', '.js', '.png', '.jpg', '.jpeg', '.avif', '.webp', '.ico', '.pdf', '.svg', '.woff', '.woff2'];

function isAssetRequest(url) {
  return ASSET_EXTENSIONS.some(ext => url.pathname.endsWith(ext));
}

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  if (event.request.method !== 'GET') return;

  if (isAssetRequest(url)) {
    // Cache-first for static assets
    event.respondWith(
      caches.match(event.request).then(cached =>
        cached || fetch(event.request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        })
      )
    );
  } else {
    // Network-first for HTML pages
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
  }
});
