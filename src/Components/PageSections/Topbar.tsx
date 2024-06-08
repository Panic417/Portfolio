import Colours from '@/design/Colours';
import Text from '@/Components/UI/Text';

export default function Topbar() {
  return (
    <div style={{ padding: '64px 0px', display: 'flex', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Text variant="Logo-M" style={{ color: Colours.brandPrimary }}>
          {'</C>'}
        </Text>
        <Text variant="Logo-M" style={{ color: Colours.white }}>
          Jez Young
        </Text>
      </div>
      {/* <div style={{ display: 'flex', gap: '64px' }}>
        <div style={{ display: 'flex', gap: '64px' }}>
          <div style={{ display: 'flex', gap: '32px' }}>
            <button style={{ cursor: 'pointer' }}>
              <Text variant="Media-M">About me</Text>
            </button>
            <button style={{ cursor: 'pointer' }}>
              <Text variant="Media-M">Skills</Text>
            </button>
            <button>
              <Text variant="Media-M">Projects</Text>
            </button>
          </div>
        </div>
      </div> */}
    </div>
  );
}
