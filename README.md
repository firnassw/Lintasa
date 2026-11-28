# LINTASA Mobile

Website pengenalan resmi untuk aplikasi mobile **LINTASA** (akses layanan kesehatan dan pengelolaan data medis pribadi untuk iOS dan Android).

## Fitur Halaman

- **Hero Interaktif**: Demo pertanyaan pasien nyata yang menampilkan perbandingan biaya faskes, konfirmasi jadwal, dan hasil lab secara langsung.
- **Dual-Pillar Spotlight**: Perpindahan interaktif antara pilar **Akses Layanan** dan **Arsip Pribadi**.
- **Perbandingan 3 Faskes**: Filter langsung berdasarkan harga termurah, jarak terdekat, dan jadwal tercepat.
- **Status Booking Jujur**: Pratinjau perubahan status `Pending` hingga `Confirmed`.
- **Komponen UI Hidup**: Tumpukan kartu jadwal, pemilih varian layanan dengan harga dinamis, grafik glukosa netral (`#5B8DB8`), serta kontrol izin privasi independen.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build Produksi

```bash
npm run build
```

Output build berada di folder `dist/` dan siap di-deploy ke Vercel atau Netlify (`Build command: npm run build`, `Output directory: dist`).
