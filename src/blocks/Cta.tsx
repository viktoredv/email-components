import { Button, Section } from '@react-email/components';
import { theme } from '../theme';

export type CtaProps = { label: string; href: string };

// Carbon buttons are square, left-aligned text with generous right padding.
export function Cta({ label, href }: CtaProps) {
  const { space, color, type } = theme;
  return (
    <Section style={{ padding: `${space.md} ${space.lg}` }}>
      <Button href={href} style={{ ...type.body, background: color.brand, color: color.onBrand, padding: `14px 64px 14px ${space.md}` }}>
        {label}
      </Button>
    </Section>
  );
}
