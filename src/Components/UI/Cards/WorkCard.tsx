import { Project } from '@/content';
import GitHubIcon from '@/Design/Icons/GitHub';
import styles from '@/Styles/WorkCard.module.css';
import Image from 'next/image';
import Tag from '../Tag';
import Text from '../Text';

export type WorkCardProps = Project & { featured?: boolean };

export default function WorkCard({
  imageUrl,
  title,
  subtitle,
  status,
  text,
  hyperlink,
  hyperlinkLabel,
  demoUrl,
  demoLabel,
  repoUrl,
  tags,
  featured = false
}: WorkCardProps) {
  const hasActions = Boolean(hyperlink || demoUrl || repoUrl);

  return (
    <article className={`${styles.card} ${featured ? styles.featured : ''}`}>
      {imageUrl && (
        <div className={styles.imageContainer}>
          <Image
            src={`/${imageUrl}`}
            alt={`${title} logo`}
            width={160}
            height={160}
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.textContainer}>
        <div className={styles.heading}>
          <Text as="h3" variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
            {title}
          </Text>
          {subtitle && (
            <Text as="p" variant="Media-M" style={{ color: 'var(--white)' }}>
              {subtitle}
            </Text>
          )}
          {status && <span className={styles.status}>{status}</span>}
        </div>
        <Text as="p" variant="Code-M" style={{ color: 'var(--white)' }}>
          {text}
        </Text>
        {tags && tags.length > 0 && (
          <ul className={styles.tagsList} aria-label={`${title} technologies`}>
            {tags.map((tag) => (
              <li key={tag}>
                <Tag colour="var(--grey)">
                  <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                    {tag}
                  </Text>
                </Tag>
              </li>
            ))}
          </ul>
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
                  {hyperlinkLabel || 'Visit live'} ↗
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
    </article>
  );
}
