// Makes Weather Pal always open the newest version from GitHub, and open at all when there is no signal.
// Weather and map data never go through here; they always come straight from the internet.
const CACHE = 'weather-pal-v1';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'no-cache' }))))); self.skipWaiting(); });
// all the Pal apps share one web address, so only ever clear this app's own saved copies
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('weather-pal-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r.mode === 'navigate' ? './' : r.url, copy))); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(r.mode === 'navigate' ? './' : r.url)).then(m => m || Response.error())));
});
