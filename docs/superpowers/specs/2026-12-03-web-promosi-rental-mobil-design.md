# Desain: Web Promosi Rental Mobil "Sunny"

Tanggal: 2026-12-03
Status: menunggu persetujuan pemilik

## Tujuan dan alasannya

Pemilik usaha rental mobil ingin sebuah web untuk **mempromosikan armadanya ke calon client**. Web ini bukan tempat transaksi. Tugasnya membuat client terkesan, melihat mobil dan harga, lalu menghubungi pemilik lewat WhatsApp. Semua urusan pesanan dan pembayaran terjadi di chat.

Kesan yang diminta pemilik: **simple tapi mewah**, mengikuti video referensi (landing page gelap dengan aksen hijau lime dan foto mobil besar).

## Sasaran

- Satu halaman yang tampil mewah dan terbuka cepat, terutama di HP dengan koneksi seluler.
- Client bisa melihat armada, harga per hari, dan promo tanpa bertanya dulu.
- Dari bagian mana pun, client bisa sampai ke WhatsApp pemilik dalam satu ketukan, dengan pesan yang sudah terisi.
- Pemilik (atau siapa pun yang merawat web) bisa menambah mobil, mengubah harga, dan mengganti promo dengan mengedit file data, tanpa menyentuh kode tampilan.
- Mudah ditemukan di Google untuk pencarian rental mobil di **Jakarta**, kota yang dilayani pemilik.

## Bukan sasaran

- Booking online, cek ketersediaan, pembayaran, akun pengguna, halaman admin, database.
- Aplikasi mobile (tautan "App" di video dibuang).
- Banyak bahasa. Hanya Bahasa Indonesia.
- Halaman detail per mobil. Semua ada di satu halaman.

## Yang membuat web ini gagal walau "jadi"

- Terasa lambat atau patah-patah di HP kelas menengah. Animasi tidak boleh mengorbankan kelancaran.
- Terlihat seperti template murahan: foto mobil buram, berlatar tidak rapi, atau ukurannya tidak seragam.
- Tombol yang tidak melakukan apa-apa. Setiap tombol harus punya tujuan nyata.
- Memakai nama "Strada", logo, atau foto dari video referensi. Itu milik pembuat aslinya.
- Menampilkan angka atau klaim palsu sebagai fakta saat sudah tayang (jumlah pelanggan, rating, jumlah kendaraan).

## Batasan

- Tanpa server dan tanpa database: situs statis murni.
- Hosting gratis (Vercel, Netlify, atau Cloudflare Pages).
- Folder proyek kosong, dibangun dari nol. Belum ada repo git.
- Konten asli (nama usaha, nomor WhatsApp, daftar mobil, foto) belum tersedia saat desain ini ditulis. Lihat "Konten dari pemilik".

## Pendekatan yang dipertimbangkan

| | Cara | Kelebihan | Kekurangan |
|---|---|---|---|
| A | Situs statis: Astro + Tailwind, animasi GSAP | Paling cepat dibuka, bagus untuk Google, hosting gratis, interaksi cukup dengan skrip kecil | Booking online kelak perlu ditambah terpisah |
| B | Next.js (React) + Tailwind + Framer Motion | Paling mudah dikembangkan jadi sistem booking | Lebih berat dan rumit dari kebutuhan web promosi |
| C | HTML/CSS/JS polos | Paling sederhana, tanpa proses build | Kode berulang, repot dirawat saat armada bertambah |

**Dipilih: A.** Pemilik memilihnya karena paling cocok dengan "simple tapi mewah". Web promosi paling diuntungkan oleh kecepatan dan visibilitas di Google, dan tidak ada kebutuhan transaksi yang membenarkan B.

## Yang diputuskan pemilik

- Web hanya untuk promosi ke client, bukan transaksi.
- Tampilan dan urutan bagian mengikuti video referensi.
- Dibangun dengan pendekatan A.
- Kota yang dilayani: Jakarta. Dipakai di judul halaman, teks, dan data usaha lokal yang dibaca Google.
- Nama web: **Sunny**.
- Pemilik belum punya foto armada dan meminta fotonya disediakan oleh pembangun. Pemilik tidak mensyaratkan foto armada sendiri untuk tayang.

