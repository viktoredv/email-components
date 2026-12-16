import { Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type ParagraphProps = { body: string };

export function Paragraph({ body }: ParagraphProps) {
  const { space, color, type } = theme;
  return (
    <Section style={{ padding: `${space.sm} ${space.lg}` }}>
      {body.split(/\n{2,}/).map((p, i) => (
        <Text key={i} style={{ ...type.body, color: color.text, margin: `0 0 ${space.md}` }}>{p}</Text>
      ))}
    </Section>
  );
}
