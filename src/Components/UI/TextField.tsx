import { FontStyles } from '@/Design/FontStyles';
import styles from '@/Styles/TextField.module.css';
import { CSSProperties, useId } from 'react';
import Text from './Text';

interface Props {
  value: string;
  setValue: (value: string) => void;
  required?: boolean;
  label: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  styleOverrides?: CSSProperties;
  error?: string;
}

export default function TextField(props: Props) {
  const {
    required,
    label,
    placeholder,
    type = 'text',
    autoComplete,
    multiline = false,
    styleOverrides,
    value,
    setValue,
    error
  } = props;
  const id = useId();
  const errorId = `${id}-error`;

  const inputProps = {
    id,
    required,
    placeholder,
    value,
    autoComplete,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    className: styles.input,
    style: { ...FontStyles['Paragraph-U'], color: 'var(--white)' }
  };

  return (
    <div className={styles.textFieldContainer} style={styleOverrides}>
      <label htmlFor={id}>
        <Text variant="Paragraph-U" className={styles.label}>
          {label} {required && <span aria-hidden="true">*</span>}
        </Text>
      </label>
      <div className={styles.inputContainer}>
        {multiline ? (
          <textarea {...inputProps} rows={5} onChange={(e) => setValue(e.target.value)} />
        ) : (
          <input {...inputProps} type={type} onChange={(e) => setValue(e.target.value)} />
        )}
        <div className={styles.divider} />
      </div>
      {error && (
        <Text variant="Paragraph-M" className={styles.errorText}>
          <span id={errorId} role="alert">
            {error}
          </span>
        </Text>
      )}
    </div>
  );
}