## Yang diputuskan perancang (pemilik belum menolak, boleh dikoreksi)

- Semua tombol ajakan ("Pesan sekarang", "Reservasi") membuka WhatsApp dengan pesan terisi otomatis.
- Bahasa Indonesia, harga Rupiah per hari.
- Data mobil, promo, dan kontak disimpan di file data terpisah dari tampilan.
- Form langganan email di footer video diganti blok kontak (WhatsApp, Instagram, alamat), karena tanpa backend form itu tidak berfungsi.
- Dibangun dulu dengan konten contoh yang jelas ditandai sebagai contoh, lalu diganti konten asli sebelum tayang.
- Tiga angka spesifikasi di hero (di video: 0–100 km/j, tenaga, harga) dibuat fleksibel per mobil. Untuk armada rental umum, angka seperti jumlah kursi dan transmisi lebih berguna daripada akselerasi.
- File data diedit oleh pengembang (atau asisten AI atas permintaan pemilik), bukan oleh pemilik langsung. Jadi formatnya file data bertipe dengan pemeriksaan saat build: entri yang salah isi menggagalkan build dengan pesan jelas, bukan tayang dalam keadaan rusak. Tidak ada CMS.
- Proyek dijadikan repo git sejak awal. Menayangkan ke hosting adalah langkah terakhir dan butuh akun milik pemilik; sampai itu ada, hasilnya dijalankan dan diperiksa secara lokal.
- Alamat domain belum ada. Alamat situs disimpan sebagai satu nilai di file data dan dipakai untuk semua keperluan SEO, jadi cukup diganti di satu tempat.
- Saklar "Round-trip" di video diartikan "kembali di lokasi yang sama". Saat aktif, kolom lokasi kembali disembunyikan.

## Halaman: bagian demi bagian

Urutan dari atas ke bawah. Teks di bawah adalah arah isi, bukan naskah final.

### 1. Navigasi

Menempel di atas saat di-scroll. Logo di kiri, tautan ke bagian halaman di tengah (Armada, Promo, Cara Sewa, Tentang), tombol lime "Reservasi" di kanan yang membuka WhatsApp. Tautan bagian yang sedang terlihat diberi tanda aktif. Di HP, tautan masuk ke menu lipat.

### 2. Hero

- Judul sangat besar dua baris di kiri atas.
- Kartu kecil di kanan atas berisi satu kalimat janji layanan dengan titik lime.
- **Pemilih kelas** (misalnya Sport / SUV / Sedan / Listrik, mengikuti kelas yang benar-benar dimiliki). Memilih kelas mengganti foto mobil besar di kanan, dengan transisi halus, serta tiga angka spesifikasi dan harga "mulai dari".
- Foto mobil besar berlatar transparan, menjorok ke arah bar booking.
- **Bar permintaan** di bawah:
  - pilihan Dengan sopir / Lepas kunci
  - saklar "kembali di lokasi yang sama"
  - lokasi ambil dan lokasi kembali (pilihan dari daftar lokasi di file data)
  - tanggal ambil dan tanggal kembali
  - tombol "Pesan sekarang"

Tombol "Pesan sekarang" menyusun pesan WhatsApp dari isian itu ditambah kelas mobil yang sedang dipilih. Isian yang kosong tidak menghalangi: pesan tetap terkirim dengan bagian yang ada. Tanggal kembali tidak boleh lebih awal dari tanggal ambil, dan tanggal lampau tidak bisa dipilih.

### 3. Angka pencapaian

Tiga kartu angka (misalnya pelanggan, tahun beroperasi, jumlah armada). Angka menghitung naik saat pertama kali terlihat. Isinya dari file data; bila pemilik tidak punya angka asli, bagian ini disembunyikan.

### 4. Armada

Judul di kiri, satu kalimat keterangan di kanan. Baris filter kategori (Semua + tiap kelas yang ada). Di bawahnya grid kartu mobil, masing-masing berisi: inisial merek, nama, jenis, foto, harga mulai per hari, jumlah kursi, dan transmisi. Mengetuk kartu membuka WhatsApp dengan pesan yang menyebut mobil itu.

Titik pilihan warna dan rating bintang di video hanya ditampilkan bila datanya ada untuk mobil tersebut.

