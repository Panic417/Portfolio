import Colours from '../../Design/Colours';

interface Props {
  colour: string;
}

export default function Line(props: Props) {
  return <div style={{ height: '1px', background: props.colour }} />;
}
