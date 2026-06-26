import { Project } from '@/content';
import GitHubIcon from '@/Design/Icons/GitHub';
import styles from '@/Styles/WorkCard.module.css';
import Tag from '../Tag';
import Text from '../Text';

export type WorkCardProps = Project;

export default function WorkCard({
  imageUrl,
  title,
  subtitle,
  text,
  hyperlink,
  demoUrl,
  demoLabel,
  repoUrl,
  tags
}: WorkCardProps) {
  const hasContent = imageUrl !== '' || (title !== '' && text !== '');
  if (!hasContent) return null;

  const hasActions = Boolean(hyperlink || demoUrl || repoUrl);

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <div className={styles.imageContainer}>
          <img
            src={imageUrl}
            alt={title}
            className={styles.image}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={styles.textContainer}>
          <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
            {title}
          </Text>
          <Text variant="H2-M" style={{ color: 'var(--white)' }}>
            {subtitle}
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
          {hasActions && (
            <div className={styles.actions}>
              {hyperlink && (
                <a
                  href={hyperlink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionPrimary}>
                  <Text variant="Code-M" style={{ color: 'var(--background-secondary)' }}>
                    Visit live →
                  </Text>
                </a>
              )}
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionSecondary}>
                  <Text variant="Code-M" style={{ color: 'var(--brand-primary)' }}>
                    {demoLabel || 'Watch demo'} ↗
                  </Text>
                </a>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionSecondary}>
                  <GitHubIcon fill="var(--brand-primary)" width={14} height={14} />
                  <Text variant="Code-M" style={{ color: 'var(--brand-primary)' }}>
                    View source
                  </Text>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
