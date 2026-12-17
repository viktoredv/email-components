import { Hr, Section } from '@react-email/components';
import { theme } from '../theme';

export function Divider() {
  return (
    <Section className={theme.gutter.className} style={{ padding: `${theme.space.sm} ${theme.gutter.desktop}` }}>
      <Hr style={{ borderColor: theme.color.border, margin: 0 }} />
    </Section>
  );
}
