'use client';

import Icon from '@/Components/UI/Icon';
import Text from '@/Components/UI/Text';
import Colours from '@/Design/Colours';
import Tag from '@/Components/UI/Tag';
import Button from './Button';

const downloadCV = () => {
  const link = document.createElement('a');
  link.href = '/Files/JezYoung_CV.pdf';
  link.download = 'JezYoung_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const profileImage = '/Images/profile.jpg';

const Tags: string[] = ['HTML', 'CSS', 'TYPESCRIPT', 'TEST'];

export default function ProfileCard() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
        alignItems: 'center',
        borderWidth: '4px',
        borderColor: Colours.white,
        borderRadius: '160px 0px',
        padding: '24px',
        minWidth: '320px'
      }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          alignItems: 'center'
        }}>
        <div
          style={{
            borderWidth: '1px',
            borderColor: Colours.brandPrimary,
            borderRadius: '64px',
            height: '96px',
            width: '96px',
            overflow: 'hidden'
          }}>
          <img
            src={profileImage}
            alt="Profile Image"
            style={{ height: '100%', width: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Text variant="Logo-M">Jez</Text>
          <Text variant="Code-M">Developer</Text>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <Icon variant="email" />
          <Text variant="Code-M">jezryoung669@gmail.com</Text>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <Icon variant="location" />
          <Text variant="Code-M">United Kingdom</Text>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <Icon variant="briefcase" />
          <Text variant="Code-M">Full-time</Text>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          {Tags.map((tag, index) => (
            <Tag key={index}>{tag}</Tag>
          ))}
        </div>
        <Button
          onClick={downloadCV}
          style={{
            cursor: 'pointer',
            display: 'flex',
            gap: '16px',
            padding: '16px 32px',
            backgroundColor: Colours.white,
            borderRadius: '32px',
            alignItems: 'center',
            width: 'fit-content'
          }}>
          <Text variant="Button-U" style={{ color: Colours.backgroundPrimary }}>
            Download CV
          </Text>
          <Icon variant="download" />
        </Button>
      </div>
    </div>
  );
}
