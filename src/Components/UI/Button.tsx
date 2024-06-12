import { CSSProperties, ReactNode } from 'react';

interface Props {
  className?: string;
  onClick: () => void;
  style?: CSSProperties;
  children?: ReactNode;
}

export default function Button(props: Props) {
  return (
    <div className={props.className} onClick={props.onClick} style={props.style}>
      {props.children}
    </div>
  );
}
