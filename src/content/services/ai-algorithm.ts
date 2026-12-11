import type { ServiceContent } from './types';

/**
 * Halaman AI Algorithm.
 * Teks lama satu paragraf panjang + daftar "notable works" bernomor tanpa konteks.
 * Di sini dipecah jadi kapabilitas yang bisa di-scan + studi kasus berlabel industri.
 */
export const AI_ALGORITHM: ServiceContent = {
  slug: 'ai-algorithm',
  name: 'AI Algorithm',
  title: 'Machine learning for industrial problems',
  lead: 'We build algorithms for operations where being wrong is expensive: power generation, telecommunications and industrial processes. Delivered with a neuroscientist and data scientist based in Europe with over a decade in both industry and academia.',
  heroImage: '/assets/art/ai-team.webp',
  heroImageAlt: 'The neuroscientist and data science team Limabit works with',
  proofPoints: [
    'Deployed in coal-fired power plants',
    'Industrial sensor and process data',
    'Research-grade modelling, production delivery',
    'Models you can maintain in-house',
  ],
  groups: [
    {
      id: 'build',
      title: 'Modelling & Algorithm Design',
      intro: 'From raw process data to a model that holds up in production.',
      items: [
        {
          title: 'Algorithm Design',
          description: 'Consulting and implementation for software whose core value is the model inside it.',
          tags: ['Machine learning', 'Optimisation', 'Research-led'],
        },
        {
          title: 'Process Modelling',
          description: 'Complex industrial processes modelled and optimised using applied machine learning.',
          tags: ['Industrial process', 'Reinforcement learning', 'Control'],
        },
        {
          title: 'Statistical Modelling & Forecasting',
          description: 'Demand, traffic and fault forecasting built on your historical operational data.',
          tags: ['Forecasting', 'Time series', 'Predictive maintenance'],
        },
        {
          title: 'Data Quality Assessment',
          description: 'We check whether your industrial sensors are reporting correctly before anyone models their output.',
          tags: ['Sensor validation', 'Data audit', 'Anomaly detection'],
        },
      ],
    },
    {
      id: 'run',
      title: 'Integration & Operations',
      intro: 'A model only counts once it runs inside your systems.',
      items: [
        {
          title: 'API & Integration',
          description: 'APIs that let the machine learning solution plug into the systems you already operate.',
          tags: ['REST API', 'Deployment', 'Interoperability'],
        },
        {
          title: 'Model Life-cycle Management',
          description: 'Versioning, configuration and retrieval so your data science team can maintain models without us.',
          tags: ['MLOps', 'Versioning', 'Reproducibility'],
        },
        {
          title: 'Model Maintenance',
          description: 'Ongoing monitoring for drift, with retraining when live data stops looking like training data.',
          tags: ['Drift monitoring', 'Retraining', 'Support'],
        },
        {
          title: 'Analytics Dashboards',
          description: 'Interfaces that make model output legible to the people who have to act on it.',
          tags: ['Dashboard', 'Visualisation', 'Decision support'],
        },
      ],
    },
  ],
  process: [
    { step: '01', title: 'Assess data', description: 'We audit the data you have before promising anything about what a model could do with it.' },
    { step: '02', title: 'Prototype', description: 'A narrow proof of concept on historical data, measured against a baseline you agree to.' },
    { step: '03', title: 'Productionise', description: 'The validated model is wrapped in an API and integrated with your operational systems.' },
    { step: '04', title: 'Monitor', description: 'Performance tracked against live data, with a retraining path defined up front.' },
  ],
  faq: [
    {
      question: 'What if our data is not clean enough?',
      answer: 'That is the normal starting point. Our data quality assessment checks sensor and record integrity first, and we tell you plainly if modelling should wait until specific gaps are fixed.',
    },
    {
      question: 'Do you only work on industrial problems?',
      answer: 'That is where our deepest work sits in power generation, telecommunications and process optimisation, but we have also built knowledge graphs and analytics platforms for marketing and non-profit organisations in Europe.',
    },
    {
      question: 'Can our own data science team take over afterwards?',
      answer: 'Yes, and most clients do. Life-cycle management, configuration and documentation are part of delivery precisely so the models do not depend on us.',
    },
  ],
  toolchain: {
    title: 'The stack we build models on',
    lead:
      'Open, widely adopted libraries rather than a proprietary black box, so your models stay portable, auditable and cheap to maintain.',
    note:
      'Tools are chosen per use case. The model follows the problem and the data, not the other way round.',
    categories: [
      { category: 'Languages & Notebooks', tools: ['Python', 'Jupyter', 'Pandas', 'NumPy'] },
      {
        category: 'Machine Learning',
        tools: ['scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost'],
      },
      { category: 'NLP & LLM', tools: ['Hugging Face', 'LangChain', 'spaCy', 'OpenAI API'] },
      { category: 'Computer Vision', tools: ['OpenCV', 'YOLO', 'Tesseract OCR'] },
      { category: 'Serving & MLOps', tools: ['FastAPI', 'MLflow', 'Docker'] },
      { category: 'Data Pipeline & BI', tools: ['SQL', 'Apache Airflow', 'Metabase'] },
    ],
  },
  seo: {
    title: 'AI Algorithm Development & Machine Learning Services',
    description:
      'Machine learning and AI algorithm development from Limabit: process optimisation, predictive maintenance, forecasting and MLOps.',
    keywords: [
      'AI algorithm development Indonesia',
      'machine learning consulting',
      'predictive maintenance machine learning',
      'industrial process optimisation AI',
      'MLOps model lifecycle management',
      'data analytics dashboard development',
    ],
  },
};

