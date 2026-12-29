// Makes Weather Pal always open the newest version from GitHub, and open at all when there is no signal.
// Also keeps pictures that never change, so they are only downloaded once: land photos, map pieces, fonts and
// radar and cloud pictures that carry their own time. Everything else (warnings, the forecast,
// which picture is newest) is left alone and always comes straight from the internet.
const CACHE = 'weather-pal-v1';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const HOUR = 36e5, DAY = 24 * HOUR;
// [name, address, how long to keep, most pictures to keep]
const KEEP = [
  ['weather-pal-pics-sky', /^https:\/\/mesonet\.agron\.iastate\.edu\/cache\/tile\.py\/1\.0\.0\/(mrms|ridge)::[\w-]+-\d{12}\/\d+\/\d+\/\d+\.png$/, 5 * HOUR, 2500],
  ['weather-pal-pics-clouds', /^https:\/\/satellitemaps\.nesdis\.noaa\.gov\/.+\/exportImage\?.*&time=\d+&/, 5 * HOUR, 80],
  ['weather-pal-pics-land', /^https:\/\/(tiles\.maps\.eox\.at\/wmts\/|basemap\.nationalmap\.gov\/arcgis\/rest\/services\/USGSImageryOnly\/MapServer\/tile\/)/, 90 * DAY, 800],
  ['weather-pal-pics-map', /^https:\/\/(tiles\.openfreemap\.org\/(planet\/[^/]+\/\d+\/|fonts\/)|mesonet\.agron\.iastate\.edu\/c\/tile\.py\/1\.0\.0\/uscounties\/)/, 60 * DAY, 700],
  ['weather-pal-pics-list', /^https:\/\/tiles\.openfreemap\.org\/planet$/, 2 * DAY, 2],
  ['weather-pal-pics-app', /^https:\/\/(cdn\.jsdelivr\.net\/npm\/maplibre-gl@|fonts\.gstatic\.com\/|fonts\.googleapis\.com\/css)/, 90 * DAY, 60],
];
const age = m => Date.now() - (+m.headers.get('x-saved') || 0);

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'no-cache' }))))); self.skipWaiting(); });
// all the Pal apps share one web address, so only ever clear this app's own saved copies
self.addEventListener('activate', e => {
  const mine = [CACHE, ...KEEP.map(k => k[0])];
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('weather-pal-') && !mine.includes(n)).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

// drop what is too old, then the oldest ones over the limit
const waiting = {};
function tidy([name, , keep, most]) {
  return waiting[name] = waiting[name] || new Promise(r => setTimeout(r, 8000)).then(async () => {
    delete waiting[name];
    if (!await caches.has(name)) return;
    const c = await caches.open(name), all = await c.keys();
    let i = 0;
    for (; i < all.length; i++) {
      if (all.length - i <= most) { const m = await c.match(all[i]); if (m && age(m) < keep) break; }
      await c.delete(all[i]);
    }
  }).catch(() => {});
}
async function save(rule, url, res) {
  try {
    const body = await res.blob(), h = new Headers(res.headers);
    if (!body.size) return;
    h.delete('content-encoding'); h.delete('content-length'); h.delete('vary'); h.set('x-saved', Date.now());
    await (await caches.open(rule[0])).put(url, new Response(body, { headers: h }));
    await tidy(rule);
  } catch (e) { /* phone is full or the download was cut short: just do without the saved copy */ }
}
async function kept(e, rule) {
  const r = e.request;
  let old = null;
  try { if (await caches.has(rule[0])) old = await (await caches.open(rule[0])).match(r.url); } catch (x) { /* saved copies not available */ }
  if (old && age(old) < rule[2]) return old;
  try {
    // scripts and styles are normally hidden from this file, so ask for a readable copy first
    const res = r.mode === 'no-cors' ? await fetch(r.url, { mode: 'cors', credentials: 'omit' }).catch(() => fetch(r)) : await fetch(r);
    if (res.status === 200 && res.type !== 'opaque') e.waitUntil(save(rule, r.url, res.clone()));
    return res;
  } catch (x) { if (old) return old; throw x; }
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (new URL(r.url).origin !== location.origin) {
    const rule = KEEP.find(k => k[1].test(r.url));
    if (rule) e.respondWith(kept(e, rule));
    return;
  }
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r.mode === 'navigate' ? './' : r.url, copy))); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(r.mode === 'navigate' ? './' : r.url)).then(m => m || Response.error())));
});
