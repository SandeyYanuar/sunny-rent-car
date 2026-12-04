# Plan Pengerjaan: Web Promosi Rental Mobil "Sunny"

Tanggal: 2026-12-03
Desain acuan: [../specs/2026-12-03-web-promosi-rental-mobil-design.md](../specs/2026-12-03-web-promosi-rental-mobil-design.md)
Acuan tampilan: [../specs/referensi/](../specs/referensi/) (`f00.jpg`–`f11.jpg`)

## Ringkasan

Satu halaman promosi berbahasa Indonesia untuk rental mobil Sunny di Jakarta. Situs statis (Astro + Tailwind + GSAP), tanpa server dan database. Semua tombol ajakan membuka WhatsApp dengan pesan terisi. Isi (mobil, harga, promo, kontak) ada di file data.

Sepuluh tahap. Tiap tahap berakhir dengan sesuatu yang bisa dilihat atau diuji, dan satu commit git.

## Lingkungan

Sudah terpasang di komputer ini: Node 26, npm 11, git 2.50. Proyek dibuat langsung di folder `san_rental_car` (folder `docs/` dan `.claude/` yang sudah ada dibiarkan).

## Susunan folder

```
san_rental_car/
├─ docs/                      desain, plan, cuplikan referensi (sudah ada)
├─ foto-mentah/               foto asli sebelum diolah (tidak ikut tayang)
├─ scripts/olah-foto.mjs      hapus latar + potong + kecilkan
├─ PANDUAN-FOTO.md            cara memotret mobil dengan HP
├─ public/                    favicon, gambar berbagi (OG)
└─ src/
   ├─ data/                   usaha.ts, mobil.ts, promo.ts, pencapaian.ts, skema.ts
   ├─ lib/                    whatsapp.ts, format.ts (+ tes)
   ├─ assets/mobil/           foto mobil hasil olahan
   ├─ assets/suasana/         foto promo dan penutup
   ├─ styles/global.css       warna, huruf, bentuk dasar
   ├─ layouts/Dasar.astro     kerangka halaman + SEO
   ├─ components/             satu file per bagian halaman
   ├─ scripts/                interaksi dan animasi per bagian
   └─ pages/index.astro
```

## Tahap 1: Fondasi proyek

- `git init`, `.gitignore`.
- Buat proyek Astro versi stabil terbaru (TypeScript ketat), pasang Tailwind lewat integrasi resminya, GSAP, Vitest.
- Pasang dua huruf gratis yang di-host sendiri: satu condensed untuk judul hero dan angka besar (calon: Oswald), satu sans geometris untuk lainnya (calon: Manrope). Bandingkan dengan `f00.jpg` sebelum menetapkan.
- `global.css`: warna (latar hampir hitam berona hijau, permukaan kartu, garis tepi, teks gading, lime), radius, bayangan, kelas tombol pil.

**Selesai bila:** `npm run dev` menampilkan halaman kosong berlatar gelap dengan satu judul dan satu tombol lime dalam huruf yang benar; `npm run build` lolos.

## Tahap 2: File data

- `skema.ts`: aturan isi tiap jenis data (pakai pustaka validasi yang dibawa Astro), sesuai bagian "File data" di desain.
- `usaha.ts`: nama "Sunny", kota Jakarta, nomor WhatsApp contoh, Instagram, alamat, jam buka, daftar lokasi ambil/kembali di Jakarta (contoh: Bandara Soekarno-Hatta, Bandara Halim, Jakarta Selatan, Jakarta Pusat, antar ke alamat), alamat situs.
- `mobil.ts`: 8–10 mobil contoh yang lazim di rental Jakarta, tersebar di kelas yang ada, dengan harga Rupiah contoh. Satu mobil per kelas ditandai sebagai wakil di hero.
- `promo.ts`: 3 promo contoh. `pencapaian.ts`: 3 angka contoh.
- Semua entri contoh diberi penanda `contoh: true`.

