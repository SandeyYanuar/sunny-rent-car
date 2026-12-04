// Promo yang sedang berjalan. Kosongkan daftar ini ([]) untuk
// menghilangkan bagian promo dari halaman.
import { periksaPromo } from './skema';

export const promo = periksaPromo([
  {
    id: 'mingguan',
    judul: 'Sewa seminggu, bayar enam hari',
    label: 'Sewa mingguan',
    masaBerlaku: 'Berlaku sepanjang tahun',
    angka: '1 hari gratis',
    syarat: 'Untuk sewa minimal 7 hari berturut-turut.',
    foto: 'promo-1',
  },
  {
    id: 'bandara',
    judul: 'Antar-jemput bandara tanpa biaya tambahan',
    label: 'Bandara',
    masaBerlaku: 'Soekarno-Hatta dan Halim',
    angka: 'Rp 0',
    syarat: 'Untuk sewa minimal 2 hari.',
    foto: 'promo-2',
  },
  {
    id: 'pertama',
    judul: 'Potongan untuk sewa pertama Anda',
    label: 'Pelanggan baru',
    angka: '10%',
    syarat: 'Sebutkan promo ini saat memesan lewat WhatsApp.',
    foto: 'promo-3',
  },
]);
