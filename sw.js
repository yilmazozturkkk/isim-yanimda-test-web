// Çınar Yanımda service worker (2026-12-15).
// - Ağ öncelikli: her istek önce ağdan; ağ yoksa son başarılı kopya, o da
//   yoksa çevrimdışı sayfası. Böylece eski sürüm kalıcı olarak takılı kalmaz.
// - Yalnızca aynı kökenli GET istekleri; Supabase/API istekleri ve diğer
//   kökenler hiç önbelleğe alınmaz (kişisel veri saklanmaz).
// - Yeni sürüm: derleme betiği SURUM değerini her derlemede değiştirir;
//   tarayıcı yeni çalışanı "bekleyen" olarak kurar, uygulama "Yeni sürüm
//   hazır · Yenile" gösterir; kullanıcı onaylayınca SKIP_WAITING ile geçilir.
const SURUM = 'cad183740fca';
const ONBELLEK = 'iy-' + SURUM;
// Sayfanın istediği adresle BİREBİR aynı olmalı: farklı sorgu ikinci indirme demektir (PERF-005).
const ONCEDEN = ['offline.html', 'icons/Icon-192.png', 'favicon.svg?v=5', 'icons/cinar-mark-light.png', 'icons/cinar-mark-dark.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(ONBELLEK).then((c) => c.addAll(ONCEDEN)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('iy-') && k !== ONBELLEK) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(ONBELLEK);
    try {
      // 2026-12-16: HTTP önbelleğindeki (GitHub Pages max-age=600) eski
      // kopya yerine sunucuya sorulur (ETag; değişmediyse 304). Yeni yayın
      // açılışta hemen gelir; kullanıcıdan önbellek temizlemesi istenmez.
      // Gezinme isteği RequestInit ile kopyalanamaz; adresle alınır.
      const yanit = r.mode === 'navigate'
        ? await fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' })
        : await fetch(r, { cache: 'no-cache' });
      // REL-004: yeni yayından sonra eski modül parçası istenirse barındırma 200 ile
      // index.html döndürür. HTML kod yerine verilmez ve önbelleğe yazılmaz.
      if (r.destination === 'script' && /text\/html/i.test(yanit.headers.get('content-type') || '')) return Response.error();
      if (yanit.ok && yanit.type === 'basic') c.put(r, yanit.clone());
      return yanit;
    } catch (_) {
      const eski = await c.match(r, { ignoreSearch: r.mode === 'navigate' });
      if (eski) return eski;
      if (r.mode === 'navigate') return (await c.match('./')) || (await c.match('offline.html'));
      return Response.error();
    }
  })());
});
