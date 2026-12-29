/* براعم - offline cache */
var CACHE = 'baraem-atfal-v15';

var CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js?v=15',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

/* كل مقاطع الصوت المدمجة: تتخزن مع التطبيق عشان يشتغل من غير نت.
   فيديوهات يوتيوب وصورها المصغّرة مش هنا بالعمد: دي أونلاين بس،
   والـ fetch تحت بيتجاهل أي حاجة مش من نفس الموقع فمش بتتخزن. */
var AUDIO = [
  './audio/quran/s1-v1-a.mp3',
  './audio/quran/s1-v1-b.mp3',
  './audio/quran/s1-v2-a.mp3',
  './audio/quran/s1-v2-b.mp3',
  './audio/quran/s1-v3-a.mp3',
  './audio/quran/s1-v3-b.mp3',
  './audio/quran/s1-v4-a.mp3',
  './audio/quran/s1-v4-b.mp3',
  './audio/quran/s1-v5-a.mp3',
  './audio/quran/s1-v5-b.mp3',
  './audio/quran/s1-v6-a.mp3',
  './audio/quran/s1-v6-b.mp3',
  './audio/quran/s1-v7-a.mp3',
  './audio/quran/s1-v7-b.mp3',
  './audio/quran/s103-v1-a.mp3',
  './audio/quran/s103-v1-b.mp3',
  './audio/quran/s103-v2-a.mp3',
  './audio/quran/s103-v2-b.mp3',
  './audio/quran/s103-v3-a.mp3',
  './audio/quran/s103-v3-b.mp3',
  './audio/quran/s105-v1-a.mp3',
  './audio/quran/s105-v1-b.mp3',
  './audio/quran/s105-v2-a.mp3',
  './audio/quran/s105-v2-b.mp3',
  './audio/quran/s105-v3-a.mp3',
  './audio/quran/s105-v3-b.mp3',
  './audio/quran/s105-v4-a.mp3',
  './audio/quran/s105-v4-b.mp3',
  './audio/quran/s105-v5-a.mp3',
  './audio/quran/s105-v5-b.mp3',
  './audio/quran/s106-v1-a.mp3',
  './audio/quran/s106-v1-b.mp3',
  './audio/quran/s106-v2-a.mp3',
  './audio/quran/s106-v2-b.mp3',
  './audio/quran/s106-v3-a.mp3',
  './audio/quran/s106-v3-b.mp3',
  './audio/quran/s106-v4-a.mp3',
  './audio/quran/s106-v4-b.mp3',
  './audio/quran/s107-v1-a.mp3',
  './audio/quran/s107-v1-b.mp3',
  './audio/quran/s107-v2-a.mp3',
  './audio/quran/s107-v2-b.mp3',
  './audio/quran/s107-v3-a.mp3',
  './audio/quran/s107-v3-b.mp3',
  './audio/quran/s107-v4-a.mp3',
  './audio/quran/s107-v4-b.mp3',
  './audio/quran/s107-v5-a.mp3',
  './audio/quran/s107-v5-b.mp3',
  './audio/quran/s107-v6-a.mp3',
  './audio/quran/s107-v6-b.mp3',
  './audio/quran/s107-v7-a.mp3',
  './audio/quran/s107-v7-b.mp3',
  './audio/quran/s108-v1-a.mp3',
  './audio/quran/s108-v1-b.mp3',
  './audio/quran/s108-v2-a.mp3',
  './audio/quran/s108-v2-b.mp3',
  './audio/quran/s108-v3-a.mp3',
  './audio/quran/s108-v3-b.mp3',
  './audio/quran/s109-v1-a.mp3',
  './audio/quran/s109-v1-b.mp3',
  './audio/quran/s109-v2-a.mp3',
  './audio/quran/s109-v2-b.mp3',
  './audio/quran/s109-v3-a.mp3',
  './audio/quran/s109-v3-b.mp3',
  './audio/quran/s109-v4-a.mp3',
  './audio/quran/s109-v4-b.mp3',
  './audio/quran/s109-v5-a.mp3',
  './audio/quran/s109-v5-b.mp3',
  './audio/quran/s109-v6-a.mp3',
  './audio/quran/s109-v6-b.mp3',
  './audio/quran/s110-v1-a.mp3',
  './audio/quran/s110-v1-b.mp3',
  './audio/quran/s110-v2-a.mp3',
  './audio/quran/s110-v2-b.mp3',
  './audio/quran/s110-v3-a.mp3',
  './audio/quran/s110-v3-b.mp3',
  './audio/quran/s111-v1-a.mp3',
  './audio/quran/s111-v1-b.mp3',
  './audio/quran/s111-v2-a.mp3',
  './audio/quran/s111-v2-b.mp3',
  './audio/quran/s111-v3-a.mp3',
  './audio/quran/s111-v3-b.mp3',
  './audio/quran/s111-v4-a.mp3',
  './audio/quran/s111-v4-b.mp3',
  './audio/quran/s111-v5-a.mp3',
  './audio/quran/s111-v5-b.mp3',
  './audio/quran/s112-v1-a.mp3',
  './audio/quran/s112-v1-b.mp3',
  './audio/quran/s112-v2-a.mp3',
  './audio/quran/s112-v2-b.mp3',
  './audio/quran/s112-v3-a.mp3',
  './audio/quran/s112-v3-b.mp3',
  './audio/quran/s112-v4-a.mp3',
  './audio/quran/s112-v4-b.mp3',
  './audio/quran/s113-v1-a.mp3',
  './audio/quran/s113-v1-b.mp3',
  './audio/quran/s113-v2-a.mp3',
  './audio/quran/s113-v2-b.mp3',
  './audio/quran/s113-v3-a.mp3',
  './audio/quran/s113-v3-b.mp3',
  './audio/quran/s113-v4-a.mp3',
  './audio/quran/s113-v4-b.mp3',
  './audio/quran/s113-v5-a.mp3',
  './audio/quran/s113-v5-b.mp3',
  './audio/quran/s114-v1-a.mp3',
  './audio/quran/s114-v1-b.mp3',
  './audio/quran/s114-v2-a.mp3',
  './audio/quran/s114-v2-b.mp3',
  './audio/quran/s114-v3-a.mp3',
  './audio/quran/s114-v3-b.mp3',
  './audio/quran/s114-v4-a.mp3',
  './audio/quran/s114-v4-b.mp3',
  './audio/quran/s114-v5-a.mp3',
  './audio/quran/s114-v5-b.mp3',
  './audio/quran/s114-v6-a.mp3',
  './audio/quran/s114-v6-b.mp3',
  './audio/animal-01.mp3',
  './audio/animal-02.mp3',
  './audio/animal-03.mp3',
  './audio/animal-04.mp3',
  './audio/animal-05.mp3',
  './audio/animal-06.mp3',
  './audio/animal-07.mp3',
  './audio/animal-08.mp3',
  './audio/animal-09.mp3',
  './audio/animal-10.mp3',
  './audio/animal-11.mp3',
  './audio/animal-12.mp3',
  './audio/color-01.mp3',
  './audio/color-02.mp3',
  './audio/color-03.mp3',
  './audio/color-04.mp3',
  './audio/color-05.mp3',
  './audio/color-06.mp3',
  './audio/color-07.mp3',
  './audio/color-08.mp3',
  './audio/color-09.mp3',
  './audio/color-10.mp3',
  './audio/fruit-01.mp3',
  './audio/fruit-02.mp3',
  './audio/fruit-03.mp3',
  './audio/fruit-04.mp3',
  './audio/fruit-05.mp3',
  './audio/fruit-06.mp3',
  './audio/fruit-07.mp3',
  './audio/fruit-08.mp3',
  './audio/fruit-09.mp3',
  './audio/fruit-10.mp3',
  './audio/letter-01.mp3',
  './audio/letter-02.mp3',
  './audio/letter-03.mp3',
  './audio/letter-04.mp3',
  './audio/letter-05.mp3',
  './audio/letter-06.mp3',
  './audio/letter-07.mp3',
  './audio/letter-08.mp3',
  './audio/letter-09.mp3',
  './audio/letter-10.mp3',
  './audio/letter-11.mp3',
  './audio/letter-12.mp3',
  './audio/letter-13.mp3',
  './audio/letter-14.mp3',
  './audio/letter-15.mp3',
  './audio/letter-16.mp3',
  './audio/letter-17.mp3',
  './audio/letter-18.mp3',
  './audio/letter-19.mp3',
  './audio/letter-20.mp3',
  './audio/letter-21.mp3',
  './audio/letter-22.mp3',
  './audio/letter-23.mp3',
  './audio/letter-24.mp3',
  './audio/letter-25.mp3',
  './audio/letter-26.mp3',
  './audio/letter-27.mp3',
  './audio/letter-28.mp3',
  './audio/number-01.mp3',
  './audio/number-02.mp3',
  './audio/number-03.mp3',
  './audio/number-04.mp3',
  './audio/number-05.mp3',
  './audio/number-06.mp3',
  './audio/number-07.mp3',
  './audio/number-08.mp3',
  './audio/number-09.mp3',
  './audio/number-10.mp3',
  './audio/q-letter-01.mp3',
  './audio/q-letter-02.mp3',
  './audio/q-letter-03.mp3',
  './audio/q-letter-04.mp3',
  './audio/q-letter-05.mp3',
  './audio/q-letter-06.mp3',
  './audio/q-letter-07.mp3',
  './audio/q-letter-08.mp3',
  './audio/q-letter-09.mp3',
  './audio/q-letter-10.mp3',
  './audio/q-letter-11.mp3',
  './audio/q-letter-12.mp3',
  './audio/q-letter-13.mp3',
  './audio/q-letter-14.mp3',
  './audio/q-letter-15.mp3',
  './audio/q-letter-16.mp3',
  './audio/q-letter-17.mp3',
  './audio/q-letter-18.mp3',
  './audio/q-letter-19.mp3',
  './audio/q-letter-20.mp3',
  './audio/q-letter-21.mp3',
  './audio/q-letter-22.mp3',
  './audio/q-letter-23.mp3',
  './audio/q-letter-24.mp3',
  './audio/q-letter-25.mp3',
  './audio/q-letter-26.mp3',
  './audio/q-letter-27.mp3',
  './audio/q-letter-28.mp3',
  './audio/q-number-01.mp3',
  './audio/q-number-02.mp3',
  './audio/q-number-03.mp3',
  './audio/q-number-04.mp3',
  './audio/q-number-05.mp3',
  './audio/q-number-06.mp3',
  './audio/q-number-07.mp3',
  './audio/q-number-08.mp3',
  './audio/q-number-09.mp3',
  './audio/q-number-10.mp3',
  './audio/say-batal.mp3',
  './audio/say-bravo.mp3',
  './audio/say-garreb.mp3',
  './audio/say-hw-done.mp3',
  './audio/say-hw-next.mp3',
  './audio/say-hw-start.mp3',
  './audio/say-helw.mp3',
  './audio/say-shater.mp3',
  './audio/say-tamam.mp3',
  './audio/say-yalla.mp3',
  './audio/sec-animals.mp3',
  './audio/sec-colors.mp3',
  './audio/sec-fruits.mp3',
  './audio/sec-game.mp3',
  './audio/sec-homework.mp3',
  './audio/sec-letters.mp3',
  './audio/sec-numbers.mp3',
  './audio/sec-shapes.mp3',
  './audio/sec-transport.mp3',
  './audio/sec-videos.mp3',
  './audio/sec-veg.mp3',
  './audio/shape-01.mp3',
  './audio/shape-02.mp3',
  './audio/shape-03.mp3',
  './audio/shape-04.mp3',
  './audio/shape-05.mp3',
  './audio/shape-06.mp3',
  './audio/trans-01.mp3',
  './audio/trans-02.mp3',
  './audio/trans-03.mp3',
  './audio/trans-04.mp3',
  './audio/trans-05.mp3',
  './audio/trans-06.mp3',
  './audio/trans-07.mp3',
  './audio/trans-08.mp3',
  './audio/veg-01.mp3',
  './audio/veg-02.mp3',
  './audio/veg-03.mp3',
  './audio/veg-04.mp3',
  './audio/veg-05.mp3',
  './audio/veg-06.mp3',
  './audio/veg-07.mp3',
  './audio/veg-08.mp3'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(CORE).then(function () {
        /* مقطع ناقص مايوقفش التثبيت */
        return Promise.all(AUDIO.map(function (u) {
          return c.add(u).catch(function () { return null; });
        }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  /* stale-while-revalidate: فوري من الكاش، وتحديث في الخلفية */
  e.respondWith(
    caches.match(req).then(function (hit) {
      var fresh = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || fresh;
    })
  );
});
