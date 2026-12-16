import { Role, Stat } from './types';

export const stats: Stat[] = [
  { number: '4', lines: ['Years Professional', 'Experience'] },
  { number: '40+', lines: ['Widgets in the', 'Dashboard Framework'] },
  { number: '~485k', lines: ['Duplicate Rows', 'Archived'] },
  { number: '2', lines: ['Personal Projects', 'Live'] }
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
        'load, GPS, force plates, medical, wellness and wearable data. One of three developers, ' +
        'making day-to-day implementation decisions ourselves.',
      'My work started hand-written and has become mostly AI-written through 2026.'
    ],
    achievements: [
      {
        title: 'Dashboards',
        text:
          'Proposed and designed a reusable dashboard framework to replace the static, bespoke pages ' +
          'originally requested. Directed AI in building it and most of its 40+ widgets, with PDF ' +
          'export. Clients now use these dashboards across several areas of the product. Later spotted ' +
          'that widgets were getting hard to maintain, and directed an AI-built shared GPS data source ' +
          "designed to keep clients' existing dashboards working."
      },
      {
        title: 'Data protection',
        text:
          'Initiated an audit of the platform against ICO data protection guidance, then directed the ' +
          'AI-built fixes and tested them on a server clone before release.'
      },
      {
        title: 'WHOOP',
        text:
          "Led an AI-built WHOOP integration from ticket to WHOOP's app approval, giving coaches " +
          'per-athlete recovery and biometric data, with a history backfill on first connect. Diagnosed ' +
          'recurring disconnections with AI, using a token audit trail, and directed the fixes: ' +
          'better-timed refreshes, rate limiting and a circuit breaker.'
      },
      {
        title: 'VALD force plates',
        text:
          'Replaced long, static test lists with ones showing only the tests each organisation records. ' +
          'Specified a per-tenant, per-product sync, built with AI, and archived about 485,000 ' +
          'duplicate rows in production after rehearsing every step on a server clone.'
      },
      {
        title: 'Next.js migration (in development, not yet live)',
        text:
          'Set up the Next.js 16 replacement for a 2018 React 16 app and proposed moving it one section ' +
          'at a time, so old and new pages can run side by side. Set the ground rules for a team using ' +
          'AI coding assistants: tests first, shared components, and staying faithful to the existing ' +
          'product.'
      },
      {
        title: 'Testing and performance',
        text:
          'Introduced automated testing to the API and web app, built with AI, including the API\'s first ' +
          'CI pipeline. Directed an AI investigation into slow areas of the platform, adding database ' +
          'indexes that made them noticeably faster on live servers.'
      },
      {
        title: 'Other integrations',
        text:
          "Delivered the MX3 and Myocene integrations, which feed into the platform's existing " +
          'screening data.'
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
      'OAuth',
      'Webhooks',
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
          'Sole engineer on an app on the Meta Quest Store that streams 360° video from Insta360 and ' +
          'GoPro cameras over BLE and Wi-Fi with no PC.'
      },
      {
        title: 'VR simulation',
        text:
          'Built a two-person multiplayer VR simulation of a vehicle start-up sequence in Unity (C#) for ' +
          'an enterprise client, with both users in headsets in the same shared environment.'
      },
      {
        title: 'EventR',
        text: "Built pages and their backend for EventR (NestJS, React) from designers' layouts."
      },
      {
        title: 'Client interfaces',
        text:
          "Built the interface for a pool heat pump, and updated a client's software, originally limited " +
          'to two 720p monitors, to scale to any monitor size.'
      }
    ],
    technologies: ['Unity', 'C#', 'VR', 'BLE', 'React', 'TypeScript', 'NestJS']
  }
];
