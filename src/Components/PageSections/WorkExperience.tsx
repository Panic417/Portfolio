import Tag from '@/Components/UI/Tag';
import Text from '@/Components/UI/Text';
import { roles } from '@/content';
import styles from '@/Styles/WorkExperience.module.css';

export default function WorkExperience() {
  return (
    <ol className={styles.workExperienceContainer}>
      {roles.map((experience) => (
        <li
          key={experience.company}
          className={`${styles.experienceCard} ${experience.current ? styles.current : ''}`}>
          <article>
            <header className={styles.experienceHeader}>
              <div className={styles.companyInfo}>
                <Text as="h3" variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
                  {experience.company}
                </Text>
                <Text as="p" variant="Menu-M" style={{ color: 'var(--white)' }}>
                  {experience.role}
                </Text>
              </div>
              <div className={styles.meta}>
                {experience.current && <span className={styles.badge}>Current role</span>}
                <Text as="p" variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
                  {experience.period}
                </Text>
                <Text as="p" variant="Code-M" style={{ color: 'var(--white)', opacity: 0.8 }}>
                  {experience.location}
                </Text>
              </div>
            </header>

            {experience.progression && (
              <ol className={styles.progression} aria-label="Role history">
                {experience.progression.map((step) => (
                  <li key={step.title} className={styles.progressionStep}>
                    <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                      {step.title}
                    </Text>
                    <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
                      {step.period}
                    </Text>
                  </li>
                ))}
              </ol>
            )}

            <div className={styles.experienceContent}>
              <div className={styles.description}>
                {experience.description.map((paragraph) => (
                  <Text
                    as="p"
                    key={paragraph.slice(0, 32)}
                    variant="Paragraph-M"
                    style={{ color: 'var(--white)' }}>
                    {paragraph}
                  </Text>
                ))}
              </div>

              <div>
                <Text
                  as="h4"
                  variant="Code-M"
                  style={{ color: 'var(--brand-primary)', marginBottom: '12px' }}>
                  KEY WORK
                </Text>
                <ul className={styles.achievementsList}>
                  {experience.achievements.map((achievement) => (
                    <li key={achievement.text.slice(0, 32)} className={styles.achievementItem}>
                      {achievement.title && (
                        <Text as="h5" variant="Media-M" style={{ color: 'var(--brand-secondary)' }}>
                          {achievement.title}
                        </Text>
                      )}
                      <Text as="p" variant="Code-M" style={{ color: 'var(--white)' }}>
                        {achievement.text}
                      </Text>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.technologiesContainer}>
                <Text as="h4" variant="Code-M" style={{ color: 'var(--brand-primary)' }}>
                  TECHNOLOGIES
                </Text>
                <ul className={styles.technologiesList}>
                  {experience.technologies.map((tech) => (
                    <li key={tech}>
                      <Tag colour="var(--grey)">
                        <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                          {tech}
                        </Text>
                      </Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
