import React, { CSSProperties, ReactElement, cloneElement } from 'react';
import Icons, { IconVariant } from '@/Design/Icons';

interface Props {
  variant: IconVariant;
  style?: CSSProperties;
  className?: string;
}

export default function Icon(props: Props) {
  const { variant, style } = props;
  const icon = Icons[variant];

  const fill = style?.fill ? (style.fill as string) : 'currentColor';

  const setFill = (icon: ReactElement) => {
    return cloneElement(icon, {
      ...icon.props,
      children: React.Children.map(icon.props.children, (child: ReactElement) =>
        cloneElement(child, { ...child.props, fill })
      )
    });
  };

  return (
    <span className={props.className} style={style}>
      {setFill(icon)}
    </span>
  );
}
