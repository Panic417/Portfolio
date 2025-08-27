import Tag from '@/Components/UI/Tag';
import Text from '@/Components/UI/Text';
import styles from '@/Styles/WorkExperience.module.css';

interface WorkExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

const workExperienceData: WorkExperienceItem[] = [
  {
    company: 'Train My Athlete',
    role: 'Full Stack Developer',
    period: 'September 2024 - Present',
    location: 'Remote, UK',
    description:
      'Building next-generation sports analytics platform serving professional athletes and teams worldwide using React, TypeScript, and GraphQL.',
    achievements: [
      'Delivered full-stack features across React (TypeScript), GraphQL, and SQL for SaaS platform used by elite sports organisations',
      'Took ownership of features end-to-end: requirements gathering, development, testing, and release, often working independently with minimal oversight',
      'Adapted to unfamiliar parts of the system quickly, providing reliable solutions and reducing reliance on senior developer support',
      'Collaborated with leadership (CEO/COO) to ensure features aligned with client and industry requirements for professional athletes and teams'
    ],
    technologies: ['React', 'TypeScript', 'GraphQL', 'SQL', 'Node.js', 'SaaS Development']
  },
  {
    company: 'SoftPauer',
    role: 'Software Developer',
    period: 'July 2022 - September 2024',
    location: 'Bicester, UK',
    description:
      'Digital product development for market-leading apps, websites, and e-learning solutions across multiple high-profile client projects.',
    achievements: [
      'Enterprise React development - leading frontend integration projects and delivering enhanced user experiences across multiple high-profile client applications',
      'Legacy system transformation - architected and implemented resolution detection and scaling mechanisms, successfully modernising software to support 4K+ displays',
      'VR/AR innovation leadership - designed and developed immersive training simulations using Unity and C#, implementing complex multithreaded, multiplayer environments',
      'IoT and wireless integration - pioneered VR application development with real-time 360° camera communication via WiFi and Bluetooth protocols',
      'Cross-platform development - built mobile and web applications using both custom and third-party libraries with responsive design principles'
    ],
    technologies: [
      'React',
      'Unity',
      'C#',
      'VR/AR',
      'IoT',
      'TypeScript',
      'JavaScript',
      'BLE/HTTP Protocols',
      'Mobile Development',
      'Performance Optimization',
      '3D Graphics'
    ]
  },
  {
    company: 'Legacy Lines Tattoo Studio',
    role: 'Co-Founder & Social Media Manager',
    period: 'December 2023 - March 2025',
    location: 'UK',
    description:
      'Founded and managed tattoo studio operations, developing business management, marketing, and social media expertise while building brand presence.',
    achievements: [
      'Developed comprehensive business management strategies and operational frameworks for creative studio environment',
      'Created and executed social media marketing campaigns, building strong brand presence and customer engagement strategies',
      'Managed customer relationships and business development initiatives, enhancing client satisfaction and retention',
      'Applied technical problem-solving skills to streamline business processes and improve operational efficiency'
    ],
    technologies: [
      'Social Media Marketing',
      'Business Management',
      'Customer Engagement',
      'Brand Development',
      'Digital Marketing',
      'Content Creation'
    ]
  }
];

export default function WorkExperience() {
  return (
    <div className={styles.workExperienceContainer}>
      {workExperienceData.map((experience, index) => (
        <div key={index} className={styles.experienceCard}>
          <div className={styles.experienceHeader}>
            <div className={styles.companyInfo}>
              <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
                {experience.company}
              </Text>
              <Text variant="Menu-M" style={{ color: 'var(--white)' }}>
                {experience.role}
              </Text>
              <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
                {experience.period} | {experience.location}
              </Text>
            </div>
          </div>

          <div className={styles.experienceContent}>
            <Text variant="Paragraph-M" style={{ color: 'var(--white)', marginBottom: '16px' }}>
              {experience.description}
            </Text>

            <div className={styles.achievementsList}>
              <Text
                variant="Menu-M"
                style={{ color: 'var(--brand-primary)', marginBottom: '12px' }}>
                Key Achievements:
              </Text>
              {experience.achievements.map((achievement, achievementIndex) => (
                <div key={achievementIndex} className={styles.achievementItem}>
                  <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
                    •
                  </Text>
                  <Text variant="Paragraph-M" style={{ color: 'var(--white)' }}>
                    {achievement}
                  </Text>
                </div>
              ))}
            </div>

            <div className={styles.technologiesContainer}>
              <Text variant="Code-M" style={{ color: 'var(--brand-primary)', marginBottom: '8px' }}>
                {index === 2 ? 'Skills:' : 'Technologies:'}
              </Text>
              <div className={styles.technologiesList}>
                {experience.technologies.map((tech, techIndex) => (
                  <Tag key={techIndex} colour="var(--grey)">
                    <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                      {tech}
                    </Text>
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