/** Studi kasus — dipakai di halaman AI, dipisah agar mudah ditambah. */
export const AI_CASE_STUDIES = [
  {
    sector: 'Energy',
    title: 'Autonomous air-to-fuel tuning',
    description:
      'A machine-learning solution that autonomously tunes the air-to-fuel ratio for the combustion process in coal-fired power plant boilers, for a major Indonesian electricity producer.',
  },
  {
    sector: 'Energy',
    title: 'Predictive maintenance for plant equipment',
    description:
      'A predictive maintenance system for power plant equipment, built for a major Indonesian electricity producer.',
  },
  {
    sector: 'Telecommunications',
    title: 'Network traffic forecasting',
    description:
      'Statistical models forecasting network traffic for a major mobile telecom operator in Jakarta.',
  },
  {
    sector: 'Telecommunications',
    title: 'Network fault management',
    description:
      'Statistical models supporting network fault management for a major mobile telecom operator in Jakarta.',
  },
  {
    sector: 'Marketing technology',
    title: 'Knowledge graph system',
    description:
      'A machine-learning knowledge graph implemented for a neuro-marketing company in Leuven, Belgium.',
  },
  {
    sector: 'Non-profit',
    title: 'Trade association analytics',
    description:
      'Data analytics dashboards built for a trade association NGO in Brussels, Belgium.',
  },
] as const;

/**
 * "What We Do" pada halaman AI Algorithm.
 *
 * Struktur, urutan, dan teksnya dipertahankan persis seperti halaman lama
 * (limabit.com/aialgorithm.html) atas permintaan. Kartu berselang-seling
 * lime dan putih; ikon mengikuti referensi desain.
 *
 * Catatan: beberapa deskripsi di halaman lama tampak tertukar dengan judulnya
 * (misalnya "Process Modeling" memakai kalimat tentang API). Teks dibiarkan
 * apa adanya sampai ada keputusan, supaya tidak mengubah makna tanpa izin.
 */
export const AI_WHAT_WE_DO = {
  title: 'What We Do',
  lead: 'Performance, reliability, and experience through the years',
  cards: [
    {
      title: 'Process Modeling',
      body: 'We provide services to design and implement API to enable our machine learning solution to be easily integrated into our customers\u2019 systems.',
      icon: '/assets/icons/ai/icon-2.png',
      tone: 'lime' as const,
    },
    {
      title: 'API & Integration',
      body: 'We provide consulting services for designing a software solution powered by artificial intelligence and implementing the solution for the production system.',
      icon: '/assets/icons/ai/icon-6.png',
      tone: 'light' as const,
    },
    {
      title: 'Algorithm Design',
      body: 'We provide services to optimize complex industrial processes using our machine learning expertise.',
      icon: '/assets/icons/ai/icon-3.png',
      tone: 'lime' as const,
    },
    {
      title: 'Data Quality Assessment',
      body: 'We provide services to check whether or not industrial sensors are correctly working from their data.',
      icon: '/assets/icons/ai/icon-4.png',
      tone: 'light' as const,
    },
    {
      title: 'Model Maintenance',
      body: 'We provide services to help your data science team easily maintain, view, and retrieve the models with their configurations.',
      icon: '/assets/icons/ai/icon-1.png',
      tone: 'lime' as const,
    },
    {
      title: 'Life-cycle Management',
      body: 'We provide the pseudo-reinforcement learning-based algorithmic solution for the combustion process optimization.',
      icon: '/assets/icons/ai/icon-5.png',
      tone: 'light' as const,
    },
  ],
};
