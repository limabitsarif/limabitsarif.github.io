/**
 * Halaman SCASY.
 *
 * Versi lama: tiga paragraf panjang, semua nama modul terkubur di dalam kalimat.
 * Versi ini memecah isi paragraf itu menjadi modul dan kapabilitas yang berdiri sendiri,
 * dengan nama modul sebagai judul — supaya terbaca dalam hitungan detik, bukan menit.
 */

export const SCASY = {
  name: 'SCASY',
  fullName: 'SCASY School Academic System',
  since: 2005,
  title: 'The school system Indonesian schools have run since 2005',
  lead: 'One platform for admission, academics, payment and parent communication. Built for International and National Plus schools running IB, Cambridge, IGCSE and multiple curricula side by side.',
  heroImage: '/assets/art/scasy-hero.webp',
  heroImageAlt: 'Students outside a school that runs on SCASY',

  stats: [
    { value: '2005', label: 'In production since' },
    { value: '4', label: 'Core modules' },
    { value: 'IB · Cambridge · IGCSE', label: 'Curricula supported' },
  ],
} as const;

export type ScasyModule = {
  /** Nama modul — tampil tebal sebagai judul kartu. */
  name: string;
  /** Satu kalimat fungsi utama. */
  summary: string;
  /** Poin konkret di dalam modul. Maksimal 4 agar tetap cepat dibaca. */
  points: string[];
};

/** Empat modul inti, diangkat dari paragraf pertama teks lama. */
export const SCASY_MODULES: ScasyModule[] = [
  {
    name: 'E-Admission Management',
    summary: 'Runs the admission cycle from enquiry to enrolment in one place.',
    points: [
      'Online registration and applicant tracking',
      'Document collection and verification',
      'Selection and placement workflow',
      'Enrolment handover into the academic record',
    ],
  },
  {
    name: 'Academic System',
    summary: 'The academic core: classes, scoring, assessment and reporting.',
    points: [
      'Class, subject and timetable management',
      'Daily scoring and assessment tools',
      'Attendance tracking',
      'Graduation counselling records',
    ],
  },
  {
    name: 'E-School Payment Management',
    summary: 'School billing and collection without a parallel spreadsheet.',
    points: [
      'Tuition and fee billing cycles',
      'Payment recording and reconciliation',
      'Outstanding balance monitoring',
      'Finance reporting for school management',
    ],
  },
  {
    name: 'Parent Portal',
    summary: 'A single channel between the school and every family.',
    points: [
      'Academic calendars',
      'Newsletters and announcements',
      'School activity updates',
      'Student progress visibility',
    ],
  },
];

/** Kapabilitas lintas modul — diangkat dari paragraf kedua & ketiga teks lama. */
export const SCASY_CAPABILITIES = [
  { title: 'Daily Scoring', description: 'Teachers record scores as lessons happen, not at the end of term.' },
  { title: 'Assessment Tools', description: 'Assessment schemes configured per curriculum and per year level.' },
  { title: 'Attendance Tracking', description: 'Presence recorded per session and visible to parents the same day.' },
  { title: 'Graduation Counselling', description: 'Counselling history and progression kept with the student record.' },
  { title: 'Academic Calendars', description: 'One calendar published to staff, students and families at once.' },
  { title: 'Newsletters & Activities', description: 'School communication delivered through the portal instead of scattered chats.' },
  { title: 'Reports & Analytics', description: 'Detailed reporting on student achievement and teacher performance.' },
  { title: 'Multi-Curriculum Support', description: 'IB, Cambridge, IGCSE and national systems configured side by side.' },
] as const;

/** Nilai yang dijual ke kepala sekolah / yayasan, bukan ke tim IT. */
export const SCASY_OUTCOMES = [
  {
    title: 'One view of the whole school',
    description: 'Administrators see admission, academics, finance and attendance in a single platform instead of four disconnected ones.',
  },
  {
    title: 'Fewer manual errors',
    description: 'Shared records remove the re-keying between admission, academic and finance teams where most mistakes originate.',
  },
  {
    title: 'Parents who stay informed',
    description: 'The Parent Portal turns school communication into something families can rely on rather than chase.',
  },
  {
    title: 'Decisions backed by data',
    description: 'Reporting and analytics let school leadership act on patterns in achievement and performance, not impressions.',
  },
] as const;

/**
 * Galeri screen capture SCASY (tangkapan layar asli dari aplikasi).
 *
 * Berkas ada di public/assets/scasy/ (WebP, lebar maks 1600px). Untuk mengganti,
 * timpa berkas dengan nama sama atau ubah `src` di sini. Hindari data pribadi
 * (nama siswa, orang tua, karyawan) pada capture baru.
 * `placeholder: true` masih didukung komponen bila suatu saat perlu dummy lagi.
 */
export const SCASY_SCREENS = [
  { src: '/assets/scasy/screen-login.webp', w: 1600, h: 825, caption: 'Sign-in page', module: 'System' },
  { src: '/assets/scasy/screen-home.webp', w: 1600, h: 826, caption: 'Administrator home with every module in one place', module: 'Dashboard' },
  { src: '/assets/scasy/screen-academic-year.webp', w: 1600, h: 817, caption: 'Academic year setup', module: 'Academic System' },
  { src: '/assets/scasy/screen-student-chart.webp', w: 1600, h: 820, caption: 'Student chart by grade and academic year', module: 'Reporting' },
  { src: '/assets/scasy/screen-preference.webp', w: 1600, h: 826, caption: 'System preferences and branding', module: 'System' },
];

export const SCASY_FAQ = [
  {
    question: 'Which curricula does SCASY support?',
    answer: 'SCASY is built for schools running multiple education systems at once, including IB, Cambridge and IGCSE alongside national curricula. Assessment schemes and reporting are configured per curriculum.',
  },
  {
    question: 'Can SCASY be customised for our school?',
    answer: 'Yes. SCASY is a configurable platform rather than fixed software. Modules, assessment schemes and reporting are set up around how your school already operates.',
  },
  {
    question: 'How long has SCASY been in use?',
    answer: 'Since 2005. It is Limabit’s flagship product and has been developed and maintained continuously by the same core team.',
  },
  {
    question: 'Do you migrate our existing student data?',
    answer: 'Yes. Data migration from spreadsheets or an existing system is part of implementation, with integrity checks before go-live.',
  },
] as const;

export const SCASY_SEO = {
  title: 'SCASY: School Academic System for International Schools',
  description:
    'SCASY is Limabit’s school management system: admission, academics, payments and a Parent Portal. Supports IB, Cambridge and IGCSE since 2005.',
  keywords: [
    'school academic system Indonesia',
    'school management system IB Cambridge IGCSE',
    'e-admission management system',
    'school payment management software',
    'parent portal school system',
    'student information system Indonesia',
    'SCASY school system',
  ],
};
