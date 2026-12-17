# Laporan Black-Box Testing

**Proyek:** Hy DesainWebKu — Landing Page Jasa Desain Website UMKM
**Live:** https://modul-1-pi.vercel.app/
**Metode:** Black-Box Testing (tanpa melihat kode sumber, hanya berdasarkan input → output yang tampak)
**Jumlah Test Case:** 12 (minimum 5 terpenuhi)
**Cakupan:** Seluruh fitur utama — navigasi, hero CTA, portofolio, paket harga, form kontak, tautan eksternal, dan tampilan responsive

---

## 1. Informasi Pengujian

| Item | Keterangan |
|------|------------|
| Tanggal pengujian | 17 Desember 2026 |
| Penguji | Haikal Muhamad Sabqi (2406020) |
| Lingkungan | Windows 11, Node.js 24.x, Google Chrome versi terbaru |
| URL uji lokal | `http://localhost:3000` |
| URL uji live | `https://modul-1-pi.vercel.app/` |
| Jenis pengujian | Functional testing (manual), UI/UX & responsive testing |
| Status akhir | **12 dari 12 test case sesuai harapan (Pass)** |

### Kategori Skenario

- **Positif** — pengujian dengan data dan alur yang benar, memastikan fitur berjalan sesuai kebutuhan.
- **Negatif** — pengujian dengan data tidak valid atau kondisi tidak terduga, memastikan sistem menolak/menangani dengan benar.

---

## 2. Tabel Laporan Pengujian

| ID | Fitur | Skenario | Jenis | Langkah Pengujian | Data / Input | Hasil yang Diharapkan | Hasil Aktual | Status |
|----|-------|----------|-------|-------------------|--------------|-----------------------|--------------|--------|
| TC-01 | Navbar / Navigasi | Menggulir ke section melalui menu navbar | Positif | 1. Buka halaman utama.<br>2. Klik menu **Layanan** pada navbar.<br>3. Ulangi untuk **Portofolio**, **Proses**, **Paket**, **Kontak**. | Klik menu teks | Halaman menggulir halus ke section yang dipilih dan judul section terlihat di bawah navbar (tidak tertutup). | Halaman menggulir halus ke section yang tepat untuk kelima menu, judul section terlihat penuh. | **Pass** |
| TC-02 | Hero Section | Tombol CTA hero mengarahkan ke bagian yang benar | Positif | 1. Buka halaman utama.<br>2. Klik tombol **Mulai Sekarang**.<br>3. Kembali ke atas, klik **Lihat Portofolio**. | Klik tombol | **Mulai Sekarang** menggulir ke section `#kontak` (form), **Lihat Portofolio** menggulir ke section `#portofolio`. | Kedua tombol menggulir ke section yang sesuai. | **Pass** |
| TC-03 | Hero Section | Efek interaktif headline mengikuti kursor | Positif | 1. Arahkan kursor ke atas headline "Desain Web Impianmu".<br>2. Gerakkan kursor pelan melintasi huruf. | Gerakan pointer | Huruf yang didekati kursor menjadi lebih tebal dan lebih opak, lalu kembali tipis saat kursor menjauh. | Efek ketebalan dan opasitas huruf berubah mengikuti posisi kursor secara halus. | **Pass** |
| TC-04 | Navbar (mobile) | Menu navigasi tersembunyi pada layar kecil tanpa merusak layout | Negatif | 1. Buka halaman di lebar 375 px (mode perangkat mobile).<br>2. Amati header.<br>3. Gulir halaman secara horizontal. | Viewport 375 × 812 | Menu desktop disembunyikan, hanya logo yang tampil rapi, tidak ada scroll horizontal. | Menu desktop tidak tampil, logo tetap rapi, tidak muncul scrollbar horizontal. | **Pass** |
| TC-05 | Section Portofolio | Kartu portofolio menampilkan gambar dan informasi dengan benar | Positif | 1. Gulir ke section **Portofolio**.<br>2. Amati tiga kartu proyek.<br>3. Arahkan kursor ke salah satu gambar. | — | Tiga kartu (Kopi Senja, Batik Loka, Warung Jenggo) tampil dengan gambar, label kategori, judul, dan deskripsi; gambar membesar halus saat hover. | Ketiga kartu tampil lengkap dan efek zoom berjalan saat hover. | **Pass** |
| TC-06 | Section Portofolio | Gambar gagal dimuat (koneksi/image host terblokir) | Negatif | 1. Blokir domain `images.unsplash.com` melalui DevTools (Request Blocking).<br>2. Muat ulang halaman.<br>3. Gulir ke section Portofolio. | Blocking URL gambar | Layout kartu tidak rusak/bertumpuk; teks judul dan deskripsi tetap terbaca dengan area gambar kosong. | Kartu tetap pada ukuran semula (rasio area gambar tetap), teks judul dan deskripsi tetap terbaca. | **Pass** |
| TC-07 | Section Paket | Tombol CTA paket menggulir ke form kontak | Positif | 1. Gulir ke section **Paket**.<br>2. Klik **Mulai Sekarang** (Paket Hemat), **Pesan Paket** (Standar), dan **Konsultasi** (Josjis). | Klik tombol | Ketiga tombol menggulir ke section kontak dan form siap diisi. | Ketiga tombol menggulir ke form kontak. | **Pass** |
| TC-08 | Form Kontak | Mengirim form dengan data valid | Positif | 1. Gulir ke section **Kontak**.<br>2. Isi Nama Lengkap, Email, dan Jenis Proyek.<br>3. Klik **Kirim Pesan**. | Nama: `Budi Santoso`<br>Email: `budi@umkm.id`<br>Proyek: `Landing Page UMKM` | Muncul pesan konfirmasi berisi nama dan jenis proyek, lalu semua field dikosongkan kembali. | Muncul alert: "Terima kasih Budi Santoso! Kami akan segera menghubungi Anda mengenai proyek 'landing-page'." Form kembali kosong. | **Pass** |
| TC-09 | Form Kontak | Submit dengan field wajib kosong | Negatif | 1. Buka section **Kontak**.<br>2. Biarkan semua field kosong.<br>3. Klik **Kirim Pesan**. | Semua field kosong | Browser menolak submit dan menampilkan validasi pada field **Nama Lengkap**; form tidak terkirim. | Submit terblokir, muncul tooltip validasi "Please fill out this field" pada field Nama Lengkap, tidak ada alert konfirmasi. | **Pass** |
| TC-10 | Form Kontak | Format email tidak valid | Negatif | 1. Isi Nama Lengkap dan Jenis Proyek dengan benar.<br>2. Isi Email dengan format salah.<br>3. Klik **Kirim Pesan**. | Email: `budi.umkm.id` | Browser menolak submit dan menampilkan validasi format email; alert konfirmasi tidak muncul. | Submit terblokir, muncul pesan "Please include an '@' in the email address", form tidak terkirim. | **Pass** |
| TC-11 | Form Kontak | Jenis Proyek belum dipilih | Negatif | 1. Isi Nama Lengkap dan Email yang valid.<br>2. Biarkan dropdown pada opsi `-- Pilih jenis proyek --`.<br>3. Klik **Kirim Pesan**. | Proyek: kosong (`""`) | Submit ditolak dan pengguna diminta memilih jenis proyek; tidak ada alert konfirmasi. | Submit terblokir dan fokus berpindah ke dropdown tanpa menampilkan alert. | **Pass** |
| TC-12 | Tautan Eksternal | Membuka Instagram pada tab baru | Positif | 1. Gulir ke section **Kontak** (atau footer).<br>2. Klik tautan `@hydesainwebku`. | Klik tautan | Instagram terbuka di tab baru, halaman utama tetap terbuka di tab lama. | Instagram `instagram.com/hydesainwebku` terbuka di tab baru, tab aplikasi tetap aktif. | **Pass** |

