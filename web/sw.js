/* Học offline: ưu tiên mạng (luôn lấy bản mới sau mỗi lần deploy), mất mạng thì dùng bản đã lưu. */
const CACHE = 'hsk1-v5';
const SHELL = [
  './',
  'css/app.css',
  'js/app.mjs',
  'js/core.mjs',
  'js/speech.mjs',
  'data/hsk1.js',
  'icon.svg',
  'icon-maskable.svg',
  'manifest.webmanifest'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('hsk1-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname === '/api/tts') return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./')))
  );
});
