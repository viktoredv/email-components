import { Column, Row, Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type SummaryProps = { title?: string; rows: string };

// Key-value facts like order number, date and total, one "Label: value" per line.
export function Summary({ title, rows }: SummaryProps) {
  const { space, color, type, weight, line, gutter } = theme;
  const lines = rows.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const i = l.indexOf(':');
    return i < 0 ? ['', l] : [l.slice(0, i).trim(), l.slice(i + 1).trim()];
  });
  return (
    <Section className={gutter.className} style={{ padding: `${space.sm} ${gutter.desktop}` }}>
      <Section style={{ background: color.page, padding: `${space.sm} ${space.md}` }}>
        {title && <Text style={{ ...type.body, fontWeight: weight.semibold, color: color.text, margin: `${space.sm} 0` }}>{title}</Text>}
        {lines.map(([label, value], i) => (
          <Row key={i} style={{ borderTop: i ? line : undefined }}>
            <Column style={{ padding: `${space.sm} 0` }}><Text style={{ ...type.body, color: color.muted, margin: 0 }}>{label}</Text></Column>
            <Column align="right" style={{ padding: `${space.sm} 0` }}><Text style={{ ...type.body, color: color.text, fontWeight: weight.semibold, margin: 0 }}>{value}</Text></Column>
          </Row>
        ))}
      </Section>
    </Section>
  );
}
