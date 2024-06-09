import Colours from '@/Design/Colours';
import Text from '@/Components/UI/Text';
import styles from '@/Styles/Experience.module.css';

export default function Experience() {
  return (
    <div
      className={styles.experienceContainer}
      style={{ '--backgroundSecondary': Colours.backgroundSecondary }}>
      <div className={styles.experienceItem}>
        <Text variant="Number-M" style={{ color: Colours.brandPrimary }}>
          4
        </Text>
        <div className={styles.textColumn}>
          <Text variant="Paragraph-M" style={{ color: Colours.white }}>
            Programming
          </Text>
          <Text variant="Paragraph-M" style={{ color: Colours.white }}>
            Language
          </Text>
        </div>
      </div>
      <div className={styles.experienceItem}>
        <Text variant="Number-M" style={{ color: Colours.brandPrimary }}>
          6
        </Text>
        <div className={styles.textColumn}>
          <Text variant="Paragraph-M" style={{ color: Colours.white }}>
            Development
          </Text>
          <Text variant="Paragraph-M" style={{ color: Colours.white }}>
            Tools
          </Text>
        </div>
      </div>
      <div className={styles.experienceItem}>
        <Text variant="Number-M" style={{ color: Colours.brandPrimary }}>
          2
        </Text>
        <div className={styles.textColumn}>
          <Text variant="Paragraph-M" style={{ color: Colours.white }}>
            Years of
          </Text>
          <Text variant="Paragraph-M" style={{ color: Colours.white }}>
            Experience
          </Text>
        </div>
      </div>
    </div>
  );
}
