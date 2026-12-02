import Text from '@/Components/UI/Text';
import { mailtoHref, profile, summary } from '@/content';
import EmailIcon from '@/Design/Icons/Email';
import styles from '@/Styles/PersonalInformation.module.css';

export default function PersonalInformation() {
  return (
    <div className={styles.container}>
      <div>
        <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }} className={styles.tag}
          aria-hidden>
          {'<h1>'}
        </Text>
        <h1 className={styles.headingText}>
          <Text variant="H1-U">Hey</Text>
          <span>
            <Text variant="H1-U">I&apos;m </Text>
            <Text variant="H1-U" style={{ color: 'var(--brand-primary)' }}>
              {profile.firstName}
            </Text>
            <Text variant="H1-U">,</Text>
          </span>
          <Text variant="H1-U">{profile.role}</Text>
        </h1>
        <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }} className={styles.tag}
          aria-hidden>
          {'</h1>'}
        </Text>
      </div>
      <div className={styles.paragraphContainer}>
        <Text variant="Paragraph-M" style={{ color: 'var(--brand-secondary)' }} className={styles.tag}
          aria-hidden>
          {'<p>'}
        </Text>
        <Text as="p" variant="Paragraph-M" className={styles.paragraph}>
          {summary}
        </Text>
        <Text variant="Paragraph-M" style={{ color: 'var(--brand-secondary)' }} className={styles.tag}
          aria-hidden>
          {'</p>'}
        </Text>
        <div className={styles.actions}>
          <a href={mailtoHref} className={styles.talkContainer}>
            <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
              {"Let's Talk"}
            </Text>
            <span className={styles.talkIcon} aria-hidden="true">
              <EmailIcon height={16} width={16} fill="var(--white)" />
            </span>
          </a>
          <a href="#Experience" className={styles.secondaryLink}>
            <Text variant="Code-M" style={{ color: 'var(--brand-primary)' }}>
              See my experience ↓
            </Text>
          </a>
        </div>
      </div>
    </div>
  );
}
