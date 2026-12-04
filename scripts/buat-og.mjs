// Membuat public/og.jpg: gambar pratinjau saat tautan situs dibagikan
// di WhatsApp, Instagram, dan lainnya. Jalankan: node scripts/buat-og.mjs [nama-foto-mobil]
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import sharp from 'sharp';

const akar = fileURLToPath(new URL('..', import.meta.url));
const foto = process.argv[2] ?? 'destinator';
const W = 1200;
const H = 630;

const latar = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g" cx="78%" cy="62%" r="60%">
      <stop offset="0" stop-color="#d0f24f" stop-opacity="0.16"/><stop offset="1" stop-color="#d0f24f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0a0c09"/><rect width="100%" height="100%" fill="url(#g)"/>
  <circle cx="84" cy="88" r="17" fill="none" stroke="#f3f2ea" stroke-width="4"/><circle cx="84" cy="88" r="7.5" fill="#d0f24f"/>
  <text x="118" y="101" font-family="Arial Narrow, Helvetica Neue, Arial, sans-serif" font-weight="700" font-size="38" letter-spacing="8" fill="#f3f2ea">SUNNY</text>
  <text font-family="Impact, Arial Narrow, Arial, sans-serif" font-size="72" fill="#f3f2ea">
    <tspan x="66" y="212">Mobil Terbaik untuk</tspan><tspan x="66" y="290">Setiap Perjalanan.</tspan>
  </text>
  <rect x="66" y="500" width="330" height="62" rx="31" fill="#d0f24f"/>
  <text x="231" y="541" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-weight="700" font-size="27" fill="#11150a">Rental Mobil Jakarta</text>
</svg>`);

const mobil = await sharp(join(akar, 'src', 'assets', 'mobil', `${foto}.webp`)).trim().resize({ width: 540 }).toBuffer({ resolveWithObject: true });
await sharp(latar)
  .composite([{ input: mobil.data, left: W - mobil.info.width - 30, top: H - mobil.info.height - 30 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(join(akar, 'public', 'og.jpg'));
console.log('public/og.jpg dibuat');
