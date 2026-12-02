import CodeIcon from '@/Design/Icons/Code';
import GameIcon from '@/Design/Icons/Game';
import GridIcon from '@/Design/Icons/GridIcon';
import UserIcon from '@/Design/Icons/User';
import { Education, Highlight, Principle } from './types';

export const aboutParagraphs: string[] = [
  "I'm a full stack engineer with four years' experience, the last two at TrainMyAthlete, a " +
    "multi-tenant sports-science platform that stores athletes' health data. I usually own a " +
    'feature from the design through to production.',

  "I'm one of three developers there, with no senior engineer above us, and was promoted to " +
    'Senior Full Stack Engineer in December 2026. My work spans the move from a 2018 React 16 app ' +
    'to Next.js 16, a self-serve dashboard framework, wearable and force-plate integrations, ' +
    'row-level security for health data, and query performance.',

  'Most of my code is now written with Claude Code. I decide the architecture and the rules the ' +
    'agents work to, write the tests first where I can, and review what they produce.',

  'Before that, at SoftPauer, I was the sole engineer on PauerView, a Meta Quest app that streams ' +
    '360° video from Insta360 and GoPro cameras with no PC. I also built multiplayer VR training ' +
    'simulations in Unity, modernised legacy systems for 4K+ displays, and built full-stack screens ' +
    'for EventR.'
];

export const aboutHighlights: string[] = [
  'TrainMyAthlete',
  'SoftPauer',
  'PauerView',
  'EventR',
  'Claude Code'
];

export const highlights: Highlight[] = [
  {
    icon: CodeIcon,
    title: 'Next.js Migration',
    description:
      'Planned a section-by-section move from a 2018 React 16 app to Next.js 16 and wrote 35 of its 38 decision records.'
  },
  {
    icon: UserIcon,
    title: 'Health-Data Protection',
    description:
      "Row-level security on every remaining table, with medical, psychology and women's-health access enforced in SQL."
  },
  {
    icon: GridIcon,
    title: 'Testing & CI',
    description:
      "The API's first CI pipeline (about 890 pgTAP assertions and 470 Node tests) plus about 1,900 web app tests."
  },
  {
    icon: GameIcon,
    title: 'VR',
    description:
      'Sole engineer on PauerView, streaming 360° video from Insta360 and GoPro cameras to a Meta Quest over BLE and Wi-Fi.'
  }
];

export const howIWorkHeading = 'How I Work';

export const principles: Principle[] = [
  {
    title: 'Own it from design to production',
    text:
      'I usually take a feature from the design through to production. At TrainMyAthlete I’m one ' +
      'of three developers with no senior engineer above us, so the decisions and the follow-through are mine.'
  },
  {
    title: 'Direct the agents, review the output',
    text:
      'Most of my code is written with Claude Code. I set the architecture and the rules the agents ' +
      'work to, write the tests first where I can, and review what they produce.'
  },
  {
    title: 'Build for failure, fix the root cause',
    text:
      'I built our WHOOP integration with a scheduled reconciliation job to backfill missed records. ' +
      'When users later kept losing their connection, I found out why and fixed it with better-timed ' +
      'refreshes, a circuit breaker, rate limiting and a token audit trail.'
  },
  {
    title: 'Make change safe',
    text:
      'Playwright journeys check the old and new apps behave the same during the Next.js migration, ' +
      'and a sanitised copy of production means nobody needs real health data locally.'
  }
];

export const nowHeading = 'Currently';

export const nowItems: string[] = [
  'Senior Full Stack Engineer at TrainMyAthlete, where the Next.js rewrite is written by Claude Code under my direction.',
  'Encounter Lab: live, in early testing with one game master.',
  'Deadlock Coach: a local-first AI game coach, in development.'
];

export const interestsHeading = 'Interests';

export const interests: string[] = [
  'AI-assisted software engineering and LLM agent tooling',
  'VR/AR and immersive tech',
  'Game analytics and tabletop tools',
  '3D printing (FDM and resin)'
];

export const educationHeading = 'Education';

export const education: Education = {
  degree: 'BSc Computer Science, Upper Second Class Honours (2:1)',
  institution: 'Oxford Brookes University',
  period: '2020 – 2022',
  modules:
    'Object-oriented programming, web application development, databases, security, artificial ' +
    'intelligence, cloud computing and IoT.'
};
