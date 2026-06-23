import { Project } from './types';

/** Featured projects shown in the Work section. */
export const projects: Project[] = [
  {
    imageUrl: 'Images/train-my-athlete.png',
    title: 'TrainMyAthlete — Sports-Science SaaS',
    text:
      'A sports-science SaaS platform used by 30+ professional sports organisations (React, ' +
      'TypeScript, GraphQL). My main piece of work is an end-to-end Whoop wearable integration: ' +
      'athletes connect via OAuth, the system stays in sync over webhooks, and on first connect ' +
      'it backfills their full history. A four-hourly reconciliation job catches any records the ' +
      'live feed drops, so coaches get complete, automated per-athlete recovery data with no ' +
      'manual entry.',
    hyperlink: 'https://trainmyathlete.com',
    tags: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Postgraphile', 'PostgreSQL', 'OAuth', 'Webhooks']
  },
  {
    imageUrl: 'Images/PV-Logo.webp',
    title: 'PauerView — VR 360° Camera App',
    text:
      'A Unity/C# VR app I designed and shipped to the Meta Quest Store. It streams 360° photos ' +
      'and video directly from Insta360 and GoPro cameras to a Quest headset over BLE/HTTP — no ' +
      'PC required — and runs on Quest 2, 3 and Pro.',
    hyperlink: 'https://www.meta.com/experiences/6815518695227263/',
    tags: ['Unity', 'C#', 'VR/AR', 'BLE/HTTP', 'IoT']
  },
  {
    imageUrl: 'Images/EventR-logo.webp',
    title: 'EventR — Team-Logistics Platform',
    text:
      'A team-logistics and travel-planning platform I delivered full-stack screens for at ' +
      'SoftPauer. I built real-time features to designer specs inside a microservices ' +
      'architecture (some services in NestJS), within a React-in-mobile-webview hybrid app.',
    hyperlink: 'https://eventr.softpauer.com/',
    tags: ['React', 'NestJS', 'Microservices', 'TypeScript']
  }
];
