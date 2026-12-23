const CACHE = 'ucip-v112';
const ASSETS = [
  './', './index.html', './compat_data.js', './logo.svg', './algorithms.js', './manifest.json',
  './apple-touch-icon.png', './icon-192.png', './icon-512.png',
  './drugs/drugs_master.js', './drugs/drugs_sources.js', './search_syn.js', './renal_data.js', './interactions.js', './emergency_data.js', './perfusion_data.js',
  './drugs/drugs_emergencia.js', './drugs/drugs_sedacao.js',
  './drugs/drugs_vasoactivos.js', './drugs/drugs_cardiovascular.js',
  './drugs/drugs_antibioticos.js', './drugs/drugs_antiepilepticos.js',
  './drugs/drugs_respiratorio.js', './drugs/drugs_corticoides.js',
  './drugs/drugs_gastroenterologia.js', './drugs/drugs_endocrino.js',
  './drugs/drugs_electroliticos.js', './drugs/drugs_neonatologia.js',
  './drugs/drugs_oncologia.js',
  './fonts/newsreader.woff2', './fonts/plex-400.woff2', './fonts/plex-500.woff2',
  './fonts/plex-600.woff2', './fonts/plex-700.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ASSETS.map(u => fetch(new Request(u, {cache: 'reload'})).then(r => { if (r.ok) return c.put(u, r); })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks =>
    Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request, {cache: 'no-cache'}).then(res => {
      const clone = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
