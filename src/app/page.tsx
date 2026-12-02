import About from '@/Components/PageSections/About';
import Footer from '@/Components/PageSections/Footer';
import Hero from '@/Components/PageSections/Hero';
import Module from '@/Components/PageSections/Module';
import Projects from '@/Components/PageSections/Projects';
import SkillsExplorer from '@/Components/PageSections/SkillsExplorer';
import Topbar from '@/Components/PageSections/Topbar';
import WorkExperience from '@/Components/PageSections/WorkExperience';
import ContactForm from '@/Components/UI/ContactForm';
import { navSections } from '@/content';
import styles from '@/Styles/Home.module.css';

const [aboutNav, experienceNav, projectsNav, skillsNav, contactNav] = navSections;

export default function Home() {
  return (
    <>
      <Topbar sections={navSections} />

      <main id="main-content" className={styles.main}>
        <Hero />

        <Module
          scroll
          content={aboutNav}
          backgroundColour="var(--background-primary)"
          backgroundImageUrl="Images/AboutMeBackground.webp">
          <About />
        </Module>

        <Module
          scroll
          content={experienceNav}
          backgroundColour="var(--background-secondary)"
          backgroundImageUrl="Images/SkillsBackground.webp">
          <WorkExperience />
        </Module>

        <Module
          scroll
          content={projectsNav}
          backgroundColour="var(--background-primary)"
          backgroundImageUrl="Images/laptop.webp">
          <Projects />
        </Module>

        <Module
          scroll
          content={skillsNav}
          backgroundColour="var(--background-secondary)"
          backgroundImageUrl="Images/Works.webp">
          <SkillsExplorer />
        </Module>

        <Module content={contactNav} backgroundColour="var(--background-primary)">
          <ContactForm />
        </Module>
      </main>

      <Footer />
    </>
  );
}
