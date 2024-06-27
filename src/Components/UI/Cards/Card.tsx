import { IconVariant } from '@/Design/Icons';
import styles from '@/Styles/Card.module.css';
import Icon from '../Icon';
import Text from '../Text';

interface Props {
  icon: IconVariant;
  title: string;
  text: string;
}

export default function Card(props: Props) {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.card}>
        <Icon variant={props.icon} style={{ fill: 'var(--background-primary)' }} />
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
