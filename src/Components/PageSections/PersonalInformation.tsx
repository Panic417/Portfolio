'use client';

import Text from '@/Components/UI/Text';
import Icon from '@/Components/UI/Icon';
import Button from '@/Components/UI/Button';
import styles from '@/Styles/PersonalInformation.module.css';

export default function PersonalInformation() {
  return (
    <div>
      <div className={styles.container}>
        <div>
          <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
            {'<h1>'}
          </Text>
          <div className={styles.headingText}>
            <Text variant="H1-U">Hey</Text>
            <div>
              <Text variant="H1-U">I'm </Text>
              <Text variant="H1-U" style={{ color: 'var(--brand-primary)' }}>
                Jez
              </Text>
              <Text variant="H1-U">,</Text>
            </div>
            <Text variant="H1-U">Developer</Text>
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
              I help business grow by crafting amazing web experiences. If you're looking for a
              developer that likes to get stuff done
            </Text>
          </div>
          <Text variant="Paragraph-M" style={{ color: 'var(--brand-secondary)' }}>
            {'</p>'}
          </Text>
          <div className={styles.talkContainer}>
            <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
              {"Let's Talk"}
            </Text>
            <Button
              onClick={() => {
                window.location.href = 'mailto:jezryoung669@gmail.com';
              }}
              style={{
                cursor: 'pointer',
                backgroundColor: 'var(--grey)',
                borderRadius: '40px',
                padding: '8px'
              }}>
              <Icon variant="email" style={{ fill: 'var(--white)' }} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
