// Çınar Yanımda — talep fotoğrafı yardımcısı (web).
//
// pick(source, maxEdge): dosya/kamera seçtirir, cihazda küçültür ve yeniden
//   kodlar (WebP; tarayıcı WebP üretemezse JPEG). Yeniden kodlama EXIF/GPS
//   metaverisini düşürür; yön createImageBitmap(imageOrientation:'from-image')
//   ile korunur. Sonuç: {status:'ok', bytes, mime, width, height, originalBytes}
//   | {status:'cancelled'} | {status:'error', code, message}.
// upload(url, headers, bytes, mime, onProgress): XHR ile gönderir; gerçek
//   bayt ilerlemesi onProgress(gönderilen, toplam) ile bildirilir.
//   Sonuç: {status, body} (ağ hatasında status 0).
(function () {
  'use strict';

  var TARGET = 500 * 1024; // hedef üst sınır (yaklaşık 300–500 KB)
  var HARD = 900 * 1024; // sunucu sınırı 1 MB; pay bırakılır

  function choose(source) {
    return new Promise(function (resolve) {
      var input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      if (source === 'camera') input.setAttribute('capture', 'environment');
      input.style.position = 'fixed';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      var done = false;
      function finish(f) {
        if (done) return;
        done = true;
        window.removeEventListener('focus', onFocus);
        input.remove();
        resolve(f);
      }
      // Seçim penceresi kapatıldıysa (iptal) odak geri gelir; dosya yoksa iptal.
      function onFocus() {
        setTimeout(function () {
          if (!input.files || input.files.length === 0) finish(null);
        }, 800);
      }
      input.addEventListener('change', function () {
        finish(input.files && input.files[0] ? input.files[0] : null);
      });
      input.addEventListener('cancel', function () { finish(null); });
      window.addEventListener('focus', onFocus);
      input.click();
    });
  }

  function decode(file) {
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () {
        return decodeViaImg(file);
      });
    }
    return decodeViaImg(file);
  }

  function decodeViaImg(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  function toBlob(canvas, type, q) {
    return new Promise(function (resolve) {
      canvas.toBlob(function (b) { resolve(b); }, type, q);
    });
  }

  async function encode(src, w, h) {
    var canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, w, h);
    var best = null;
    var qualities = [0.82, 0.74, 0.66, 0.58];
    for (var i = 0; i < qualities.length; i++) {
      var b = await toBlob(canvas, 'image/webp', qualities[i]);
      // Safari eski sürümler WebP üretemez (PNG döner): JPEG'e geçilir.
      if (!b || b.type !== 'image/webp') {
        b = await toBlob(canvas, 'image/jpeg', qualities[i] + 0.04);
      }
      if (!b) continue;
      best = b;
      if (b.size <= TARGET) break;
    }
    canvas.width = 1;
    canvas.height = 1;
    return best;
  }

  async function pick(source, maxEdge) {
    var file = await choose(source);
    if (!file) return { status: 'cancelled' };
    var t = (file.type || '').toLowerCase();
    if (t && t.indexOf('image/') !== 0) {
      return { status: 'error', code: 'unsupported', message: 'Bu dosya bir fotoğraf değil. Lütfen JPEG, PNG, WebP ya da HEIC fotoğraf seçin.' };
    }
    if (file.size > 40 * 1024 * 1024) {
      return { status: 'error', code: 'too_large', message: 'Fotoğraf çok büyük (40 MB üstü).' };
    }
    var bmp;
    try {
      bmp = await decode(file);
    } catch (e) {
      return { status: 'error', code: 'decode', message: 'Fotoğraf açılamadı; dosya bozuk olabilir ya da bu tarayıcı bu biçimi desteklemiyor (ör. HEIC). Başka bir fotoğraf deneyin.' };
    }
    var sw = bmp.width || bmp.naturalWidth, sh = bmp.height || bmp.naturalHeight;
    if (!sw || !sh) return { status: 'error', code: 'decode', message: 'Fotoğraf açılamadı.' };
    var edge = maxEdge || 1600;
    var blob = null, w = 0, h = 0;
    // Hedefe sığmazsa kenar biraz küçültülerek yeniden denenir.
    var edges = [edge, Math.round(edge * 0.8), Math.round(edge * 0.64)];
    for (var i = 0; i < edges.length; i++) {
      var scale = Math.min(1, edges[i] / Math.max(sw, sh));
      w = Math.max(1, Math.round(sw * scale));
      h = Math.max(1, Math.round(sh * scale));
      blob = await encode(bmp, w, h);
      if (blob && blob.size <= HARD) break;
    }
    if (bmp.close) bmp.close();
    if (!blob || blob.size > HARD) {
      return { status: 'error', code: 'encode', message: 'Fotoğraf küçültülemedi. Başka bir fotoğraf deneyin.' };
    }
    var buf = new Uint8Array(await blob.arrayBuffer());
    return { status: 'ok', bytes: buf, mime: blob.type, width: w, height: h, originalBytes: file.size };
  }

  function upload(url, headers, bytes, mime, onProgress) {
    return new Promise(function (resolve) {
      var xhr = new XMLHttpRequest();
      xhr.open('POST', url, true);
      Object.keys(headers || {}).forEach(function (k) { xhr.setRequestHeader(k, headers[k]); });
      xhr.setRequestHeader('content-type', mime);
      xhr.timeout = 120000;
      if (xhr.upload && onProgress) {
        xhr.upload.onprogress = function (e) {
          if (e.lengthComputable) onProgress(e.loaded, e.total);
        };
      }
      xhr.onload = function () { resolve({ status: xhr.status, body: xhr.responseText || '' }); };
      xhr.onerror = function () { resolve({ status: 0, body: '' }); };
      xhr.ontimeout = function () { resolve({ status: 0, body: 'timeout' }); };
      xhr.send(bytes);
    });
  }

  window.isimPhoto = { pick: pick, upload: upload };
})();
