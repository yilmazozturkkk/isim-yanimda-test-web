// Çınar Yanımda — yükleme ve güncelleme köprüsü (2026-12-15).
// Flutter tarafı window.iyPwa üzerinden okur. Yükleme istemi YALNIZCA
// tarayıcının gerçek beforeinstallprompt olayıyla gösterilir (sahte istem yok).
(function () {
  var istem = null, bekleyen = null, dinleyiciler = [], guncellemeIstendi = false;
  function bildir() { dinleyiciler.forEach(function (f) { try { f(); } catch (_) {} }); }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); istem = e; bildir(); });
  window.addEventListener('appinstalled', function () { istem = null; bildir(); });
  var ua = navigator.userAgent || '';
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  window.iyPwa = {
    standalone: function () { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; },
    ios: function () { return ios; },
    iosSafari: function () { return ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua); },
    android: function () { return /Android/.test(ua); },
    canInstall: function () { return istem !== null; },
    install: function () {
      if (!istem) return Promise.resolve('unavailable');
      var e = istem; istem = null; e.prompt();
      return e.userChoice.then(function (c) { bildir(); return c && c.outcome || 'dismissed'; });
    },
    updateReady: function () { return bekleyen !== null; },
    applyUpdate: function () { if (bekleyen) { guncellemeIstendi = true; bekleyen.postMessage('SKIP_WAITING'); } },
    onChange: function (f) { dinleyiciler.push(f); }
  };
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    var yenilendi = false;
    // 2026-12-18: Yeni yayın KULLANICI YENİLEMEDEN uygulanır. Güvenli an:
    //   * sekme arka plandaysa hemen;
    //   * öndeyse kullanıcı 15 sn etkileşimsizse VE bir metin alanında
    //     yazmıyorsa (doldurulan form kaybolmaz).
    //   * Her iki durumda da son 10 dk içinde bir metin alanına yazılmışsa
    //     BEKLENİR: Flutter yalnızca odaktaki alan için DOM girişi oluşturur;
    //     yarım form başka sekmeye geçilince ya da odak alandan çıkınca JS'ten
    //     görünmez (2026-12-18 tarayıcı denetimi).
    // "Yenile" düğmesi anında geçiş için durur. İlk kurulumdaki
    // clients.claim() sayfayı yenilemez (guncellemeIstendi yalnızca burada).
    var sonEtkilesim = Date.now();
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ad) {
      window.addEventListener(ad, function () { sonEtkilesim = Date.now(); }, { capture: true, passive: true });
    });
    var sonYazma = 0, YAZMA_KORUMASI = 10 * 60 * 1000;
    function alanMi(a) { return !!a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable); }
    ['keydown', 'input', 'paste'].forEach(function (ad) {
      window.addEventListener(ad, function (e) { if (alanMi(e.target)) sonYazma = Date.now(); }, { capture: true, passive: true });
    });
    function yaziyor() {
      var a = document.activeElement;
      return !!a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable);
    }
    function guvenliyse() {
      if (!bekleyen || guncellemeIstendi) return;
      if (Date.now() - sonYazma < YAZMA_KORUMASI) return;
      if (document.hidden || (Date.now() - sonEtkilesim > 15000 && !yaziyor())) {
        window.iyPwa.applyUpdate();
      }
    }
    setInterval(guvenliyse, 5000);
    document.addEventListener('visibilitychange', guvenliyse);
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (guncellemeIstendi && !yenilendi) { yenilendi = true; location.reload(); } });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (kayit) {
        function izle(w) {
          if (!w) return;
          w.addEventListener('statechange', function () {
            if (w.state === 'installed' && navigator.serviceWorker.controller) { bekleyen = w; bildir(); }
          });
        }
        if (kayit.waiting && navigator.serviceWorker.controller) { bekleyen = kayit.waiting; bildir(); }
        izle(kayit.installing);
        kayit.addEventListener('updatefound', function () { izle(kayit.installing); });
        // Yeni yayın en geç ~1 dk içinde ve sekmeye dönülünce hemen algılanır
        // (sw.js no-cache; değişmediyse 304, maliyet çok düşük).
        function ara() { kayit.update().catch(function () {}); }
        setInterval(ara, 60 * 1000);
        document.addEventListener('visibilitychange', function () { if (!document.hidden) ara(); });
      }).catch(function () {});
    });
  }
})();
