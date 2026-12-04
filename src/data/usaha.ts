// Identitas dan kontak usaha.
// Nomor WhatsApp masih CONTOH: ganti dengan nomor asli, lalu hapus `contoh: true`.
// Kolom opsional yang bisa ditambahkan: instagram: 'namaakun', alamat: '...'
import { periksaUsaha } from './skema';

export const usaha = periksaUsaha({
  nama: 'Sunny',
  kota: 'Jakarta',
  janji: 'Mobil bersih, terawat, dan siap jalan tepat saat Anda butuh.',
  // Nomor TIRUAN yang sengaja tidak valid, supaya pesan tidak nyasar ke orang lain.
  whatsapp: '6280000000000',
  jamBuka: 'Setiap hari, 07.00–22.00 WIB',
  lokasi: [
    'Bandara Soekarno-Hatta',
    'Bandara Halim Perdanakusuma',
    'Jakarta Selatan',
    'Jakarta Pusat',
    'Jakarta Barat',
    'Jakarta Timur',
    'Jakarta Utara',
    'Antar ke alamat saya',
  ],
  situs: 'https://sunny-rental.pages.dev',
});
