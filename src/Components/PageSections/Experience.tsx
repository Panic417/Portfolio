import Text from '@/Components/UI/Text';
import { stats } from '@/content';
import styles from '@/Styles/Experience.module.css';

export default function Experience() {
  return (
    <dl className={styles.experienceContainer}>
      {stats.map((item) => (
        <div className={styles.experienceItem} key={item.number}>
          <dt className={styles.number}>
            <Text variant="Number-M" style={{ color: 'var(--brand-primary)' }}>
              {item.number}
            </Text>
          </dt>
          <dd className={styles.textColumn}>
            {item.lines.map((line) => (
              <Text variant="Paragraph-M" key={line}>
                {line}
              </Text>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
