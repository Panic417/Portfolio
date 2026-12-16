import CodeIcon from '@/Design/Icons/Code';
import GameIcon from '@/Design/Icons/Game';
import GridIcon from '@/Design/Icons/GridIcon';
import UserIcon from '@/Design/Icons/User';
import { Education, Highlight, Principle } from './types';

export const aboutParagraphs: string[] = [
  "I'm a full stack engineer with four years' experience, the last two at TrainMyAthlete, a " +
    "multi-tenant sports-science platform that stores athletes' health data. I take features from " +
    'idea or ticket through to release.',

  "I'm one of three developers there, making day-to-day implementation decisions ourselves, and was " +
    'promoted to Senior Full Stack Engineer in December 2026. My work includes a reusable dashboard ' +
    'framework, wearable and force-plate integrations, data protection, and a Next.js 16 ' +
    'replacement for a 2018 React 16 app, which is still in development.',

  'Most of my code is now written with Claude Code. I set the goals and the rules it works to, have ' +
    'it plan before it codes and write tests before the code where possible, test the results myself, ' +
    'and use a second AI to challenge plans and finished work.',

  'Before that, at SoftPauer, I was the sole engineer on PauerView, a Meta Quest app that streams ' +
    '360° video from Insta360 and GoPro cameras with no PC. I also built a two-person multiplayer VR ' +
    'simulation in Unity, and pages and their backend for EventR.'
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
    icon: GridIcon,
    title: 'Dashboards',
    description:
      'Proposed and designed a reusable dashboard framework to replace the static, bespoke pages originally requested.'
  },
  {
    icon: UserIcon,
    title: 'Health-Data Protection',
    description:
      'Initiated an audit against ICO data protection guidance, then directed and tested the AI-built fixes.'
  },
  {
    icon: CodeIcon,
    title: 'Next.js Migration',
    description:
      'Set up the Next.js 16 replacement for a 2018 React 16 app and proposed moving it one section at a time. In development.'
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
    title: 'Solve the real problem',
    text:
      'When static, bespoke dashboard pages were requested at TrainMyAthlete, I proposed and designed ' +
      'a reusable framework instead. Clients now use those dashboards across several areas of the product.'
  },
  {
    title: 'Direct the AI, test the results',
    text:
      'I set the goals and the rules Claude Code works to, and have it plan before it codes. Tests come ' +
      'before the code where possible, so they check the requirement rather than whatever the AI ' +
      'wrote. I test the results myself, and a second AI challenges the plans and finished work.'
  },
  {
    title: 'Follow the evidence',
    text:
      'When users kept losing their WHOOP connection, I diagnosed it with AI using a token audit trail, ' +
      'then directed the fixes: better-timed refreshes, rate limiting and a circuit breaker.'
  },
  {
    title: 'Rehearse risky changes',
    text:
      'Before archiving about 485,000 duplicate rows in production, I rehearsed every step on a server ' +
      'clone and checked the results.'
  }
];

export const nowHeading = 'Currently';

export const nowItems: string[] = [
  'Senior Full Stack Engineer at TrainMyAthlete, working on a mix of product features and the Next.js migration.',
  'Encounter Lab: my alternative to D&D’s challenge ratings, now live.',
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
  period: '2020 – 2022 (transferred from the University of Portsmouth)',
  modules:
    'Object-oriented programming, web application development, databases, security, artificial ' +
    'intelligence, cloud computing and IoT.'
};
