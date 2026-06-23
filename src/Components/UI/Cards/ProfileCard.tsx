'use client';

import Tag from '@/Components/UI/Tag';
import Text from '@/Components/UI/Text';
import BriefCaseIcon from '@/Design/Icons/BriefCase';
import DownloadIcon from '@/Design/Icons/Download';
import EmailIcon from '@/Design/Icons/Email';
import LocationIcon from '@/Design/Icons/Location';
import styles from '@/Styles/ProfileCard.module.css';
import Button from '../Button';

const downloadCV = () => {
  const link = document.createElement('a');
  link.href = '/Files/Jez_Young_Full_Stack_Developer_CV.pdf';
  link.download = 'Jez_Young_Full_Stack_Developer_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const profileImage = '/Images/Linkedin profile picture.png';

const Tags: string[] = [
  'REACT',
  'NEXT.JS',
  'TYPESCRIPT',
  'JAVASCRIPT',
  'GRAPHQL',
  'NODE.JS',
  'NESTJS',
  'SQL',
  'MYSQL',
  'POSTGRESQL',
  'POSTGRAPHILE',
  'UNITY',
  'VR/AR',
  'C#',
  'DIGITALOCEAN',
  'DOCKER',
  'IoT',
  'BLE/HTTP',
  'TDD',
  'REST APIs',
  'GIT',
  'MICROSERVICES',
  'CI/CD',
  '3D MODELLING'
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
          <EmailIcon fill="var(--brand-primary)" width={16} height={16} />
          <Text variant="Code-M">jezryoung669@gmail.com</Text>
        </div>
        <div className={styles.contactItem}>
          <LocationIcon fill="var(--brand-primary)" width={16} height={16} />
          <Text variant="Code-M">Carterton, UK</Text>
        </div>
        <div className={styles.contactItem}>
          <BriefCaseIcon fill="var(--brand-primary)" width={16} height={16} />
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
          <DownloadIcon fill="var(--grey)" width={16} height={16} />
        </Button>
      </div>
    </div>
  );
}
