import { Project } from './types';

export const personalProjectsHeading = 'Personal projects';

export const projects: Project[] = [
  {
    title: 'Encounter Lab',
    subtitle: 'D&D encounter simulator',
    status: 'Live · early testing with one game master',
    text:
      'Simulates thousands of D&D fights in the browser to find monsters that give a game master ' +
      'the fight they asked for, narrowing around 10¹² combinations with a quick estimate first. ' +
      'Imports D&D Beyond, Foundry VTT and PDF character sheets. About 225 tests, including ' +
      'Playwright and WCAG 2.1 AA checks.',
    hyperlink: 'https://encounterlab.vercel.app',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Neon', 'Drizzle', 'Web Workers', 'Playwright']
  },
  {
    title: 'Deadlock Coach',
    subtitle: 'Local-first AI game coach',
    status: 'In development',
    text:
      "Turns Valve's Deadlock replays into coaching reports, judging only what the player's minimap " +
      'could have shown. Optional AI coaching sends nothing until the player approves it, and runs ' +
      'Claude Code in a locked-down mode. 399 tests in CI.',
    tags: ['Python', 'SQLite', 'JavaScript', 'Claude Code']
  },
  {
    title: 'Dungeon Delvers Wiki',
    subtitle: 'Campaign wiki from Obsidian notes',
    status: 'Live · used by a tabletop group of 8–9',
    text:
      "A static wiki built from a D&D campaign's Obsidian notes, with search, backlinks, a link graph " +
      'and a map. The build fails if any personal data slips through. 112 tests.',
    hyperlink: 'https://dungeon-delvers-wiki.vercel.app',
    tags: ['Next.js', 'React', 'TypeScript', 'Vitest']
  }
];

export const featuredWorkHeading = 'Professional highlight';

export const featuredWork: Project = {
  imageUrl: 'Images/PV-Logo.webp',
  title: 'PauerView',
  subtitle: 'VR 360° camera app · built at SoftPauer',
  status: 'Sole engineer',
  text:
    'A Meta Quest app that streams 360° video from Insta360 and GoPro cameras over BLE and Wi-Fi ' +
    "with no PC, which meant working out the BLE communication and the cameras' proprietary file " +
    'formats.',
  hyperlink: 'https://www.meta.com/experiences/6815518695227263/',
  hyperlinkLabel: 'View on the Meta store',
  demoUrl: 'https://pauerview.softpauer.com/wp-content/uploads/2024/04/V1.0-Release.mp4',
  demoLabel: 'Watch the release demo',
  tags: ['Unity', 'C#', 'VR', 'BLE']
};
