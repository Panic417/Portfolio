'use client';

import Text from '@/Components/UI/Text';
import { NavSection } from '@/content';
import styles from '@/Styles/Topbar.module.css';

interface Props {
  sections: NavSection[];
}

export default function Topbar({ sections }: Props) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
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
        {sections.map((section) => (
          <button key={section.contentTitle} onClick={() => scrollToSection(section.contentTitle)}>
            <Text variant={'Menu-M'}>{section.contentTitle}</Text>
          </button>
        ))}
      </div>
    </div>
  );
}
