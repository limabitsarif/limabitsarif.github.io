# Limabit Web

Website korporat `limabit.com` hasil revamp. Next.js 15 (App Router) + TypeScript + Tailwind CSS,
di-export menjadi **HTML statis** (`output: 'export'`). Server produksi hanya perlu menyajikan
file statis, tanpa Node runtime.

- Referensi desain: Figma `Limabit - Website` (frame `desktop-home`, 1440px). Semua halaman mengikuti frame ini.
- Halaman: `/`, `/about/`, `/scasy/`, `/services/design|development|ai-algorithm|managed-services/`, `404`, `sitemap.xml`, `robots.txt`.
- Node: 20.9 atau lebih baru (lihat `.nvmrc`).

## 1. Menjalankan lokal

```bash
npm ci
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint
npm run build      # hasil di out/
npm start          # preview out/ secara lokal
```

Jangan menyalin atau menduplikasi `node_modules` dan `.next` antar folder (SSD terbatas). Keduanya sudah di `.gitignore`
dan aman dihapus kapan saja (`rm -rf .next` bila dev server aneh setelah file dihapus atau diganti nama).

## 2. Deploy ke server

**Cara tercepat:** `npm run release` menjalankan typecheck, lint, build, lalu membuat `release/limabit-web-<tanggal>.zip`
(isi `out/` + `.htaccess`). Ekstrak zip itu di document root server.

Cara manual:

1. `npm ci && npm run build` di mesin yang punya akses internet. Build mengunduh font Inter dari Google Fonts lewat
   `next/font` lalu menanamkannya sendiri ke `out/`, jadi pengunjung tidak memanggil Google.
2. Unggah **seluruh isi `out/`** ke document root.
3. Pasang konfigurasi server dari `deploy/`:
   - Apache: salin `deploy/.htaccess` ke document root.
   - Nginx: gabungkan `deploy/nginx.conf.example` ke server block.
4. Pastikan HTTPS aktif dan hostname kanonik `www.limabit.com`.

### Redirect 301 (wajib, untuk SEO)

| URL lama | URL baru |
|---|---|
| `/index.html` | `/` |
| `/development.html` | `/services/development/` |
| `/manageservice.html` | `/services/managed-services/` |
| `/aialgorithm.html` | `/services/ai-algorithm/` |
| `/scasy.html` | `/scasy/` |
| `/about.html` | `/about/` |
| `/services/` | `/` (tidak ada halaman indeks service; menu Service hanya dropdown) |

Semuanya sudah ada di `deploy/`. Tanpa redirect, peringkat Google URL lama hilang.

### Setelah tayang

1. Submit `https://www.limabit.com/sitemap.xml` di Google Search Console.
2. Request Indexing untuk tiap halaman.
3. Cek structured data di Rich Results Test (Organization, Service, FAQPage, BreadcrumbList).
4. Cek hero home: video harus autoplay di Chrome dan Safari (iOS dan desktop).

## 3. Struktur

```
src/
  app/            routing: page.tsx (home), about, scasy, services/[slug], sitemap.ts, robots.ts, not-found.tsx
  content/        SEMUA teks. site.ts (kontak, nav, legal), home.ts, about.ts, scasy.ts, client-logos.ts, services/*.ts
  components/
    layout/       Header (dropdown Service klik, drawer mobile), Footer
    ui/           Button, Card, Chip, Container, Section, SectionHeading, WhatsappIcon, ServiceIcon
    motion/       Reveal, Marquee, Parallax
    sections/     blok halaman yang dipakai ulang
  lib/            seo.tsx (metadata dan JSON-LD), motion.ts, cn.ts, useDarkSection.ts
  styles/         tokens.css (SATU-SATUNYA sumber warna, tipografi, spacing), globals.css
public/assets/    art (hero, ilustrasi, video), work (selected work), icons, logo, scasy
deploy/           .htaccess dan nginx.conf.example
scripts/          release.sh (build + zip paket rilis)
```

Aturan kerja:
- Teks hanya di `src/content/`, tidak di komponen.
- Warna, ukuran font dan spacing hanya dari `tokens.css` (dipetakan di `tailwind.config.ts`). Tidak ada hex di komponen.
  Pengecualian: halaman AI Algorithm memakai `--lb-ai-lime/green/surface` agar warna khasnya tetap.
- Komponen kecil dan modular, komentar singkat pada logika penting.

## 4. Design tokens dan tipografi

- Font: `Helvetica Neue` lalu fallback `Helvetica`, Inter (self-host via `next/font`), Arial. Helvetica Neue berlisensi dan hanya
  ada di perangkat Apple, jadi Windows dan Android memakai Inter. Untuk Helvetica Neue di semua perangkat, beli lisensi
  webfont lalu daftarkan dengan `next/font/local` di `src/app/layout.tsx`.
- Skala (nilai Figma 1440px, diperkecil dengan `clamp()`): display 64, h1 56, h2 48, h3 36, h4 26, lead 24/30, body 20, small 18, micro 16.
  Utility: `.lb-display .lb-h1 .lb-h2 .lb-h3 .lb-h4 .lb-lead .lb-lead-lg .lb-body .lb-small .lb-eyebrow .lb-micro`.
