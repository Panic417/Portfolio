import Colours from '@/Design/Colours';
import Text from '../UI/Text';
import ProfileCard from '@/Components/UI/ProfileCard';
import PersonalInformation from './PersonalInformation';
import Experience from './Experience';
import styles from '@/Styles/Hero.module.css';

export default function Hero() {
  return (
    <div className={styles.heroContainer}>
      <div className={styles.innerContainer}>
        <Text variant="BG Text-U" style={{ color: Colours.brandSecondary }}>
          Developer
        </Text>
        <div className={styles.contentContainer}>
          <ProfileCard />
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <PersonalInformation />
            <Experience />
          </div>
        </div>
      </div>
    </div>
  );
}
