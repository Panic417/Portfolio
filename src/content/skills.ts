import { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'SQL', 'Python', 'C#']
  },
  {
    label: 'Frontend',
    skills: ['React', 'Next.js', 'Apollo Client', 'Tailwind', 'Zustand', 'AG Grid', 'react-pdf']
  },
  {
    label: 'Backend & Data',
    skills: [
      'Node.js',
      'GraphQL',
      'PostGraphile',
      'PostgreSQL',
      'Row-level security',
      'Query tuning',
      'REST',
      'Webhooks',
      'OAuth'
    ]
  },
  {
    label: 'Testing & Tooling',
    skills: [
      'Vitest',
      'Testing Library',
      'Playwright',
      'Test-first development',
      'GitHub Actions',
      'Docker',
      'Vercel',
      'DigitalOcean',
      'Sentry',
      'Claude Code'
    ]
  },
  {
    label: 'Earlier Work (SoftPauer)',
    skills: ['Unity', 'VR', 'BLE', 'NestJS']
  }
];
