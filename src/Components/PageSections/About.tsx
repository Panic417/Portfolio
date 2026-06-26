import Text from '@/Components/UI/Text';
import {
  aboutHeading,
  aboutHighlights,
  aboutParagraphs,
  highlights,
  howIWorkHeading,
  nowHeading,
  nowItems,
  principles
} from '@/content';
import styles from '@/Styles/About.module.css';

export default function About() {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.aboutContent}>
        <div className={styles.aboutText}>
          {aboutParagraphs.map((paragraph) => (
            <Text
              key={paragraph.slice(0, 32)}
              variant="Paragraph-M"
              highlights={aboutHighlights}
              highlightColour="var(--brand-primary)"
              style={{ lineHeight: '1.6', color: 'var(--white)' }}>
              {paragraph}
            </Text>
          ))}
        </div>

        <div className={styles.highlightsGrid}>
          {highlights.map((highlight) => (
            <div key={highlight.title} className={styles.highlightCard}>
              <div className={styles.highlightIcon}>
                <highlight.icon fill="var(--brand-primary)" width={32} height={32} />
              </div>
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

        <div className={styles.howIWork}>
          <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
            {howIWorkHeading}
          </Text>
          <div className={styles.principlesGrid}>
            {principles.map((principle) => (
              <div key={principle.title} className={styles.principleCard}>
                <Text variant="Menu-M" style={{ color: 'var(--brand-secondary)' }}>
                  {principle.title}
                </Text>
                <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                  {principle.text}
                </Text>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.now}>
          <div className={styles.nowHeader}>
            <span className={styles.nowDot} />
            <Text variant="Menu-M" style={{ color: 'var(--brand-primary)' }}>
              {nowHeading}
            </Text>
          </div>
          <div className={styles.nowList}>
            {nowItems.map((item) => (
              <Text key={item.slice(0, 24)} variant="Code-M" style={{ color: 'var(--white)' }}>
                • {item}
              </Text>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
