/* Anscan Pro - jembatan Android (Capacitor) + PWA
   - Unduhan CSV/JSON  -> disimpan lalu dibuka lewat menu Bagikan/Simpan Android
   - window.print()    -> dialog cetak/Simpan PDF bawaan Android
   - Service worker    -> hanya saat dibuka sebagai website (PWA) */
(function () {
  'use strict';
  var C = window.Capacitor;
  var native = !!(C && typeof C.isNativePlatform === 'function' && C.isNativePlatform());

  if (!native) {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      });
    }
    return;
  }

  function toast(title, msg, type) {
    try { if (typeof window.showToast === 'function') window.showToast(title, msg, type || 'info'); } catch (e) {}
  }

  /* ---- Ingat Blob yang dibuat aplikasi (file CSV / JSON) ---- */
  var blobs = {};
  var origCreate = URL.createObjectURL.bind(URL);
  var origRevoke = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = function (obj) {
    var url = origCreate(obj);
    try {
      var t = (obj && obj.type) || '';
      if (obj instanceof Blob && (t.indexOf('text/') === 0 || t.indexOf('application/') === 0)) blobs[url] = obj;
    } catch (e) {}
    return url;
  };
  URL.revokeObjectURL = function (url) {
    setTimeout(function () { delete blobs[url]; }, 8000);
    return origRevoke(url);
  };

  function blobToBase64(blob) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(String(r.result).split(',')[1] || ''); };
      r.onerror = function () { reject(r.error); };
      r.readAsDataURL(blob);
    });
  }

  function saveAndShare(blob, name) {
    var P = C.Plugins || {};
    if (!P.Filesystem || !P.Share) { toast('Gagal', 'Fitur simpan berkas tidak tersedia.', 'error'); return; }
    blobToBase64(blob).then(function (b64) {
      return P.Filesystem.writeFile({ path: name, data: b64, directory: 'CACHE' });
    }).then(function (res) {
      return P.Share.share({ title: name, url: res.uri, dialogTitle: 'Simpan / buka berkas: ' + name });
    }).catch(function (err) {
      var m = String((err && err.message) || err || '');
      if (/cancel/i.test(m)) return;
      toast('Gagal menyimpan', m || 'Terjadi kesalahan.', 'error');
    });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[download]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var blob = blobs[href];
    if (!blob) return;
    ev.preventDefault();
    ev.stopPropagation();
    saveAndShare(blob, a.getAttribute('download') || 'berkas.txt');
  }, true);

  /* ---- Cetak / Simpan PDF ---- */
  window.print = function () {
    var P = C.Plugins && C.Plugins.AnscanPrint;
    var fin = function () { try { window.dispatchEvent(new Event('afterprint')); } catch (e) {} };
    if (!P) { toast('Cetak', 'Fitur cetak tidak tersedia di perangkat ini.', 'error'); fin(); return; }
    P.print({ name: 'Anscan Pro' }).then(fin, fin);
  };
})();
