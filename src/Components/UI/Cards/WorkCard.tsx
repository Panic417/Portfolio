import { Project } from '@/content';
import styles from '@/Styles/WorkCard.module.css';
import Tag from '../Tag';
import Text from '../Text';

export type WorkCardProps = Project;

export default function WorkCard({ imageUrl, title, text, hyperlink, tags }: WorkCardProps) {
  const hasContent = imageUrl !== '' || (title !== '' && text !== '');
  if (!hasContent) return null;

  return (
    <a href={hyperlink} className={styles.card}>
      <div className={styles.content}>
        <div className={styles.imageContainer}>
          <img src={imageUrl} alt={title} className={styles.image} loading="lazy" decoding="async" />
        </div>
        <div className={styles.textContainer}>
          <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
            {title}
          </Text>
          <Text variant="Code-M">{text}</Text>
          {tags && tags.length > 0 && (
            <div className={styles.tagsList}>
              {tags.map((tag) => (
                <Tag key={tag} colour="var(--grey)">
                  <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                    {tag}
                  </Text>
                </Tag>
              ))}
            </div>
          )}
        </div>
      </div>
    </a>
  );
}
