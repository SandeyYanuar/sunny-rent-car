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
  angkaAcak();
}
