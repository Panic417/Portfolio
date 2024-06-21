'use client';

import Hero from '@/Components/PageSections/Hero';
import Module, { Content } from '@/Components/PageSections/Module';
import Topbar from '@/Components/PageSections/Topbar';
import Card from '@/Components/UI/Card';
import Line from '@/Components/UI/Line';
import Skill from '@/Components/UI/Skill';
import Text from '@/Components/UI/Text';
import WorkCard, { WorkCardProps } from '@/Components/UI/WorkCard';
import styles from '@/Styles/Home.module.css';

export default function Home() {
  const moduleContent: Content[] = [
    {
      contentTitle: 'About me',
      contentText: ''
    },
    {
      contentTitle: 'Skills',
      contentText: 'I am striving to never stop learning and <s>imprving</s> improving'
    },
    {
      contentTitle: 'Works',
      contentText: 'I had the pleasure of working on these awesome projects'
    }
  ];

  const previousWorks: WorkCardProps[] = [
    {
      imageUrl: 'Images/Eventr_logo.webp',
      title: 'EventR',
      text: 'Covering every aspect of event and travel planning, from itinerary creation to team coordination, ensuring seamless experiences for large teams.',
      hyperlink: 'https://eventr.softpauer.com/'
    },
    {
      imageUrl: 'Images/PV-Logo.webp',
      title: 'PauerView',
      text: 'Pauer View, lets you view your 2D and 360° photos taken on a 360 Camera without having to use a desktop computer to transfer your pictures to your Meta Quest VR headset',
      hyperlink: 'https://www.meta.com/experiences/6815518695227263/'
    },
    {
      imageUrl: 'Images/LegacyLines.png',
      title: 'Legacy Lines',
      text: 'A cozy and welcoming tattoo studio located in Brackley, established to support tattoo artists in pursuing their passion. Our studio provides a creative and professional environment where artists can thrive and clients can receive exceptional, personalized tattoos',
      hyperlink: 'https://www.instagram.com/legacylinestattoostudio/'
    }
  ];

  const aboutMeBgImage = 'Images/AboutMeBackground.png';
  const skillsImage = 'Images/SkillsBackground.png';
  const laptopImage = 'Images/laptop.png';
  const worksImage = 'Images/Works.png';

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <Topbar modules={moduleContent} />
        <Line colour={'var(--background-grey)'} />
      </div>
      <Hero />
      <Module
        id={moduleContent[0].contentTitle}
        scroll={true}
        backgroundColour={'var(--background-secondary)'}
        backgroundImageUrl={aboutMeBgImage}>
        <div className={styles.aboutMeModuleContent}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
            <div className={styles.aboutMeTitle}>
              <Text variant="H1-U">{moduleContent[0].contentTitle}</Text>
            </div>
            <div className={styles.aboutMeText}>
              <Text variant="Code-M">{'<p>'}</Text>
              <Text variant="Code-M" style={{ color: 'var(--brand-primary)' }}>
                Hello!
              </Text>
              <Text
                variant="Code-M"
                highlightColour={'var(--brand-secondary)'}
                highlights={['HTML', 'CSS', 'JS', 'REACT', 'writing blogs', 'photography']}>
                My name is Sinan and I specialize in web developement that utilizes HTML, CSS, JS,
                and REACT etc. I am a highly motivated individual and eternal optimist dedicated to
                writing clear, concise, robust code that works. Striving to never stop learning and
                improving. When I'm not coding, I am writing bolgs, reading, or picking up some new
                hands-on art project like photography. I like to have my perspective and belief
                systems challenged so that I see the world through new eyes.
              </Text>
              <Text variant="Code-M">{'</p>'}</Text>
            </div>
          </div>
          <img src={laptopImage} alt="Laptop" className={styles.image} />
        </div>
      </Module>
      <Module
        id={moduleContent[1].contentTitle}
        scroll={true}
        backgroundImageUrl={skillsImage}
        content={moduleContent[1]}>
        <div className={styles.skillsModuleContent}>
          <div className={styles.cardContainer}>
            <Card icon="monitor" title="Web Development" text="HTML·CSS·JS·REACT" />
            <Card icon="phone" title="App Development" text="iOS·Android" />
          </div>
          <div className={styles.technologyContainer}>
            <Skill name="HTML" icon="html" colour="var(--orange)" />
            <Skill name="CSS" icon="css" colour="var(--dark-blue)" />
            <Skill name="JS" icon="js" colour="var(--yellow)" />
            <Skill name="React" icon="react" colour="var(--blue)" />
          </div>
        </div>
      </Module>
      <Module
        id={moduleContent[2].contentTitle}
        scroll={true}
        backgroundColour="var(--background-primary)"
        backgroundImageUrl={worksImage}
        content={moduleContent[2]}>
        <div className={styles.workCardContainer}>
          {previousWorks.map((work, index) => (
            <WorkCard
              key={index}
              imageUrl={work.imageUrl}
              title={work.title}
              text={work.text}
              hyperlink={work.hyperlink}
            />
          ))}
        </div>
      </Module>
    </main>
  );
}
