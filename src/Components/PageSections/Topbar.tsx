import Colours from '@/Design/Colours';
import Text from '@/Components/UI/Text';
import styles from '@/Styles/Topbar.module.css';

export default function Topbar() {
  return (
    <div className={styles.container}>
      <div className={styles.logoContainer}>
        <Text variant="Logo-M" style={{ color: Colours.brandPrimary }}>
          {'</C>'}
        </Text>
        <Text variant="Logo-M" style={{ color: Colours.white }}>
          Jez Young
        </Text>
      </div>
      {/* Uncomment and adjust if you plan to use the buttons */}
      {/* <div className={styles.buttonContainer}>
        <div className={styles.buttons}>
          <button className={styles.button}>
            <Text variant="Media-M">About me</Text>
          </button>
          <button className={styles.button}>
            <Text variant="Media-M">Skills</Text>
          </button>
          <button className={styles.button}>
            <Text variant="Media-M">Projects</Text>
          </button>
        </div>
      </div> */}
    </div>
  );
}
