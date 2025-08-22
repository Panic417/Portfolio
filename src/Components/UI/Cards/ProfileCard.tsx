'use client';

import Icon from '@/Components/UI/Icon';
import Tag from '@/Components/UI/Tag';
import Text from '@/Components/UI/Text';
import styles from '@/Styles/ProfileCard.module.css';
import Button from '../Button';

const downloadCV = () => {
  const link = document.createElement('a');
  link.href = '/Files/JezYoungCV.pdf';
  link.download = 'JezYoungCV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const profileImage = '/Images/Linkedin profile picture.png';

// Updated tags reflecting CV technical skills
const Tags: string[] = [
  'REACT',
  'TYPESCRIPT',
  'NEXTJS',
  'GRAPHQL',
  'NODE.JS',
  'SQL',
  'UNITY',
  'VR/AR',
  'AWS',
  'DOCKER',
  'C#',
  'IoT',
  'BLE/HTTP',
  'TDD',
  'REST APIs',
  'GIT'
];

export default function ProfileCard() {
  return (
    <div className={styles.profileCard}>
      <div className={styles.profileInfo}>
        <div className={styles.profileImageContainer}>
          <img src={profileImage} alt="Profile Image" className={styles.profileImage} />
        </div>
        <div className={styles.textCenter}>
          <Text variant="Logo-M">Jez</Text>
          <Text variant="Code-M">Full Stack Developer</Text>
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
          <Text variant="Code-M">Full-time / Remote</Text>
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
