import { FontStyles } from '@/Design/FontStyles';
import styles from '@/Styles/TextField.module.css';
import { CSSProperties, useState } from 'react';
import Text from './Text';

interface Props {
  value: string;
  setValue: (value: string) => void;
  required?: boolean;
  label: string;
  placeholder?: string;
  type?: string;
  styleOverrides?: CSSProperties;
  error?: string;
}

export default function TextField(props: Props) {
  const { required, label, placeholder, type, styleOverrides, value, setValue, error } = props;
  const [isFocused, setIsFocused] = useState(false);

  const inputFontStyle = FontStyles['Paragraph-U'];

  return (
    <div className={styles.textFieldContainer} style={styleOverrides}>
      <Text variant="Paragraph-U" className={styles.label}>
        {label} {required && '*'}
      </Text>
      <div className={styles.inputContainer}>
        <input
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`${styles.input} ${isFocused ? styles.focused : ''}`}
          style={inputFontStyle}
        />
        <div className={styles.divider} />
      </div>
      {error && (
        <Text variant="Paragraph-M" className={styles.errorText}>
          {error}
        </Text>
      )}
    </div>
  );
}
