/* منصة علوه — كاش خفيف عشان تشتغل والباقة ضعيفة */
var CACHE = 'alowa-v6';
var FILES = [
  './',
  'index.html',
  'app.css',
  'app.js',
  'data/subjects.js',
  'data/content-ar.js',
  'data/content-bio.js',
  'assets/fonts/cairo-arabic.woff2',
  'assets/fonts/cairo-latin.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return; /* يوتيوب بره الكاش */
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return caches.match('index.html'); });
    })
  );
});
