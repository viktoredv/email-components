import { Link, Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type FooterProps = { text: string; unsubscribeUrl: string };

export function Footer({ text, unsubscribeUrl }: FooterProps) {
  return (
    <Section style={{ padding: '24px 32px' }}>
      <Text style={{ fontSize: 12, color: theme.muted, margin: 0 }}>{text}</Text>
      <Link href={unsubscribeUrl} style={{ fontSize: 12, color: theme.muted }}>Unsubscribe</Link>
    </Section>
  );
}
