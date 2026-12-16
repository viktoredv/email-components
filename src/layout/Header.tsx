import { Section, Text } from '@react-email/components';
import { theme } from '../theme';

// Brand bar on every email. Swap the wordmark for a hosted logo <Img> once there is one.
export function Header() {
  const { space, color } = theme;
  return (
    <Section style={{ padding: `${space.md} ${space.lg}`, borderBottom: `1px solid ${color.border}` }}>
      <Text style={{ margin: 0, fontSize: '20px', lineHeight: 1.2, fontWeight: 600, letterSpacing: '-0.01em', color: color.brand }}>Acme</Text>
    </Section>
  );
}
