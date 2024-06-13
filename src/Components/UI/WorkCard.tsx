import Text from './Text';

interface Props {
  imageUrl: string;
  title: string;
  text: string;
}

export default function WorkCard(props: Props) {
  return (
    <div
      style={{
        display: 'flex',
        borderRadius: '16px',
        backgroundColor: 'var(--background-secondary)'
      }}>
      <img src={props.imageUrl} style={{ flex: '1', maxWidth: '462px', height: 'auto' }} />
      <div
        style={{
          flex: '2',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          padding: '24px 16px'
        }}>
        <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
          {props.title}
        </Text>
        <Text variant="Code-M">{props.text}</Text>
      </div>
    </div>
  );
}
