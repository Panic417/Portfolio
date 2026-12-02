import { PipelineStep } from '@/content';
import styles from '@/Styles/PipelineFlow.module.css';
import Text from './Text';

interface Props {
  heading: string;
  intro: string;
  steps: PipelineStep[];
  numbered?: boolean;
}

export default function PipelineFlow({ heading, intro, steps, numbered = false }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Text as="h4" variant="Menu-M" style={{ color: 'var(--brand-primary)' }}>
          {heading}
        </Text>
        <Text as="p" variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
          {intro}
        </Text>
      </div>

      <ol className={styles.flow}>
        {steps.map((step, index) => (
          <li key={step.label} className={styles.step}>
            <div className={styles.node}>
              {numbered && <span className={styles.index}>{index + 1}</span>}
              <Text variant="Code-M" style={{ color: 'var(--white)' }}>
                {step.label}
              </Text>
            </div>
            <div className={styles.detail}>
              <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
                {step.detail}
              </Text>
            </div>
            {index < steps.length - 1 && (
              <span className={styles.connector} aria-hidden="true">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
