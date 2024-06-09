import Colours from '@/Design/Colours';
import { CSSProperties, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  colour?: string;
}

export default function Tag(Props: Props) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: Props.colour ?? Colours.brandPrimary,
        color: Colours.backgroundPrimary,
        borderRadius: '8px',
        padding: '0px 8px',
        boxSizing: 'border-box'
      }}>
      {Props.children}
    </div>
  );
}
