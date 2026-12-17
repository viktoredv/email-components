import { Section, Text } from '@react-email/components';
import { theme } from '../theme';
import { RichText } from '../richtext';

export type ParagraphProps = { body: string };

export function Paragraph({ body }: ParagraphProps) {
  const { space, color, type, gutter } = theme;
  return (
    <Section className={gutter.className} style={{ padding: `${space.sm} ${gutter.desktop}` }}>
      {body.split(/\n{2,}/).map((p, i) => (
        <Text key={i} style={{ ...type.body, color: color.text, margin: `0 0 ${space.md}` }}><RichText value={p} /></Text>
      ))}
    </Section>
  );
}
