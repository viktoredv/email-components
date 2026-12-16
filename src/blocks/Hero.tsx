import { Heading, Img, Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type HeroProps = { heading: string; kicker?: string; imageUrl?: string };

export function Hero({ heading, kicker, imageUrl }: HeroProps) {
  return (
    <Section style={{ padding: '32px 32px 8px' }}>
      {imageUrl && <Img src={imageUrl} alt="" width="536" style={{ width: '100%', borderRadius: 8, marginBottom: 24 }} />}
      <Heading as="h1" style={{ fontSize: 28, lineHeight: '34px', margin: 0, color: theme.ink }}>{heading}</Heading>
      {kicker && <Text style={{ fontSize: 16, color: theme.muted, margin: '8px 0 0' }}>{kicker}</Text>}
    </Section>
  );
}