- Container: `--lb-container: clamp(1440px, 92vw, 1840px)`, jadi di monitor 27 inci margin tidak terlalu kosong.
  Utility `.lb-bleed-right` membuat gambar atau video menempel ke tepi kanan layar (hero dan Let's talk).
- Semua garis (border) 1px. Radius pill 100px, kartu 26px.

## 5. Aset

| Lokasi | Isi | Catatan |
|---|---|---|
| `art/hero-showreel.mp4` + `-poster.webp` | Video hero home: showreel karya Limabit (8 proyek termasuk Minarta, mockup iPhone/laptop, tanpa teks, 29,2 dtk, loop mulus) | muted, autoplay, loop, 3,3 MB. Jangan jadikan GIF (puluhan MB) |
| `art/*.webp` | Ilustrasi hero tiap halaman, research-led, INAICTA | WebP, ganti file dengan nama sama untuk update |
| `work/*.webp` | 4 gambar Selected Work (Cikal, CrediBook, Minarta, Muntilan) | Ganti file dengan nama sama untuk update |
| `icons/service-*.png`, `icons/ai/icon-1..6.png`, `icons/whatsapp.png` | Ikon | Ikon AI dipetakan manual di `ai-algorithm.ts` |
| `public/favicon.ico`, `logo/icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Favicon (lambang Limabit). `logo/limabit.png` tetap wordmark untuk OG image dan JSON-LD | Dipasang di `icons` pada `src/app/layout.tsx` |
| `clients/logo-01..25.*` | 25 logo klien dan partner (lokal, tanpa CDN pihak ketiga) | Daftar di `src/content/client-logos.ts`. Timpa file dengan nama sama untuk mengganti. `npm run logos:fetch` hanya dipakai sekali untuk mengunduh dari situs lama |
| `scasy/*.webp` | 5 tangkapan layar asli SCASY (login, home, academic year, student chart, preference) | Daftar dan caption di `SCASY_SCREENS` (`src/content/scasy.ts`) |

Aset yang tidak lagi dipakai ada di `../_ARCHIVE_limabit-web-unused/` (di luar repo).

## 6. SEO dan aksesibilitas

- Metadata per halaman lewat `buildMetadata`, canonical, Open Graph, `sitemap.xml`, `robots.txt`.
- JSON-LD: Organization, Service, FAQPage, BreadcrumbList. Breadcrumb tidak ditampilkan di UI tetapi tetap ada di schema.
- Konten utama (teks, nama tools, FAQ) adalah HTML asli, bukan gambar. Motion hanya peningkatan progresif dan menghormati `prefers-reduced-motion`.
- Accordion memakai `<button>` dengan `aria-expanded`. Gambar dekoratif `aria-hidden`.

## 7. Kontak dan CTA

Diatur di `src/content/site.ts` (`CONTACT`): email (`mailto:`), WhatsApp (`wa.me`), tautan Google Maps footer.
"Chat on WhatsApp" dan "Contact" mengarah langsung ke WhatsApp Bram Limabit (+62 818-149-499, `wa.me/62818149499`). Tombol email membuka klien email.

## 8. Yang masih perlu dikonfirmasi atau diganti sebelum produksi

1. **Teks kartu AI Algorithm**: di situs lama judul dan deskripsi tampak tertukar. Typo "Assetment" sudah dikoreksi jadi "Assessment"; sisanya dipertahankan di `AI_WHAT_WE_DO`. Urutan ikon juga perlu dikonfirmasi.
2. Daftar tools di halaman Development dan AI Algorithm (bagian backend dan library AI) adalah perkiraan, perlu dikoreksi tim.
3. Nama proyek klien (Samsung dan lainnya) sengaja tidak ditampilkan publik. Tampilkan hanya bila ada izin.
4. `CONTACT.person` (nama dan jabatan). Nama legal `PT Lima Titik Satu` untuk JSON-LD sudah dikonfirmasi.

## 9. Riwayat perubahan konten dari situs lama

Teks dirapikan (ejaan, tanpa tanda "-"), halaman Design baru, Service Support dan DevOps diperluas dengan toolchain
(PostgreSQL, Postman, Grafana, SigNoz, MobaXterm, Jenkins), struktur halaman AI Algorithm tetap seperti situs lama
dengan gaya baru. Perubahan berikutnya cukup minta pembaruan di sesi Claude yang sama.


## 10. Preview di GitHub Pages

`.github/workflows/pages.yml` membangun dan menerbitkan situs ke GitHub Pages setiap push ke `main`, dengan `noindex` agar tidak terindeks Google. Aktifkan dulu di repo: Settings, Pages, Source: GitHub Actions. Beri nama repo `<akun>.github.io` supaya situs tampil di root (path `/assets/...` bergantung pada ini). File ini tidak memengaruhi `npm run release` untuk server live.
