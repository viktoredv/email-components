import { Heading, Img, Section, Text } from '@react-email/components';
import { theme } from '../theme';

export type HeroProps = { heading: string; subheading?: string; imageUrl?: string };

export function Hero({ heading, subheading, imageUrl }: HeroProps) {
  const { space, color, type } = theme;
  return (
    <Section style={{ padding: `${space.lg} ${space.lg} ${space.sm}` }}>
      {imageUrl && <Img src={imageUrl} alt="" width={theme.email.contentWidth} style={{ width: theme.email.fill, marginBottom: space.md }} />}
      <Heading as="h1" style={{ ...type.heading, margin: 0, color: color.text }}>{heading}</Heading>
      {subheading && <Text style={{ ...type.body, color: color.muted, margin: `${space.sm} 0 0` }}>{subheading}</Text>}
    </Section>
  );
}
