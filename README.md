<div align="center">
  <br />
  <a href="#top">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./public/assets/lintasa-horizontal-on-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./public/assets/lintasa-horizontal.svg" />
      <img src="./public/assets/lintasa-horizontal.svg" alt="LINTASA" width="220" />
    </picture>
  </a>

  <h3>Tahu harganya sebelum berangkat.</h3>
  <p>
    Website pengenalan resmi untuk aplikasi mobile <strong>LINTASA</strong> (iOS &amp; Android):
    membandingkan biaya tiga fasilitas kesehatan secara berdampingan, menjaga status booking tetap jujur,
    serta memisahkan hasil lab resmi rumah sakit dari arsip unggahan pribadi.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-23262F?style=flat-square&logo=react&logoColor=B6D9F7" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-23262F?style=flat-square&logo=typescript&logoColor=B6D9F7" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-23262F?style=flat-square&logo=tailwindcss&logoColor=B6D9F7" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Vite-6.0-23262F?style=flat-square&logo=vite&logoColor=C9F08A" alt="Vite 6" />
    <img src="https://img.shields.io/badge/GSAP-3.12-23262F?style=flat-square&logo=greensock&logoColor=C9F08A" alt="GSAP 3" />
    <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-23262F?style=flat-square" alt="Lenis" />
  </p>

  <p>
    <a href="#pratinjau-layar">Pratinjau Layar</a> ·
    <a href="#alur-halaman--interaksi">Alur &amp; Interaksi</a> ·
    <a href="#prinsip-desain-data-kesehatan">Prinsip Data Kesehatan</a> ·
    <a href="#sistem-visual">Sistem Visual</a> ·
    <a href="#menjalankan-secara-lokal">Menjalankan Lokal</a> ·
    <a href="#deploy">Deploy</a>
  </p>
</div>

---

## Mengapa LINTASA

Mencari layanan kesehatan sering kali membuat pasien harus bertanya harga ke banyak admin klinik, datang tanpa kepastian jadwal, lalu kebingungan mencari PDF hasil pemeriksaan di riwayat obrolan.

Website ini menghadirkan pengalaman interaktif langsung di browser agar pengunjung dapat merasakan cara kerja aplikasi mobile **LINTASA** sebelum mengunduh: melihat selisih biaya antarklinik di layar pertama, menguji perubahan status booking `Pending` ke `Confirmed`, membandingkan paket lab dengan harga dinamis, hingga menelusuri grafik tren glukosa netral.

---

## Pratinjau Layar

Seluruh tampilan ponsel pada halaman ini menampilkan layar aplikasi **LINTASA** beresolusi 2x (`786 x 1704 px`) dalam bingkai iPhone 16 proporsional dengan lightbox pembesar penuh.

<table>
  <tr>
    <td align="center" width="25%">
      <img src="./public/assets/screens/d02-comparison.png" width="185" alt="Tabel perbandingan tiga faskes LINTASA" /><br />
      <strong>Perbandingan 3 Faskes</strong><br />
      <sub>Bandingkan harga tetap, estimasi, jarak, dan slot.</sub>
    </td>
    <td align="center" width="25%">
      <img src="./public/assets/screens/e05-pending.png" width="185" alt="Status booking Pending di LINTASA" /><br />
      <strong>Status Jujur (Pending)</strong><br />
      <sub>Menunggu konfirmasi resmi sebelum berangkat.</sub>
    </td>
    <td align="center" width="25%">
      <img src="./public/assets/screens/e05-confirmed.png" width="185" alt="Status booking Confirmed di LINTASA" /><br />
      <strong>Konfirmasi Pasti</strong><br />
      <sub>Jadwal terkunci beserta kode booking resmi.</sub>
    </td>
    <td align="center" width="25%">
      <img src="./public/assets/screens/g01-insights.png" width="185" alt="Grafik tren hasil lab netral LINTASA" /><br />
      <strong>Grafik Lab Netral</strong><br />
      <sub>Tren biru netral dengan rentang acuan sumber asli.</sub>
    </td>
  </tr>
</table>

---

## Alur Halaman & Interaksi

Halaman disusun dalam **9 bagian berirama penuh warna** dengan **Adaptive Sticky Header** (`#site-header`) yang memiliki indikator progres scroll serta otomatis menyelaraskan tema warna dan logo (`blue`, `light`, `dark`, `pink`) mengikuti bagian yang sedang aktif, serta otomatis tersembunyi saat pengguna menggulir ke bawah.

