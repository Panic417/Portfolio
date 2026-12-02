import ProfileCard from '@/Components/UI/Cards/ProfileCard';
import styles from '@/Styles/Hero.module.css';
import Text from '../UI/Text';
import Experience from './Experience';
import PersonalInformation from './PersonalInformation';

export default function Hero() {
  return (
    <div id="top" className={styles.heroContainer}>
      <div className={styles.innerContainer}>
        <Text
          variant="BG Text-U"
          className={styles.backgroundTitle}
          style={{ color: 'var(--brand-secondary)' }}>
          Full Stack Engineer
        </Text>
        <div className={styles.contentContainer}>
          <ProfileCard />
          <PersonalInformation />
          <Experience />
        </div>
      </div>
    </div>
  );
}
