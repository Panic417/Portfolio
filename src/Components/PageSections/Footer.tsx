import Text from '@/Components/UI/Text';
import { mailtoHref, profile } from '@/content';
import GitHubIcon from '@/Design/Icons/GitHub';
import styles from '@/Styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <nav className={styles.links} aria-label="Contact links">
        <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={styles.link}>
          <Text variant="Code-M" style={{ color: 'var(--white)' }}>
            LinkedIn
          </Text>
        </a>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
          <Text variant="Code-M" style={{ color: 'var(--white)' }}>
            GitHub
          </Text>
        </a>
        <a href={mailtoHref} className={styles.link}>
          <Text variant="Code-M" style={{ color: 'var(--white)' }}>
            Email
          </Text>
        </a>
        <a href={profile.cvPath} download={profile.cvFileName} className={styles.link}>
          <Text variant="Code-M" style={{ color: 'var(--white)' }}>
            Download CV
          </Text>
        </a>
      </nav>

      <a href={profile.links.repo} target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
        <GitHubIcon fill="var(--brand-primary)" width={16} height={16} />
        <Text variant="Code-M" style={{ color: 'var(--brand-primary)' }}>
          View the source of this site →
        </Text>
      </a>

      <Text variant="Code-M" style={{ color: 'var(--white)', opacity: 0.7 }}>
        © {new Date().getFullYear()} {profile.name} · Built with Next.js & TypeScript.
      </Text>
    </footer>
  );
}
