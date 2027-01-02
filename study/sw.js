/* ذاكرلي — شبكة الأول: البيلد الجديد مايتخباش ورا كاش قديم */
var CACHE = 'alowa-v753';
var SHELL = [
  'index.html',
  'app.css?v=699',
  'app.js?v=699',
  'store.js?v=699',
  'extras.js?v=699',
  'ludo.js?v=464',
  'data/publish-dates.js?v=464',
  'data/subjects.js?v=464',
  'data/content-ar.js?v=464',
  'data/content-bio.js?v=464',
  'data/content-exams.js?v=464',
  'data/camps.js',
  'data/camps-config.js',
  'data/camps-exams.js',
  'data/ministry-models.js',
  'assets/fonts/cairo-arabic.woff2',
  'assets/fonts/cairo-latin.woff2',
  'img/zakerly-icon-192.png',
  'img/zakerly-lockup-120.png',
  'img/zakerly-wordmark-gold.png',
  'img/zakerly-favicon-32.png',
  'icons/logo-72.png'
];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
    var list = await self.clients.matchAll({ type: 'window' });
    list.forEach(function (c) { try { c.navigate(c.url); } catch (err) {} });
  })());
});

function networkFirst(req, cacheKey) {
  return fetch(req, { cache: 'no-store' }).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(cacheKey || req, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(cacheKey || req).then(function (hit) { return hit || Response.error(); });
  });
}

function cacheFirst(req) {
  return caches.match(req).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, 'index.html')); return; }
  /* فيديوهات المنصة: سيبها للمتصفح — الكاش بيكسر التقديم والتقطيع */
  if (req.destination === 'video' || /\.(mp4|webm|m4v|mov)$/i.test(url.pathname) || req.headers.get('range')) return;
  /* طلبات السيرفر (سوبابيز) ماتتخزنش في الكاش — بيانات الطالب لازم تبقى حديثة */
  if (url.origin !== location.origin) return;

  if (/\.(js|css|html)$/.test(url.pathname)) { e.respondWith(networkFirst(req)); return; }
  if (/\.(woff2?|png|jpg|jpeg|webp|svg|ico)$/.test(url.pathname)) { e.respondWith(cacheFirst(req)); return; }
  e.respondWith(networkFirst(req));
});


/* إشعارات الدروس الجديدة (Web Push) */
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: 'ذاكرلي', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'ذاكرلي', {
    body: d.body || '', icon: 'img/zakerly-icon-192.png', badge: 'img/zakerly-icon-192.png', tag: d.tag || undefined, dir: 'rtl', lang: 'ar',
    data: { url: d.url || './#/notifs' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = new URL((e.notification.data && e.notification.data.url) || './#/notifs', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.indexOf(self.registration.scope) === 0 && 'focus' in list[i]) {
        return list[i].focus().then(function (c) { try { c.navigate(url); } catch (err) {} return c; });
      }
    }
    return self.clients.openWindow(url);
  }));
});

/* deploy-retrigger 1798363836 */
