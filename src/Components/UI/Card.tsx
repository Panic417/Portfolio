import { IconVariant } from '@/Design/Icons';
import Icon from './Icon';
import Text from './Text';

interface Props {
  icon: IconVariant;
  title: string;
  text: string;
}

export default function Card(props: Props) {
  return (
    <div
      style={{
        backgroundColor: 'var(--blue)',
        borderRadius: '8px',
        paddingLeft: '8px',
        height: '132px'
      }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          padding: '16px 24px',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'var(--brand-primary)',
          borderRadius: '8px',
          height: '100%'
        }}>
        <Icon variant={props.icon} style={{ fill: 'var(--background-primary)' }} />
        <Text variant="Menu-M" style={{ color: 'var(--background-primary)' }}>
          {props.title}
        </Text>
        <Text variant="Paragraph-M" style={{ color: 'var(--background-primary)' }}>
          {props.text}
        </Text>
      </div>
    </div>
  );
}
