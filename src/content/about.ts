import CodeIcon from '@/Design/Icons/Code';
import GameIcon from '@/Design/Icons/Game';
import MonitorIcon from '@/Design/Icons/Monitor';
import UserIcon from '@/Design/Icons/User';
import { Highlight } from './types';

export const aboutHeading = 'About Me';
export const aboutSubtitle = 'Building and shipping production software end to end';

/**
 * About paragraphs, drawn directly from the CV. Kept factual — concrete roles,
 * systems and outcomes rather than marketing claims.
 */
export const aboutParagraphs: string[] = [
  'Full-stack developer with four years building and shipping production SaaS and immersive ' +
    "apps end to end. I'm strongest in React, TypeScript, GraphQL and Node.js, and I'm used to " +
    "owning a feature from a designer's spec through to a client-facing release — comfortable " +
    'working in unfamiliar codebases, integrating third-party systems and delivering in small teams.',

  'At TrainMyAthlete I work on a sports-science SaaS platform used by 30+ professional sports ' +
    'organisations for athlete monitoring and performance analysis. I have shipped around 50 ' +
    'features and 100+ fixes on the live subscription product, each owned end to end. My main ' +
    'piece of work is a Whoop wearable integration that replaced manual data entry — an OAuth ' +
    'connection flow, webhook-driven sync, a four-hourly reconciliation job to backfill missed ' +
    'records, and a full historical import on first connect — giving coaches reliable per-athlete ' +
    'recovery data. I also set up signed-URL media delivery with KMS encryption on DigitalOcean ' +
    'and tuned the PostgreSQL queries behind real-time metrics.',

  'Previously at SoftPauer, a product studio, I designed and shipped PauerView — a Unity/C# VR ' +
    'app on the Meta Quest Store that streams 360° media straight from Insta360 and GoPro cameras ' +
    'to Quest 2/3/Pro headsets over BLE/HTTP, with no PC required. I also built React front-end ' +
    'features for client web and mobile products, created multiplayer multithreaded VR training ' +
    'simulations, modernised legacy systems to support 4K+ displays, and delivered full-stack ' +
    'screens for EventR, a team-logistics platform built on a microservices architecture (some ' +
    'services in NestJS).',

  'I hold a BSc in Computer Science (2:1) from Oxford Brookes University. Outside work I am into ' +
    '3D printing, game development and VR/AR, and I am currently exploring RAG and LLM agent systems.'
];

/** Names highlighted (recoloured) within the About paragraphs. */
export const aboutHighlights: string[] = ['TrainMyAthlete', 'SoftPauer', 'PauerView'];

/** The four icon-led highlight cards beside the About text. */
export const highlights: Highlight[] = [
  {
    icon: CodeIcon,
    title: 'Full-Stack Delivery',
    description:
      'Four years end to end across React/TypeScript front ends, Node.js and GraphQL (Postgraphile) back ends, and PostgreSQL.'
  },
  {
    icon: GameIcon,
    title: 'VR/AR',
    description:
      'Shipped PauerView to the Meta Quest Store — a Unity/C# app streaming 360° media from Insta360 and GoPro cameras over BLE/HTTP.'
  },
  {
    icon: MonitorIcon,
    title: 'SaaS',
    description:
      'Athlete-monitoring features on a sports-science platform used by 30+ professional sports organisations.'
  },
  {
    icon: UserIcon,
    title: 'End-to-End Ownership',
    description:
      'Features owned from spec to release, including a Whoop integration with OAuth, webhook sync and a reconciliation job.'
  }
];
