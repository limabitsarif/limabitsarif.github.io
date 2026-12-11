/**
 * Logo klien & partner. File lokal di public/assets/clients/ (diunduh dari situs lama lewat
 * `npm run logos:fetch`). Untuk mengganti logo, timpa file dengan nama yang sama.
 */
export const CLIENT_LOGOS = [
  { src: '/assets/clients/logo-01.png', alt: 'Limabit client and partner logo 1' },
  { src: '/assets/clients/logo-02.png', alt: 'Limabit client and partner logo 2' },
  { src: '/assets/clients/logo-03.png', alt: 'Limabit client and partner logo 3' },
  { src: '/assets/clients/logo-04.png', alt: 'Limabit client and partner logo 4' },
  { src: '/assets/clients/logo-05.png', alt: 'Limabit client and partner logo 5' },
  { src: '/assets/clients/logo-06.png', alt: 'Limabit client and partner logo 6' },
  { src: '/assets/clients/logo-07.png', alt: 'Limabit client and partner logo 7' },
  { src: '/assets/clients/logo-08.png', alt: 'Limabit client and partner logo 8' },
  { src: '/assets/clients/logo-09.png', alt: 'Limabit client and partner logo 9' },
  { src: '/assets/clients/logo-10.png', alt: 'Limabit client and partner logo 10' },
  { src: '/assets/clients/logo-11.png', alt: 'Limabit client and partner logo 11' },
  { src: '/assets/clients/logo-12.png', alt: 'Limabit client and partner logo 12' },
  { src: '/assets/clients/logo-13.png', alt: 'Limabit client and partner logo 13' },
  { src: '/assets/clients/logo-14.png', alt: 'Limabit client and partner logo 14' },
  { src: '/assets/clients/logo-15.png', alt: 'Limabit client and partner logo 15' },
  { src: '/assets/clients/logo-16.png', alt: 'Limabit client and partner logo 16' },
  { src: '/assets/clients/logo-17.png', alt: 'Limabit client and partner logo 17' },
  { src: '/assets/clients/logo-18.png', alt: 'Limabit client and partner logo 18' },
  { src: '/assets/clients/logo-19.png', alt: 'Limabit client and partner logo 19' },
  { src: '/assets/clients/logo-20.png', alt: 'Limabit client and partner logo 20' },
  { src: '/assets/clients/logo-21.png', alt: 'Limabit client and partner logo 21' },
  { src: '/assets/clients/logo-22.png', alt: 'Limabit client and partner logo 22' },
  { src: '/assets/clients/logo-23.png', alt: 'Limabit client and partner logo 23' },
  { src: '/assets/clients/logo-24.png', alt: 'Limabit client and partner logo 24' },
  { src: '/assets/clients/logo-25.png', alt: 'Limabit client and partner logo 25' },
] as const;


/**
 * Logo yang tampil di homepage, mengikuti finalisasi Figma: dua baris rata
 * tengah dengan ukuran kotak per logo yang berbeda-beda (bukan satu tinggi
 * seragam) — itu yang membuat deretannya terasa rapi meski bentuk logonya
 * sangat beragam.
 *
 * `w` dan `h` adalah ukuran kotak dari Figma pada lebar 1440px. Di layar lebih
 * sempit lebarnya menyusut tapi rasionya dijaga lewat aspect-ratio.
 *
 * CLIENT_LOGOS yang lengkap (25 logo) tetap dipakai di halaman About.
 */
export const HOME_LOGO_ROWS: { src: string; alt: string; w: number; h: number }[][] = [
  [
  { src: CLIENT_LOGOS[0].src, alt: 'Samsung logo', w: 221, h: 58 },
  { src: CLIENT_LOGOS[1].src, alt: 'XL Axiata logo', w: 217, h: 54 },
  { src: CLIENT_LOGOS[2].src, alt: 'Huawei logo', w: 205, h: 101 },
  { src: CLIENT_LOGOS[3].src, alt: 'Pertamina logo', w: 203, h: 48 },
  { src: CLIENT_LOGOS[4].src, alt: 'Cikal logo', w: 167, h: 62 },
  ],
  [
  { src: CLIENT_LOGOS[19].src, alt: 'LPPI logo', w: 132, h: 63 },
  { src: CLIENT_LOGOS[20].src, alt: 'RSUD Cengkareng logo', w: 250, h: 61 },
  { src: CLIENT_LOGOS[21].src, alt: 'Axiata Cup logo', w: 138, h: 73 },
  { src: CLIENT_LOGOS[22].src, alt: 'Indocomtech logo', w: 214, h: 69 },
  { src: CLIENT_LOGOS[23].src, alt: 'Vayatour logo', w: 165, h: 63 },
  { src: CLIENT_LOGOS[24].src, alt: 'Prakerja logo', w: 160, h: 53 },
  ],
];
