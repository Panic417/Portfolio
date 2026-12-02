import Text from '@/Components/UI/Text';
import { NavSection, profile } from '@/content';
import GitHubIcon from '@/Design/Icons/GitHub';
import styles from '@/Styles/Topbar.module.css';

interface Props {
  sections: NavSection[];
}

export default function Topbar({ sections }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#top" className={styles.logoContainer} aria-label={`${profile.name}, back to top`}>
          <Text variant="Logo-M" style={{ color: 'var(--brand-primary)' }}>
            {'</C>'}
          </Text>
          <Text variant="Logo-M">{profile.name}</Text>
        </a>
        <nav aria-label="Main">
          <ul className={styles.navLinks}>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={styles.navLink}>
                  <Text variant="Media-M">{section.contentTitle}</Text>
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className={styles.iconLink}>
                <GitHubIcon width={22} height={22} fill="var(--white)" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
