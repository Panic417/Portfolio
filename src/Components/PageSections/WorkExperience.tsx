import Tag from '@/Components/UI/Tag';
import Text from '@/Components/UI/Text';
import { roles } from '@/content';
import styles from '@/Styles/WorkExperience.module.css';

export default function WorkExperience() {
  return (
    <div className={styles.workExperienceContainer}>
      {roles.map((experience) => (
        <div key={experience.company} className={styles.experienceCard}>
          <div className={styles.experienceHeader}>
            <div className={styles.companyInfo}>
              <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
                {experience.company}
              </Text>
              <Text variant="Menu-M" style={{ color: 'var(--white)' }}>
                {experience.role}
              </Text>
              <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
                {experience.period} | {experience.location}
              </Text>
            </div>
          </div>

          <div className={styles.experienceContent}>
            <Text variant="Paragraph-M" style={{ color: 'var(--white)', marginBottom: '16px' }}>
              {experience.description}
            </Text>

            <div className={styles.achievementsList}>
              <Text
                variant="Menu-M"
                style={{ color: 'var(--brand-primary)', marginBottom: '12px' }}>
                Key Achievements:
              </Text>
              {experience.achievements.map((achievement) => (
                <div key={achievement.slice(0, 32)} className={styles.achievementItem}>
                  <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
                    •
                  </Text>
                  <Text variant="Paragraph-M" style={{ color: 'var(--white)' }}>
                    {achievement}
                  </Text>
                </div>
              ))}
            </div>

            <div className={styles.technologiesContainer}>
              <Text variant="Code-M" style={{ color: 'var(--brand-primary)', marginBottom: '8px' }}>
                Technologies:
              </Text>
              <div className={styles.technologiesList}>
                {experience.technologies.map((tech) => (
                  <Tag key={tech} colour="var(--grey)">
                    <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                      {tech}
                    </Text>
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
