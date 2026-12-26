/* Dr. Funmilola Olabisi PWA service worker — v2.9 */
const CACHE_PREFIX = 'dr-olufunmi-olabisi-';
const CACHE_VERSION = 'v2.9';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;
const BASE = self.registration.scope;
const CORE_PATHS = [
  './', './index.html', './about.html', './expertise.html', './experience.html',
  './speaking.html', './insights.html', './insight-invisible-architecture.html',
  './insight-records-to-insight.html', './insight-institutional-integrity.html',
  './projects.html', './achievements.html', './contact.html', './privacy.html',
  './search.html', './thank-you.html', './offline.html', './search-index.json',
  './css/site.css', './js/site.js', './js/site-config.js', './js/search.js',
  './manifest.webmanifest', './assets/favicon.svg', './assets/icons/icon-192.png',
  './assets/icons/icon-512.png', './assets/icons/icon-maskable-512.png',
  './assets/images/whatsapp-icon.png'
];
const absolute = path => new URL(path, BASE).toString();
const isCacheable = response => response && response.status === 200 && response.type === 'basic';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const urls = CORE_PATHS.map(absolute);
    await cache.addAll(urls);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return; // Never intercept form submissions or other writes.
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Leave third-party services to the browser.

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cacheURL = new URL(url.pathname, self.location.origin).toString(); // Ignore query parameters for page caching.
      const cacheKey = new Request(cacheURL, { method: 'GET' });
      try {
        const response = await fetch(request);
        if (isCacheable(response)) await cache.put(cacheKey, response.clone());
        return response;
      } catch (error) {
        return (await cache.match(cacheKey)) || (await cache.match(absolute('./offline.html')))
          || new Response('You are offline. Please reconnect and try again.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }
    })());
    return;
  }

  // Cache-first for same-origin static resources; refresh successful responses.
  const cachePromise = caches.open(CACHE_NAME);
  const networkPromise = cachePromise.then(cache => fetch(request).then(async response => {
    if (isCacheable(response)) await cache.put(request, response.clone());
    return response;
  }));
  event.waitUntil(networkPromise.catch(() => undefined));
  event.respondWith(cachePromise.then(async cache => {
    const cached = await cache.match(request);
    if (cached) return cached;
    try { return await networkPromise; }
    catch (error) { return new Response('', { status: 504, statusText: 'Gateway Timeout' }); }
  }));
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
