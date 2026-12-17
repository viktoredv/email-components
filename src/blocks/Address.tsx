import { Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type AddressProps = { title?: string; address: string };

export function Address({ title, address }: AddressProps) {
  const { space, color, type, gutter } = theme;
  return (
    <Section className={gutter.className} style={{ padding: `${space.sm} ${gutter.desktop}` }}>
      {title && <Text style={{ ...type.eyebrow, color: color.muted, margin: `0 0 ${space.sm}` }}>{title}</Text>}
      <Text style={{ ...type.body, color: color.text, margin: 0 }}>
        {address.split('\n').map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}
      </Text>
    </Section>
  );
}
