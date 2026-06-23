import Text from '@/Components/UI/Text';
import styles from '@/Styles/Experience.module.css';

const experienceData = [
  { number: '50+', lines: ['Features Shipped', 'at TrainMyAthlete'] },
  { number: '30+', lines: ['Professional Sports', 'Organisations'] },
  { number: 'VR', lines: ['App Live on the', 'Meta Quest Store'] },
  { number: '4', lines: ['Years Professional', 'Experience'] }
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
