import Text from '@/Components/UI/Text';
import styles from '@/Styles/Topbar.module.css';
import { Content } from './Module';

interface Props {
  modules: Content[];
}

export default function Topbar(props: Props) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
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
        {props.modules.map((module, index) => (
          <button key={index} onClick={() => scrollToSection(module.contentTitle)}>
            <Text variant={'Menu-M'}>{module.contentTitle}</Text>
          </button>
        ))}
      </div>
    </div>
  );
}