Bila mobil lebih banyak dari dua baris, sisanya muncul lewat tombol "Lihat semua".

### 5. Promo

Judul dua baris, panah kiri–kanan di kanan atas. Kartu promo bisa digeser (dengan panah, atau usap di HP). Tiap kartu: foto latar gelap, label, masa berlaku, judul, angka diskon besar, catatan syarat. Mengetuk kartu membuka WhatsApp dengan menyebut promo itu. Bila tidak ada promo di file data, seluruh bagian dan tautan navigasinya hilang.

### 6. Cara sewa

Judul, satu kalimat keterangan, lalu garis mendatar yang terisi warna lime seiring scroll. Tiga kartu bernomor 01–03 menyala bergantian saat garis mencapainya: pilih mobil, hubungi via WhatsApp, mobil diantar atau diambil.

### 7. Penutup

Susunan tiga kartu: satu kartu besar berfoto dengan kalimat penutup, satu kartu ajakan dengan tombol WhatsApp, satu kartu jumlah kendaraan tersedia (dihitung otomatis dari file data, bukan angka karangan).

### 8. Footer

Logo, tautan cepat ke bagian halaman, blok kontak (WhatsApp, Instagram, alamat, jam buka), dan hak cipta.

## Tampilan

Mengikuti video referensi. Dua belas cuplikan layar dari video itu ada di [referensi/](referensi/) (`f00.jpg` sampai `f11.jpg`, berurutan dari hero sampai footer). Cuplikan itu acuan tampilan untuk pembangun, bukan aset: tidak ada bagiannya yang boleh ikut tayang.

- **Warna:** latar hampir hitam dengan sedikit rona hijau; kartu sedikit lebih terang dengan garis tepi tipis; teks putih gading; satu warna aksen hijau lime untuk tombol utama, pilihan aktif, dan garis progres. Tidak ada warna aksen kedua.
- **Huruf:** huruf ramping-tinggi (condensed) untuk judul hero dan angka besar; huruf sans geometris untuk judul bagian dan teks. Keduanya huruf gratis yang di-host sendiri.
- **Bentuk:** sudut membulat besar pada kartu, tombol berbentuk pil.
- **Gerak:** elemen muncul halus saat masuk layar, pergantian mobil di hero, angka menghitung naik, garis progres mengikuti scroll, kartu sedikit terangkat saat disentuh kursor. Bagi pengguna yang mematikan animasi di perangkatnya, semua gerak dimatikan dan isi langsung tampil.
- **HP lebih dulu:** sebagian besar client membuka dari tautan WhatsApp atau Instagram di HP. Di layar sempit, hero menumpuk (judul, pemilih kelas, foto, bar permintaan) dan grid armada menjadi satu kolom.

## Pesan WhatsApp

Dibuka lewat tautan `wa.me` ke nomor di file data. Contoh hasil dari bar permintaan:

```
Halo, saya ingin sewa mobil.
Kelas: SUV
Layanan: Lepas kunci
Ambil: Bandara, 10 Des 2026
Kembali: Bandara, 13 Des 2026
```

Dari kartu mobil: menyebut nama mobilnya. Dari kartu promo: menyebut judul promonya. Dari tombol umum: salam pembuka saja.

## File data

Satu tempat untuk semua isi yang berubah-ubah:

- **Usaha:** nama, nomor WhatsApp, Instagram, alamat, jam buka, daftar lokasi ambil/kembali.
- **Mobil:** nama, merek, kelas, jenis, harga per hari, kursi, transmisi, foto, tiga angka spesifikasi untuk hero, penanda mobil mana yang mewakili tiap kelas di hero; opsional: warna, rating.
- **Promo:** judul, label, masa berlaku, angka diskon, foto, catatan syarat.
- **Angka pencapaian:** label dan nilai.

Menambah satu entri mobil harus langsung memunculkannya di grid, di filter, dan di hitungan kendaraan tersedia.

## Konten dari pemilik

Dibutuhkan sebelum tayang, tidak menghalangi pembangunan:

