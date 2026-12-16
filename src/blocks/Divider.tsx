import { Hr, Section } from '@react-email/components';
import { theme } from '../theme';

export function Divider() {
  return (
    <Section style={{ padding: `${theme.space.sm} ${theme.space.lg}` }}>
      <Hr style={{ borderColor: theme.color.border, margin: 0 }} />
    </Section>
  );
}
