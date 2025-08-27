import Text from '@/Components/UI/Text';
import styles from '@/Styles/Experience.module.css';

const experienceData = [
  { number: '12+', lines: ['Programming', 'Languages & Tools'] },
  { number: '15+', lines: ['Development', 'Frameworks & Technologies'] },
  { number: '3+', lines: ['Years of', 'Professional Experience'] }
];

export default function Experience() {
  return (
    <div className={styles.experienceContainer}>
      {experienceData.map((item, index) => (
        <div className={styles.experienceItem} key={index}>
          <Text variant="Number-M" style={{ color: 'var(--brand-primary)' }}>
            {item.number}
          </Text>
          <div className={styles.textColumn}>
            {item.lines.map((line, i) => (
              <Text variant="Paragraph-M" key={i}>
                {line}
              </Text>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
