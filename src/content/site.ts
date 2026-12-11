/**
 * Konfigurasi global situs: identitas, navigasi, kontak, dan default SEO.
 * Satu-satunya tempat mengubah URL produksi, nomor WhatsApp, dan menu.
 */

export const SITE = {
  name: 'Limabit',
  /* Nama legal dikonfirmasi lewat footer Figma dan tangkapan layar Muntilan.
     Sebelumnya 'PT Limabit Solusi Teknologi' — itu placeholder dan salah.
     Dipakai juga di JSON-LD Organization, jadi harus persis. */
  legalName: 'PT Lima Titik Satu',
  footerTagline: 'Design, development and managed services since 2002.',
  addressLocality: 'South Jakarta, Indonesia',
  /** Dipakai untuk canonical, sitemap, dan Open Graph. Ubah bila domain berubah. */
  url: 'https://www.limabit.com',
  tagline: 'Design, Development & Managed Services Company',
  description:
    'Limabit is an Indonesian digital product team: UI/UX design, web and mobile development, AI algorithms, DevOps and managed services since 2002.',
  locale: 'en_ID',
  founded: '2002',
  logo: '/assets/logo/limabit.png',
  ogImage: '/assets/logo/limabit.png',
} as const;

export const CONTACT = {
  email: 'info@limabit.com',
  whatsapp: 'https://wa.me/62818149499',
  /** Label yang tampil ke pengunjung. */
  whatsappLabel: 'Chat on WhatsApp',
  /** Tautan Google Maps kantor, dipakai di footer. */
  mapsUrl: 'https://maps.app.goo.gl/tu1cLyuSfuUANL6N8',
  city: 'Jakarta',
  country: 'Indonesia',

  /**
   * Narahubung di penutup halaman.
   *
   * Monterail menutup homepage-nya dengan nama dan jabatan orang sungguhan,
   * bukan formulir anonim — itu menurunkan hambatan untuk menghubungi.
   * Biarkan `name` kosong sampai dikonfirmasi: komponennya akan menampilkan
   * detail kontak perusahaan saja dan tidak menampilkan nama palsu.
   */
  person: {
    name: '' as string,
    role: '' as string,
  },
} as const;

export type NavItem = {
  label: string;
  /** Kosong berarti item hanya pembuka dropdown, bukan tautan ke halaman. */
  href?: string;
  /** Deskripsi singkat untuk mega-menu di desktop. */
  summary?: string;
  children?: NavItem[];
};

export const NAV: NavItem[] = [
  {
    /* Tanpa href: "Service" hanya membuka dropdown. Tidak ada halaman indeks
       /services/ tersendiri — keempat halaman service dicapai dari sini. */
    label: 'Service',
    summary: 'Four practices, one delivery team.',
    children: [
      { label: 'Design', href: '/services/design/', summary: 'UI/UX, design systems & prototypes' },
      { label: 'Development', href: '/services/development/', summary: 'Web, mobile, portals & integrations' },
      { label: 'AI Algorithm', href: '/services/ai-algorithm/', summary: 'Machine learning & data products' },
      { label: 'Managed Services', href: '/services/managed-services/', summary: 'DevOps, support, QA & SLA' },
    ],
  },
  { label: 'SCASY', href: '/scasy/', summary: 'Our school academic system since 2005' },
  { label: 'Work', href: '/#work', summary: 'Selected products we built' },
  { label: 'About', href: '/about/', summary: '20+ years, five founders, one team' },
];

/** Dipakai di footer — dipisah agar urutan footer bisa beda dari header. */
export const FOOTER_LINKS = [
  {
    title: 'Services',
    items: [
      { label: 'Design', href: '/services/design/' },
      { label: 'Development', href: '/services/development/' },
      { label: 'AI Algorithm', href: '/services/ai-algorithm/' },
      { label: 'Managed Services', href: '/services/managed-services/' },
    ],
  },
  {
    title: 'Products',
    items: [
      { label: 'SCASY School System', href: '/scasy/' },
      { label: 'Muntilan Framework', href: '/about/#muntilan' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'About Limabit', href: '/about/' },
      { label: 'Our Journey', href: '/about/#timeline' },
      { label: 'Contact', href: CONTACT.whatsapp },
    ],
  },
] as const;

/** Angka yang dipakai di hero & about. Perbarui bila ada data terbaru. */
export const STATS = [
  { value: 20, suffix: '+', label: 'Years delivering software' },
  { value: 100, suffix: '+', label: 'Applications shipped' },
  { value: 5, suffix: '', label: 'Founding engineers, still together' },
  { value: 24, suffix: '/7', label: 'Managed service coverage' },
] as const;
