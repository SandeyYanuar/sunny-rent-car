# Panduan foto mobil

Foto mobil adalah penentu terbesar kesan mewah di situs ini. Mengganti foto contoh dengan foto armada sendiri cukup tiga langkah.

## 1. Memotret

Cukup dengan HP. Hasil terbaik bila:

- **Sudut tiga-perempat depan.** Berdiri di depan-samping mobil sehingga bagian depan dan satu sisinya terlihat. Arah hadap boleh kiri atau kanan, tapi usahakan sama untuk semua mobil.
- **Seluruh mobil masuk bingkai**, dengan sedikit ruang kosong di sekelilingnya. Jangan terpotong di bumper atau roda.
- **Siang hari di tempat teduh** atau saat mendung. Hindari matahari terik (pantulan keras) dan malam hari.
- **HP setinggi lampu depan**, dipegang mendatar (landscape).
- **Latar sepolos mungkin** dan tidak ada mobil lain yang menempel di belakangnya. Mobil lain yang berdempetan bisa ikut terbawa.
- Mobil baru dicuci, roda lurus atau sedikit berbelok ke arah kamera.
- Tutup atau lepas pelat nomor bila tidak ingin tampil.

## 2. Menaruh file

Simpan foto di `foto-mentah/mobil/` dengan nama yang sama dengan kolom `foto` mobil itu di `src/data/mobil.ts`.

Contoh: mobil dengan `foto: 'alphard'` memakai `foto-mentah/mobil/alphard.jpg`.

Bila satu mobil menghadap arah berlawanan dari yang lain, tambahkan `.balik` sebelum akhiran file (misalnya `destinator.balik.jpg`); foto itu akan dicerminkan. Tulisan di mobil ikut terbalik, jadi lebih baik potret ulang bila sempat.

Foto suasana untuk kartu promo dan kartu penutup ditaruh di `foto-mentah/suasana/` (misalnya `promo-1.jpg`, `penutup.jpg`). Foto ini tidak dihapus latarnya, hanya dikecilkan.

## 3. Mengolah

```
npm run foto
```

Perintah ini menghapus latar, memotong rapat, menaruh mobil rata bawah di bingkai berukuran sama, lalu menyimpannya ke `src/assets/mobil/`. Hanya foto baru atau yang berubah yang diolah. Untuk mengolah ulang semuanya: `npm run foto -- --semua`.

Lihat hasilnya dengan `npm run dev`.

## Catatan

- Penghapus latar memakai fitur bawaan macOS 14 ke atas dan berjalan di komputer ini, tanpa akun dan tanpa internet. Di Windows atau Linux, hapus latar dengan alat lain, simpan sebagai PNG transparan di `foto-mentah/mobil/`, lalu jalankan perintah yang sama.
- Bila hasil potongan kasar atau latarnya tidak terhapus, biasanya karena ada mobil atau benda lain yang berdempetan. Potret ulang dengan latar lebih lapang.
- Foto contoh saat ini berasal dari Wikimedia Commons (daftarnya di `foto-mentah/SUMBER.md`). Lisensinya mewajibkan penyebutan sumber, yang dipenuhi oleh halaman `/kredit-foto`. Setelah semua foto diganti foto sendiri, kosongkan `src/data/kredit-foto.json` menjadi `[]`; tautan "Kredit foto" di footer hilang dengan sendirinya.
- Setelah mengganti foto mobil yang tampil di gambar berbagi, jalankan `node scripts/buat-og.mjs <nama-foto>`.
