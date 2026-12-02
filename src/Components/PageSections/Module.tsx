'use client';

import { NavSection } from '@/content';
import ScrollIcon from '@/Design/Icons/Scroll';
import styles from '@/Styles/Module.module.css';
import { ReactNode, useEffect, useRef, useState } from 'react';
import Text from '../UI/Text';

interface Props {
  content: NavSection;
  scroll?: boolean;
  children?: ReactNode;
  backgroundColour?: string;
  backgroundImageUrl?: string;
}

export function LineWithBalls() {
  return (
    <div className={styles.lineWithBalls} aria-hidden="true">
      <div className={styles.ball} />
      <div className={styles.line} />
      <div className={styles.ball} />
    </div>
  );
}

export default function Module(props: Props) {
  const moduleRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const headingId = `${props.content.id}-heading`;

  useEffect(() => {
    const moduleElement = moduleRef.current;
    if (!moduleElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(moduleElement);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={props.content.id}
      ref={moduleRef}
      aria-labelledby={headingId}
      className={`${styles.module} ${visible ? styles.visible : ''}`}
      style={{
        backgroundColor: props.backgroundColour || 'transparent'
      }}>
      {props.backgroundImageUrl ? (
        <div
          className={styles.backgroundImage}
          aria-hidden="true"
          style={{
            backgroundImage: `url(${props.backgroundImageUrl})`
          }}
        />
      ) : null}
      {props.scroll ? (
        <span className={styles.scrollIcon} aria-hidden="true">
          <ScrollIcon height={146} width={32} fill="var(--white)" />
        </span>
      ) : null}
      <div className={styles.contentWrapper}>
        <div className={styles.contentWrapper}>
          <Text as="h2" variant="H1-U" style={{ color: 'var(--brand-primary)' }}>
            <span id={headingId}>{props.content.contentTitle}</span>
          </Text>
          <LineWithBalls />
        </div>
        <Text as="p" variant="Paragraph-M" className={styles.intro}>
          {props.content.contentText}
        </Text>
      </div>
      <div className={styles.children}>{props.children}</div>
    </section>
  );
}