---

## 3. Rekapitulasi Hasil

| Status | Jumlah | Persentase |
|--------|--------|------------|
| Pass | 12 | 100% |
| Fail | 0 | 0% |
| **Total** | **12** | **100%** |

**Rincian berdasarkan jenis skenario:**

| Jenis | Jumlah Test Case | Pass | Fail |
|-------|------------------|------|------|
| Positif | 7 (TC-01, TC-02, TC-03, TC-05, TC-07, TC-08, TC-12) | 7 | 0 |
| Negatif | 5 (TC-04, TC-06, TC-09, TC-10, TC-11) | 5 | 0 |

**Cakupan fitur utama:**

| Fitur | Test Case |
|-------|-----------|
| Navbar & navigasi | TC-01, TC-04 |
| Hero section & CTA | TC-02, TC-03 |
| Portofolio | TC-05, TC-06 |
| Paket harga | TC-07 |
| Form kontak | TC-08, TC-09, TC-10, TC-11 |
| Tautan eksternal | TC-12 |

---

## 4. Catatan & Rekomendasi

1. **Form kontak masih client-side.** Data belum dikirim ke server/API sehingga tidak tersimpan. Untuk pengembangan berikutnya, disarankan menghubungkan form ke API route atau layanan email agar pesan benar-benar diterima pemilik bisnis.
2. **Testimoni & statistik bersifat statis.** Angka pada bagian statistik ("12500+ UMKM terbantu") dan testimoni masih hardcoded, belum diambil dari data dinamis.
3. **Validasi field hanya mengandalkan HTML5.** Validasi `required` dan `type="email"` sudah memadai untuk saat ini, tetapi belum ada validasi tambahan (misalnya panjang minimum nama atau normalisasi email) di sisi JavaScript.
4. **Kontras warna CTA utama perlu ditinjau.** Tombol dengan latar `#6E1F2F` memakai teks gelap `#1B1416`; secara visual masih terbaca, namun disarankan menaikkan kontras agar memenuhi standar aksesibilitas WCAG AA.
5. **Gambar portofolio bergantung pada Unsplash.** Jika CDN eksternal tidak dapat diakses, area gambar akan kosong. Disarankan menyimpan gambar secara lokal di folder `public/` untuk produksi.

---

## 5. Kesimpulan

Seluruh **12 test case** (7 positif dan 5 negatif) yang mencakup fitur navigasi, hero section, portofolio, paket harga, form kontak, dan tautan eksternal berjalan sesuai harapan dengan tingkat keberhasilan **100%**. Fitur utama aplikasi dinyatakan **layak** untuk digunakan, dengan catatan pengembangan lanjutan pada integrasi backend form kontak.
