/** Seluruh copy homepage. Tidak ada teks yang ditulis langsung di komponen. */

export const HOME_HERO = {
  /**
   * Satu kalimat utuh, dibiarkan membungkus sendiri dalam batas lebar teks.
   * Versi sebelumnya memenggal judul per baris dan memberi gradien pada baris
   * terakhir — situs rujukan tidak melakukan keduanya, dan tanpa itu judulnya
   * justru terbaca lebih tenang.
   */
  title: 'Digital products that keep working years after launch',
  lead: 'Trusted since 2002 to design, build and run software for Indonesian and international organisations across design, engineering, AI and operations.',
  /* Figma hanya memakai satu tombol di hero, bergaya outline ungu. */
  primaryCta: { label: 'Start a project', href: '/#contact' },
} as const;

/**
 * Karya pilihan.
 *
 * Struktur kartunya menggabungkan dua pola: angka besar di depan (Monterail)
 * dan tag kapabilitas yang menunjukkan satu tim utuh mengerjakannya (STRV).
 *
 * `title` dan `sector` di bawah adalah deskripsi dari tampilan layarnya —
 * GANTI dengan nama proyek dan industri yang sebenarnya.
 *
 * `metric` dan `tags` sengaja DIKOSONGKAN. Keduanya hanya dirender bila diisi,
 * jadi kartu tetap rapi selama menunggu data. Isi `metric` dengan hasil nyata
 * (jumlah pengguna, waktu yang dihemat, kenaikan transaksi) — ini bagian yang
 * paling menentukan apakah showcase terbaca sebagai bukti atau sekadar galeri.
 */
export type ShowcaseItem = {
  /**
   * Gambar panel. Ekspor dari Figma, di-upscale ke tinggi 1188px (2x panel
   * 594px) lalu dipertajam, dan disimpan sebagai WebP: tajam di layar retina
   * tanpa membengkakkan halaman.
   */
  src: string;
  alt: string;
  /** Label kategori — tampil hijau lime, dan diputar 90 derajat saat panel tertutup. */
  sector: string;
  /** Nama proyek. */
  title: string;
  /** Satu baris penjelas di bawah judul. */
  description: string;
};

/**
 * Selected work — accordion horizontal.
 *
 * Satu panel terbuka, sisanya menyempit jadi strip vertikal. Urutan di bawah
 * adalah urutan tampil di layar; panel pertama yang terbuka saat halaman dibuka.
 */
export const SHOWCASE: { title: string; lead: string; items: ShowcaseItem[] } = {
  title: 'Products Limabit built and the results they delivered',
  lead: 'Websites, portals and applications designed, built and maintained by Limabit across education, mobility, infrastructure and financial services.',
  items: [
    {
      src: '/assets/work/cikal-education.webp',
      alt: 'Cikal Education member portal and campaign site built by Limabit',
      sector: 'Education',
      title: 'Cikal Education',
      description: 'Member portal & campaign site',
    },
    {
      src: '/assets/work/credibook.webp',
      alt: 'CrediBook agent transaction application built by Limabit',
      sector: 'Financial service',
      title: 'CrediBook App',
      description: 'Agent transaction app',
    },
    {
      src: '/assets/work/minarta.webp',
      alt: 'Minarta corporate website built by Limabit',
      sector: 'Infrastructure',
      title: 'Minarta',
      description: 'Corporate website',
    },
    {
      src: '/assets/work/muntilan.webp',
      alt: 'Muntilan operation dashboard built by Limabit',
      sector: 'Enterprise',
      title: 'Muntilan',
      description: 'Operation dashboard',
    },
  ],
};

