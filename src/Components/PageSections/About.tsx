import Text from '@/Components/UI/Text';
import CodeIcon from '@/Design/Icons/Code';
import GameIcon from '@/Design/Icons/Game';
import MonitorIcon from '@/Design/Icons/Monitor';
import UserIcon from '@/Design/Icons/User';
import styles from '@/Styles/About.module.css';

const highlights = [
  {
    icon: <CodeIcon fill="var(--brand-primary)" width={32} height={32} />,
    title: 'Full-Stack Expertise',
    description:
      '4 years delivering end-to-end solutions from React frontends to GraphQL backends and SQL databases'
  },
  {
    icon: <GameIcon fill="var(--brand-primary)" width={32} height={32} />,
    title: 'VR/AR Innovation',
    description:
      'Pioneering immersive experiences with Unity and C#, including groundbreaking 360° camera integration via BLE/HTTP protocols'
  },
  {
    icon: <MonitorIcon fill="var(--brand-primary)" width={32} height={32} />,
    title: 'SaaS Development',
    description:
      'Building scalable sports analytics platforms serving professional athletes and teams'
  },
  {
    icon: <UserIcon fill="var(--brand-primary)" width={32} height={32} />,
    title: 'Independent Leadership',
    description:
      'Taking features from conception to deployment with end-to-end ownership and direct leadership collaboration'
  }
];

export default function About() {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.aboutHeader}>
        <Text variant="H1-U" style={{ color: 'var(--brand-primary)' }}>
          About Me
        </Text>
        <div className={styles.aboutSubtitle}>
          <Text variant="H2-M" style={{ color: 'var(--brand-secondary)' }}>
            Building innovative technology solutions
          </Text>
        </div>
      </div>

      <div className={styles.aboutContent}>
        <div className={styles.aboutText}>
          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            Full-stack developer with 4 years building production SaaS and immersive applications
            end-to-end. I take features from a designer&apos;s spec to a deployed, client-facing
            release without needing to be managed through it — strongest in React, TypeScript,
            GraphQL and Node.js. Currently at TrainMyAthlete building sports-analytics tools used by
            professional teams; previously at SoftPauer across web, VR and mobile.
          </Text>

          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            Currently at <span style={{ color: 'var(--brand-primary)' }}>TrainMyAthlete</span>, I'm
            building next-generation sports analytics tools that help professional athletes and
            teams optimize their performance through data-driven insights. I take ownership of
            features end-to-end, working independently while collaborating directly with leadership
            on technical architecture and product roadmap decisions.
          </Text>

          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            Previously at <span style={{ color: 'var(--brand-primary)' }}>SoftPauer</span>, I
            pioneered VR development projects, including the
            <span style={{ color: 'var(--brand-primary)' }}> PauerView system</span> - a Unity VR
            application with real-time 360° camera integration via BLE and HTTP protocols, shipped
            to the Meta Quest Store. Building it meant solving complex technical challenges across
            wireless media transfer, resolution detection and cross-device support.
          </Text>

          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            My technical expertise spans enterprise React development, GraphQL and REST API design,
            database optimization with MySQL, legacy system modernization (including 4K+ display
            support), cloud deployment with Docker, and performance engineering across full-stack
            applications. I've successfully delivered solutions serving thousands of users across
            multiple industries.
          </Text>

          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            With a BSc Computer Science (2:1) from Oxford Brookes University, I combine academic
            foundation with practical expertise in modern development practices including
            Test-Driven Development, CI/CD pipelines, and agile methodologies.
          </Text>

          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            What drives me is the intersection of cutting-edge technology and real-world problem
            solving. Whether it's optimizing real-time sports data processing, creating immersive VR
            training experiences, modernizing enterprise software systems, or building scalable
            microservices architectures, I'm passionate about delivering solutions that make a
            meaningful impact through innovative technology and clean, maintainable code.
          </Text>
        </div>

        <div className={styles.highlightsGrid}>
          {highlights.map((highlight, index) => (
            <div key={index} className={styles.highlightCard}>
              <div className={styles.highlightIcon}>{highlight.icon}</div>
              <div className={styles.highlightContent}>
                <Text variant="Menu-M" style={{ color: 'var(--brand-primary)' }}>
                  {highlight.title}
                </Text>
                <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                  {highlight.description}
                </Text>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
