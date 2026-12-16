import { Link, Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type FooterProps = { text: string; unsubscribeUrl: string };

export function Footer({ text, unsubscribeUrl }: FooterProps) {
  const { space, color, type } = theme;
  return (
    <Section style={{ padding: `${space.lg} ${space.lg}` }}>
      <Text style={{ ...type.small, color: color.muted, margin: 0 }}>{text}</Text>
      <Link href={unsubscribeUrl} style={{ ...type.small, color: color.muted }}>Unsubscribe</Link>
    </Section>
  );
}
