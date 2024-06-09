import { FontStyles, FontStyleVariant } from '@/Design/FontStyles'; // Adjust the path if necessary
import { CSSProperties, ReactNode } from 'react';

interface Props {
  variant: FontStyleVariant;
  children: ReactNode;
  style?: CSSProperties;
}

export default function Text(props: Props) {
  const fontStyle: CSSProperties = FontStyles[props.variant] || FontStyles.body;

  return <span style={{ ...fontStyle, ...props.style }}>{props.children}</span>;
}