| Bagian | ID | Fokus Cerita & Komponen Interaktif |
| :--- | :--- | :--- |
| **1. Hero & Strip Nilai** | `#hero` | Latar Pastel Blue penuh dengan pointer-reactive 3D iPhone tilt, magnetic CTA, 3 chip pertanyaan, kartu selisih biaya `Rp110.000`, serta strip 4 keunggulan utama. |
| **2. Marquee Pertanyaan** | `#cara-kerja` | Sepuluh keluhan pasien sehari-hari dalam pita marquee dua arah yang responsif terhadap kecepatan scroll, lengkap dengan tombol Jeda/Putar gerakan. |
| **3. Pinned iPhone Story** | `#alur` | Bab naratif scroll-pinned (`01 Cari Faskes` → `04 Hasil Lab`) dengan iPhone 16 terkunci di kanan dan tema latar berubah sinkron dengan layar aktif. |
| **4. Skenario Cek Harga** | `#harga` | Blok Charcoal penuh dengan papan harga interaktif (`Termurah`, `Terdekat`, `Tercepat`) yang menyorot pemenang dari 3 faskes (`RSUP Sardjito`, `Klinik Sentosa`, `Klinik Sehat`). |
| **5. Skenario Booking Pasti** | `#booking` | Blok Pastel Pink penuh dengan tombol simulasi status `Pending` ↔ `Confirmed` yang langsung menukar layar ponsel (`e05-pending.png` ↔ `e05-confirmed.png`). |
| **6. Kartu Skenario Hidup** | `#fitur` | Lima kartu skenario interaktif: sumber dokumen (`Terverifikasi` vs `Diunggah sendiri`), pemilih varian paket dengan harga CTA dinamis, grafik glukosa netral dengan titik SVG aktif, switch izin privasi independen, serta contoh percakapan Asisten. |
| **7. Showcase 6 Layar 3D** | `#jelajah` | Stage horizontal 3D perspective fanning menampilkan layar aktif di tengah bersama 4 layar tetangga (`Beranda`, `Cari Faskes`, `Bandingkan`, `Booking`, `Hasil Lab`, `Asisten`) dengan navigasi panah keyboard. |
| **8. FAQ Editorial** | `#tanya` | Enam pertanyaan kunci dengan akordeon `<details>` berpasangan judul sticky untuk kejelasan biaya, status booking, sumber data, dan batas asisten. |
| **9. Penutup & Modal Unduh** | `#unduh` | Penutup Charcoal dengan ikon duotone resmi LINTASA, magnetic button App Store & Google Play yang membuka modal kode QR instalasi (`qr-prototype.svg`), serta footer putih berisi disclaimer darurat. |

> [!TIP]
> Seluruh transisi **GSAP + ScrollTrigger** dan **Lenis** menghormati preferensi aksesibilitas sistem (`prefers-reduced-motion: reduce`), sehingga pengguna sensitif gerakan tetap mendapatkan tampilan utuh tanpa animasi berlebih.

---

## Prinsip Desain Data Kesehatan

Setiap elemen antarmuka pada website dan aplikasi **LINTASA** tunduk pada aturan keamanan komunikasi data medis:

| Prinsip | Implementasi Nyata di LINTASA |
| :--- | :--- |
| **Transparansi Harga** | Biaya pasti diberi label **Harga tetap**, sedangkan kisaran biaya selalu ditandai **Estimasi**. |
| **Status Booking Jujur** | Pesanan baru selalu diawali dengan status **Pending** hingga fasilitas kesehatan mengonfirmasi slot kunjungan (`Confirmed`). |
| **Grafik Tanpa Warna Panik** | Tren pemeriksaan lab menggunakan garis biru netral (`#5B8DB8`) dan pita rentang acuan asli, tanpa warna merah atau hijau penghakiman. |
| **Pemisahan Sumber & Izin** | Hasil integrasi resmi RS bertanda **Terverifikasi** terpisah jelas dari **Diunggah sendiri**; setiap izin privasi dapat dicabut mandiri tanpa memblokir fitur lain. |
| **Batasan Asisten Non-Medis** | Asisten hanya menjelaskan istilah umum dari dokumen kesehatan dan selalu menegaskan bahwa jawabannya **bukan diagnosis medis**. |

