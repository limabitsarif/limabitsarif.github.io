/** Halaman About: visi, misi, dan linimasa perusahaan. */

export const ABOUT = {
  title: 'Twenty years, one team',
  lead: 'Limabit was founded in 2002 by five ICT professionals. Most of them are still here, which is why systems we built a decade ago are still supported by the people who wrote them.',
  vision:
    'To provide innovative, effective and applicable ICT solutions with global service that is online, integrated and built to grow with our clients.',
  mission:
    'To be a reliable ICT solution and service partner across industries worldwide, working with proper and continuously updated technology.',
} as const;

export type TimelineEntry = { year: string; title: string; description: string };

/** Linimasa diangkat dari halaman about lama, dengan judul per tahap agar mudah dipindai. */
export const TIMELINE: TimelineEntry[] = [
  {
    year: '2002',
    title: 'Five founders, one hospital system',
    description:
      'Founded by five full-skilled ICT professionals from varied backgrounds. The first project was an integrated hospital system for the largest state hospital in Jakarta.',
  },
  {
    year: '2005',
    title: 'SCASY and the Muntilan framework',
    description:
      'Development began on our flagship product, SCASY School Academic System, alongside Muntilan, the in-house framework later used to build dozens of applications.',
  },
  {
    year: '2007',
    title: 'National recognition',
    description:
      'Awarded for in-house products and innovation, including the Indonesia ICT Award and INAICTA, from the Indonesian government and international organisations.',
  },
  {
    year: '2010',
    title: 'International principals',
    description:
      'Expanded by partnering with high-performance ICT product principals from around the world.',
  },
  {
    year: '2011',
    title: 'Mobile',
    description:
      'Entered iOS and Android development across both hybrid and native languages.',
  },
  {
    year: '2013',
    title: 'Managed services',
    description:
      'Began providing managed services for content management and quality assurance across mobile applications, CMS and web applications.',
  },
  {
    year: '2020',
    title: 'Blockchain',
    description:
      'Started building blockchain solutions for traceability and transaction recording.',
  },
  {
    year: '2023',
    title: 'Artificial intelligence',
    description:
      'Expanded into AI algorithm development as machine learning moved into mainstream digital products.',
  },
];

export const MUNTILAN = {
  title: 'Muntilan v3.1',
  description:
    'Our in-house CMS and development framework, under continuous development since 2015 and proven across dozens of production applications. It gives projects a tested foundation for the parts every system needs, so engineering time goes to what makes yours different.',
  points: [
    'Proven across dozens of production applications',
    'Shortens delivery on common modules',
    'Maintained by the team that built it',
  ],
} as const;
