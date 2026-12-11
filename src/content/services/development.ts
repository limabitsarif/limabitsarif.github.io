import type { ServiceContent } from './types';

/**
 * Halaman Development.
 * Struktur lama punya empat blok yang saling tumpang tindih
 * (Application Development / Custom Application Development / Portals / Mobile).
 * Di sini disederhanakan jadi tiga kelompok yang tidak beririsan.
 */
export const DEVELOPMENT: ServiceContent = {
  slug: 'development',
  name: 'Development',
  title: 'Software built to be maintained',
  lead: 'Web platforms, mobile apps and the integrations between them. We have been shipping production systems since 2002, and we still maintain some of the first ones.',
  heroImage: '/assets/art/service-development.webp',
  heroImageAlt: 'Two developers building a web application together',
  proofPoints: [
    '20+ years of production delivery',
    'Muntilan v3.1 in-house framework',
    'Web, iOS, Android and desktop',
    'Code handover with documentation',
  ],
  groups: [
    {
      id: 'web',
      title: 'Web & Application Development',
      intro: 'Custom systems shaped around how your business actually runs.',
      items: [
        {
          title: 'Custom Application Development',
          description: 'Tailor-made systems built to your process instead of forcing your process into off-the-shelf software.',
          tags: ['Bespoke', 'Business process', 'Scalable'],
        },
        {
          title: 'Web Applications',
          description: 'Responsive, high-performance applications that behave the same on every screen size.',
          tags: ['Responsive', 'Performance', 'Cross-browser'],
        },
        {
          title: 'Legacy Modernisation',
          description: 'Ageing systems rebuilt on a current stack, without losing the business logic inside them.',
          tags: ['Refactoring', 'Migration', 'Risk-managed'],
        },
        {
          title: 'Desktop & Client-Server',
          description: 'Reliable offline-capable software for operations that cannot depend on a browser.',
          tags: ['Offline', 'Secure', 'Enterprise'],
        },
      ],
    },
    {
      id: 'mobile',
      title: 'Mobile Development',
      intro: 'Native where it matters, cross-platform where it pays.',
      items: [
        {
          title: 'Android Applications',
          description: 'Apps built for the widest range of Android devices your users actually carry.',
          tags: ['Kotlin', 'Play Store', 'Device coverage'],
        },
        {
          title: 'iOS Applications',
          description: 'iPhone and iPad apps that follow Apple guidelines and pass review the first time.',
          tags: ['Swift', 'App Store', 'HIG'],
        },
        {
          title: 'Cross-Platform Apps',
          description: 'One codebase across iOS and Android when speed to market outweighs platform-specific depth.',
          tags: ['React Native', 'Flutter', 'Shared codebase'],
        },
      ],
    },
    {
      id: 'platform',
      title: 'Portals, Integration & Reporting',
      intro: 'The connective layer that makes separate systems behave like one.',
      items: [
        {
          title: 'Customer & Partner Portals',
          description: 'Self-service portals for customers, employees or partners, connected to your core systems.',
          tags: ['Self-service', 'SSO', 'Role-based access'],
        },
        {
          title: 'Content Management Portals',
          description: 'Publishing tools your marketing team can run without raising a developer ticket.',
          tags: ['CMS', 'Workflow', 'Multi-channel'],
        },
        {
          title: 'API & System Integration',
          description: 'REST and web services that let your applications exchange data reliably and securely.',
          tags: ['REST API', 'Web services', 'Middleware'],
        },
        {
          title: 'Reporting & Dashboards',
          description: 'Operational dashboards that turn transactional data into decisions management can act on.',
          tags: ['Dashboards', 'Analytics', 'Export'],
        },
      ],
    },
  ],
  process: [
    { step: '01', title: 'Scope', description: 'Requirements, estimates and architecture agreed before the first sprint.' },
    { step: '02', title: 'Build', description: 'Two-week sprints with a working build you can open at the end of each one.' },
    { step: '03', title: 'Test', description: 'Functional, regression and performance testing run alongside development.' },
    { step: '04', title: 'Release', description: 'Staged deployment with rollback, then monitoring switched on from day one.' },
    { step: '05', title: 'Maintain', description: 'Hand over to your team, or keep us on under a managed service agreement.' },
  ],
  faq: [
    {
      question: 'Do we own the source code?',
      answer: 'Yes. Code, repository access and documentation are yours on delivery, and the handover includes a walkthrough with your engineering team.',
    },
    {
      question: 'Can you take over a project someone else started?',
      answer: 'Often. We begin with a code and infrastructure audit, report honestly on what should be kept versus rebuilt, and quote against that.',
    },
    {
      question: 'What is Muntilan?',
      answer: 'Muntilan v3.1 is our in-house CMS and development framework, used since 2015 across dozens of applications. It shortens delivery on common modules so budget goes to what is specific to you.',
    },
  ],
  toolchain: {
    title: 'The stack we build on',
    lead:
      'Mainstream, well-supported frameworks with large talent pools, so you can hire for this stack, and your codebase outlives any single vendor.',
    note:
      'Already have a codebase? We work inside your current stack rather than opening with a rewrite proposal.',
    categories: [
      { category: 'Frontend', tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
      { category: 'Backend & APIs', tools: ['Node.js', 'Laravel', 'REST', 'GraphQL'] },
      { category: 'Mobile', tools: ['React Native', 'Flutter', 'Kotlin', 'Swift'] },
      { category: 'Database & Caching', tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
      { category: 'CMS & Content', tools: ['WordPress', 'Strapi', 'Contentful'] },
      { category: 'Quality & Collaboration', tools: ['Git', 'GitHub', 'Postman', 'Jira'] },
    ],
  },
  seo: {
    title: 'Web, Mobile & Custom Software Development',
    description:
      'Custom web apps, iOS and Android apps, portals, API integration and dashboards from Limabit, a Jakarta software team delivering since 2002.',
    keywords: [
      'custom software development Indonesia',
      'web application development Jakarta',
      'mobile app development company',
      'API integration services',
      'legacy system modernisation',
      'enterprise portal development',
    ],
  },
};
