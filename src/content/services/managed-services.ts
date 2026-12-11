import type { ServiceContent } from './types';

/**
 * Halaman Managed Services.
 *
 * Perubahan dari versi lama:
 *  - "Service Enablers" (12 item, terlalu panjang) diringkas jadi "Service Governance" (6 item).
 *  - Ditambah kelompok baru "DevOps & Service Support" — permintaan eksplisit, sekaligus
 *    target SEO paling besar di halaman ini.
 *  - Setiap item dipendekkan jadi satu kalimat + chip kata kunci agar bisa dibaca cepat.
 */
export const MANAGED_SERVICES: ServiceContent = {
  slug: 'managed-services',
  name: 'Managed Services',
  title: 'We keep it running after launch',
  lead: 'End-to-end DevOps, IT infrastructure operations and tiered application support under an agreed SLA. The part of the work that decides whether your software is still healthy in year three.',
  heroImage: '/assets/art/service-managed-services.webp',
  heroImageAlt: 'Support engineer answering a customer around the clock',
  proofPoints: [
    '24/7 tiered L1 & L2 service support',
    'Multi-cloud operations: AWS, GCP, Alibaba Cloud',
    'CI/CD, Infrastructure as Code and full observability',
    'Managed service delivery since 2013',
  ],
  groups: [
    {
      id: 'devops',
      title: 'DevOps & Infrastructure Operations',
      intro:
        'End-to-end DevOps and IT infrastructure operations that keep business applications reliable, scalable, secure and efficient.',
      items: [
        {
          title: 'Cloud Infrastructure Management',
          description: 'Provisioning, configuration and day-to-day maintenance of cloud resources and production environments.',
          tags: ['AWS', 'Google Cloud Platform', 'Alibaba Cloud', 'Indonesian Cloud'],
        },
        {
          title: 'CI/CD Automation',
          description: 'Automated build, deployment and release pipelines so shipping stops depending on one person.',
          tags: ['Jenkins', 'GitHub Actions', 'Release automation'],
        },
        {
          title: 'Infrastructure as Code',
          description: 'Infrastructure defined in version-controlled code, reproducible across every environment on demand.',
          tags: ['Terraform', 'Version control', 'Reproducible builds'],
        },
        {
          title: 'Cloud Migration & Modernisation',
          description: 'Workloads moved and re-architected for the cloud with a planned cutover and no feature regression.',
          tags: ['Cloud migration', 'Modernisation', 'Cutover planning'],
        },
        {
          title: 'System Monitoring & Observability',
          description: 'Metrics, logs, traces and uptime checks configured so problems surface before your users report them.',
          tags: ['Prometheus', 'Grafana', 'SigNoz', 'Uptime monitoring'],
        },
        {
          title: 'Incident Management & Troubleshooting',
          description: 'Incident handling, root cause analysis and service recovery, with every step written down.',
          tags: ['RCA', 'Service recovery', 'Troubleshooting'],
        },
        {
          title: 'Infrastructure Security & Access Management',
          description: 'Access control, hardening and operational best practice applied across every environment.',
          tags: ['Access control', 'Hardening', 'Least privilege'],
        },
        {
          title: 'Cloud Cost Optimisation (FinOps)',
          description: 'Resource right-sizing and continuous cost monitoring, so you stop paying for capacity nobody uses.',
          tags: ['FinOps', 'Right-sizing', 'Cost monitoring'],
        },
        {
          title: 'Backup & Disaster Recovery',
          description: 'Backup schedules and tested restore drills, because an untested backup is not a backup.',
          tags: ['Disaster recovery', 'RTO/RPO', 'Restore testing'],
        },
      ],
    },
    {
      id: 'service-support',
      title: 'Application Service Support',
      intro:
        'Tiered L1 and L2 support running on a shift rota, so production applications have someone watching them at every hour.',
      items: [
        {
          title: 'Tiered L1 & L2 Coverage',
          description: 'First-line monitoring and triage backed by second-line engineers for deeper technical investigation.',
          tags: ['24/7 shift rota', 'L1 triage', 'L2 escalation'],
        },
        {
          title: 'Daily Monitoring & Health Checks',
          description: 'Scheduled checks on services, jobs, queues and dashboards to catch degradation before it becomes an outage.',
          tags: ['Grafana', 'SigNoz', 'Health check'],
        },
        {
          title: 'Ticket & Incident Handling',
          description: 'Every report logged, classified by severity and tracked to closure against agreed response targets.',
          tags: ['Jira Service Management', 'SLA', 'Severity triage'],
        },
        {
          title: 'Data & Transaction Investigation',
          description: 'Database and API-level investigation to trace a failed transaction back to its actual cause.',
          tags: ['PostgreSQL', 'Postman', 'MobaXterm'],
        },
        {
          title: 'Root Cause Analysis & Verification',
          description: 'Findings documented, fixes coordinated with the development team, then verified in production after release.',
          tags: ['RCA', 'Post-fix verification', 'Dev coordination'],
        },
        {
          title: 'Service Reporting & Runbooks',
          description: 'Monthly service and SLA reporting, plus SOPs and runbooks that stay current as the system changes.',
          tags: ['SLA reporting', 'Runbooks', 'Confluence'],
        },
        {
          title: 'Transition Management',
          description: 'Handover from an incumbent vendor or in-house team with knowledge transfer and no service gap.',
          tags: ['Knowledge transfer', 'Zero-downtime handover'],
        },
      ],
    },
    {
      id: 'transformation',
      title: 'Application Transformation',
      intro: 'Moving systems forward without losing what they already do.',
      items: [
        {
          title: 'Application Migration',
          description: 'Applications moved to new platforms with minimal downtime and no feature regression.',
          tags: ['Cloud migration', 'Cutover planning'],
        },
        {
          title: 'Database Migration',
          description: 'Data moved across engines or environments with integrity checks at every stage.',
          tags: ['Data integrity', 'Zero data loss'],
        },
        {
          title: 'Reverse Engineering',
          description: 'Undocumented systems analysed and documented so they can be safely changed again.',
          tags: ['Documentation', 'Legacy analysis'],
        },
        {
          title: 'Service Enablement',
          description: 'Existing capability exposed as services so other systems can finally use it.',
          tags: ['API enablement', 'Interoperability'],
        },
      ],
    },
    {
      id: 'qa',
      title: 'Quality Assurance & Testing',
      intro: 'Finding failures before your customers do.',
      items: [
        {
          title: 'Functional Testing',
          description: 'Every feature verified against its requirement, on every supported platform.',
          tags: ['Test cases', 'Cross-platform'],
        },
        {
          title: 'Regression Testing',
          description: 'Confirmation that each release leaves existing behaviour intact.',
          tags: ['Release safety', 'Test suite'],
        },
        {
          title: 'Performance Testing',
          description: 'Load and stress testing to locate the ceiling before real traffic finds it.',
          tags: ['Load testing', 'JMeter', 'Benchmarking'],
        },
        {
          title: 'Test Automation',
          description: 'Automated suites that widen coverage and cut regression cycles from days to minutes.',
          tags: ['Selenium', 'Postman', 'CI integration'],
        },
      ],
    },
    {
      id: 'governance',
      title: 'Service Governance',
      intro: 'The management layer that keeps a long engagement accountable.',
      items: [
        {
          title: 'Estimation & Project Management',
          description: 'Realistic cost, time and resource estimates, then delivery tracked against them.',
          tags: ['Estimation', 'Delivery tracking'],
        },
        {
          title: 'Requirements Management',
          description: 'Requirements captured, traced and kept aligned with what is actually being built.',
          tags: ['Traceability', 'Scope control'],
        },
        {
          title: 'Build & Release Management',
          description: 'Controlled, repeatable releases with rollback defined before deployment, not during.',
          tags: ['Release cycle', 'Rollback'],
        },
        {
          title: 'Configuration & Quality Management',
          description: 'Configurations tracked and quality gates enforced so environments stay consistent.',
          tags: ['Config management', 'QA gates'],
        },
        {
          title: 'Metrics & SLA Management',
          description: 'Service metrics reported on a fixed cadence, with SLA breaches explained, not buried.',
          tags: ['KPI reporting', 'SLA review'],
        },
        {
          title: 'Training & Knowledge Management',
          description: 'Documentation and training that leave your team able to run the system themselves.',
          tags: ['Runbooks', 'Enablement'],
        },
      ],
    },
  ],
  process: [
    { step: '01', title: 'Assess', description: 'Audit of current infrastructure, applications, backlog and incident history.' },
    { step: '02', title: 'Transition', description: 'Knowledge transfer, access handover and monitoring switched on in parallel with the incumbent.' },
    { step: '03', title: 'Stabilise', description: 'Quick wins first: alerting, backups, pipeline automation and the loudest recurring incidents.' },
    { step: '04', title: 'Operate', description: 'Steady-state support against SLA, with monthly service reporting.' },
    { step: '05', title: 'Improve', description: 'Quarterly review turning incident patterns into a prioritised improvement plan.' },
  ],
  faq: [
    {
      question: 'Can you support an application you did not build?',
      answer: 'Yes. That is most of our managed service work. We start with a code and infrastructure audit, document what is undocumented, and agree an SLA only once we understand what we are taking on.',
    },
    {
      question: 'What response times do you offer?',
      answer: 'Response and resolution targets are set per severity level and written into the service agreement, with monthly reporting against them. Coverage can extend to 24/7 for critical systems.',
    },
    {
      question: 'What is the difference between L1 and L2 support?',
      answer: 'L1 handles monitoring, first-line triage and the incidents that have a known fix, on a shift rota. L2 takes the rest: database and API-level investigation, root cause analysis, and coordination with the development team through to post-release verification.',
    },
    {
      question: 'Do you work with our existing cloud provider and tooling?',
      answer: 'Yes. We work with the pipelines, cloud accounts and monitoring you already run rather than requiring a migration, and we will tell you where a change would genuinely pay for itself.',
    },
  ],
  toolchain: {
    title: 'The tools we run your platform on',
    lead:
      'The standard, widely supported toolchain, so your team can hire for it, and you are never locked into something only we understand.',
    note:
      'Already standardised on a different stack? We work inside the pipelines, cloud accounts and monitoring you already run rather than requiring a migration.',
    categories: [
      {
        category: 'Cloud Platform',
        tools: ['Amazon Web Services', 'Google Cloud Platform', 'Alibaba Cloud', 'Indonesian Cloud'],
      },
      { category: 'CI/CD', tools: ['Jenkins', 'GitHub Actions'] },
      { category: 'Infrastructure as Code', tools: ['Terraform'] },
      {
        category: 'Monitoring & Observability',
        tools: ['Prometheus', 'Grafana', 'SigNoz', 'Uptime Monitoring'],
      },
      {
        category: 'Logging & Logs Analytics',
        tools: ['Amazon CloudWatch Logs', 'Amazon Athena', 'Amazon S3'],
      },
      { category: 'IT Operations', tools: ['Jira Service Management', 'Confluence'] },
      {
        category: 'Service Support',
        tools: ['PostgreSQL', 'Postman', 'Grafana', 'SigNoz', 'MobaXterm', 'Jenkins'],
      },
    ],
  },
  seo: {
    title: 'Managed Services, DevOps & Application Support',
    description:
      'DevOps, CI/CD, cloud migration, monitoring and 24/7 tiered L1/L2 application support from Limabit. Managed services delivery since 2013.',
    keywords: [
      'managed services provider Indonesia',
      'DevOps services Jakarta',
      'IT infrastructure operations',
      'CI/CD automation Jenkins GitHub Actions',
      'infrastructure as code Terraform',
      'cloud infrastructure management AWS GCP Alibaba Cloud',
      'monitoring and observability Prometheus Grafana SigNoz',
      'cloud cost optimization FinOps',
      'backup and disaster recovery services',
      'L1 L2 application support SLA',
    ],
  },
};
