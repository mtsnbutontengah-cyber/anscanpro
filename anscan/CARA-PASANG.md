# Anscan Pro — Aplikasi Android

Isi paket ini: proyek Android lengkap (Capacitor) dari file `Anscan_Pro.html` Anda.
Perubahan agar berjalan sebagai aplikasi HP:

- Semua pustaka (QR, Barcode, ZXing) dan font **dibundel di dalam aplikasi** → jalan **tanpa internet**.
- Izin **kamera** sudah dipasang (pemindai QR/barcode).
- Tombol **Unduh CSV / Cadangan JSON** → membuka menu Android "Simpan / Bagikan" (Drive, WhatsApp, File Manager, dll).
- Tombol **Cetak** → dialog cetak Android (pilih "Simpan sebagai PDF").
- Kompatibel **Android 6.0 ke atas** (± 99% HP Android aktif), semua prosesor (ARM/x86), karena tidak memakai kode native khusus.
- iPhone/iOS **tidak** bisa memasang APK (lihat bagian PWA di bawah).

---

## CARA A — Paling mudah: build APK otomatis di GitHub (tanpa Android Studio, gratis)

1. Buat akun di https://github.com (gratis).
2. Klik **+ → New repository**. Nama: `anscan-pro`. Pilih Private atau Public. Klik **Create repository**.
3. Ekstrak file ZIP ini di komputer. Di halaman repo klik **uploading an existing file**,
   lalu seret SELURUH isi folder hasil ekstrak, termasuk folder `.github`, `android`, `www`, `keystore`,
   dan file `package.json`, `capacitor.config.json`, `.gitignore`.
   - Windows: folder `.github` terlihat biasa. macOS: tekan `Cmd+Shift+.` di Finder untuk menampilkan folder tersembunyi.
   - Jika GitHub membatasi jumlah file, unggah dalam 2 tahap (pertama semuanya kecuali folder `android`, lalu folder `android`).
   - Cara alternatif lewat terminal:
     ```
     git init && git add -A && git commit -m "Anscan Pro"
     git branch -M main
     git remote add origin https://github.com/USERNAME/anscan-pro.git
     git push -u origin main
     ```
4. Klik **Commit changes**. Build berjalan otomatis.
5. Buka tab **Actions** → tunggu centang hijau (sekitar 4–8 menit).
6. Unduh APK:
   - Buka tab **Releases** (sisi kanan halaman repo) → buka rilis terbaru → klik **Anscan-Pro.apk**, atau
   - Actions → klik build terbaru → bagian **Artifacts** → `Anscan-Pro-APK` (berupa ZIP berisi APK).
7. Jika build gagal (merah), klik build tersebut, salin pesan error, lalu kirim ke saya.

## CARA B — Android Studio (jika punya laptop)

1. Pasang Android Studio dan Node.js.
2. Di folder proyek jalankan: `npm install` lalu `npx cap sync android`.
3. Buka Android Studio → **Open** → pilih folder `android`. Tunggu Gradle sync selesai.
4. Menu **Build → Build Bundle(s)/APK(s) → Build APK(s)**.
5. APK ada di `android/app/build/outputs/apk/debug/app-debug.apk`.

---

## Cara memasang APK di HP

1. Kirim/unduh `Anscan-Pro.apk` ke HP (WhatsApp, Google Drive, kabel USB, atau langsung dari link Releases).
2. Ketuk file APK. Jika muncul "Pemasangan diblokir":
   - Ketuk **Setelan**, aktifkan **Izinkan dari sumber ini** untuk aplikasi yang Anda pakai (Chrome / File Manager / WhatsApp), lalu kembali dan ketuk **Pasang**.
   - Jalur menu umum: Setelan → Keamanan (atau Aplikasi) → Instal aplikasi tidak dikenal / Pasang aplikasi tak dikenal.
3. Jika Google Play Protect memperingatkan aplikasi tidak dikenal: ketuk **Detail lainnya → Tetap instal**.
   (Wajar, karena aplikasi tidak lewat Play Store.)
4. Buka **Anscan Pro** dari layar utama. Saat pertama memindai, ketuk **Izinkan** untuk akses kamera.
5. Untuk memasang di banyak HP: bagikan file APK yang sama ke semua HP.

## Catatan penting

- **Data tersimpan di dalam aplikasi di HP itu.** Jika aplikasi di-uninstall atau data dihapus, data hilang.
  Rutin gunakan menu **Cadangan** di aplikasi lalu simpan filenya ke Google Drive/WhatsApp.
- **Memperbarui aplikasi:** build ulang dengan kunci yang sama (folder `keystore`), lalu pasang APK baru di atas yang lama — data tetap aman.
  Jangan hapus folder `keystore`; jika kunci berbeda, Android menolak menimpa versi lama.
- Jika kartu siswa dibacakan suara, HP perlu mesin Text-to-Speech Indonesia (Google TTS, biasanya sudah ada).
- APK ini bertipe "debug" yang ditandatangani kunci tetap: aman untuk dibagikan antar HP, tetapi tidak untuk diunggah ke Play Store.
  Untuk Play Store diperlukan build release dengan keystore pribadi (bisa saya bantu).

## Alternatif tanpa APK: PWA (untuk Android DAN iPhone)

Folder `www` adalah website lengkap. Unggah ke hosting HTTPS gratis (Netlify Drop, GitHub Pages, Cloudflare Pages),
buka alamatnya di Chrome (Android) atau Safari (iPhone) → menu **Tambahkan ke layar utama / Instal aplikasi**.
Kamera hanya berfungsi lewat HTTPS.

## Struktur folder

```
www/                  website Anscan Pro (index.html + pustaka lokal)
android/              proyek Android (sudah berisi izin kamera, ikon, plugin cetak)
keystore/             kunci penandatangan tetap
.github/workflows/    otomatisasi build APK
capacitor.config.json pengaturan aplikasi (nama: Anscan Pro, id: id.anscan.pro)
```
