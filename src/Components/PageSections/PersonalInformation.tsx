'use client';

import Button from '@/Components/UI/Button';
import Icon from '@/Components/UI/Icon';
import Text from '@/Components/UI/Text';
import { mailtoHref, profile, summary } from '@/content';
import EmailIcon from '@/Design/Icons/Email';
import styles from '@/Styles/PersonalInformation.module.css';

export default function PersonalInformation() {
  return (
    <div className={styles.container}>
      <div>
        <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
          {'<h1>'}
        </Text>
        <div className={styles.headingText}>
          <Text variant={'H1-U'}>Hey</Text>
          <div>
            <Text variant={'H1-U'}>I&apos;m </Text>
            <Text variant={'H1-U'} style={{ color: 'var(--brand-primary)' }}>
              {profile.firstName}
            </Text>
            <Text variant={'H1-U'}>,</Text>
          </div>
          <Text variant={'H1-U'}>{profile.role}</Text>
        </div>
        <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
          {'</h1>'}
        </Text>
      </div>
      <div className={styles.paragraphContainer}>
        <Text variant="Paragraph-M" style={{ color: 'var(--brand-secondary)' }}>
          {'<p>'}
        </Text>
        <div className={styles.paragraph}>
          <Text variant="Paragraph-M">{summary}</Text>
        </div>
        <Text variant="Paragraph-M" style={{ color: 'var(--brand-secondary)' }}>
          {'</p>'}
        </Text>
        <Button
          onClick={() => {
            window.location.href = mailtoHref;
          }}
          className={styles.talkContainer}
          style={{
            cursor: 'pointer',
            backgroundColor: 'var(--grey)',
            borderRadius: '40px',
            padding: '8px'
          }}>
          <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
            {"Let's Talk"}
          </Text>
          <Icon
            style={{
              backgroundColor: 'var(--background-primary)',
              borderRadius: '40px',
              padding: '12px'
            }}>
            <EmailIcon height={16} width={16} fill="var(--white)" />
          </Icon>
        </Button>
      </div>
    </div>
  );
}
