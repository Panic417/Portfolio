import Icons, { IconVariant } from '@/Design/Icons';
import { CSSProperties } from 'react';

interface Props {
  variant: IconVariant;
  style?: CSSProperties;
}

export default function Icon(props: Props) {
  const icon = Icons[props.variant];

  return <span style={props.style}>{icon}</span>;
}
