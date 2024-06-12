import Line from '@/Components/UI/Line';
import Text from '@/Components/UI/Text';
import Topbar from '@/Components/PageSections/Topbar';
import Hero from '@/Components/PageSections/Hero';
import styles from '@/Styles/Home.module.css';
import Module, { Content } from '@/Components/PageSections/Module';

export default function Home() {
  const skillsModuleContent: Content = {
    contentTitle: 'Skills',
    contentText: 'I am striving to never stop learning and <s>imprving</s> improving'
  };
  const aboutMeBgImage = 'Images/AboutMeBackground.png';
  const skillsImage = 'Images/SkillsBackground.png';

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <Topbar />
        <Line colour={'var(--background-grey)'} />
      </div>
      <Hero />
      <Module
        scroll={true}
        backgroundColour={'var(--background-secondary)'}
        backgroundImageUrl={aboutMeBgImage}
        content={skillsModuleContent}>
        <div
          style={{
            display: 'flex',
            gap: '128px',
            paddingLeft: '128px',
            paddingRight: '64px',
            alignItems: 'center,',
            justifyContent: 'center'
          }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
            <div
              style={{
                padding: '16px 40px',
                border: '4px solid',
                borderRadius: '40px 0px',
                borderColor: 'var(--brand-primary)',
                backgroundColor: 'var(--background-primary)'
              }}>
              <Text variant="H1-U">About Me</Text>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                padding: '24px 40px',
                borderRadius: '40px',
                backgroundColor: 'var(--background-primary)'
              }}>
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
        </div>
      </Module>
      <Module scroll={true} backgroundImageUrl={skillsImage}></Module>
    </main>
  );
}
