'use client';

import About from '@/Components/PageSections/About';
import Hero from '@/Components/PageSections/Hero';
import Module from '@/Components/PageSections/Module';
import Topbar from '@/Components/PageSections/Topbar';
import WorkExperience from '@/Components/PageSections/WorkExperience';
import Card from '@/Components/UI/Cards/Card';
import WorkCard, { WorkCardProps } from '@/Components/UI/Cards/WorkCard';
import ContactForm from '@/Components/UI/ContactForm';
import Skill from '@/Components/UI/Skill';
import Colours, { IconColours } from '@/Design/Colours';
import CodeIcon from '@/Design/Icons/Code';
import GameIcon from '@/Design/Icons/Game';
import MonitorIcon from '@/Design/Icons/Monitor';
import UserIcon from '@/Design/Icons/User';
import BlenderIcon from '@/Design/SkillIcons/Blender';
import CssIcon from '@/Design/SkillIcons/Css';
import GqlIcon from '@/Design/SkillIcons/Gql';
import HtmlIcon from '@/Design/SkillIcons/Html';
import JsIcon from '@/Design/SkillIcons/Js';
import NodeIcon from '@/Design/SkillIcons/Node';
import ReactIcon from '@/Design/SkillIcons/React';
import TsIcon from '@/Design/SkillIcons/Ts';
import UnityIcon from '@/Design/SkillIcons/Unity';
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

const workProjects: WorkCardProps[] = [
  {
    imageUrl: 'Images/train-my-athlete.png',
    title: 'Sports Analytics Platform — TrainMyAthlete',
    text: 'Full-stack SaaS platform for professional sports teams (React, TypeScript, GraphQL) delivering real-time athlete performance metrics and data visualization. My standout work is an end-to-end Whoop wearable integration that pulls each athlete’s recovery and biometric data in automatically: athletes connect via OAuth, the system stays in sync over webhooks, and on first connect it backfills their full history. Because wearable feeds drop records in the real world, a reconciliation job runs every four hours to catch and fill anything missed — so the data is complete, not approximately complete. The result: coaches get automated, reliable, per-athlete recovery data feeding straight into their dashboards, with no manual entry.',
    hyperlink: 'https://trainmyathlete.com',
    tags: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Postgraphile', 'PostgreSQL', 'OAuth', 'Webhooks']
  },
  {
    imageUrl: 'Images/PV-Logo.webp',
    title: 'PauerView VR/360° Camera System',
    text: 'PauerView is a Unity/C# VR app I designed and shipped to the Meta Quest Store. It streams 360° photos and video directly from Insta360 and GoPro cameras to a Quest headset over BLE/HTTP — no PC required — and runs on Quest 2, 3 and Pro.',
    hyperlink: 'https://www.meta.com/experiences/6815518695227263/'
  },
  {
    imageUrl: 'Images/EventR-logo.webp',
    title: 'EventR Digital Itinerary System',
    text: 'Comprehensive travel planning platform with real-time updates and seamless API integrations. Enhanced cross-platform user experience and streamlined travel coordination capabilities.',
    hyperlink: 'https://eventr.softpauer.com/'
  }
];

const skillsData = [
  { icon: <ReactIcon height={48} width={48} />, name: 'React', colour: IconColours.react },
  { icon: <TsIcon height={48} width={48} />, name: 'TypeScript', colour: IconColours.ts },
  { icon: <JsIcon height={48} width={48} />, name: 'JavaScript', colour: IconColours.js },
  { icon: <UnityIcon height={48} width={48} />, name: 'Unity', colour: IconColours.unity },
  { icon: <HtmlIcon height={48} width={48} />, name: 'HTML', colour: IconColours.html },
  { icon: <CssIcon height={48} width={48} />, name: 'CSS', colour: IconColours.css },
  { icon: <NodeIcon height={48} width={48} />, name: 'Node.js', colour: IconColours.node },
  { icon: <GqlIcon height={48} width={48} />, name: 'GraphQL', colour: IconColours.gql },
  { icon: <CodeIcon height={48} width={48} />, name: 'VR/AR', colour: Colours.brandSecondary },
  { icon: <BlenderIcon height={48} width={48} />, name: 'Blender', colour: IconColours.blender }
];

const servicesData = [
  {
    icon: <CodeIcon height={32} width={32} />,
    title: 'Full-Stack Development',
    text: 'End-to-end web application development using React, TypeScript, Node.js, GraphQL APIs, and SQL databases with cloud deployment.'
  },
  {
    icon: <GameIcon height={32} width={32} />,
    title: 'VR/AR Development',
    text: 'Immersive experience creation using Unity and C#, including IoT integration, wireless communication protocols, and 3D modelling.'
  },
  {
    icon: <MonitorIcon height={32} width={32} />,
    title: 'SaaS Solutions',
    text: 'Scalable software-as-a-service platforms with real-time data processing, analytics, microservices architecture, and performance optimization.'
  },
  {
    icon: <UserIcon height={32} width={32} />,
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
              tags={project.tags}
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
