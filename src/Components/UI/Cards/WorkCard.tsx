import styles from '@/Styles/WorkCard.module.css';
import Tag from '../Tag';
import Text from '../Text';

export interface WorkCardProps {
  imageUrl: string;
  title: string;
  text: string;
  hyperlink?: string;
  tags?: string[];
}

export default function WorkCard(props: WorkCardProps) {
  return (
    <a href={props.hyperlink} className={styles.card}>
      {(props.imageUrl !== '' || (props.title !== '' && props.text !== '')) && (
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <img src={props.imageUrl} alt={props.title} className={styles.image} />
          </div>
          <div className={styles.textContainer}>
            <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
              {props.title}
            </Text>
            <Text variant="Code-M">{props.text}</Text>
            {props.tags && props.tags.length > 0 && (
              <div className={styles.tagsList}>
                {props.tags.map((tag, index) => (
                  <Tag key={index} colour="var(--grey)">
                    <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                      {tag}
                    </Text>
                  </Tag>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </a>
  );
}
