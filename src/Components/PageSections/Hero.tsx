import ProfileCard from '@/Components/UI/Cards/ProfileCard';
import styles from '@/Styles/Hero.module.css';
import { useEffect, useState } from 'react';
import Text from '../UI/Text';
import Experience from './Experience';
import PersonalInformation from './PersonalInformation';

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Set initial state
    handleResize();

    window.addEventListener('resize', handleResize);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className={styles.heroContainer}>
      <div className={styles.innerContainer}>
        <Text variant={isMobile ? 'H1-U' : 'BG Text-U'} style={{ color: 'var(--brand-secondary)' }}>
          Full stack Developer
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
