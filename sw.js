/* Service worker: ใช้งานออฟไลน์ (network-first แล้วสำรองด้วยแคช) */
const CACHE = 'english-quest-v12';
const FILES = ['./', 'index.html', 'css/style.css', 'manifest.json', 'icon.svg',
  'js/data-vocab.js', 'js/data-situations-1.js', 'js/data-situations-2.js', 'js/data-vocab-2.js', 'js/data-vocab-3.js', 'js/data-vocab-4.js', 'js/data-situations-5.js', 'js/data-situations-3.js', 'js/data-situations-4.js', 'js/data-emoji.js', 'js/data-icons.js', 'js/data-art.js', 'js/data-reading.js',
  'js/core.js', 'js/engine.js', 'js/games.js', 'js/ui.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return res; }).catch(() => caches.match(r,{ignoreSearch:true}).then(m => m || caches.match('index.html'))));
});
