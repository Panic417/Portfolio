'use client';

import Hero from '@/Components/PageSections/Hero';
import Module from '@/Components/PageSections/Module';
import Topbar from '@/Components/PageSections/Topbar';
import About from '@/Components/PageSections/About';
import WorkExperience from '@/Components/PageSections/WorkExperience';
import Card from '@/Components/UI/Cards/Card';
import WorkCard from '@/Components/UI/Cards/WorkCard';
import Skill from '@/Components/UI/Skill';
import ContactForm from '@/Components/UI/ContactForm';
import styles from '@/Styles/Home.module.css';
import Colours from '@/Design/Colours';

const modules = [
  {
    contentTitle: 'About',
    contentText:
      'Learn more about my background, experience, and what drives my passion for technology'
  },
  {
    contentTitle: 'Experience',
    contentText:
      "Explore my professional journey and the impact I've made across different organizations"
  },
  {
    contentTitle: 'Skills',
    contentText: 'Discover my technical expertise and the technologies I specialize in'
  },
  {
    contentTitle: 'Work',
    contentText: "View my portfolio of projects and the innovative solutions I've built"
  },
  {
    contentTitle: 'Contact',
    contentText: 'Get in touch to discuss opportunities, collaborations, or just to connect'
  }
];

const workProjects = [
  {
    imageUrl: 'Images/train-my-athlete.png',
    title: 'Sports Analytics Platform',
    text: 'Full-stack SaaS platform for professional sports teams using React, TypeScript, and GraphQL. Real-time athlete performance metrics with advanced data visualization.',
    hyperlink: 'https://trainmyathlete.com'
  },
  {
    imageUrl: 'Images/PV-Logo.webp',
    title: 'PauerView VR/360° Camera System',
    text: 'Pioneering Unity VR application with wireless media transfer via BLE/HTTP protocols. Industry-first solution for real-time 360° camera connectivity, surpassing competitor standards.',
    hyperlink: 'https://www.meta.com/experiences/6815518695227263/'
  },
  {
    imageUrl: 'Images/EventR-Logo.webp',
    title: 'EventR Digital Itinerary System',
    text: 'Comprehensive travel planning platform with real-time updates and seamless API integrations. Enhanced user experience and streamlined travel coordination capabilities.',
    hyperlink: 'https://eventr.softpauer.com/'
  },
  {
    imageUrl: 'Images/legacy-modernization.png',
    title: 'Legacy System Modernization',
    text: 'Architected resolution detection and scaling mechanisms to modernize enterprise software for 4K+ display support, serving users with improved performance.'
  }
];

const skillsData = [
  { icon: 'react' as const, name: 'React', colour: Colours.blue },
  { icon: 'ts' as const, name: 'TypeScript', colour: Colours.darkBlue },
  { icon: 'js' as const, name: 'JavaScript', colour: Colours.yellow },
  { icon: 'unity' as const, name: 'Unity', colour: Colours.grey },
  { icon: 'html' as const, name: 'HTML5', colour: Colours.orange },
  { icon: 'css' as const, name: 'CSS3', colour: Colours.darkBlue },
  { icon: 'js' as const, name: 'Node.js', colour: Colours.green },
  { icon: 'gql' as const, name: 'GraphQL', colour: Colours.neonPink },
  { icon: 'code' as const, name: 'VR/AR', colour: Colours.brandSecondary }
];

const servicesData = [
  {
    icon: 'code' as const,
    title: 'Full-Stack Development',
    text: 'End-to-end web application development using modern technologies like React, TypeScript, and Node.js with GraphQL APIs.'
  },
  {
    icon: 'game' as const,
    title: 'VR/AR Development',
    text: 'Immersive experience creation using Unity and C#, including IoT integration and wireless communication protocols.'
  },
  {
    icon: 'monitor' as const,
    title: 'SaaS Solutions',
    text: 'Scalable software-as-a-service platforms with real-time data processing, analytics, and performance optimization.'
  },
  {
    icon: 'user' as const,
    title: 'System Modernization',
    text: 'Legacy system upgrades and performance improvements, including database optimization and architecture enhancements.'
  }
];

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <Topbar modules={modules} />
      </div>

      <Hero />

      {/* About Section */}
      <Module
        id="About"
        scroll={true}
        content={modules[0]}
        backgroundColour="var(--background-primary)"
        backgroundImageUrl="Images/AboutMeBackground.png">
        <About />
      </Module>

      {/* Experience Section */}
      <Module
        id="Experience"
        scroll={true}
        content={modules[1]}
        backgroundColour="var(--background-secondary)"
        backgroundImageUrl="Images/SkillsBackground.png">
        <WorkExperience />
      </Module>

      {/* Skills Section */}
      <Module
        id="Skills"
        scroll={true}
        content={modules[2]}
        backgroundColour="var(--background-primary)"
        backgroundImageUrl="Images/Works.png">
        <div className={styles.skillsModuleContent}>
          <div className={styles.cardContainer}>
            {servicesData.map((service, index) => (
              <Card key={index} icon={service.icon} title={service.title} text={service.text} />
            ))}
          </div>
          <div className={styles.technologyContainer}>
            {skillsData.map((skill, index) => (
              <Skill key={index} icon={skill.icon} name={skill.name} colour={skill.colour} />
            ))}
          </div>
        </div>
      </Module>

      {/* Work/Projects Section */}
      <Module
        id="Work"
        scroll={true}
        content={modules[3]}
        backgroundColour="var(--background-secondary)"
        backgroundImageUrl="Images/laptop.png">
        <div className={styles.workCardContainer}>
          {workProjects.map((project, index) => (
            <WorkCard
              key={index}
              imageUrl={project.imageUrl}
              title={project.title}
              text={project.text}
              hyperlink={project.hyperlink}
            />
          ))}
        </div>
      </Module>

      {/* Contact Section */}
      <Module id="Contact" content={modules[4]} backgroundColour="var(--background-primary)">
        <ContactForm />
      </Module>
    </main>
  );
}
