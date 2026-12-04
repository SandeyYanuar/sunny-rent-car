import type { ImageMetadata } from 'astro';

const mobil = import.meta.glob<{ default: ImageMetadata }>('../assets/mobil/*.{webp,png,avif,jpg,jpeg}', {
  eager: true,
});
const suasana = import.meta.glob<{ default: ImageMetadata }>('../assets/suasana/*.{webp,png,avif,jpg,jpeg}', {
  eager: true,
});

function cari(kumpulan: Record<string, { default: ImageMetadata }>, nama: string): ImageMetadata | undefined {
  const kunci = Object.keys(kumpulan).find((k) => k.replace(/^.*\//, '').replace(/\.[^.]+$/, '') === nama);
  return kunci ? kumpulan[kunci]!.default : undefined;
}

/** Foto mobil hasil olahan di src/assets/mobil, atau undefined bila belum ada. */
export const fotoMobil = (nama: string) => cari(mobil, nama);
/** Foto suasana di src/assets/suasana, atau undefined bila belum ada. */
export const fotoSuasana = (nama: string) => cari(suasana, nama);
