'use client';

import Colours from '@/Design/Colours';
import Button from './Button';
import Icon from './Icon';
import { useState } from 'react';

export default function Navbar() {
  const [selectedButton, setSelectedButton] = useState<number>(0);

  const handleButtonClick = (buttonIndex: number) => {
    setSelectedButton(buttonIndex);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        padding: '8px 12px',
        position: 'fixed',
        top: '32px',
        backgroundColor: Colours.backgroundSecondary,
        borderWidth: '1px',
        borderColor: 'white',
        borderRadius: '40px'
      }}>
      <Button
        onClick={() => handleButtonClick(0)}
        style={{
          height: '40px',
          width: '40px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '40px',
          backgroundColor: selectedButton === 0 ? Colours.white : 'transparent'
        }}>
        <Icon
          variant="grid"
          style={{ color: selectedButton === 0 ? Colours.backgroundPrimary : Colours.white }}
        />
      </Button>
      <Button
        onClick={() => handleButtonClick(1)}
        style={{
          height: '40px',
          width: '40px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '40px',
          backgroundColor: selectedButton === 1 ? Colours.white : 'transparent'
        }}>
        <Icon
          variant="user"
          style={{ fill: selectedButton === 1 ? Colours.backgroundPrimary : Colours.white }}
        />
      </Button>
      <Button
        onClick={() => handleButtonClick(2)}
        style={{
          height: '40px',
          width: '40px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '40px',
          backgroundColor: selectedButton === 2 ? Colours.white : 'transparent'
        }}>
        <Icon
          variant="code"
          style={{ color: selectedButton === 2 ? Colours.backgroundPrimary : Colours.white }}
        />
      </Button>
      <Button
        onClick={() => handleButtonClick(3)}
        style={{
          height: '40px',
          width: '40px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '40px',
          backgroundColor: selectedButton === 3 ? Colours.white : 'transparent'
        }}>
        <Icon
          variant="monitor"
          style={{ color: selectedButton === 3 ? Colours.backgroundPrimary : Colours.white }}
        />
      </Button>
    </div>
  );
}
