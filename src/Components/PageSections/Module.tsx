'use client';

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
          if (moduleRef.current) {
            moduleRef.current.classList.add(styles.visible);
          }
          if (childrenRef.current) {
            childrenRef.current.classList.add(styles.visible);
          }
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1
      }
    );

    if (moduleRef.current) {
      observer.observe(moduleRef.current);
    }

    return () => {
      if (moduleRef.current) {
        observer.unobserve(moduleRef.current);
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
      <div ref={childrenRef} className={styles.children}>
        {props.children}
      </div>
    </div>
  );
}
