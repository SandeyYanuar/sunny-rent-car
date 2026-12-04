import { usaha } from './usaha';
import { mobil } from './mobil';
import { promo } from './promo';
import { pencapaian } from './pencapaian';

export { usaha, mobil, promo, pencapaian };
export { KELAS, LABEL_KELAS } from './skema';
export type { Kelas, Mobil, Promo, Pencapaian, Usaha } from './skema';

// Saat tayang (TAYANG=1 npm run build), konten contoh tidak boleh tersisa.
if (process.env.TAYANG === '1') {
  const sisa = [
    ...(usaha.contoh ? ['usaha.ts'] : []),
    ...mobil.filter((m) => m.contoh).map((m) => `mobil.ts: ${m.id}`),
    ...promo.filter((p) => p.contoh).map((p) => `promo.ts: ${p.id}`),
    ...pencapaian.filter((p) => p.contoh).map((p) => `pencapaian.ts: ${p.label}`),
  ];
  if (sisa.length)
    throw new Error(
      `\n\nMasih ada konten contoh. Ganti dengan konten asli lalu hapus "contoh: true":\n- ${sisa.join('\n- ')}\n`,
    );
}
