/** Personal and contact details, kept in one place so they only change once. */
export const profile = {
  name: 'Jez Young',
  firstName: 'Jez',
  role: 'Full Stack Developer',
  tagline: 'SaaS & Product',
  location: 'Carterton, UK',
  availability: 'Open to remote',
  email: 'jezryoung669@gmail.com',
  cvPath: '/Files/Jez_Young_Full_Stack_Developer_CV.pdf',
  cvFileName: 'Jez_Young_Full_Stack_Developer_CV.pdf',
  profileImage: '/Images/Linkedin profile picture.png',
  links: {
    site: 'https://jezy.vercel.app',
    linkedin: 'https://linkedin.com/in/jezyoung'
  }
} as const;

export const mailtoHref = `mailto:${profile.email}`;

/**
 * Short summary used in the hero, taken from the CV summary.
 */
export const summary =
  'Full-stack developer with four years building and shipping production SaaS and immersive ' +
  'apps end to end. Strongest in React, TypeScript, GraphQL and Node.js, and used to owning a ' +
  "feature from a designer's spec through to a client-facing release. Comfortable working in " +
  'unfamiliar codebases, integrating third-party systems and delivering in small teams. ' +
  'Currently building sports-science SaaS at TrainMyAthlete.';

/** Tags shown on the hero profile card. */
export const profileTags: readonly string[] = [
  'REACT',
  'NEXT.JS',
  'TYPESCRIPT',
  'JAVASCRIPT',
  'GRAPHQL',
  'NODE.JS',
  'NESTJS',
  'SQL',
  'MYSQL',
  'POSTGRESQL',
  'POSTGRAPHILE',
  'UNITY',
  'VR/AR',
  'C#',
  'DIGITALOCEAN',
  'DOCKER',
  'IoT',
  'BLE/HTTP',
  'OAUTH',
  'WEBHOOKS',
  'REST APIs',
  'GIT',
  'MICROSERVICES',
  'CI/CD',
  '3D MODELLING'
];
