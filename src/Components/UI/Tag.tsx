import Colours from '@/Design/Colours';
import { ReactNode } from 'react';
import styles from '@/Styles/Tag.module.css';

interface Props {
  children: ReactNode;
  colour?: string;
}

export default function Tag(props: Props) {
  return (
    <div
      className={styles.tag}
      style={{
        backgroundColor: props.colour ?? 'var(--brand-primary)'
      }}>
      {props.children}
    </div>
  );
}
