import styles from '@/Styles/Card.module.css';
import React from 'react';
import Text from '../Text';

interface Props {
  icon: React.ReactElement;
  iconStyle?: React.CSSProperties;
  title: string;
  text: string;
}

export default function Card(props: Props) {
  // Clone the icon and pass the appropriate props
  const iconWithProps = React.cloneElement(props.icon, {
    fill: 'var(--background-primary)',
    style: props.iconStyle
  });

  return (
    <div className={styles.cardContainer}>
      <div className={styles.card}>
        {iconWithProps}
        <Text variant="Menu-M" style={{ color: 'var(--background-primary)' }}>
          {props.title}
        </Text>
        <Text variant="Paragraph-M" style={{ color: 'var(--background-primary)' }}>
          {props.text}
        </Text>
      </div>
    </div>
  );
}
