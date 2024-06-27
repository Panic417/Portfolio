import styles from '@/Styles/WorkCard.module.css';
import Image from 'next/image';
import Text from '../Text';

export interface WorkCardProps {
  imageUrl: string;
  title: string;
  text: string;
  hyperlink?: string;
}

export default function WorkCard(props: WorkCardProps) {
  return (
    <a href={props.hyperlink} className={styles.card}>
      {(props.imageUrl !== '' || (props.title !== '' && props.text !== '')) && (
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <Image src={props.imageUrl} alt={props.title} className={styles.image} />
          </div>
          <div className={styles.textContainer}>
            <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
              {props.title}
            </Text>
            <Text variant="Code-M">{props.text}</Text>
          </div>
        </div>
      )}
    </a>
  );
}
