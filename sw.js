// Shuffler service worker — gerçek çevrimdışı çalışma için.
// Sayfanın kendisini, manifest'i, ikonları ve (ilk çevrimiçi ziyarette) yazı tiplerini
// önbelleğe alır; sonraki ziyaretlerde internet olmasa bile açılabilsin diye.
const CACHE = 'shuffler-26.9';
const PRECACHE_URLS = [
  self.registration.scope,
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-512-maskable.png',
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.all(
      PRECACHE_URLS.map(u => fetch(u, { cache: 'no-store' }).then(r => { if (r && r.ok) return c.put(u, r); }).catch(() => {}))
    ))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // Sayfanın kendisi (ana ekrandan/linkten açılış): çevrimiçiyse güncelini al ve önbelleğe
  // yaz, çevrimdışıysa en son önbelleğe alınanı göster — "gerçekten" çevrimdışı çalışsın diye.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { caches.open(CACHE).then(c => c.put(self.registration.scope, res.clone())); return res; })
        .catch(() => caches.match(self.registration.scope).then(r => r || caches.match(req)))
    );
    return;
  }

  // Diğer her şey (ikonlar, manifest, Google Fonts css/woff2 dosyaları vb.):
  // önce önbellekten göster (hızlı), arka planda tazele; hiç önbellekte yoksa ağdan al ve sakla.
  e.respondWith(
    caches.match(req).then(cached => {
      const fetchPromise = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) caches.open(CACHE).then(c => c.put(req, res.clone()));
        return res;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
