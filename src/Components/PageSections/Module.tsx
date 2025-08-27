'use client';

import ScrollIcon from '@/Design/Icons/Scroll';
import styles from '@/Styles/Module.module.css';
import { ReactNode, useEffect, useRef } from 'react';
import Icon from '../UI/Icon';
import Text from '../UI/Text';

export interface Content {
  contentTitle: string;
  contentText: string;
}

interface Props {
  id: string;
  scroll?: boolean;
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
  const moduleRef = useRef<HTMLDivElement>(null);
  const childrenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const moduleElement = moduleRef.current;
          if (moduleElement) {
            moduleElement.classList.add(styles.visible);
          }
          const childrenElement = childrenRef.current;
          if (childrenElement) {
            childrenElement.classList.add(styles.visible);
          }
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1
      }
    );

    const moduleElement = moduleRef.current;
    if (moduleElement) {
      observer.observe(moduleElement);
    }

    return () => {
      const moduleElement = moduleRef.current;
      if (moduleElement) {
        observer.unobserve(moduleElement);
      }
    };
  }, []);

  return (
    <div
      id={props.id}
      ref={moduleRef}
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
      {props.scroll ? <ScrollIcon height={146} width={32} fill="var(--white)" /> : null}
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
      <div ref={childrenRef} className={styles.children}>
        {props.children}
      </div>
    </div>
  );
}
