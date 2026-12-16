import { Button, Section } from '@react-email/components';
import { theme } from '../theme';

export type CtaProps = { label: string; href: string };

export function Cta({ label, href }: CtaProps) {
  const { space, color, type } = theme;
  return (
    <Section style={{ padding: `${space.md} ${space.lg}` }}>
      <Button href={href} style={{ ...type.body, background: color.brand, color: color.onBrand, padding: `14px ${space.lg}`, fontWeight: 600 }}>
        {label}
      </Button>
    </Section>
  );
}