---

## Sistem Visual

Token warna didefinisikan dalam ruang warna **OKLCH** melalui blok `@theme` **Tailwind CSS v4** pada [`src/styles/index.css`](./src/styles/index.css) untuk menjaga kontras konsisten di layar modern.

| Peran | Hex | Kegunaan Utama |
| :--- | :--- | :--- |
| **Brand Blue** | `#B6D9F7` | Latar hero, kartu arsip dokumen, serta sorotan akses layanan kesehatan. |
| **Brand Pink** | `#F9C9CE` | Skenario konfirmasi jadwal dan kartu kontrol persetujuan privasi. |
| **Charcoal Anchor** | `#23262F` | Blok perbandingan harga, kartu grafik gelap, penutup halaman, dan bezel iPhone. |
| **Lime Accent** | `#C9F08A` | Satu-satunya warna tombol aksi utama (`#1A1D23` sebagai warna teks kontras tinggi). |
| **Chart Blue** | `#5B8DB8` | Garis grafik tren laboratorium netral (non-teks). |
| **Pure Surface & Canvas** | `#FDFEFF` / `#F2F4F7` | Permukaan putih bersih dan kanvas bernapas antarbagian. |

**Tipografi**: `Nunito` (`700`, `800`, `900`) untuk judul ekspresif, `Inter` (`400`, `600`) untuk teks antarmuka yang nyaman dibaca, dan `IBM Plex Mono` (`500`, `600`) untuk angka tarif, jam jadwal, dan penanda tabular.

---

## Struktur Proyek

```text
.
├── index.html                  # Dokumen HTML root & metadata font/PWA
├── package.json                # React 19, TypeScript, Tailwind CSS v4, Vite 6, GSAP, Lenis
├── tsconfig.json               # Konfigurasi TypeScript strict mode
├── vite.config.ts              # Konfigurasi React + Tailwind v4 plugin & base path './'
├── public/
│   └── assets/
│       ├── lintasa-*.svg       # Logo horizontal, simbol L, dan app icon resmi
│       ├── qr-prototype.svg    # Kode QR instalasi aplikasi
│       ├── favicon.*           # Favicon & web app manifest PWA
│       ├── photos/             # Foto dokter dan profil pasien
│       └── screens/            # 24 tangkapan layar aplikasi mobile 2x (786 x 1704 px)
└── src/
    ├── main.tsx                # Entry point React 19 StrictMode
    ├── App.tsx                 # Komposisi 8 bagian, modal dialog, & lifecycle animasi
    ├── data/
    │   └── lintasa.ts          # Data & tipe TypeScript (faskes, booking, lab, layar, FAQ)
    ├── hooks/
    │   └── useMotionAnimations.ts  # Integrasi GSAP ScrollTrigger + Lenis dengan StrictMode cleanup
    ├── components/             # Komponen UI modular (Header, Hero, PriceBoard, Showcase, Dialog)
    └── styles/
        └── index.css           # Tailwind CSS v4 @theme OKLCH tokens & layer primitives
```

---

## Menjalankan Secara Lokal

Pastikan **Node.js 18+** dan **npm** sudah terpasang di sistem Anda.

```bash
# 1. Clone repositori
git clone https://github.com/firnassw/Lintasa.git
cd Lintasa

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan (http://127.0.0.1:4173)
npm run dev
```

### Skrip NPM Tersedia

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server Vite lokal di `http://127.0.0.1:4173`. |
| `npm run typecheck` | Menjalankan pengecekan tipe TypeScript (`tsc --noEmit`). |
| `npm run build` | Mengecek tipe lalu mengompilasi bundel produksi statis ke folder `dist/`. |
| `npm run preview` | Menjalankan pratinjau hasil build produksi di `http://127.0.0.1:4173`. |

---

## Deploy

Karena [`vite.config.ts`](./vite.config.ts) sudah menggunakan `base: './'`, hasil build di `dist/` siap langsung dideploy ke **Vercel**, **Netlify**, atau static host lain tanpa konfigurasi tambahan:

| Pengaturan | Nilai |
| :--- | :--- |
| **Framework Preset** | `Vite` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

---

> [!NOTE]
> **LINTASA bukan layanan darurat.** Dalam keadaan darurat medis, segera hubungi layanan darurat setempat.
