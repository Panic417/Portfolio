import { CSSProperties, ReactNode } from 'react';

interface Props {
  onClick: () => void;
  style?: CSSProperties;
  children?: ReactNode;
}

export default function Button(Props: Props) {
  return (
    <div onClick={Props.onClick} style={Props.style}>
      {Props.children}
    </div>
  );
}
