# Hy DesainWebKu — Landing Page Jasa Desain Website UMKM

Landing page satu halaman untuk studio jasa desain dan frontend website **Hy DesainWebKu**.
Halaman ini ditujukan untuk UMKM, brand lokal, dan kreator yang ingin memiliki website
promosi yang cepat, rapi, dan meyakinkan calon pembeli.

Aplikasi menampilkan informasi layanan, portofolio, alur kerja, paket harga, testimoni,
serta form pemesanan sederhana yang langsung mengarahkan calon klien ke bagian kontak.

- **Live Demo:** https://modul-1-pi.vercel.app/
- **Laporan Pengujian Black-Box:** [TESTING.md](./TESTING.md)
- **Repositori:** https://github.com/2406020-droid/modul_1

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Tech Stack](#tech-stack)
- [Panduan Instalasi Lokal](#panduan-instalasi-lokal)
- [Struktur Proyek](#struktur-proyek)
- [Black-Box Testing](#black-box-testing)
- [Deployment](#deployment)
- [Penulis](#penulis)

---

## Fitur Utama

| No | Fitur | Keterangan |
|----|-------|------------|
| 1 | Hero interaktif | Headline "Desain Web Impianmu" dengan efek ketebalan huruf mengikuti gerakan kursor dan latar animasi Vanta Net. |
| 2 | Navbar sticky + smooth scroll | Menu `Layanan`, `Portofolio`, `Proses`, `Paket`, `Kontak` menggulir halus ke section terkait. |
| 3 | Section Layanan | 3 kartu layanan: Landing Page UMKM, Frontend Website, Redesign & Maintenance. |
| 4 | Section Portofolio | 3 kartu proyek dengan gambar dari Unsplash dan efek zoom saat hover. |
| 5 | Section Proses | 4 tahap kerja: Konsultasi, Desain, Development, Launch. |
| 6 | Section Paket Harga | 3 paket (Hemat, Standar, Josjis) dengan penanda "Paling populer" dan tombol CTA yang menggulir ke form kontak. |
| 7 | Section Testimoni | 2 testimoni klien dengan rating bintang. |
| 8 | Form Kontak | Input Nama Lengkap, Email, dan Jenis Proyek dengan validasi `required` serta tipe `email`; sukses submit menampilkan pesan konfirmasi lalu mengosongkan form. |
| 9 | Informasi Kontak | Email, alamat, nomor telepon, jam operasional, dan tautan Instagram. |
| 10 | Responsive design | Layout menyesuaikan layar HP, tablet, dan desktop (mobile-first dengan Tailwind CSS). |
| 11 | Aksesibilitas dasar | `label` terhubung ke `input` melalui `htmlFor`/`id`, teks alternatif gambar, dan dukungan `prefers-reduced-motion`. |

> Catatan: form kontak pada versi ini masih **client-side saja** (belum terhubung ke API/database).
> Data yang dikirim belum tersimpan di server — lihat [TESTING.md](./TESTING.md) untuk detail pengujiannya.

---

## Tech Stack

| Kategori | Teknologi | Versi |
|----------|-----------|-------|
| Framework | [Next.js](https://nextjs.org) (App Router, Turbopack) | 16.4.6 |
| Library UI | [React](https://react.dev) | 19.3.0 |
| Bahasa | [TypeScript](https://www.typescriptlang.org) | 5.x |
| Styling | [Tailwind CSS](https://tailwindcss.com) + `tw-animate-css` | 4.3.3 |
| Komponen | [shadcn/ui](https://ui.shadcn.com), [Radix UI Slot](https://www.radix-ui.com), [Base UI](https://base-ui.com) | — |
| Animasi | [Motion](https://motion.dev) (`motion/react`) | 14.14.0 |
| Ikon | [Lucide React](https://lucide.dev) | 1.85.0 |
| Efek 3D / Background | [Three.js](https://threejs.org) + [Vanta.js](https://www.vantajs.com) | 0.187.0 / 0.5.24 |
| Font | `next/font` — Inter, Playfair Display, Geist Mono | — |
| Linter | ESLint + `eslint-config-next` | 9.x |
| Deployment | [Vercel](https://vercel.com) | — |

---

## Panduan Instalasi Lokal

### Prasyarat

Pastikan perangkat sudah memiliki:

- **Node.js** versi 20 atau lebih baru (disarankan 22/24) — cek dengan `node -v`
- **npm** (sudah termasuk dalam Node.js) — cek dengan `npm -v`
- **Git** — cek dengan `git --version`
- Koneksi internet (untuk mengunduh dependensi dan gambar portofolio dari Unsplash)

### Langkah demi Langkah

1. **Clone repositori**

   ```bash
   git clone https://github.com/2406020-droid/modul_1.git
   ```

2. **Masuk ke folder proyek**

   ```bash
   cd modul_1/pertemuan_9/web-umkm-ui
   ```

3. **Install dependensi**

   ```bash
   npm install
   ```

   > Jika mengalami konflik dependensi, gunakan `npm install --legacy-peer-deps`.

4. **Jalankan server pengembangan**

   ```bash
   npm run dev
   ```

5. **Buka di browser**

   Akses [http://localhost:3000](http://localhost:3000). Halaman akan otomatis
   memuat ulang setiap kali file di `src/` diubah.

### Perintah yang Tersedia

| Perintah | Fungsi |
|----------|--------|
| `npm run dev` | Menjalankan server pengembangan di port 3000 |
| `npm run build` | Membuat build produksi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan ESLint |

### Build Produksi (opsional)

```bash
npm run build
npm run start
```

---

## Struktur Proyek

```
web-umkm-ui/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx          # Root layout, metadata SEO, konfigurasi font
│  │  ├─ page.tsx            # Halaman utama (semua section + form kontak)
│  │  └─ globals.css         # Tailwind + design token warna
│  ├─ components/
│  │  ├─ aceternity/         # AnimatedCard, Spotlight
│  │  └─ ui/                 # pressure-type-hero, vanta-net, liquid-glass-button, dll.
│  ├─ lib/utils.ts           # Helper `cn()` untuk className
│  └─ types/vanta.d.ts       # Type declaration untuk Vanta.js
├─ public/                   # Aset statis
├─ next.config.ts            # Konfigurasi Next.js (remote image Unsplash, Turbopack)
├─ package.json
├─ README.md                 # Dokumentasi proyek (file ini)
└─ TESTING.md                # Laporan Black-Box Testing
```

---

## Black-Box Testing

Pengujian Black-Box dilakukan terhadap fitur-fitur utama aplikasi dengan skenario
**positif** (alur normal) dan **negatif** (input tidak valid / kondisi tidak terduga).

- Jumlah test case: **12 skenario** (memenuhi minimum 5 test case)
- Cakupan: navigasi, hero CTA, portofolio, paket harga, form kontak, tautan eksternal, responsive
- Detail lengkap (langkah, input, hasil yang diharapkan, hasil aktual, status):
  **[TESTING.md](./TESTING.md)**

Ringkasan hasil: **12/12 test case sesuai harapan (Pass)**.

---

## Deployment

Aplikasi ini di-deploy menggunakan Vercel:

1. Push kode ke repositori GitHub.
2. Buka [vercel.com/new](https://vercel.com/new), lalu import repositori.
3. Set **Root Directory** ke `pertemuan_9/web-umkm-ui` (karena proyek berada di dalam sub-folder).
4. Framework terdeteksi otomatis sebagai **Next.js** — biarkan Build Command `npm run build`.
5. Klik **Deploy** dan tunggu proses selesai.

**Live:** https://modul-1-pi.vercel.app/

---

## Penulis

| | |
|---|---|
| **Nama** | Haikal Muhamad Sabqi |
| **NIM** | 2406020 |
| **Kelas / Prodi** | Teknik Informatika — ITG |
| **Kode MK** | IFRWP5151 |
| **Tugas** | Praktikum Pemrograman Web — Pertemuan 9 |

© 2026 Hy DesainWebKu. Dibuat dengan dedikasi untuk UMKM Indonesia.
