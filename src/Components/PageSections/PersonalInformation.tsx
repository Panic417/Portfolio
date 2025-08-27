'use client';

import Button from '@/Components/UI/Button';
import Icon from '@/Components/UI/Icon';
import Text from '@/Components/UI/Text';
import EmailIcon from '@/Design/Icons/Email';
import styles from '@/Styles/PersonalInformation.module.css';
import { useEffect, useState } from 'react';

export default function PersonalInformation() {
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
    <div className={styles.container}>
      <div>
        <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
          {'<h1>'}
        </Text>
        <div className={styles.headingText}>
          <Text variant={'H1-U'}>Hey</Text>
          <div>
            <Text variant={'H1-U'}>I'm </Text>
            <Text variant={'H1-U'} style={{ color: 'var(--brand-primary)' }}>
              Jez
            </Text>
            <Text variant={'H1-U'}>,</Text>
          </div>
          <Text variant={'H1-U'}>Full Stack Developer</Text>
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
          <Text variant="Paragraph-M">
            Passionate full-stack developer with 3+ years of experience in web, software, and VR
            development. Proven track record of delivering innovative SaaS solutions, VR
            applications, and modern web platforms. Currently building sports analytics solutions at
            TrainMyAthlete, with expertise in React, TypeScript, and cutting-edge technologies.
            Specialized in performance optimization, user experience enhancement, and solving
            complex technical challenges through innovative approaches.
          </Text>
        </div>
        <Text variant="Paragraph-M" style={{ color: 'var(--brand-secondary)' }}>
          {'</p>'}
        </Text>
        <Button
          onClick={() => {
            window.location.href = 'mailto:jezryoung669@gmail.com';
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
