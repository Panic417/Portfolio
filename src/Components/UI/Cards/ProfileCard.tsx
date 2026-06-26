'use client';

import Tag from '@/Components/UI/Tag';
import Text from '@/Components/UI/Text';
import { profile, profileTags } from '@/content';
import BriefCaseIcon from '@/Design/Icons/BriefCase';
import DownloadIcon from '@/Design/Icons/Download';
import EmailIcon from '@/Design/Icons/Email';
import GitHubIcon from '@/Design/Icons/GitHub';
import LocationIcon from '@/Design/Icons/Location';
import styles from '@/Styles/ProfileCard.module.css';
import Button from '../Button';

const downloadCV = () => {
  const link = document.createElement('a');
  link.href = profile.cvPath;
  link.download = profile.cvFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function ProfileCard() {
  return (
    <div className={styles.profileCard}>
      <div className={styles.profileInfo}>
        <div className={styles.profileImageContainer}>
          <img src={profile.profileImage} alt={profile.name} className={styles.profileImage} />
        </div>
        <div className={styles.textCenter}>
          <Text variant="Logo-M">{profile.firstName}</Text>
          <Text variant="Code-M">{profile.role}</Text>
        </div>
      </div>
      <div className={styles.contactInfo}>
        <div className={styles.contactItem}>
          <EmailIcon fill="var(--brand-primary)" width={16} height={16} />
          <Text variant="Code-M">{profile.email}</Text>
        </div>
        <div className={styles.contactItem}>
          <LocationIcon fill="var(--brand-primary)" width={16} height={16} />
          <Text variant="Code-M">{profile.location}</Text>
        </div>
        <div className={styles.contactItem}>
          <BriefCaseIcon fill="var(--brand-primary)" width={16} height={16} />
          <Text variant="Code-M">{profile.availability}</Text>
        </div>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.contactLink}>
          <GitHubIcon fill="var(--brand-primary)" width={16} height={16} />
          <Text variant="Code-M">github.com/Panic417</Text>
        </a>
        <div className={styles.tagsContainer}>
          {profileTags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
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