1. Logo, bila ada. Nama sudah ditetapkan: Sunny. Tanpa logo, dipakai tulisan nama dengan tanda sederhana buatan pembangun.
2. Nomor WhatsApp, Instagram, alamat, jam buka.
3. Daftar mobil dengan harga per hari.
4. Foto mobil asli armada: opsional (lihat "Foto mobil" di bawah).
5. Lokasi ambil/kembali yang dilayani.
6. Promo yang sedang berjalan (boleh kosong).
7. Angka pencapaian yang asli (boleh kosong).

## Foto mobil

Pemilik belum punya foto dan meminta pembangun menyediakannya. Foto adalah penentu terbesar kesan mewah.

**Sumber foto.** Pembangun menyediakan foto dari sumber yang gratis dan bebas dipakai untuk usaha tanpa izin atau biaya (misalnya Unsplash atau Pexels), lalu menghapus latarnya dan menyeragamkan ukuran serta posisinya. Pemilik menyatakan tidak mempersoalkan lisensi; keputusan perancang tetap memakai sumber bebas pakai, karena gratis, tidak merepotkan, dan menghindarkan pemilik dari tuntutan hak cipta. Foto dari video referensi, situs pabrikan, atau situs rental lain tidak dipakai.

**Catatan pelaksanaan (2026-12-03).** Pencarian foto di Unsplash tidak bisa dilakukan dari alat pembangun, jadi foto contoh diambil dari Wikimedia Commons. Foto di sana gratis dan boleh dipakai untuk usaha, tetapi lisensinya (CC BY / CC BY-SA) mewajibkan penyebutan pembuat. Kewajiban itu dipenuhi lewat halaman `/kredit-foto` yang ditautkan dari footer; daftar sumbernya di `foto-mentah/SUMBER.md`. Halaman dan tautan itu hilang sendiri setelah foto diganti foto milik sendiri. Foto suasana untuk promo dan penutup belum ada; kartu-kartu itu memakai latar gradasi.

**Cocok dengan armada.** Sedapat mungkin foto yang dipilih adalah model yang sama dengan mobil yang benar-benar disewakan pemilik, supaya client tidak menerima mobil yang berbeda dari yang dilihatnya. Karena itu daftar mobil dari pemilik menentukan foto mana yang dicari. Sampai daftar itu ada, dipakai armada contoh.

**Mengganti dengan foto sendiri (opsional, kapan saja).** Proyek menyertakan panduan singkat memotret dengan HP (sudut tiga-perempat depan, siang hari di tempat teduh, seluruh mobil masuk bingkai) dan skrip yang menghapus latar, memotong, dan mengecilkan foto ke format web. Mengganti foto cukup dengan menaruh file baru dan menjalankan satu perintah.

Konsekuensi untuk tata letak: hero dan kartu armada harus tetap rapi walau hasil hapus-latar tidak sempurna atau proporsi mobil berbeda-beda (city car, MPV, SUV). Foto ditaruh di atas bidang gelap dengan bayangan lembut di bawah mobil, dalam bingkai ukuran tetap agar semua mobil sejajar.

Foto suasana untuk kartu promo dan kartu penutup berasal dari sumber yang sama, digelapkan agar menyatu dengan tema.

## Diserahkan ke pembangun

- Struktur folder dan pembagian komponen.
- Pilihan huruf persisnya dan nilai warna persisnya, selama cocok dengan video referensi.
- Detail waktu dan kurva animasi.
- Foto contoh mana yang dipakai dan alat penghapus latar mana yang dipakai, asalkan lisensinya membolehkan pemakaian komersial dan tidak ada yang diambil dari video referensi.
- Pilihan layanan hosting di antara yang gratis.
- Cara menguji: minimal memeriksa penyusun pesan WhatsApp, filter armada, dan tampilan di lebar HP serta desktop.

## Selesai berarti

- Halaman tampil benar di HP dan desktop, dengan semua delapan bagian.
- Semua tombol ajakan membuka WhatsApp dengan pesan yang benar.
- Mengedit file data mengubah halaman tanpa menyentuh kode tampilan.
- Skor Lighthouse mobile untuk Performance dan SEO minimal 90.
- Tidak ada nama, logo, atau gambar dari video referensi.
- Panduan memotret dan skrip pengolah foto tersedia, dan sudah dicoba pada minimal satu foto HP biasa.
