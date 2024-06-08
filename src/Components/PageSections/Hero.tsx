import Colours from '@/design/Colours';
import Text from '../UI/Text';

export default function Hero() {
  return (
    <div style={{ padding: '64px 128px 128px 128px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '64px', alignItems: 'center' }}>
        <Text variant="BG Text-U" style={{ color: Colours.brandSecondary }}>
          Developer
        </Text>
        <div style={{ display: 'flex', gap: '128px', padding: '0px 128px' }}>
          <div style={{ display: 'flex', padding: '24px' }}>
            <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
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
                    width: '96px'
                  }}>
                  IMAGE
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Text variant="Logo-M">Jez</Text>
                  <Text variant="Code-M">Developer</Text>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
