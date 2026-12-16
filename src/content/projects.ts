import { Project } from './types';

export const personalProjectsHeading = 'Personal projects';

export const projects: Project[] = [
  {
    title: 'Encounter Lab',
    subtitle: 'D&D encounter simulator',
    status: 'Live',
    text:
      "My alternative to D&D's challenge ratings. It samples possible encounters, ranks them with a " +
      'quick estimate, then simulates the best in the browser to find fights that suit a specific ' +
      'party. Imports character sheets from D&D Beyond, Foundry VTT and fillable PDFs.',
    hyperlink: 'https://encounterlab.vercel.app',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Neon', 'Drizzle', 'Web Workers']
  },
  {
    title: 'Deadlock Coach',
    subtitle: 'Local-first AI game coach',
    status: 'In development',
    text:
      'A coaching tool I designed around my own play. It turns Deadlock replays into reports on things ' +
      'I could see and change, such as positioning against what the minimap showed. AI reviews in the ' +
      'web app are sent only after I approve them.',
    tags: ['Python', 'SQLite', 'JavaScript', 'Claude Code']
  },
  {
    title: 'Dungeon Delvers Wiki',
    subtitle: 'Campaign wiki from Obsidian notes',
    status: 'Live · used by our group of eight',
    text:
      "A wiki built from my D&D campaign's Obsidian notes, with search, backlinks, a link graph and a " +
      'map. The build fails if labelled player details, such as Discord names, are left in.',
    hyperlink: 'https://dungeon-delvers-wiki.vercel.app',
    tags: ['Next.js', 'React', 'TypeScript']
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
    'with no PC.',
  hyperlink: 'https://www.meta.com/experiences/6815518695227263/',
  hyperlinkLabel: 'View on the Meta store',
  demoUrl: 'https://pauerview.softpauer.com/wp-content/uploads/2024/04/V1.0-Release.mp4',
  demoLabel: 'Watch the release demo',
  tags: ['Unity', 'C#', 'VR', 'BLE']
};
