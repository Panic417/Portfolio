'use client';

import Colours from '@/Design/Colours';
import Text from '@/Components/UI/Text';
import Icon from '@/Components/UI/Icon';
import Button from '@/Components/UI/Button';
import styles from '@/Styles/PersonalInformation.module.css';

export default function PersonalInformation() {
  return (
    <div>
      <div className={styles.container}>
        <div>
          <Text variant="Code-M" style={{ color: Colours.brandSecondary }}>
            {'<h1>'}
          </Text>
          <div className={styles.headingText}>
            <Text variant="H1-U" style={{ color: Colours.white }}>
              Hey
            </Text>
            <div>
              <Text variant="H1-U" style={{ color: Colours.white }}>
                I'm{' '}
              </Text>
              <Text variant="H1-U" style={{ color: Colours.brandPrimary }}>
                Jez
              </Text>
              <Text variant="H1-U" style={{ color: Colours.white }}>
                ,
              </Text>
            </div>
            <Text variant="H1-U" style={{ color: Colours.white }}>
              Developer
            </Text>
          </div>
          <Text variant="Code-M" style={{ color: Colours.brandSecondary }}>
            {'</h1>'}
          </Text>
        </div>
        <div className={styles.paragraphContainer}>
          <Text variant="Paragraph-M" style={{ color: Colours.brandSecondary }}>
            {'<p>'}
          </Text>
          <div className={styles.paragraph}>
            <Text variant="Paragraph-M" style={{ color: Colours.white }}>
              I help business grow by crafting amazing web experiences. If you're looking for a
              developer that likes to get stuff done
            </Text>
          </div>
          <Text variant="Paragraph-M" style={{ color: Colours.brandSecondary }}>
            {'</p>'}
          </Text>
          <div className={styles.talkContainer}>
            <Text variant="H2-M" style={{ color: Colours.brandPrimary }}>
              {"Let's Talk"}
            </Text>
            <Button
              onClick={() => {
                window.location.href = 'mailto:jezryoung669@gmail.com';
              }}
              style={{
                cursor: 'pointer',
                backgroundColor: Colours.grey,
                borderRadius: '40px',
                padding: '8px'
              }}>
              <Icon variant="email" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
