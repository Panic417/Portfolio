'use client';

import Icon from '@/Components/UI/Icon';
import Tag from '@/Components/UI/Tag';
import Text from '@/Components/UI/Text';
import styles from '@/Styles/ProfileCard.module.css';
import Image from 'next/image';
import Button from '../Button';

const downloadCV = () => {
  const link = document.createElement('a');
  link.href = '/Files/JezYoung_CV.pdf';
  link.download = 'JezYoung_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const profileImage = '/Images/profile.jpg';

const Tags: string[] = [
  'HTML',
  'CSS',
  'TYPESCRIPT',
  'REACT',
  'JAVA',
  'C++',
  'REST',
  'UNITY',
  'VR',
  'BLENDER',
  'DOCKER',
  'SQL',
  'NESTJS',
  'NEXTJS'
];

export default function ProfileCard() {
  return (
    <div className={styles.profileCard}>
      <div className={styles.profileInfo}>
        <div className={styles.profileImageContainer}>
          <Image src={profileImage} alt="Profile Image" className={styles.profileImage} />
        </div>
        <div className={styles.textCenter}>
          <Text variant="Logo-M">Jez</Text>
          <Text variant="Code-M">Software/Game Developer</Text>
        </div>
      </div>
      <div className={styles.contactInfo}>
        <div className={styles.contactItem}>
          <Icon variant="email" style={{ fill: 'var(--brand-primary)' }} />
          <Text variant="Code-M">jezryoung669@gmail.com</Text>
        </div>
        <div className={styles.contactItem}>
          <Icon variant="location" style={{ fill: 'var(--brand-primary)' }} />
          <Text variant="Code-M">United Kingdom</Text>
        </div>
        <div className={styles.contactItem}>
          <Icon variant="briefcase" style={{ fill: 'var(--brand-primary)' }} />
          <Text variant="Code-M">Full-time</Text>
        </div>
        <div className={styles.tagsContainer}>
          {Tags.map((tag, index) => (
            <Tag key={index}>{tag}</Tag>
          ))}
        </div>
        <Button onClick={downloadCV} className={styles.button}>
          <Text variant="Button-U" className={styles.buttonText}>
            Download CV
          </Text>
          <Icon variant="download" className={styles.buttonIcon} style={{ fill: 'var(--grey)' }} />
        </Button>
      </div>
    </div>
  );
}
