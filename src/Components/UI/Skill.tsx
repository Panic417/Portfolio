import { IconVariant } from '@/Design/Icons';
import Icon from './Icon';
import Text from './Text';

interface Props {
  icon: IconVariant;
  name: string;
  colour: string;
}

export default function Skill(props: Props) {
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
          backgroundColor: props.colour,
          padding: '40px'
        }}>
        <Icon variant={props.icon} />
      </div>
      <Text variant="H2-M" style={{ color: props.colour }}>
        {props.name}
      </Text>
    </div>
  );
}
