import CodeIcon from '@/Design/Icons/Code';
import GameIcon from '@/Design/Icons/Game';
import MonitorIcon from '@/Design/Icons/Monitor';
import UserIcon from '@/Design/Icons/User';
import { Highlight, Principle } from './types';

/**
 * About paragraphs, drawn directly from the CV. Kept factual — concrete roles,
 * systems and outcomes rather than marketing claims. The first paragraph is
 * deliberately worded differently from the hero summary so the two don't repeat.
 */
export const aboutParagraphs: string[] = [
  "I'm a full-stack developer with four years shipping production software end to end. Day to " +
    "day I'm strongest in React, TypeScript, GraphQL and Node.js, and I'm used to owning a " +
    "feature outright: a designer's spec, the build, the tests and a client-facing release, " +
    'including in unfamiliar codebases and small teams where no one is checking the work for me.',

  'At TrainMyAthlete I work on a sports-science SaaS platform used by 30+ professional sports ' +
    'organisations for athlete monitoring and performance analysis. I have shipped around 50 ' +
    'features and 100+ fixes on the live subscription product, each owned end to end. My main ' +
    'piece of work is a Whoop wearable integration that replaced manual data entry: an OAuth ' +
    'connection flow, webhook-driven sync, a four-hourly reconciliation job to backfill missed ' +
    'records, and a full historical import on first connect, giving coaches reliable per-athlete ' +
    'recovery data. I also set up signed-URL media delivery with KMS encryption on DigitalOcean ' +
    'and tuned the PostgreSQL queries behind real-time metrics.',

  'Previously at SoftPauer, a product studio, I designed and shipped PauerView, a Unity/C# VR ' +
    'app on the Meta Quest Store that streams 360° media straight from Insta360 and GoPro cameras ' +
    'to Quest 2/3/Pro headsets over BLE/HTTP, with no PC required. I also built React front-end ' +
    'features for client web and mobile products, created multiplayer multithreaded VR training ' +
    'simulations, modernised legacy systems to support 4K+ displays, and delivered full-stack ' +
    'screens for EventR, a team-logistics platform built on a microservices architecture (some ' +
    'services in NestJS).',

  'I hold a BSc in Computer Science (2:1) from Oxford Brookes University. Outside work I am into ' +
    '3D printing, game development and VR/AR, and I am constantly learning about current AI developments.'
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
      'Shipped PauerView to the Meta Quest Store: a Unity/C# app streaming 360° media from Insta360 and GoPro cameras over BLE/HTTP.'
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

export const howIWorkHeading = 'How I Work';

/**
 * The "how I work" principles the nav promises. Drawn from how I actually
 * operate day to day rather than aspirational claims — including how I get
 * up to speed in a codebase I didn't write.
 */
export const principles: Principle[] = [
  {
    title: 'Own it end to end',
    text:
      'I take a feature from a designer’s spec through build, tests and a client-facing ' +
      'release. At TrainMyAthlete that meant ~50 features on a live subscription product with no ' +
      'senior developer overseeing the work.'
  },
  {
    title: 'Get productive in unfamiliar code fast',
    text:
      'Dropped into an inherited codebase, I read the data model first, trace one feature end to ' +
      'end before changing anything, and ship a small, low-risk change early to confirm I’ve ' +
      'understood it. Most of my work has been inside systems I didn’t originally write.'
  },
  {
    title: 'Design for the failure case',
    text:
      'Third-party integrations drop data, so I build for it: webhook sync backed by a scheduled ' +
      'reconciliation job and a historical backfill, rather than trusting a single live feed.'
  },
  {
    title: 'Deliver in small teams',
    text:
      'I’m comfortable working to a designer’s specs, integrating other people’s ' +
      'systems and shipping to real users without a lot of process around me.'
  }
];

export const nowHeading = 'Currently';

/** Short, present-tense "now" lines — kept current, not a changelog. */
export const nowItems: string[] = [
  'Building athlete-monitoring features and integrations on a live sports-science SaaS at TrainMyAthlete.',
  'Building a web app for small creator businesses',
  'Creating a lore archive of the stories from Destiny 2 for ease of reading, summarisation, and preservation',
  '3D printing (FDM + resin), and D&D on the side.'
];
