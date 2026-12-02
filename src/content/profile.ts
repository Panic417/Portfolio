export const profile = {
  name: 'Jez Young',
  firstName: 'Jez',
  role: 'Senior Full Stack Engineer',
  location: 'Carterton, Oxfordshire',
  availability: 'Open to remote and hybrid',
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
  "I'm a full stack engineer with four years' experience, the last two at TrainMyAthlete, a " +
  "multi-tenant sports-science platform that stores athletes' health data. I usually own a " +
  'feature from the design through to production.';

export const profileTags: readonly string[] = [
  'REACT',
  'TYPESCRIPT',
  'NODE.JS',
  'GRAPHQL',
  'POSTGRESQL',
  'NEXT.JS',
  'CLAUDE CODE'
];
