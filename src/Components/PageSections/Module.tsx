import { ReactNode } from 'react';
import Icon from '../UI/Icon';
import Text from '../UI/Text';
import Colours from '@/Design/Colours';
import styles from '@/Styles/Module.module.css';

export interface Content {
  contentTitle: string;
  contentText: string;
}

interface Props {
  scroll?: Boolean;
  content?: Content;
  children?: ReactNode;
  backgroundColour?: string;
  backgroundImageUrl?: string;
}

export function LineWithBalls() {
  return (
    <div className={styles.lineWithBalls}>
      <div className={styles.ball} />
      <div className={styles.line} />
      <div className={styles.ball} />
    </div>
  );
}

export default function Module(props: Props) {
  return (
    <div
      className={styles.module}
      style={{
        backgroundColor: props.backgroundColour || 'transparent'
      }}>
      <div
        className={styles.backgroundImage}
        style={{
          backgroundImage: `url(${props.backgroundImageUrl})`
        }}
      />
      {props.scroll ? <Icon variant="scroll" style={{ fill: 'var(--white)' }} /> : null}
      {props.content != null ? (
        <div className={styles.contentWrapper}>
          <div className={styles.contentWrapper}>
            <Text variant="H1-U" style={{ color: 'var(--brand-primary)' }}>
              {props.content.contentTitle}
            </Text>
            <LineWithBalls />
          </div>
          <Text variant="Paragraph-M">{props.content.contentText}</Text>
        </div>
      ) : null}
      <div className={styles.children}>{props.children}</div>
    </div>
  );
}
