const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

/** 650000 -> "Rp 650.000" */
export function rupiah(n: number): string {
  return 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** 2500000 -> "Rp 2,5 jt", 850000 -> "Rp 850 rb". Untuk angka besar di hero dan kartu. */
export function rupiahRingkas(n: number): string {
  if (n >= 1_000_000) {
    const jt = Math.round(n / 100_000) / 10;
    return `Rp ${jt.toString().replace('.', ',')} jt`;
  }
  return `Rp ${Math.round(n / 1000)} rb`;
}

/** "2026-12-10" -> "10 Des 2026". Mengembalikan "" bila bukan tanggal yang benar. */
export function tanggalIndo(iso: string | undefined | null): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!m) return '';
  const [, th, bl, tg] = m;
  const bulan = BULAN[Number(bl) - 1];
  if (!bulan || Number(tg) < 1 || Number(tg) > 31) return '';
  return `${Number(tg)} ${bulan} ${th}`;
}
