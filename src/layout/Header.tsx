import { Section, Text } from '@react-email/components';
import { brand, theme } from '../theme';

// Brand bar on every email. Swap the wordmark for a hosted logo <Img> once there is one.
export function Header() {
  const { space, color, type, line } = theme;
  return (
    <Section data-part="header" className={theme.gutter.className} style={{ padding: `${space.md} ${theme.gutter.desktop}`, borderBottom: line }}>
      <Text style={{ ...type.wordmark, margin: 0, color: color.brand }}>{brand.name}</Text>
    </Section>
  );
}
