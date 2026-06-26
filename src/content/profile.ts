export const profile = {
  name: 'Jez Young',
  firstName: 'Jez',
  role: 'Full Stack Developer',
  tagline: 'SaaS, product & VR',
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

export const summary =
  'I build across the full stack. Four years taking SaaS and immersive products ' +
  "from a designer's spec to a client-facing release: React, TypeScript, GraphQL and Node.js on " +
  'the web, Unity and C# on the Meta Quest. Currently building sports-science SaaS at TrainMyAthlete.';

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
