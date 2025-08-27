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
    description: '3+ years delivering end-to-end solutions from React frontends to GraphQL backends'
  },
  {
    icon: <GameIcon fill="var(--brand-primary)" width={32} height={32} />,
    title: 'VR/AR Innovation',
    description:
      'Pioneering immersive experiences with Unity, including groundbreaking 360° camera integration'
  },
  {
    icon: <MonitorIcon fill="var(--brand-primary)" width={32} height={32} />,
    title: 'SaaS Development',
    description:
      'Building scalable sports analytics platforms serving professional athletes and teams'
  },
  {
    icon: <UserIcon fill="var(--brand-primary)" width={32} height={32} />,
    title: 'Leadership & Ownership',
    description: 'Taking features from conception to deployment with direct C-suite collaboration'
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
            Building the future through innovative technology
          </Text>
        </div>
      </div>

      <div className={styles.aboutContent}>
        <div className={styles.aboutText}>
          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            I'm a passionate full-stack developer with 3+ years of experience in web, software, and
            VR development. I have a proven track record of delivering innovative SaaS solutions, VR
            applications, and modern web platforms, with expertise in React, TypeScript, and
            cutting-edge technologies.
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
            pioneered VR development projects, including the groundbreaking
            <span style={{ color: 'var(--brand-primary)' }}> PauerView system</span> - a Unity VR
            application with real-time 360° camera integration via BLE and HTTP protocols. This
            innovative solution surpassed industry standards and remained unmatched by competitors,
            demonstrating my ability to solve complex technical challenges.
          </Text>

          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            My technical expertise spans enterprise React development, legacy system modernization
            (including 4K+ display support), database optimization, and performance engineering.
            I've successfully delivered solutions serving thousands of users across multiple
            industries.
          </Text>

          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            What drives me is the intersection of cutting-edge technology and real-world problem
            solving. Whether it's optimizing real-time sports data processing, creating immersive VR
            training experiences, or modernizing enterprise software systems, I'm passionate about
            building solutions that make a meaningful impact through innovative technology
            integration.
          </Text>

          <Text variant="Paragraph-M" style={{ lineHeight: '1.6', color: 'var(--white)' }}>
            I specialize in performance optimization, user experience enhancement, and bringing
            complex technical visions to life through clean, maintainable code and scalable
            architecture.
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
