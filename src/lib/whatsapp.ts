import { tanggalIndo } from './format';

export interface Permintaan {
  kelas?: string;
  layanan?: string;
  lokasiAmbil?: string;
  lokasiKembali?: string;
  /** Format yyyy-mm-dd, seperti nilai <input type="date"> */
  tanggalAmbil?: string;
  tanggalKembali?: string;
  /** Kembali di lokasi yang sama dengan lokasi ambil */
  lokasiSama?: boolean;
}

const bersih = (s: string | undefined) => (s ?? '').trim();

function baris(label: string, ...bagian: string[]): string | null {
  const isi = bagian.filter(Boolean).join(', ');
  return isi ? `${label}: ${isi}` : null;
}

export function pesanUmum(namaUsaha: string): string {
  return `Halo ${namaUsaha}, saya ingin bertanya tentang sewa mobil.`;
}

export function pesanMobil(namaUsaha: string, namaMobil: string): string {
  return `Halo ${namaUsaha}, saya tertarik menyewa ${namaMobil}. Apakah tersedia?`;
}

export function pesanPromo(namaUsaha: string, judulPromo: string): string {
  return `Halo ${namaUsaha}, saya ingin memakai promo "${judulPromo}".`;
}

/** Pesan dari bar permintaan di hero. Isian kosong dilewati. */
export function pesanPermintaan(namaUsaha: string, p: Permintaan): string {
  const lokasiAmbil = bersih(p.lokasiAmbil);
  const lokasiKembali = p.lokasiSama ? lokasiAmbil : bersih(p.lokasiKembali);
  return [
    `Halo ${namaUsaha}, saya ingin sewa mobil.`,
    baris('Kelas', bersih(p.kelas)),
    baris('Layanan', bersih(p.layanan)),
    baris('Ambil', lokasiAmbil, tanggalIndo(p.tanggalAmbil)),
    baris('Kembali', lokasiKembali, tanggalIndo(p.tanggalKembali)),
  ]
    .filter((b): b is string => b !== null)
    .join('\n');
}

/** Tautan wa.me yang membuka chat dengan pesan terisi. */
export function tautanWhatsApp(nomor: string, pesan: string): string {
  return `https://wa.me/${nomor.replace(/\D/g, '')}?text=${encodeURIComponent(pesan)}`;
}
