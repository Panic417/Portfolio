import WorkCard from '@/Components/UI/Cards/WorkCard';
import PipelineFlow from '@/Components/UI/PipelineFlow';
import Text from '@/Components/UI/Text';
import {
  featuredWork,
  featuredWorkHeading,
  pauerviewFlow,
  pauerviewHeading,
  pauerviewIntro,
  personalProjectsHeading,
  projects
} from '@/content';
import styles from '@/Styles/Projects.module.css';

export default function Projects() {
  return (
    <div className={styles.projects}>
      <div className={styles.group}>
        <Text as="h3" variant="Code-M" className={styles.groupHeading}>
          {personalProjectsHeading.toUpperCase()}
        </Text>
        <ul className={styles.grid}>
          {projects.map((project) => (
            <li key={project.title}>
              <WorkCard {...project} />
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.group}>
        <Text as="h3" variant="Code-M" className={styles.groupHeading}>
          {featuredWorkHeading.toUpperCase()}
        </Text>
        <WorkCard {...featuredWork} featured />
        <PipelineFlow heading={pauerviewHeading} intro={pauerviewIntro} steps={pauerviewFlow} numbered />
      </div>
    </div>
  );
}