**Selesai bila:** entri yang sengaja disalahkan (harga berupa teks, kelas tak dikenal, dua wakil hero untuk satu kelas) menggagalkan build dengan pesan yang menyebut entri dan kolomnya.

## Tahap 3: Penyusun pesan WhatsApp

- `lib/whatsapp.ts`: fungsi murni yang menerima isian (kelas, layanan, lokasi, tanggal, nama mobil, judul promo) dan mengembalikan tautan `wa.me` berisi pesan. Bagian yang kosong dilewati.
- `lib/format.ts`: format Rupiah (`Rp 650.000`) dan tanggal Indonesia (`10 Des 2026`).
- Tes Vitest: empat sumber pesan (bar permintaan, kartu mobil, kartu promo, tombol umum), isian kosong sebagian, karakter khusus ter-encode benar, saklar "lokasi sama" menghilangkan baris lokasi kembali yang berbeda.

**Selesai bila:** `npm test` lolos, dan satu tautan hasil dibuka manual memperlihatkan pesan yang sesuai contoh di desain.

## Tahap 4: Foto

- `scripts/olah-foto.mjs`: untuk tiap file di `foto-mentah/`, hapus latar, potong rapat ke badan mobil, taruh di kanvas berukuran tetap dengan mobil rata bawah, keluarkan WebP dalam beberapa ukuran ke `src/assets/mobil/`. Pilih alat hapus-latar yang berjalan lokal tanpa akun; uji dulu pada dua foto sebelum menetapkan.
- Kumpulkan foto mobil dari Unsplash/Pexels untuk tiap mobil di `mobil.ts` (sudut tiga-perempat depan sebisanya), dan 4–5 foto suasana untuk promo dan penutup. Catat sumber tiap foto di `foto-mentah/SUMBER.md`.
- `PANDUAN-FOTO.md`: satu halaman, cara memotret dan cara menjalankan skrip.

**Selesai bila:** semua mobil contoh punya foto olahan yang sejajar dan sama skala saat dijajarkan; skrip dicoba pada minimal satu foto HP biasa dan hasilnya layak pakai.

**Risiko:** hasil hapus-latar bisa kasar di kaca dan velg. Kalau begitu, pilih foto lain atau ganti alat; jangan tutupi dengan tata letak.

## Tahap 5: Kerangka, navigasi, hero

Acuan: `f00.jpg`–`f03.jpg`.

- `Dasar.astro`: kerangka, huruf, tempat SEO (diisi di Tahap 9).
- Navigasi menempel, tautan bagian, tombol "Reservasi", menu lipat di HP, tanda bagian aktif.
- Hero: judul, kartu janji layanan, pemilih kelas yang mengganti foto + tiga angka + harga, foto besar, bar permintaan (layanan, saklar lokasi sama, dua lokasi, dua tanggal, tombol).
- Aturan tanggal: tidak bisa memilih tanggal lampau; tanggal kembali minimal sama dengan tanggal ambil.

**Selesai bila:** di lebar 1280 tampilannya sepadan dengan `f00.jpg`; berpindah kelas mengganti keempat hal sekaligus; "Pesan sekarang" membuka WhatsApp dengan isian yang benar; di lebar 360 semuanya menumpuk rapi tanpa geser menyamping.

## Tahap 6: Pencapaian, armada

Acuan: `f04.jpg`–`f05.jpg`.

- Tiga kartu angka; hilang seluruhnya bila datanya kosong.
- Armada: judul, keterangan, filter kategori (dibangun dari kelas yang ada di data), grid kartu, "Lihat semua" bila lebih dari dua baris. Warna dan rating tampil hanya bila ada datanya. Kartu membuka WhatsApp dengan nama mobil.

**Selesai bila:** filter menyaring tanpa memuat ulang; menambah satu mobil di `mobil.ts` memunculkannya di grid dan filter tanpa mengubah file lain.

