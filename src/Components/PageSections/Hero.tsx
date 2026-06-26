'use client';

import ProfileCard from '@/Components/UI/Cards/ProfileCard';
import { profile } from '@/content';
import useIsMobile from '@/hooks/useIsMobile';
import styles from '@/Styles/Hero.module.css';
import Text from '../UI/Text';
import Experience from './Experience';
import PersonalInformation from './PersonalInformation';

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <div className={styles.heroContainer}>
      <div className={styles.innerContainer}>
        <Text variant={isMobile ? 'H1-U' : 'BG Text-U'} style={{ color: 'var(--brand-secondary)' }}>
          Full stack Developer
        </Text>
        <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
          {profile.positioning}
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
