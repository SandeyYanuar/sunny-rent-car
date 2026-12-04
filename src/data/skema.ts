// Aturan isi file data. Entri yang melanggar menggagalkan build
// dengan pesan yang menyebut entri dan kolomnya.
import { z } from 'astro/zod';

export const KELAS = ['suv', 'mpv', 'sedan', 'listrik', 'sport'] as const;
export type Kelas = (typeof KELAS)[number];

export const LABEL_KELAS: Record<Kelas, string> = {
  suv: 'SUV',
  mpv: 'MPV',
  sedan: 'Sedan',
  listrik: 'Listrik',
  sport: 'Sport',
};

const teks = z.string().trim().min(1, 'tidak boleh kosong');

export const skemaUsaha = z.object({
  nama: teks,
  kota: teks,
  janji: teks,
  /** Format internasional tanpa + dan tanpa spasi, mis. 6281234567890 */
  whatsapp: z.string().regex(/^62\d{8,13}$/, 'harus diawali 62 dan hanya angka, mis. 6281234567890'),
  instagram: z.string().regex(/^[A-Za-z0-9._]+$/, 'tulis nama akun saja, tanpa @ atau tautan').optional(),
  alamat: teks.optional(),
  jamBuka: teks.optional(),
  lokasi: z.array(teks).min(1, 'minimal satu lokasi'),
  situs: z.url('harus alamat lengkap, mis. https://sunny.id'),
  contoh: z.boolean().default(false),
});
export type Usaha = z.infer<typeof skemaUsaha>;

export const skemaMobil = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'huruf kecil, angka, dan tanda hubung saja'),
  nama: teks,
  merek: teks,
  kelas: z.enum(KELAS, { message: `harus salah satu dari: ${KELAS.join(', ')}` }),
  jenis: teks,
  hargaPerHari: z.number({ message: 'harus angka tanpa titik atau "Rp", mis. 650000' }).int().positive(),
  kursi: z.number().int().min(2).max(16),
  transmisi: z.enum(['Otomatis', 'Manual']),
  /** Nama file foto di src/assets/mobil tanpa akhiran, mis. "alphard" */
  foto: teks,
  /** Dua angka di hero selain harga. Kosongkan untuk memakai kursi dan transmisi. */
  sorotan: z
    .array(z.object({ label: teks, nilai: teks }))
    .length(2, 'isi tepat dua sorotan, atau hapus kolom ini')
    .optional(),
  /** Tandai satu mobil per kelas untuk tampil di hero. */
  wakilHero: z.boolean().default(false),
  warna: z.array(z.string().regex(/^#[0-9a-fA-F]{6}$/, 'kode warna hex, mis. #1a1a1a')).optional(),
  rating: z.number().min(1).max(5).optional(),
  contoh: z.boolean().default(false),
});
export type Mobil = z.infer<typeof skemaMobil>;

export const skemaPromo = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  judul: teks,
  label: teks,
  masaBerlaku: teks.optional(),
  /** Teks besar di kartu, mis. "20%" atau "Gratis antar" */
  angka: teks,
  syarat: teks.optional(),
  /** Nama file foto di src/assets/suasana tanpa akhiran */
  foto: teks,
  contoh: z.boolean().default(false),
});
export type Promo = z.infer<typeof skemaPromo>;

export const skemaPencapaian = z.object({
  label: teks,
  nilai: z.number().nonnegative(),
  /** Teks setelah angka, mis. "+" atau " th" */
  akhiran: z.string().default(''),
  contoh: z.boolean().default(false),
});
export type Pencapaian = z.infer<typeof skemaPencapaian>;

function gagal(berkas: string, pesan: string[]): never {
  throw new Error(`\n\nData tidak valid di src/data/${berkas}:\n- ${pesan.join('\n- ')}\n`);
}

function periksa<S extends z.ZodType>(
  berkas: string,
  skema: S,
  entri: unknown[],
  nama: (e: any, i: number) => string,
): z.infer<S>[] {
  const pesan: string[] = [];
  const hasil: z.infer<S>[] = [];
  entri.forEach((e, i) => {
    const r = skema.safeParse(e);
    if (r.success) hasil.push(r.data);
    else
      for (const isu of r.error.issues)
        pesan.push(`${nama(e, i)}, kolom "${isu.path.join('.') || '(entri)'}": ${isu.message}`);
  });
  if (pesan.length) gagal(berkas, pesan);
  return hasil;
}

export function periksaUsaha(data: unknown): Usaha {
  return periksa('usaha.ts', skemaUsaha, [data], () => 'usaha')[0]!;
}

export function periksaMobil(data: unknown[]): Mobil[] {
  const mobil = periksa('mobil.ts', skemaMobil, data, (e, i) => `mobil "${e?.id ?? `#${i + 1}`}"`);
  const pesan: string[] = [];
  const id = new Set<string>();
  for (const m of mobil) {
    if (id.has(m.id)) pesan.push(`id "${m.id}" dipakai lebih dari sekali`);
    id.add(m.id);
  }
  for (const k of new Set(mobil.map((m) => m.kelas))) {
    const wakil = mobil.filter((m) => m.kelas === k && m.wakilHero);
    if (wakil.length !== 1)
      pesan.push(
        `kelas "${k}" punya ${wakil.length} mobil bertanda wakilHero (${wakil.map((m) => m.id).join(', ') || 'tidak ada'}); harus tepat satu`,
      );
  }
  if (pesan.length) gagal('mobil.ts', pesan);
  return mobil;
}

export function periksaPromo(data: unknown[]): Promo[] {
  return periksa('promo.ts', skemaPromo, data, (e, i) => `promo "${e?.id ?? `#${i + 1}`}"`);
}

export function periksaPencapaian(data: unknown[]): Pencapaian[] {
  return periksa('pencapaian.ts', skemaPencapaian, data, (e, i) => `pencapaian "${e?.label ?? `#${i + 1}`}"`);
}
