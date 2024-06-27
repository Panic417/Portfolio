'use client';

import Hero from '@/Components/PageSections/Hero';
import Module, { Content } from '@/Components/PageSections/Module';
import Topbar from '@/Components/PageSections/Topbar';
import Card from '@/Components/UI/Cards/Card';
import WorkCard, { WorkCardProps } from '@/Components/UI/Cards/WorkCard';
import ContactForm from '@/Components/UI/ContactForm';
import Line from '@/Components/UI/Line';
import Skill from '@/Components/UI/Skill';
import Text from '@/Components/UI/Text';
import styles from '@/Styles/Home.module.css';
import Image from 'next/image';

export default function Home() {
  const moduleContent: Content[] = [
    {
      contentTitle: 'About me',
      contentText: ''
    },
    {
      contentTitle: 'Skills',
      contentText: 'Striving to never stop learning and improving'
    },
    {
      contentTitle: 'Works',
      contentText: 'I had the pleasure of working on these great projects'
    },
    {
      contentTitle: 'Contact me',
      contentText: ''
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
                highlights={[
                  'HTML',
                  'CSS',
                  'TS',
                  'REACT',
                  'UNITY',
                  'tattoo studio',
                  '3D modelling'
                ]}>
                My name is Jez and I specialize in software developement that utilizes REACT, HTML,
                CSS, TS, UNITY etc. I am a highly dedicated individual with a knack for tackling
                complex problems and a constant desire for growth, striving to never stop learning
                and improving. When I'm not coding, I'm running my tattoo studio, creating content
                for social media, or picking up some new skills like 3D modelling and printing. I
                like to work on interesting projects that allow me to learn and grow.
              </Text>
              <Text variant="Code-M">{'</p>'}</Text>
            </div>
          </div>
          <Image src={laptopImage} alt="Laptop" className={styles.image} />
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
            <Card icon="game" title="Game Development" text="Unity·C#·VR" />
          </div>
          <div className={styles.technologyContainer}>
            <Skill name="HTML" icon="html" colour="var(--orange)" />
            <Skill name="CSS" icon="css" colour="var(--dark-blue)" />
            <Skill name="JS" icon="js" colour="var(--yellow)" />
            <Skill name="React" icon="react" colour="var(--blue)" />
            <Skill name="Unity" icon="unity" colour="var(--grey)" />
            <Skill name="Blender" icon="blender" colour="var(--orange)" />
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
      <Module
        id={moduleContent[3].contentTitle}
        scroll={true}
        content={moduleContent[3]}
        backgroundColour="var(--background-primary)">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '64px',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
          <div
            style={{
              padding: '16px 40px',
              border: '2px solid var(--brand-primary)',
              borderRadius: '32px 0px',
              width: 'fit-content'
            }}>
            <Text variant="Logo-M">Send Me A Message</Text>
          </div>
          <ContactForm />
        </div>
      </Module>
    </main>
  );
}
