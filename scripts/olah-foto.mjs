// Mengolah foto mentah menjadi foto siap tayang.
//
//   foto-mentah/mobil/<nama>.jpg    -> src/assets/mobil/<nama>.webp
//       latar dihapus, dipotong rapat, ditaruh rata bawah di kanvas berukuran tetap
//   foto-mentah/suasana/<nama>.jpg  -> src/assets/suasana/<nama>.webp
//       hanya dikecilkan (latar dipertahankan)
//
// Jalankan: npm run foto            (hanya foto yang belum diolah atau berubah)
//           npm run foto -- --semua (olah ulang semuanya)
//
// <nama> harus sama dengan kolom `foto` di src/data/mobil.ts atau promo.ts.
// Foto mobil yang sudah berlatar transparan (PNG) tidak dihapus latarnya lagi.
// Foto bernama <nama>.balik.jpg dicerminkan (untuk mobil yang menghadap ke kanan).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const akar = fileURLToPath(new URL('..', import.meta.url));
const semua = process.argv.includes('--semua');
const GAMBAR = /\.(jpe?g|png|webp|heic|heif|avif|tiff?)$/i;

// Kanvas foto mobil: semua mobil menempati bingkai yang sama agar sejajar.
const LEBAR = 1600;
const TINGGI = 900;
const ISI_LEBAR = 0.92; // mobil paling lebar memakai 92% lebar kanvas
const ISI_TINGGI = 0.86;
const JARAK_BAWAH = 0.06;

function daftar(folder) {
  const d = join(akar, 'foto-mentah', folder);
  if (!existsSync(d)) return [];
  return readdirSync(d)
    .filter((f) => GAMBAR.test(f))
    .map((f) => {
      const dasar = basename(f, extname(f));
      // "<nama>.balik.jpg" dicerminkan, supaya semua mobil menghadap arah yang sama.
      return { masuk: join(d, f), nama: dasar.replace(/\.balik$/, ''), balik: /\.balik$/.test(dasar) };
    });
}

function perluDiolah(masuk, keluar) {
  return semua || !existsSync(keluar) || statSync(masuk).mtimeMs > statSync(keluar).mtimeMs;
}

let pemotong;
function siapkanPemotong() {
  if (pemotong) return pemotong;
  if (process.platform !== 'darwin')
    throw new Error(
      'Penghapus latar otomatis memakai fitur macOS. Di sistem lain, hapus latar dengan alat lain, ' +
        'simpan sebagai PNG transparan di foto-mentah/mobil/, lalu jalankan lagi.',
    );
  const cache = join(akar, 'node_modules', '.cache', 'sunny');
  mkdirSync(cache, { recursive: true });
  const sumber = join(akar, 'scripts', 'hapus-latar.swift');
  const biner = join(cache, 'hapus-latar');
  if (!existsSync(biner) || statSync(sumber).mtimeMs > statSync(biner).mtimeMs) {
    console.log('Menyiapkan penghapus latar (sekali saja)...');
    execFileSync('swiftc', ['-O', sumber, '-o', biner], { stdio: ['ignore', 'ignore', 'inherit'] });
  }
  return (pemotong = biner);
}

async function transparan(berkas) {
  const { hasAlpha } = await sharp(berkas).metadata();
  if (!hasAlpha) return false;
  const { channels } = await sharp(berkas).stats();
  return channels[3].min < 250;
}

async function olahMobil({ masuk, nama, balik }) {
  const keluar = join(akar, 'src', 'assets', 'mobil', `${nama}.webp`);
  if (!perluDiolah(masuk, keluar)) return false;

  let potongan = masuk;
  const sudahTransparan = /\.(png|webp|avif)$/i.test(masuk) && (await transparan(masuk));
  if (!sudahTransparan) {
    potongan = join(tmpdir(), `sunny-${process.pid}-${nama}.png`);
    execFileSync(siapkanPemotong(), [masuk, potongan], { stdio: ['ignore', 'ignore', 'inherit'] });
  }

  const rapat = await sharp(potongan).flop(balik).trim({ threshold: 8 }).toBuffer();
  const mobil = await sharp(rapat)
    .resize({
      width: Math.round(LEBAR * ISI_LEBAR),
      height: Math.round(TINGGI * ISI_TINGGI),
      fit: 'inside',
    })
    .toBuffer({ resolveWithObject: true });

  await sharp({ create: { width: LEBAR, height: TINGGI, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      {
        input: mobil.data,
        left: Math.round((LEBAR - mobil.info.width) / 2),
        top: Math.round(TINGGI * (1 - JARAK_BAWAH) - mobil.info.height),
      },
    ])
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(keluar);
  return true;
}

async function olahSuasana({ masuk, nama }) {
  const keluar = join(akar, 'src', 'assets', 'suasana', `${nama}.webp`);
  if (!perluDiolah(masuk, keluar)) return false;
  await sharp(masuk).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(keluar);
  return true;
}

let diolah = 0;
let gagal = 0;
for (const [folder, olah] of [
  ['mobil', olahMobil],
  ['suasana', olahSuasana],
]) {
  mkdirSync(join(akar, 'src', 'assets', folder), { recursive: true });
  for (const f of daftar(folder)) {
    try {
      if (await olah(f)) {
        diolah++;
        console.log(`✓ ${folder}/${f.nama}`);
      }
    } catch (e) {
      gagal++;
      console.error(`✗ ${folder}/${f.nama}: ${e.message.split('\n')[0]}`);
    }
  }
}
console.log(`\n${diolah} foto diolah${gagal ? `, ${gagal} gagal` : ''}.`);
process.exit(gagal ? 1 : 0);
