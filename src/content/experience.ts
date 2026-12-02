import { Role, Stat } from './types';

export const stats: Stat[] = [
  { number: '4', lines: ['Years Professional', 'Experience'] },
  { number: '~76%', lines: ['Of the New Next.js', 'Code at TrainMyAthlete'] },
  { number: '~1M', lines: ['Duplicate Rows', 'Removed'] },
  { number: '2,000+', lines: ['Saved Widgets', 'Kept Working'] }
];

export const roles: Role[] = [
  {
    company: 'TrainMyAthlete',
    role: 'Senior Full Stack Engineer',
    period: 'Oct 2024 – Present',
    location: 'Remote, UK',
    current: true,
    progression: [
      { title: 'Senior Full Stack Engineer', period: 'Dec 2026 – Present' },
      { title: 'Full Stack Developer', period: 'Oct 2024 – Dec 2026' }
    ],
    description: [
      'Athlete-management platform for sports organisations, mostly in football, covering training ' +
        'load, GPS, force plates, medical, wellness and wearable data. One of three developers, with ' +
        'no senior engineer above us.',
      'The Next.js rewrite is written entirely by Claude Code under my direction; my earlier work ' +
        'became more AI-assisted through 2026.'
    ],
    achievements: [
      {
        title: 'Next.js migration',
        text:
          'Set up the project and planned how to move a 2018 React 16 app to Next.js 16 one section ' +
          'at a time (strangler pattern), writing 35 of its 38 decision records. A transform script ' +
          'runs about 4,300 legacy files inside the new app so unmigrated pages keep working, and ' +
          'Playwright journeys check the old and new apps behave the same. Largest contributor of the ' +
          'three of us (about 76% of the new code), on a one-month deadline.'
      },
      {
        title: 'Dashboards',
        text:
          'Designed a dashboard framework and about 30 analytics widgets with PDF and CSV export, so ' +
          'clients build their own dashboards instead of us building one-offs. Rebuilt the GPS data ' +
          'layer around one flexible data source, keeping 2,000+ saved widgets working.'
      },
      {
        title: 'VALD force plates',
        text:
          'Rewrote the sync to be idempotent and per-tenant, removing about 1M duplicate rows. Rebuilt ' +
          'the frontend so setup lists only show the tests an organisation actually records.'
      },
      {
        title: 'WHOOP and other integrations',
        text:
          'Built the original WHOOP integration to replace manual data entry: an OAuth connection ' +
          'flow, webhook-driven sync, a four-hourly reconciliation job to backfill missed records, and ' +
          'a full historical import on first connect. Later found out why users kept losing their ' +
          'connection and fixed it with better-timed refreshes, a circuit breaker, rate limiting and a ' +
          'token audit trail. Moved it to the v2 API and webhooks, and built the MX3 and Myocene ' +
          'integrations.'
      },
      {
        title: 'Data protection',
        text:
          'Designed and built a rework of how health data is protected: row-level security on every ' +
          "remaining table, with medical, psychology and women's-health access enforced in SQL, an " +
          'access audit log, data erasure and export, verified webhooks and a content security ' +
          'policy. Also fixed a batch of API security issues.'
      },
      {
        title: 'Testing and CI',
        text:
          "Added or revived tests in all three codebases: the API's first CI pipeline with about 890 " +
          'pgTAP assertions and 470 Node tests, about 1,900 web app tests (mostly generated with ' +
          'Claude Code and reviewed by me), and a sanitised copy of production so nobody needs real ' +
          'health data locally.'
      },
      {
        title: 'Query performance',
        text:
          'Tuned queries under row-level security, e.g. an alert check from 785 ms to 45 ms and a ' +
          '240k-row appointments query from 555 ms to 125 ms.'
      }
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'GraphQL',
      'PostGraphile',
      'PostgreSQL',
      'Row-level security',
      'Playwright',
      'pgTAP',
      'OAuth',
      'Webhooks',
      'DigitalOcean',
      'Claude Code'
    ]
  },
  {
    company: 'SoftPauer',
    role: 'Software Developer',
    period: 'Jul 2022 – Oct 2024',
    location: 'Bicester, UK',
    description: ['Product studio delivering apps, websites and e-learning for enterprise clients.'],
    achievements: [
      {
        title: 'PauerView',
        text:
          'Sole engineer on a Meta Quest app that streams 360° video from Insta360 and GoPro cameras ' +
          'over BLE and Wi-Fi with no PC, which meant working out the BLE communication and the ' +
          "cameras' proprietary file formats."
      },
      {
        title: 'VR training',
        text: 'Built multiplayer VR training simulations in Unity (C#) for enterprise clients.'
      },
      {
        title: 'Legacy modernisation',
        text: 'Modernised legacy systems with resolution detection and scaling for 4K+ displays.'
      },
      {
        title: 'Web products',
        text:
          'Built full-stack screens for EventR (NestJS microservices, React webview app) and React ' +
          'features for other client products.'
      }
    ],
    technologies: ['Unity', 'C#', 'VR', 'BLE', 'React', 'TypeScript', 'NestJS', 'Microservices']
  }
];
