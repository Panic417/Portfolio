import Text from '@/Components/UI/Text';
import styles from '@/Styles/Topbar.module.css';
import { Content } from './Module';

interface Props {
  modules: Content[];
}

export default function Topbar(props: Props) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    console.log('ID: ' + id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.logoContainer}>
        <Text variant="Logo-M" style={{ color: 'var(--brand-primary)' }}>
          {'</C>'}
        </Text>
        <Text variant="Logo-M">Jez Young</Text>
      </div>
      <div className={styles.navLinks}>
        <button onClick={() => scrollToSection(props.modules[0].contentTitle)}>
          <Text variant={'Menu-M'}>{props.modules[0].contentTitle}</Text>
        </button>
        <button onClick={() => scrollToSection(props.modules[1].contentTitle)}>
          <Text variant={'Menu-M'}>{props.modules[1].contentTitle}</Text>
        </button>
        <button onClick={() => scrollToSection(props.modules[2].contentTitle)}>
          <Text variant={'Menu-M'}>{props.modules[2].contentTitle}</Text>
        </button>
      </div>
    </div>
  );
}