export const AI_TEASER = {
  title: 'AI Algorithm Development',
  lead: 'Limabit works with a European-based neuroscientist and data scientist with more than a decade across data analysis, predictive modelling and machine learning in both industry and academia, bridging artificial and biological intelligence to build systems that learn, reason and decide.',
  bullets: [
    'Combustion optimisation in coal-fired power plants',
    'Predictive maintenance for plant equipment',
    'Network traffic and fault forecasting for telecom operators',
  ],
  cta: { label: 'More info', href: '/services/ai-algorithm/' },
  /* Komposit dari Figma: foto tim bermask, dua kartu putih, dan lencana mahkota. */
  image: '/assets/art/research-led.webp',
  imageAlt: 'Limabit research and data science team',
} as const;

/** Judul section "what we do" di homepage, sesuai Figma. */
export const HOME_SERVICES = {
  eyebrow: 'What we do',
  title: 'Four practices, one delivery team',
  lead: 'Design, engineering, AI and operations sit in the same team, so decisions made in one are checked against the others before they reach you.',
} as const;

export const VALUE_PROPS = {
  title: 'Why you have to deal with us?',
  lead: 'Four reasons clients renew rather than re-tender.',
  items: [
    {
      number: '01',
      title: 'A team that has not scattered',
      description:
        'Our core team has worked together for more than 20 years. The people who build your system are the people who will still be maintaining it.',
    },
    {
      number: '02',
      title: 'Our own framework',
      description:
        'Muntilan v3.1, our in-house CMS and development framework developed since 2015, has shipped dozens of applications, so budget goes to what is specific to you.',
    },
    {
      number: '03',
      title: 'Operations, not just delivery',
      description:
        'We have provided managed services across industries since 2013. Launch is the start of our involvement, not the end of it.',
    },
    {
      number: '04',
      title: 'Technology we keep relearning',
      description:
        'From client-server to mobile to blockchain to AI. We have re-skilled through four technology shifts and are still shipping on the current one.',
    },
  ],
} as const;

export const CONTACT_CTA = {
  title: 'Tell us what you are trying to build',
  lead: 'Send a short brief and we will reply with an honest view of scope, approach and whether we are the right fit.',
} as const;

/**
 * Proof bar — angka dan pengakuan, langsung setelah karya.
 *
 * Pola Monterail: deretan angka + logo "Recognized by". Limabit sudah punya
 * penghargaan nyata yang selama ini hanya disebut di halaman About.
 */
export const PROOF = {
  /* Judul & lead section statistik — sebelumnya tidak ada, ditambahkan dari Figma. */
  title: 'One partner for every stage of product development',
  lead: 'Clients stay with us because the team that built their MVP still runs their enterprise platform.',
  recognitionLabel: 'Recognized by',
  /** Penghargaan yang disebut di linimasa perusahaan (2007). */
  recognitions: ['Indonesia ICT Award', 'INAICTA'],
  note: 'Awarded for in-house products and innovation by the Indonesian government and international organisations.',
} as const;

/**
 * FAQ di homepage — menjawab keberatan pembeli sebelum mereka harus bertanya.
 * Teksnya juga dipakai sebagai FAQPage JSON-LD, jadi berpeluang jadi rich result.
 */
export const HOME_FAQ = [
  {
    question: 'How do engagements usually start?',
    answer:
      'With a short discovery conversation, then a written scope with estimates and an architecture outline. You see a working build at the end of every two-week sprint, so progress is never a status report you have to take on trust.',
  },
  {
    question: 'Can you take over a system someone else built?',
    answer:
      'Yes, that is most of our managed service work. We begin with a code and infrastructure audit, document what is undocumented, and report honestly on what should be kept versus rebuilt before quoting.',
  },
  {
    question: 'Do we own the code and the data?',
    answer:
      'Yes. Source code, repository access and documentation are yours on delivery, with a handover walkthrough for your engineering team. Nothing is locked to us.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Either we hand over to your team with documentation and training, or we keep running it under a managed service agreement with defined response and resolution targets. We have been doing managed services since 2013.',
  },
  {
    question: 'Which industries do you work in?',
    answer:
      'Education, energy, telecommunications, retail, financial services, healthcare and government, starting with an integrated hospital system in 2002 and SCASY, our school academic system, since 2005.',
  },
];
