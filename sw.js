// Fret Reflex service worker: works offline, and always tries the network first for the app page
// so a refresh picks up the newest version. Bump VERSION with APP_VERSION in index.html.
const VERSION = '0.1.3';
const CACHE = 'fretreflex-' + VERSION;
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'uke-icon-180.png', 'uke-icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.searchParams.has('v')) return; // update checks always go straight to the network
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  const keep = res => {
    if (res && res.ok && !url.search) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  };
  if (isPage) {
    // Network first, saved copy when offline
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(keep)
      .catch(() => caches.match(req).then(hit => hit || caches.match('index.html') || caches.match('./'))));
  } else {
    // Saved copy first, refreshed in the background
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(keep).catch(() => hit);
      return hit || net;
    }));
  }
});
