import { NavSection } from './types';

/**
 * The page sections, in order. Used by the top bar for navigation and by each
 * Module for its header. `contentTitle` doubles as the DOM id scrolled to.
 */
export const navSections: NavSection[] = [
  {
    contentTitle: 'About',
    contentText: 'My background, how I work, and the kind of problems I take on.'
  },
  {
    contentTitle: 'Experience',
    contentText: 'My roles so far and what I delivered in each.'
  },
  {
    contentTitle: 'Skills',
    contentText: 'The technologies and tools I work with day to day.'
  },
  {
    contentTitle: 'Work',
    contentText: "Selected projects I've designed, built and shipped."
  },
  {
    contentTitle: 'Contact',
    contentText: 'Get in touch about a role, a collaboration, or a question.'
  }
];
