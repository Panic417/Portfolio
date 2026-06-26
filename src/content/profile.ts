/** Personal and contact details, kept in one place so they only change once. */
export const profile = {
  name: 'Jez Young',
  firstName: 'Jez',
  role: 'Full Stack Developer',
  tagline: 'SaaS, product & VR',
  /** Short positioning line that leads with what makes the mix unusual. */
  location: 'Carterton, UK',
  availability: 'Open to remote',
  email: 'jezryoung669@gmail.com',
  cvPath: '/Files/Jez_Young_Full_Stack_Developer_CV.pdf',
  cvFileName: 'Jez_Young_Full_Stack_Developer_CV.pdf',
  profileImage: '/Images/Linkedin profile picture.png',
  links: {
    site: 'https://jezy.vercel.app',
    linkedin: 'https://linkedin.com/in/jezyoung',
    github: 'https://github.com/Panic417',
    repo: 'https://github.com/Panic417/Portfolio'
  }
} as const;

export const mailtoHref = `mailto:${profile.email}`;

/**
 * Short summary used in the hero. Kept distinct from the longer About copy:
 * here it leads with the unusual range (web + VR), the About section carries
 * the fuller version.
 */
export const summary =
  'I build across the full stack. Four years taking SaaS and immersive products ' +
  "from a designer's spec to a client-facing release: React, TypeScript, GraphQL and Node.js on " +
  'the web, Unity and C# on the Meta Quest. Currently building sports-science SaaS at TrainMyAthlete.';

/**
 * Tags shown on the hero profile card. Curated to a focused set that mixes web
 * and VR to reinforce the positioning — every tag here also appears in the
 * grouped skills list, so the two never contradict each other.
 */
export const profileTags: readonly string[] = [
  'REACT',
  'NEXT.JS',
  'TYPESCRIPT',
  'NODE.JS',
  'GRAPHQL',
  'POSTGRAPHILE',
  'POSTGRESQL',
  'NESTJS',
  'UNITY',
  'C#',
  'VR/AR',
  'BLE/HTTP',
  'DOCKER',
  'OAUTH'
];
