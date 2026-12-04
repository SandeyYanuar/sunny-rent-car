# Sunny — Halaman Promosi Rental Mobil

Halaman promosi untuk Sunny, rental mobil harian di Jakarta. Halaman ini memperlihatkan armada, harga per hari, dan promo kepada calon penyewa, lalu mengajak mereka memesan lewat WhatsApp. Tidak ada transaksi di situs: setiap tombol membuka chat WhatsApp dengan pesan yang sudah terisi.

**Lihat halamannya: [sunny-rental.pages.dev](https://sunny-rental.pages.dev)**

## Tangkapan layar

| Desktop | HP |
|---|---|
| ![Bagian atas halaman Sunny di desktop: judul, pemilih kelas, foto mobil, dan bar permintaan](screenshots/halaman.jpg) | ![Bagian atas halaman Sunny di HP](screenshots/hp.jpg) |

## Isi halaman

- Pembuka: pemilih kelas yang mengganti foto mobil, spesifikasi, dan harga
- Bar permintaan: dengan sopir atau lepas kunci, lokasi dan tanggal ambil serta kembali
- Armada: kartu mobil dengan saringan kelas
- Promo: kartu geser dengan angka yang berputar acak sebelum menetap
- Cara sewa: tiga langkah dengan garis kemajuan yang mengikuti gulir
- Penutup dan kontak

## Fitur

- Pesan WhatsApp disusun otomatis dari isian bar permintaan, kartu mobil, atau kartu promo. Isian yang kosong dilewati.
- Tanggal lampau tidak bisa dipilih, dan tanggal kembali tidak bisa lebih awal dari tanggal ambil.
- Semua isi (mobil, harga, promo, kontak) ada di berkas data. Menambah satu mobil langsung memunculkannya di kartu armada, saringan, dan hitungan kendaraan.
- Isian yang salah menggagalkan build dengan pesan yang menyebut entri dan kolomnya.
- Bagian tanpa data (promo, angka pencapaian) hilang dengan sendirinya.
- Animasi dimatikan bagi pengunjung yang meminta gerak dikurangi, dan isi tetap terbaca tanpa JavaScript.
- Data usaha lokal (JSON-LD), sitemap, dan gambar pratinjau tautan untuk mesin pencari dan media sosial.

## Teknologi

Astro 7, TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger), Zod, Vitest, sharp. Tayang sebagai situs statis di Cloudflare Pages.

## Menjalankan di komputer lokal

Butuh Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # periksa data dan bangun ke dist/
```

## Mengubah isi

Semua isi ada di `src/data/`. Tampilan tidak perlu disentuh.

| Berkas | Isi |
|---|---|
| `usaha.ts` | Nama, nomor WhatsApp, jam buka, lokasi ambil/kembali, alamat situs |
| `mobil.ts` | Armada: nama, kelas, harga per hari, kursi, transmisi, foto |
| `promo.ts` | Promo. Kosongkan (`[]`) untuk menyembunyikan bagian promo |
| `pencapaian.ts` | Tiga angka di bawah pembuka. Kosong berarti bagiannya tidak tampil |

## Mengganti foto mobil

Taruh foto mentah di `foto-mentah/mobil/` dengan nama yang sama dengan kolom `foto` di `mobil.ts`, lalu:

```bash
npm run foto
```

Latar foto dihapus, mobil dipotong rapat, lalu ditaruh rata bawah di bingkai berukuran sama supaya semua mobil sejajar. Penghapus latar memakai fitur bawaan macOS 14 ke atas; di sistem lain, sediakan PNG berlatar transparan.

## Pengujian

```bash
npm test           # uji penyusun pesan WhatsApp dan format Rupiah serta tanggal
```

## Tayang

```bash
npm run tayang
```

Perintah ini membangun situs lalu mengunggahnya ke Cloudflare Pages (butuh `npx wrangler login` sekali). Ia menolak berjalan selama masih ada isi bertanda `contoh: true`.

## Struktur

```
src/data/        isi situs: usaha, armada, promo, dan aturan pemeriksaannya
src/components/  satu berkas per bagian halaman
src/scripts/     interaksi dan animasi
src/lib/         penyusun pesan WhatsApp, format, dan pencari foto
src/assets/      foto mobil hasil olahan
foto-mentah/     foto asli sebelum diolah, beserta daftar sumbernya
scripts/         pengolah foto dan pembuat gambar pratinjau tautan
docs/            rancangan dan rencana pembangunan
```

## Batasan

- Nomor WhatsApp di situs masih nomor tiruan yang sengaja tidak valid, jadi tombol pesan belum sampai ke siapa pun.
- Tidak ada pemesanan online, cek ketersediaan, atau pembayaran. Semua itu berlangsung di chat.
- Foto mobil bukan foto armada sendiri, melainkan foto model yang sama dari Wikimedia Commons.

## Kredit foto

Foto mobil berasal dari Wikimedia Commons dengan lisensi CC BY dan CC BY-SA. Pembuat dan lisensi tiap foto tercantum di [`foto-mentah/SUMBER.md`](foto-mentah/SUMBER.md) dan di halaman [/kredit-foto](https://sunny-rental.pages.dev/kredit-foto/).
