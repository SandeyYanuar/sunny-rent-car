import { describe, expect, it } from 'vitest';
import { pesanMobil, pesanPermintaan, pesanPromo, pesanUmum, tautanWhatsApp } from './whatsapp';
import { rupiah, rupiahRingkas, tanggalIndo } from './format';

describe('pesanPermintaan', () => {
  it('menyusun pesan lengkap dari bar permintaan', () => {
    expect(
      pesanPermintaan('Sunny', {
        kelas: 'SUV',
        layanan: 'Lepas kunci',
        lokasiAmbil: 'Bandara Soekarno-Hatta',
        lokasiKembali: 'Jakarta Selatan',
        tanggalAmbil: '2026-12-10',
        tanggalKembali: '2026-12-13',
      }),
    ).toBe(
      [
        'Halo Sunny, saya ingin sewa mobil.',
        'Kelas: SUV',
        'Layanan: Lepas kunci',
        'Ambil: Bandara Soekarno-Hatta, 10 Des 2026',
        'Kembali: Jakarta Selatan, 13 Des 2026',
      ].join('\n'),
    );
  });

  it('melewati isian yang kosong', () => {
    expect(pesanPermintaan('Sunny', { kelas: 'Sedan', tanggalAmbil: '2026-01-05' })).toBe(
      'Halo Sunny, saya ingin sewa mobil.\nKelas: Sedan\nAmbil: 5 Jan 2026',
    );
  });

  it('tetap menghasilkan salam bila semua isian kosong', () => {
    expect(pesanPermintaan('Sunny', {})).toBe('Halo Sunny, saya ingin sewa mobil.');
    expect(pesanPermintaan('Sunny', { lokasiAmbil: '  ', tanggalAmbil: '' })).toBe(
      'Halo Sunny, saya ingin sewa mobil.',
    );
  });

  it('memakai lokasi ambil untuk kembali bila saklar lokasi sama aktif', () => {
    const pesan = pesanPermintaan('Sunny', {
      lokasiAmbil: 'Jakarta Pusat',
      lokasiKembali: 'Jakarta Barat',
      tanggalKembali: '2026-12-13',
      lokasiSama: true,
    });
    expect(pesan).toContain('Kembali: Jakarta Pusat, 13 Des 2026');
    expect(pesan).not.toContain('Jakarta Barat');
  });

  it('mengabaikan tanggal yang tidak benar', () => {
    expect(pesanPermintaan('Sunny', { tanggalAmbil: '10/12/2026' })).toBe('Halo Sunny, saya ingin sewa mobil.');
  });
});

describe('pesan lain', () => {
  it('menyebut nama mobil', () => {
    expect(pesanMobil('Sunny', 'Toyota Alphard')).toContain('Toyota Alphard');
  });
  it('menyebut judul promo', () => {
    expect(pesanPromo('Sunny', 'Sewa seminggu, bayar enam hari')).toContain('"Sewa seminggu, bayar enam hari"');
  });
  it('pesan umum hanya salam', () => {
    expect(pesanUmum('Sunny')).toBe('Halo Sunny, saya ingin bertanya tentang sewa mobil.');
  });
});

describe('tautanWhatsApp', () => {
  it('meng-encode baris baru dan karakter khusus', () => {
    const url = tautanWhatsApp('6281200000000', 'Halo & salam\nKelas: SUV #1 50%');
    expect(url).toBe('https://wa.me/6281200000000?text=Halo%20%26%20salam%0AKelas%3A%20SUV%20%231%2050%25');
    expect(new URL(url).searchParams.get('text')).toBe('Halo & salam\nKelas: SUV #1 50%');
  });
  it('membuang karakter non-angka dari nomor', () => {
    expect(tautanWhatsApp('+62 812-0000-0000', 'x')).toBe('https://wa.me/6281200000000?text=x');
  });
});

describe('format', () => {
  it('rupiah', () => {
    expect(rupiah(650000)).toBe('Rp 650.000');
    expect(rupiah(2500000)).toBe('Rp 2.500.000');
    expect(rupiah(900)).toBe('Rp 900');
  });
  it('rupiahRingkas', () => {
    expect(rupiahRingkas(2500000)).toBe('Rp 2,5 jt');
    expect(rupiahRingkas(3000000)).toBe('Rp 3 jt');
    expect(rupiahRingkas(850000)).toBe('Rp 850 rb');
  });
  it('tanggalIndo', () => {
    expect(tanggalIndo('2026-08-01')).toBe('1 Agu 2026');
    expect(tanggalIndo('2026-13-01')).toBe('');
    expect(tanggalIndo(undefined)).toBe('');
  });
});
