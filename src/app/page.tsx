import Colours from '@/design/Colours';
import Line from '@/Components/UI/Line';
import Text from '@/Components/UI/Text';
import Topbar from '@/Components/PageSections/Topbar';
import Hero from '@/Components/PageSections/Hero';

export default function Home() {
  return (
    <main
      style={{
        backgroundColor: Colours.backgroundPrimary,
        height: '100%',
        width: '100%'
      }}>
      <>
        <div style={{ padding: '0px 128px' }}>
          <Topbar />
          <Line colour={Colours.grey} />
        </div>
        <Hero />
      </>
    </main>
  );
}
