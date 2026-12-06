// Semua interaksi dan gerak halaman. Tanpa skrip ini isi tetap terbaca
// dan semua tombol tetap membuka WhatsApp dengan pesan umum.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pesanPermintaan, tautanWhatsApp, type Permintaan } from '../lib/whatsapp';

const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, akar: ParentNode = document) => akar.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, akar: ParentNode = document) => [
  ...akar.querySelectorAll<T>(s),
];

/* ---------- Navigasi ---------- */
function navigasi() {
  const tombol = $<HTMLButtonElement>('[data-buka-menu]');
  const menu = $('#menu-hp');
  if (tombol && menu) {
    const atur = (buka: boolean) => {
      tombol.setAttribute('aria-expanded', String(buka));
      menu.classList.toggle('hidden', !buka);
      menu.classList.toggle('flex', buka);
    };
    tombol.addEventListener('click', () => atur(tombol.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => (e.target as Element).closest('a') && atur(false));
    addEventListener('keydown', (e) => e.key === 'Escape' && atur(false));
  }

  const tautan = $$<HTMLAnchorElement>('[data-nav] a');
  const bagian = [...new Set(tautan.map((a) => a.getAttribute('href')!))]
    .map((h) => $(h))
    .filter((b): b is HTMLElement => !!b);
  const pengamat = new IntersectionObserver(
    (entri) => {
      for (const e of entri)
        for (const a of tautan) {
          const milikBagian = a.getAttribute('href') === `#${e.target.id}`;
          if (e.isIntersecting) a.toggleAttribute('aria-current', milikBagian);
          else if (milikBagian) a.removeAttribute('aria-current');
        }
      for (const a of tautan) if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'true');
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  bagian.forEach((b) => pengamat.observe(b));
}

/* ---------- Hero: pemilih kelas ---------- */
let kelasTerpilih = '';
function pemilihKelas() {
  const hero = $('[data-hero]');
  if (!hero) return;
  const tombol = $$<HTMLButtonElement>('[data-kelas]', hero);
  const mobil = $$('[data-mobil-kelas]', hero);
  const label = $$('[data-sorotan-label]', hero);
  const nilai = $$('[data-sorotan-nilai]', hero);
  kelasTerpilih = tombol.find((t) => t.getAttribute('aria-pressed') === 'true')?.dataset.label ?? '';

  for (const t of tombol) {
    t.addEventListener('click', () => {
      if (t.getAttribute('aria-pressed') === 'true') return;
      tombol.forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
      mobil.forEach((m) => m.toggleAttribute('data-aktif', m.dataset.mobilKelas === t.dataset.kelas));
      kelasTerpilih = t.dataset.label ?? '';

      const sorotan = JSON.parse(t.dataset.sorotan ?? '[]') as { label: string; nilai: string }[];
      const ganti = () =>
        sorotan.forEach((s, i) => {
          if (label[i]) label[i].textContent = s.label;
          if (nilai[i]) nilai[i].textContent = s.nilai;
        });
      if (tenang) ganti();
      else
        gsap
          .timeline()
          .to(nilai, { opacity: 0, y: 6, duration: 0.15, stagger: 0.03 })
          .add(ganti)
          .to(nilai, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04 });
    });
  }
}

/* ---------- Hero: bar permintaan ---------- */
function isoHariIni(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function barPermintaan() {
  const form = $<HTMLFormElement>('[data-permintaan]');
  if (!form) return;
  const ambil = form.elements.namedItem('tanggalAmbil') as HTMLInputElement;
  const kembali = form.elements.namedItem('tanggalKembali') as HTMLInputElement;
  const sama = form.elements.namedItem('lokasiSama') as HTMLInputElement;
  const kolomKembali = $('[data-kolom-kembali]', form)!;
  const kirim = $<HTMLAnchorElement>('[data-kirim]', form)!;

  // Tanggal lampau tidak bisa dipilih; kembali tidak boleh sebelum ambil.
  ambil.min = kembali.min = isoHariIni();
  ambil.addEventListener('change', () => {
    kembali.min = ambil.value || isoHariIni();
    if (kembali.value && ambil.value && kembali.value < ambil.value) kembali.value = ambil.value;
  });

  const aturLokasi = () => kolomKembali.classList.toggle('hidden', sama.checked);
  sama.addEventListener('change', aturLokasi);
  aturLokasi();

  const perbarui = () => {
    const d = new FormData(form);
    const p: Permintaan = {
      kelas: kelasTerpilih,
      layanan: String(d.get('layanan') ?? ''),
      lokasiAmbil: String(d.get('lokasiAmbil') ?? ''),
      lokasiKembali: String(d.get('lokasiKembali') ?? ''),
      tanggalAmbil: ambil.value,
      tanggalKembali: kembali.value && ambil.value && kembali.value < ambil.value ? '' : kembali.value,
      lokasiSama: sama.checked,
    };
    kirim.href = tautanWhatsApp(form.dataset.whatsapp!, pesanPermintaan(form.dataset.usaha!, p));
  };
  // Tautan disusun sesaat sebelum dibuka, supaya selalu memakai isian terbaru.
  for (const jenis of ['pointerdown', 'focus', 'click', 'auxclick']) kirim.addEventListener(jenis, perbarui);
  form.addEventListener('submit', (e) => e.preventDefault());
}

/* ---------- Armada: filter dan "lihat semua" ---------- */
function armada() {
  const akar = $('[data-armada]');
  if (!akar) return;
  const batas = Number(akar.dataset.batas);
  const tombol = $$<HTMLButtonElement>('[data-saring]', akar);
  const kartu = $$('[data-kartu-mobil]', akar);
  const wadahSemua = $('[data-wadah-semua]', akar)!;
  const kosong = $('[data-kosong]', akar)!;
  let kelas = 'semua';
  let semua = false;

  const terapkan = () => {
    const cocok = kartu.filter((k) => kelas === 'semua' || k.dataset.kartuMobil === kelas);
    kartu.forEach((k) => (k.hidden = true));
    const tampil = semua ? cocok : cocok.slice(0, batas);
    tampil.forEach((k) => (k.hidden = false));
    wadahSemua.hidden = semua || cocok.length <= batas;
    kosong.classList.toggle('hidden', cocok.length > 0);
    if (tenang) gsap.set(tampil, { opacity: 1, y: 0 });
    else gsap.fromTo(tampil, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, overwrite: true });
    ScrollTrigger.refresh();
  };

  for (const t of tombol)
    t.addEventListener('click', () => {
      kelas = t.dataset.saring!;
      tombol.forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
      terapkan();
    });
  $('[data-lihat-semua]', akar)?.addEventListener('click', () => {
    semua = true;
    terapkan();
  });
}

/* ---------- Promo: geser ---------- */
function promo() {
  const akar = $('[data-promo]');
  const rel = akar && $('[data-rel]', akar);
  if (!akar || !rel) return;
  for (const t of $$<HTMLButtonElement>('[data-geser]', akar))
    t.addEventListener('click', () => {
      const kartu = rel.firstElementChild as HTMLElement | null;
      const langkah = (kartu?.offsetWidth ?? 320) + 16;
      rel.scrollBy({ left: Number(t.dataset.geser) * langkah, behavior: tenang ? 'auto' : 'smooth' });
    });
}

/* ---------- Promo: angka acak lalu menetap ---------- */
// Saat kartu promo terlihat, tiap digit berganti acak lalu berhenti satu per satu
// dari kiri pada nilai aslinya ("10%"). Huruf dan tanda baca tidak ikut berubah.
function angkaAcak() {
  const LAMA = 1400; // ms sampai digit terakhir menetap
  const JEDA = 55; // ms antar pergantian angka
  const pengamat = new IntersectionObserver(
    (entri) => {
      for (const e of entri) {
        if (!e.isIntersecting) continue;
        pengamat.unobserve(e.target);
        const el = e.target as HTMLElement;
        const akhir = el.dataset.akhir!;
        const posisiDigit = [...akhir].flatMap((c, i) => (/\d/.test(c) ? [i] : []));
        // Nilai Rupiah ("Rp 0", "Rp 150.000"): angka acak yang mulai dari ratusan ribu
        // lalu makin kecil sampai menetap di harga aslinya.
        const rupiah = /^Rp\s?([\d.]+)$/.exec(akhir);
        const hargaAkhir = rupiah ? Number(rupiah[1]!.replace(/\./g, '')) : 0;
        const mulai = performance.now();
        let terakhir = 0;
        const putar = (kini: number) => {
          const maju = Math.min((kini - mulai) / LAMA, 1);
          if (maju >= 1) {
            el.textContent = akhir;
            return;
          }
          if (rupiah) {
            if (kini - terakhir >= JEDA) {
              terakhir = kini;
              const batas = 999_999 * (1 - maju) ** 3;
              const nilai = hargaAkhir + Math.floor((0.35 + 0.65 * Math.random()) * batas);
              el.textContent = `Rp ${nilai.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
            }
            requestAnimationFrame(putar);
            return;
          }
          if (kini - terakhir >= JEDA) {
            terakhir = kini;
            // Paruh pertama semua digit berputar; paruh kedua digit menetap dari kiri.
            const tetap = Math.floor(Math.max(0, maju - 0.5) * 2 * posisiDigit.length);
            const huruf = [...akhir];
            posisiDigit.slice(tetap).forEach((i) => (huruf[i] = String(Math.floor(Math.random() * 10))));
            el.textContent = huruf.join('');
          }
          requestAnimationFrame(putar);
        };
        requestAnimationFrame(putar);
      }
    },
    { threshold: 0.6 },
  );
  for (const el of $$('[data-acak]')) {
    el.dataset.akhir = el.textContent!.trim();
    el.setAttribute('aria-label', el.dataset.akhir);
    pengamat.observe(el);
  }
}

/* ---------- Gerak ---------- */
function gerak() {
  if (tenang) return;
  gsap.registerPlugin(ScrollTrigger);

  // Muncul halus saat masuk layar
  ScrollTrigger.batch('[data-muncul]', {
    start: 'top 92%',
    once: true,
    onEnter: (el) => gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 }),
  });

  // Angka menghitung naik, sekali
  for (const el of $$('[data-hitung]')) {
    const akhir = Number(el.dataset.hitung);
    const hitung = { v: 0 };
    const tulis = () => (el.textContent = Math.round(hitung.v).toLocaleString('id-ID'));
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        tulis();
        gsap.to(hitung, { v: akhir, duration: 1.6, ease: 'power2.out', onUpdate: tulis });
      },
    });
  }

  // Garis progres "cara sewa" mengikuti scroll
  const cara = $('[data-cara-sewa]');
  if (cara) {
    const lintasan = $('[data-lintasan]', cara)!;
    const garis = $('[data-garis]', cara)!;
    const titik = $('[data-titik]', cara)!;
    const langkah = $$('[data-langkah]', cara);
    const ambang = [0.06, 0.4, 0.74];
    ScrollTrigger.create({
      trigger: cara,
      start: 'top 75%',
      end: 'bottom 55%',
      scrub: 0.4,
      onUpdate: (st) => {
        gsap.set(garis, { scaleX: st.progress });
        gsap.set(titik, { x: st.progress * lintasan.offsetWidth });
        langkah.forEach((l, i) => l.toggleAttribute('data-nyala', st.progress >= ambang[i]!));
      },
    });
  }
}

/* ---------- Kedalaman 3D ---------- */
// Memberi kesan ruang dari foto datar: mobil di hero miring dan bergeser
// mengikuti kursor, lapisan bergerak beda kecepatan saat digulir, dan kartu
// armada miring ke arah kursor. Hanya menggerakkan transform, jadi tetap ringan.
function kedalaman() {
  const hero = $('[data-hero]');
  const panggung = hero && $('.panggung-mobil', hero);
  if (!hero || !panggung) return;
  const badan = $$('[data-mobil-kelas] > div', panggung); // pembungkus foto tiap mobil
  const cahaya = $('[data-cahaya]', panggung);
  const judul = $('h1', hero);

  gsap.set(badan, { transformPerspective: 1100, transformOrigin: '50% 85%' });

  // Mobil "masuk" saat halaman dibuka. Tanpa mengubah transparansi, supaya
  // gambar utama tetap langsung terlihat.
  gsap.from(badan, { x: 110, rotationY: -16, duration: 1.2, ease: 'power3.out' });
  if (cahaya) gsap.from(cahaya, { opacity: 0, scale: 0.6, duration: 1.6, ease: 'power2.out' });

  // Lapisan bergerak beda kecepatan saat digulir (berlaku juga di HP).
  const gulir = { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 };
  gsap.to(panggung, { yPercent: 7, scale: 1.05, ease: 'none', scrollTrigger: gulir });
  if (judul) gsap.to(judul, { yPercent: -14, ease: 'none', scrollTrigger: gulir });
  for (const g of $$('#tentang img'))
    gsap.fromTo(
      g,
      { xPercent: -5 },
      { xPercent: 5, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'bottom top', scrub: 0.6 } },
    );

  // Sisanya hanya untuk perangkat berkursor.
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.documentElement.classList.add('tiga-d');

  const atur = (target: Element | Element[], sifat: string, lama = 0.7) =>
    gsap.quickTo(target, sifat, { duration: lama, ease: 'power3.out' });
  const putarY = atur(badan, 'rotationY');
  const putarX = atur(badan, 'rotationX');
  const geserX = atur(badan, 'x');
  const geserY = atur(badan, 'y');
  const cahayaX = cahaya ? atur(cahaya, 'x', 1.1) : null;
  const cahayaY = cahaya ? atur(cahaya, 'y', 1.1) : null;
  const judulX = judul ? atur(judul, 'x', 1) : null;

  hero.addEventListener('pointermove', (e) => {
    const k = hero.getBoundingClientRect();
    const nx = ((e.clientX - k.left) / k.width) * 2 - 1; // -1 kiri .. 1 kanan
    const ny = ((e.clientY - k.top) / k.height) * 2 - 1;
    putarY(nx * 9);
    putarX(-ny * 5);
    geserX(nx * 22);
    geserY(ny * 10);
    cahayaX?.(-nx * 46);
    cahayaY?.(-ny * 22);
    judulX?.(-nx * 8);
  });
  hero.addEventListener('pointerleave', () => {
    for (const f of [putarY, putarX, geserX, geserY, cahayaX, cahayaY, judulX]) f?.(0);
  });

  // Kartu armada miring ke arah kursor; fotonya bergeser sedikit lebih jauh
  // daripada kartunya, sehingga mobil terasa melayang di depan kartu.
  for (const kartu of $$('.miring')) {
    const foto = $('img, svg[role="img"]', kartu);
    gsap.set(kartu, { transformPerspective: 900 });
    kartu.addEventListener('pointermove', (e) => {
      const k = kartu.getBoundingClientRect();
      const px = (e.clientX - k.left) / k.width;
      const py = (e.clientY - k.top) / k.height;
      kartu.style.setProperty('--mx', `${px * 100}%`);
      kartu.style.setProperty('--my', `${py * 100}%`);
      gsap.to(kartu, { rotationY: (px - 0.5) * 12, rotationX: (0.5 - py) * 9, y: -4, duration: 0.4, ease: 'power2.out' });
      if (foto) gsap.to(foto, { x: (px - 0.5) * 22, y: (py - 0.5) * 10, scale: 1.07, duration: 0.5, ease: 'power2.out' });
    });
    kartu.addEventListener('pointerleave', () => {
      gsap.to(kartu, { rotationY: 0, rotationX: 0, y: 0, duration: 0.6, ease: 'power3.out' });
      if (foto) gsap.to(foto, { x: 0, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' });
    });
  }
}

function diam() {
  // Animasi dikurangi: garis progres penuh, semua langkah menyala.
  const cara = $('[data-cara-sewa]');
  if (!cara) return;
  $('[data-garis]', cara)!.style.transform = 'none';
  $('[data-titik]', cara)!.style.display = 'none';
  $$('[data-langkah]', cara).forEach((l) => l.setAttribute('data-nyala', ''));
}

navigasi();
pemilihKelas();
barPermintaan();
armada();
promo();
if (tenang) diam();
else {
  gerak();
  kedalaman();
  angkaAcak();
}
