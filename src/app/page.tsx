'use client';

import About from '@/Components/PageSections/About';
import Hero from '@/Components/PageSections/Hero';
import Module from '@/Components/PageSections/Module';
import Topbar from '@/Components/PageSections/Topbar';
import WorkExperience from '@/Components/PageSections/WorkExperience';
import Card from '@/Components/UI/Cards/Card';
import WorkCard from '@/Components/UI/Cards/WorkCard';
import ContactForm from '@/Components/UI/ContactForm';
import Skill from '@/Components/UI/Skill';
import Colours from '@/Design/Colours';
import styles from '@/Styles/Home.module.css';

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
    imageUrl: '/images/pauerview-vr.png',
    title: 'PauerView VR/360° Camera System',
    text: 'Pioneering Unity VR application with wireless media transfer via BLE/HTTP protocols. Industry-first solution for real-time 360° camera connectivity, surpassing competitor standards.',
    hyperlink: 'https://github.com/yourusername/pauerview'
  },
  {
    imageUrl: '/images/train-my-athlete.png',
    title: 'Sports Analytics Platform',
    text: 'Full-stack SaaS platform for professional sports teams using React, TypeScript, and GraphQL. Real-time athlete performance metrics with advanced data visualization.',
    hyperlink: 'https://trainmyathlete.com'
  },
  {
    imageUrl: '/images/legacy-modernization.png',
    title: 'Legacy System Modernization',
    text: 'Architected resolution detection and scaling mechanisms to modernize enterprise software for 4K+ display support, serving thousands of users with improved performance.',
    hyperlink: '#'
  },
  {
    imageUrl: '/images/eventr-platform.png',
    title: 'EventR Digital Itinerary System',
    text: 'Comprehensive travel planning platform with real-time updates and seamless API integrations. Enhanced user experience and streamlined travel coordination capabilities.',
    hyperlink: '#'
  }
];

const skillsData = [
  { icon: 'react' as const, name: 'React', colour: Colours.blue },
  { icon: 'js' as const, name: 'TypeScript', colour: Colours.darkBlue },
  { icon: 'unity' as const, name: 'Unity', colour: Colours.grey },
  { icon: 'html' as const, name: 'HTML5', colour: Colours.orange },
  { icon: 'css' as const, name: 'CSS3', colour: Colours.darkBlue },
  { icon: 'js' as const, name: 'Node.js', colour: Colours.yellow },
  { icon: 'monitor' as const, name: 'GraphQL', colour: Colours.brandPrimary },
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
      <Module id="About" content={modules[0]} backgroundColour="var(--background-primary)">
        <About />
      </Module>

      {/* Experience Section */}
      <Module id="Experience" content={modules[1]} backgroundColour="var(--background-secondary)">
        <WorkExperience />
      </Module>

      {/* Skills Section */}
      <Module id="Skills" content={modules[2]} backgroundColour="var(--background-primary)">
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
      <Module id="Work" content={modules[3]} backgroundColour="var(--background-secondary)">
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
