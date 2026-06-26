import About from '@/Components/PageSections/About';
import Footer from '@/Components/PageSections/Footer';
import Hero from '@/Components/PageSections/Hero';
import Module from '@/Components/PageSections/Module';
import SkillsExplorer from '@/Components/PageSections/SkillsExplorer';
import Topbar from '@/Components/PageSections/Topbar';
import WorkExperience from '@/Components/PageSections/WorkExperience';
import Card from '@/Components/UI/Cards/Card';
import WorkCard from '@/Components/UI/Cards/WorkCard';
import ContactForm from '@/Components/UI/ContactForm';
import PipelineFlow from '@/Components/UI/PipelineFlow';
import {
  navSections,
  pauerviewFlow,
  pauerviewHeading,
  pauerviewIntro,
  projects,
  rangeFlow,
  rangeHeading,
  rangeIntro,
  services,
  technologies
} from '@/content';
import styles from '@/Styles/Home.module.css';

const [aboutNav, experienceNav, skillsNav, workNav, contactNav] = navSections;

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <Topbar sections={navSections} />
      </div>

      <Hero />

      {/* About Section */}
      <Module
        id="About"
        scroll
        content={aboutNav}
        backgroundColour="var(--background-primary)"
        backgroundImageUrl="Images/AboutMeBackground.png">
        <About />
      </Module>

      {/* Experience Section */}
      <Module
        id="Experience"
        scroll
        content={experienceNav}
        backgroundColour="var(--background-secondary)"
        backgroundImageUrl="Images/SkillsBackground.png">
        <WorkExperience />
      </Module>

      {/* Skills Section */}
      <Module
        id="Skills"
        scroll
        content={skillsNav}
        backgroundColour="var(--background-primary)"
        backgroundImageUrl="Images/Works.png">
        <div className={styles.skillsModuleContent}>
          <PipelineFlow heading={rangeHeading} intro={rangeIntro} steps={rangeFlow} />
          <div className={styles.cardContainer}>
            {services.map((service) => (
              <Card
                key={service.title}
                icon={<service.icon height={32} width={32} />}
                title={service.title}
                text={service.text}
              />
            ))}
          </div>
          <SkillsExplorer />
        </div>
      </Module>

      {/* Work/Projects Section */}
      <Module
        id="Work"
        scroll
        content={workNav}
        backgroundColour="var(--background-secondary)"
        backgroundImageUrl="Images/laptop.png">
        <div className={styles.workModuleContent}>
          <div className={styles.workCardContainer}>
            {projects.map((project) => (
              <WorkCard key={project.title} {...project} />
            ))}
          </div>
          <PipelineFlow
            heading={pauerviewHeading}
            intro={pauerviewIntro}
            steps={pauerviewFlow}
            numbered
          />
        </div>
      </Module>

      {/* Contact Section */}
      <Module id="Contact" content={contactNav} backgroundColour="var(--background-primary)">
        <ContactForm />
      </Module>

      <Footer />
    </main>
  );
}
