import { Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type AddressProps = { title?: string; address: string };

export function Address({ title, address }: AddressProps) {
  const { space, color, type } = theme;
  return (
    <Section style={{ padding: `${space.sm} ${space.lg}` }}>
      {title && <Text style={{ ...type.small, textTransform: 'uppercase', letterSpacing: '0.32px', color: color.muted, margin: `0 0 ${space.sm}` }}>{title}</Text>}
      <Text style={{ ...type.body, color: color.text, margin: 0 }}>
        {address.split('\n').map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}
      </Text>
    </Section>
  );
}
