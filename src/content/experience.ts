import { Role, Stat } from './types';

/** Headline figures shown in the hero stats row. */
export const stats: Stat[] = [
  { number: '50+', lines: ['Features Shipped', 'at TrainMyAthlete'] },
  { number: '30+', lines: ['Professional Sports', 'Organisations'] },
  { number: 'VR', lines: ['App Live on the', 'Meta Quest Store'] },
  { number: '4', lines: ['Years Professional', 'Experience'] }
];

/** Work history, most recent first — sourced from the CV. */
export const roles: Role[] = [
  {
    company: 'TrainMyAthlete',
    role: 'Full Stack Developer',
    period: 'October 2024 - Present',
    location: 'Remote, UK',
    description:
      'Sports-science SaaS platform used by 30+ professional sports organisations for athlete monitoring, performance analysis and squad management.',
    achievements: [
      'Shipped ~50 new features and 100+ fixes on a live subscription platform, each owned end to end: spec, build, test and release.',
      'Built a Whoop wearable integration to replace manual data entry: OAuth connection flow, webhook-driven sync, a four-hourly reconciliation cron to backfill missed records, and a full historical import on first connect.',
      'Set up secure media delivery with signed URLs and KMS encryption/decryption for assets hosted on DigitalOcean.',
      'Tuned PostgreSQL queries behind real-time athlete metrics, and maintain features across a React/TypeScript, Node.js and Postgraphile (GraphQL) stack alongside legacy PHP.'
    ],
    technologies: [
      'React',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Postgraphile',
      'GraphQL',
      'PostgreSQL',
      'OAuth',
      'Webhooks',
      'DigitalOcean',
      'PHP'
    ]
  },
  {
    company: 'SoftPauer',
    role: 'Software Developer',
    period: 'July 2022 - October 2024',
    location: 'Bicester, UK',
    description:
      'Product studio delivering apps, websites and e-learning for market-leading clients.',
    achievements: [
      'Designed and shipped PauerView, a Unity/C# VR app on the Meta Quest Store that streams 360° media straight from Insta360 and GoPro cameras to Quest 2/3/Pro headsets over BLE/HTTP, no PC needed.',
      'Added React front-end features to several client web and mobile products, slotting new modules into existing apps.',
      'Created multiplayer, multithreaded VR training simulations in Unity for enterprise clients.',
      'Modernised legacy systems with resolution detection and scaling for 4K+ displays.',
      'Delivered full-stack screens for EventR, a team-logistics platform: real-time features built to designer specs inside a microservices architecture (some services in NestJS) and a React-in-mobile-webview hybrid app.'
    ],
    technologies: [
      'Unity',
      'C#',
      'VR/AR',
      'React',
      'TypeScript',
      'NestJS',
      'Microservices',
      'BLE/HTTP',
      '3D graphics',
      'C++',
      'Node.js',
      'Git',
      'GitLab'
    ]
  }
];
