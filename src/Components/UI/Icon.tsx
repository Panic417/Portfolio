import React, { CSSProperties } from 'react';

export interface IconProps {
  height?: number;
  width?: number;
  fill?: string;
  className?: string;
  style?: CSSProperties;
}

interface Props {
  children: React.ReactNode;
  style?: CSSProperties;
}

export default function Icon({ children, style }: Props) {
  return <div style={style}>{children}</div>;
}
