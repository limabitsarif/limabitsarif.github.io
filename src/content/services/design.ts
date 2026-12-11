import type { ServiceContent } from './types';

/**
 * Halaman Design — sebelumnya kartu "Design" di homepage tidak punya tujuan (href="#").
 * Halaman ini melengkapi set service agar empat-empatnya setara.
 */
export const DESIGN: ServiceContent = {
  slug: 'design',
  name: 'Design',
  title: 'Product design that ships',
  lead: 'We design interfaces that survive contact with engineering. Research, UI, design systems and prototypes, handed over in a form your developers can build from on day one.',
  heroImage: '/assets/art/service-design.webp',
  heroImageAlt: 'Two designers planning wireframes, a user flow and a prototype together',
  // Rasio gambar ini lebih tinggi daripada ilustrasi Development (1,77 vs 2,21), jadi dikecilkan agar tingginya setara.
  heroImageWidth: 82,
  proofPoints: [
    'Design systems, not one-off screens',
    'Figma handoff with tokens and specs',
    'Accessibility checked to WCAG 2.2 AA',
    'Prototypes tested before a line of code',
  ],
  groups: [
    {
      id: 'ux',
      title: 'Experience Design',
      intro: 'Decide what to build before deciding how it looks.',
      items: [
        {
          title: 'UX Research',
          description: 'Interviews, usability testing and competitor teardowns that turn opinions into evidence.',
          tags: ['User interviews', 'Usability testing', 'Journey mapping'],
        },
        {
          title: 'Information Architecture',
          description: 'Structure, naming and navigation designed so users find things without being taught.',
          tags: ['Sitemap', 'Card sorting', 'Navigation'],
        },
        {
          title: 'Interaction Design',
          description: 'States, transitions and micro-interactions specified for every component, not improvised.',
          tags: ['Motion spec', 'Empty states', 'Edge cases'],
        },
        {
          title: 'Interactive Prototypes',
          description: 'Clickable builds that let stakeholders feel the product before development starts.',
          tags: ['Figma prototype', 'User testing', 'Stakeholder demo'],
        },
      ],
    },
    {
      id: 'ui',
      title: 'Interface & Systems',
      intro: 'A visual language that stays consistent as the product grows.',
      items: [
        {
          title: 'UI Design',
          description: 'Responsive layouts for web, tablet and mobile, drawn on a documented grid and type scale.',
          tags: ['Responsive', 'Grid', 'Type scale'],
        },
        {
          title: 'Design Systems',
          description: 'Reusable components with design tokens for colour, typography and spacing.',
          tags: ['Design tokens', 'Component library', 'Documentation'],
        },
        {
          title: 'Brand & Visual Identity',
          description: 'Logo usage, palette and imagery rules applied consistently across every digital touchpoint.',
          tags: ['Identity', 'Guidelines', 'Assets'],
        },
        {
          title: 'Accessibility Review',
          description: 'Contrast, focus order, keyboard paths and screen-reader labels audited against WCAG 2.2 AA.',
          tags: ['WCAG 2.2 AA', 'Contrast', 'Keyboard'],
        },
      ],
    },
    {
      id: 'handoff',
      title: 'Developer Handoff',
      intro: 'Design that arrives build-ready.',
      items: [
        {
          title: 'Token Export',
          description: 'Colour, typography and spacing exported as CSS variables or a theme file your code imports.',
          tags: ['CSS variables', 'theme.ts', 'Figma variables'],
        },
        {
          title: 'Component Specification',
          description: 'Every component documented with props, breakpoints, states and behaviour notes.',
          tags: ['Props', 'Breakpoints', 'States'],
        },
        {
          title: 'Asset Delivery',
          description: 'Optimised SVG and raster assets, correctly named, in the structure your repository expects.',
          tags: ['SVG', 'Naming', 'Optimisation'],
        },
      ],
    },
  ],
  process: [
    { step: '01', title: 'Discover', description: 'We map users, constraints and business goals, then agree on what success looks like.' },
    { step: '02', title: 'Define', description: 'Flows, architecture and wireframes resolve the hard decisions while they are still cheap.' },
    { step: '03', title: 'Design', description: 'Interface, design system and prototype are built together so nothing drifts.' },
    { step: '04', title: 'Validate', description: 'We test with real users, fix what breaks, and sign off against accessibility criteria.' },
    { step: '05', title: 'Hand over', description: 'Tokens, specs and assets go to engineering, ours or yours, with a walkthrough.' },
  ],
  faq: [
    {
      question: 'Can you work from our existing brand guidelines?',
      answer: 'Yes. We start from your palette, typography and logo rules, and extend them into a digital design system rather than replacing them.',
    },
    {
      question: 'Do you hand over to our in-house developers?',
      answer: 'Regularly. We deliver Figma files with design tokens, component specifications and optimised assets, plus a handover session with your engineering team.',
    },
    {
      question: 'Can design and development run as one engagement?',
      answer: 'Yes, and it is usually faster. Our design and engineering practices sit in the same team, so specifications are validated against build reality as they are written.',
    },
  ],
  toolchain: {
    title: 'The tools we design in',
    lead:
      'The same toolset the rest of the industry uses, so your team can open every file we hand over, and nothing important lives in a format only we can read.',
    note:
      'Already have a brand guideline or design system? We build inside it rather than replacing it.',
    categories: [
      { category: 'Design & Prototyping', tools: ['Figma', 'FigJam', 'Figma Prototype'] },
      {
        category: 'Design Systems & Handoff',
        tools: ['Figma Variables', 'Design Tokens', 'Figma Dev Mode', 'Storybook'],
      },
      {
        category: 'Visual & Illustration',
        tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe After Effects'],
      },
      { category: 'Motion & Interaction', tools: ['Lottie', 'Framer Motion', 'GSAP'] },
      { category: 'Research & Validation', tools: ['Maze', 'Hotjar', 'Google Analytics 4'] },
    ],
  },
  seo: {
    title: 'UI/UX Design & Design System Services',
    description:
      'UI/UX design, design systems, interactive prototypes and accessibility review from Limabit, with design tokens your developers can build from.',
    keywords: [
      'UI UX design agency Indonesia',
      'design system services',
      'interactive prototype design',
      'design tokens Figma handoff',
      'WCAG accessibility audit',
      'product design Jakarta',
    ],
  },
};
