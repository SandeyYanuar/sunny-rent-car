# Sunny: web promosi rental mobil Jakarta

Situs satu halaman untuk mempromosikan armada. Tidak ada transaksi di situs: semua tombol membuka WhatsApp dengan pesan terisi.

## Menjalankan

```
npm install
npm run dev        # lihat di http://localhost:4321
npm run build      # periksa data dan bangun ke dist/
npm test           # tes penyusun pesan WhatsApp
```

## Mengubah isi

Semua isi ada di `src/data/`. Tampilan tidak perlu disentuh.

| File | Isi |
|---|---|
| `usaha.ts` | Nama, nomor WhatsApp, Instagram, alamat, jam buka, lokasi ambil/kembali, alamat situs |
| `mobil.ts` | Armada: nama, kelas, harga per hari, kursi, transmisi, foto |
| `promo.ts` | Promo. Kosongkan (`[]`) untuk menyembunyikan bagian promo |
| `pencapaian.ts` | Tiga angka di bawah hero. Kosongkan (`[]`) untuk menyembunyikannya |

Isian yang salah (harga berupa teks, kelas tak dikenal, dua wakil hero di satu kelas) menggagalkan `npm run build` dengan pesan yang menyebut entri dan kolomnya.

Mengganti foto: taruh foto mentah di `foto-mentah/mobil/` dengan nama yang sama dengan kolom `foto` di `mobil.ts`, lalu jalankan `npm run foto`. Latar dihapus otomatis (butuh macOS 14 ke atas).

## Tayang ke Cloudflare Pages

Sekali saja di awal:

1. Buat akun gratis di https://dash.cloudflare.com/sign-up (cukup email dan kata sandi, tanpa kartu kredit).
2. Ganti nomor WhatsApp contoh di `src/data/usaha.ts` dengan nomor asli dan hapus baris `contoh: true`.

Lalu setiap kali ingin menayangkan perubahan:

```
npm run tayang
```

Perintah ini memeriksa data, menolak bila masih ada isi bertanda `contoh: true`, membangun situs, lalu mengunggahnya. Pada pemakaian pertama ia membuka peramban untuk login ke Cloudflare dan menawarkan membuat proyek `sunny-rental`; alamat situsnya menjadi `https://sunny-rental.pages.dev` (bila nama itu sudah dipakai orang lain, Cloudflare memberi alamat yang sedikit berbeda).

Setelah alamat final diketahui, isi kolom `situs` di `src/data/usaha.ts` dengan alamat itu dan jalankan `npm run tayang` sekali lagi, supaya data untuk Google dan pratinjau tautan menunjuk ke alamat yang benar.

Desain dan plan: [docs/superpowers/](docs/superpowers/).
