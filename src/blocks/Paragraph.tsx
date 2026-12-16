import { Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type ParagraphProps = { body: string };

export function Paragraph({ body }: ParagraphProps) {
  return (
    <Section style={{ padding: '8px 32px' }}>
      {body.split(/\n{2,}/).map((p, i) => (
        <Text key={i} style={{ fontSize: 16, lineHeight: '24px', color: theme.ink, margin: '0 0 12px' }}>{p}</Text>
      ))}
    </Section>
  );
}