## Tahap 7: Promo, cara sewa, penutup, footer

Acuan: `f06.jpg`–`f11.jpg`.

- Promo: kartu geser dengan panah dan usap; bagian serta tautan navigasinya hilang bila data kosong.
- Cara sewa: tiga kartu 01–03 dan garis progres (statis dulu, gerak di Tahap 8).
- Penutup: tiga kartu; jumlah kendaraan dihitung dari `mobil.ts`.
- Footer: logo tulisan, tautan cepat, kontak, jam buka, hak cipta.

**Selesai bila:** kedelapan bagian tampil berurutan; mengosongkan `promo.ts` menghilangkan bagian promo dan tautannya tanpa meninggalkan celah.

## Tahap 8: Gerak

- Muncul halus saat masuk layar, pergantian mobil di hero, angka menghitung naik sekali, garis progres mengikuti scroll dan menyalakan kartu 01–03, kartu terangkat saat disentuh kursor.
- Hanya menggerakkan posisi dan transparansi (bukan ukuran tata letak) supaya tetap lancar di HP.
- Bila perangkat meminta animasi dikurangi: semua gerak mati, isi langsung tampil, garis progres penuh.
- Tanpa JavaScript, semua isi tetap terlihat.

**Selesai bila:** scroll terasa lancar pada uji perlambatan CPU 4× di alat pengembang peramban; mode animasi-dikurangi diperiksa.

## Tahap 9: SEO, kecepatan, pemeriksaan akhir

- Judul dan deskripsi halaman untuk rental mobil Jakarta, gambar berbagi (OG), favicon, `sitemap`, `robots.txt`, data usaha lokal (JSON-LD) dari `usaha.ts`.
- Gambar: ukuran responsif, muat-malas di bawah lipatan, foto hero diprioritaskan.
- Pemeriksaan:
  - Lighthouse mobile: Performance ≥ 90, SEO ≥ 90, Accessibility ≥ 90.
  - Lebar 360, 768, 1280, 1920.
  - Semua tombol membuka WhatsApp dengan pesan benar.
  - Navigasi papan ketik dan kontras teks.
  - Pencarian di seluruh proyek: tidak ada "Strada" dan tidak ada gambar dari video.
  - Bandingkan berdampingan dengan 12 cuplikan referensi.

**Selesai bila:** semua butir di "Selesai berarti" pada desain terpenuhi, di komputer lokal.

## Tahap 10: Tayang (menunggu pemilik)

Butuh dari pemilik: akun hosting (Vercel/Netlify/Cloudflare Pages) dan akun GitHub, atau izin membuatkannya; domain bila ingin alamat sendiri.

- Ganti konten contoh dengan konten asli; build menolak tayang selama masih ada entri `contoh: true`.
- Hubungkan repo ke hosting agar tiap perubahan tayang otomatis.
- Isi alamat situs final di `usaha.ts`, uji ulang Lighthouse pada alamat tayang, daftarkan ke Google Search Console.

## Konten yang ditunggu dari pemilik

Tidak menghalangi Tahap 1–9. Wajib sebelum Tahap 10:

| Konten | Status |
|---|---|
| Nama web | Sunny |
| Kota | Jakarta |
| Nomor WhatsApp | belum |
| Daftar mobil dan harga per hari | belum |
| Lokasi ambil/kembali | belum (dipakai contoh) |
| Instagram, alamat, jam buka | belum |
| Promo berjalan | belum (boleh kosong) |
| Angka pencapaian asli | belum (boleh kosong) |
| Logo | belum (dipakai tulisan nama) |
| Foto armada sendiri | opsional |

## Urutan dan ketergantungan

Tahap 1 → 2 → 3 berurutan. Tahap 4 bisa berjalan bersamaan dengan 2–3. Tahap 5–7 butuh 2, 3, 4. Tahap 8 setelah 7. Tahap 9 setelah 8. Tahap 10 menunggu pemilik.
