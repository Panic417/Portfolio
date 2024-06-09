import Colours from '@/Design/Colours';
import Line from '@/Components/UI/Line';
import Text from '@/Components/UI/Text';
import Topbar from '@/Components/PageSections/Topbar';
import Hero from '@/Components/PageSections/Hero';
import styles from '@/Styles/Home.module.css';
import Navbar from '@/Components/UI/Navbar';

export default function Home() {
  return (
    <main className={styles.main} style={{ backgroundColor: Colours.backgroundPrimary }}>
      <Navbar />
      <div className={styles.container}>
        <Topbar />
        <Line colour={Colours.grey} />
      </div>
      <Hero />
    </main>
  );
}
