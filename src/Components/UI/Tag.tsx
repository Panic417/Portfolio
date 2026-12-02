import styles from '@/Styles/Tag.module.css';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  colour?: string;
}

export default function Tag(props: Props) {
  return (
    <span
      className={styles.tag}
      style={{
        backgroundColor: props.colour ?? 'var(--brand-primary)'
      }}>
      {props.children}
    </span>
  );
}
