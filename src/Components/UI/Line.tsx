import Colours from '../../design/Colours';

interface Props {
  colour: string;
}

export default function Line(Props: Props) {
  return <div style={{ height: '1px', background: Props.colour }} />;
}
