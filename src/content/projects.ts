import { Project } from './types';

/**
 * Featured projects shown in the Work section. Copy here is product-first —
 * what the thing is and my headline role — to avoid repeating the achievement
 * bullets in the Experience section.
 */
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
