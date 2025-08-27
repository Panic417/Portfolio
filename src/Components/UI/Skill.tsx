import React from 'react';
import Text from './Text';

interface Props {
  icon: React.ReactElement;
  iconStyle?: React.CSSProperties;
  name: string;
  colour: string;
}

export default function Skill({ icon, iconStyle, name, colour }: Props) {
  // Clone the icon and pass the fill prop to it
  const iconWithProps = React.cloneElement(icon, {
    fill: 'var(--white)',
    style: iconStyle
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
      <div
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '80px',
          backgroundColor: colour,
          padding: '40px',
          height: '128px',
          width: '128px',
          display: 'flex'
        }}>
        {iconWithProps}
      </div>
      <Text variant="H2-M" style={{ color: colour }}>
        {name}
      </Text>
    </div>
  );
}
