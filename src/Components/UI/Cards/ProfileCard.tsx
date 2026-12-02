import Tag from '@/Components/UI/Tag';
import Text from '@/Components/UI/Text';
import { mailtoHref, profile, profileTags } from '@/content';
import BriefCaseIcon from '@/Design/Icons/BriefCase';
import DownloadIcon from '@/Design/Icons/Download';
import EmailIcon from '@/Design/Icons/Email';
import GitHubIcon from '@/Design/Icons/GitHub';
import LocationIcon from '@/Design/Icons/Location';
import UserIcon from '@/Design/Icons/User';
import styles from '@/Styles/ProfileCard.module.css';
import Image from 'next/image';

export default function ProfileCard() {
  return (
    <div className={styles.profileCard}>
      <div className={styles.profileInfo}>
        <div className={styles.profileImageContainer}>
          <Image
            src={profile.profileImage}
            alt={`Photo of ${profile.name}`}
            width={96}
            height={96}
            priority
            className={styles.profileImage}
          />
        </div>
        <div className={styles.textCenter}>
          <Text variant="Logo-M">{profile.name}</Text>
          <Text variant="Code-M">{profile.role}</Text>
        </div>
      </div>
      <ul className={styles.contactInfo}>
        <li>
          <a href={mailtoHref} className={styles.contactLink}>
            <EmailIcon fill="var(--brand-primary)" width={16} height={16} />
            <Text variant="Code-M">{profile.email}</Text>
          </a>
        </li>
        <li className={styles.contactItem}>
          <LocationIcon fill="var(--brand-primary)" width={16} height={16} />
          <Text variant="Code-M">{profile.location}</Text>
        </li>
        <li className={styles.contactItem}>
          <BriefCaseIcon fill="var(--brand-primary)" width={16} height={16} />
          <Text variant="Code-M">{profile.availability}</Text>
        </li>
        <li>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}>
            <UserIcon fill="var(--brand-primary)" width={16} height={16} />
            <Text variant="Code-M">linkedin.com/in/jezyoung</Text>
          </a>
        </li>
        <li>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}>
            <GitHubIcon fill="var(--brand-primary)" width={16} height={16} />
            <Text variant="Code-M">github.com/Panic417</Text>
          </a>
        </li>
      </ul>
      <ul className={styles.tagsContainer} aria-label="Core technologies">
        {profileTags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
      <a href={profile.cvPath} download={profile.cvFileName} className={styles.button}>
        <Text variant="Button-U" className={styles.buttonText}>
          Download CV
        </Text>
        <DownloadIcon fill="var(--grey)" width={16} height={16} />
      </a>
    </div>
  );
}
