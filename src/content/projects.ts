import { Project } from './types';

export const projects: Project[] = [
  {
    imageUrl: 'Images/train-my-athlete.png',
    title: 'TrainMyAthlete',
    subtitle: 'Sports-Science SaaS',
    text:
      'A subscription platform 30+ professional sports organisations use to track athlete ' +
      'recovery, load and performance. I build and own features end to end on the live product ' +
      '(React, TypeScript, GraphQL/Postgraphile). My flagship piece is a Whoop wearable ' +
      'integration that automates per-athlete recovery data and removed manual entry entirely.',
    hyperlink: 'https://trainmyathlete.com',
    tags: [
      'React',
      'TypeScript',
      'Node.js',
      'GraphQL',
      'Postgraphile',
      'PostgreSQL',
      'OAuth',
      'Webhooks',
      'REST',
      'Docker',
      'Git',
      'GitHub',
      'Signed-URL delivery',
      'KMS encryption'
    ]
  },
  {
    imageUrl: 'Images/PV-Logo.webp',
    title: 'PauerView',
    subtitle: 'VR 360° Camera App',
    text:
      'A Unity/C# VR app I designed and shipped to the Meta Quest Store. It pulls 360° photos and ' +
      'video straight off Insta360 and GoPro cameras and onto a Quest headset over BLE/HTTP, no ' +
      'PC required, and runs on Quest 2, 3 and Pro. See the diagram below for how the streaming ' +
      'pipeline works.',
    hyperlink: 'https://www.meta.com/experiences/6815518695227263/',
    demoUrl: 'https://pauerview.softpauer.com/wp-content/uploads/2024/04/V1.0-Release.mp4',
    demoLabel: 'Watch the release demo',
    tags: ['Unity', 'C#', 'VR/AR', 'BLE/HTTP', 'IoT integration', 'Git']
  },
  {
    imageUrl: '',
    title: 'Paracausal Archive',
    subtitle: 'Destiny Lore Knowledge Graph',
    text:
      "A personal project: a knowledge graph and reading companion for Destiny's lore corpus (~2,500 entries). " +
      'A Python pipeline crawls Ishtar Collective, extracts entities (characters, factions, themes, locations), ' +
      'and feeds a Claude AI step that writes per-entry summaries and synthesised character profiles back into ' +
      'a markdown vault. A Next.js web app surfaces the vault as a browsable site with full-text search ' +
      '(Meilisearch), a visual co-appearance graph (Neo4j), and a chronological timeline.',
    repoUrl: 'https://github.com/Panic417/paracausal-archive',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Python',
      'Neo4j',
      'Meilisearch',
      'Claude AI',
      'Docker',
      'Markdown',
      'Git'
    ]
  },
  {
    imageUrl: 'Images/EventR-logo.webp',
    title: 'EventR',
    subtitle: 'Team-Logistics Platform',
    text:
      'A team-logistics and travel-planning product. At SoftPauer I delivered full-stack screens ' +
      'for it: real-time features built to designer specs across a NestJS microservices backend ' +
      'and a React-in-webview hybrid mobile app.',
    hyperlink: 'https://eventr.softpauer.com/',
    tags: [
      'React',
      'NestJS',
      'Microservices',
      'TypeScript',
      'Material-UI',
      'Responsive Design',
      'Node.js',
      'REST',
      'MySQL',
      'Git'
    ]
  }
];
