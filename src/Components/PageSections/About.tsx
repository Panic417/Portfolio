import Text from '@/Components/UI/Text';
import {
  aboutHighlights,
  aboutParagraphs,
  education,
  educationHeading,
  highlights,
  howIWorkHeading,
  interests,
  interestsHeading,
  nowHeading,
  nowItems,
  principles
} from '@/content';
import styles from '@/Styles/About.module.css';

export default function About() {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.aboutText}>
        {aboutParagraphs.map((paragraph) => (
          <Text
            as="p"
            key={paragraph.slice(0, 32)}
            variant="Paragraph-M"
            highlights={aboutHighlights}
            highlightColour="var(--brand-primary)"
            style={{ lineHeight: '1.7', color: 'var(--white)' }}>
            {paragraph}
          </Text>
        ))}
      </div>

      <ul className={styles.highlightsGrid}>
        {highlights.map((highlight) => (
          <li key={highlight.title} className={styles.highlightCard}>
            <div className={styles.highlightIcon} aria-hidden="true">
              <highlight.icon fill="var(--brand-primary)" width={24} height={24} />
            </div>
            <div className={styles.highlightContent}>
              <Text as="h3" variant="Menu-M" style={{ color: 'var(--brand-primary)' }}>
                {highlight.title}
              </Text>
              <Text as="p" variant="Code-M" style={{ color: 'var(--white)' }}>
                {highlight.description}
              </Text>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.howIWork}>
        <Text as="h3" variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
          {howIWorkHeading}
        </Text>
        <ul className={styles.principlesGrid}>
          {principles.map((principle) => (
            <li key={principle.title} className={styles.principleCard}>
              <Text as="h4" variant="Menu-M" style={{ color: 'var(--brand-secondary)' }}>
                {principle.title}
              </Text>
              <Text as="p" variant="Code-M" style={{ color: 'var(--white)' }}>
                {principle.text}
              </Text>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.infoGrid}>
        <div className={styles.infoCard}>
          <div className={styles.nowHeader}>
            <span className={styles.nowDot} aria-hidden="true" />
            <Text as="h3" variant="Menu-M" style={{ color: 'var(--brand-primary)' }}>
              {nowHeading}
            </Text>
          </div>
          <ul className={styles.bulletList}>
            {nowItems.map((item) => (
              <li key={item.slice(0, 24)}>
                <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                  {item}
                </Text>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.infoCard}>
          <Text as="h3" variant="Menu-M" style={{ color: 'var(--brand-primary)' }}>
            {educationHeading}
          </Text>
          <div className={styles.education}>
            <Text as="p" variant="Paragraph-M" style={{ color: 'var(--white)' }}>
              {education.degree}
            </Text>
            <Text as="p" variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
              {education.institution} · {education.period}
            </Text>
            <Text as="p" variant="Code-M" style={{ color: 'var(--white)', opacity: 0.85 }}>
              Relevant modules: {education.modules}
            </Text>
          </div>
        </div>

        <div className={styles.infoCard}>
          <Text as="h3" variant="Menu-M" style={{ color: 'var(--brand-primary)' }}>
            {interestsHeading}
          </Text>
          <ul className={styles.bulletList}>
            {interests.map((item) => (
              <li key={item}>
                <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                  {item}
                </Text>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
