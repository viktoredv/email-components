import { Button, Section } from '@react-email/components';
import { theme } from '../theme';

export type CtaProps = { label: string; href: string };

export function Cta({ label, href }: CtaProps) {
  const { space, color, type, weight, button, gutter } = theme;
  return (
    <Section className={gutter.className} style={{ padding: `${space.md} ${gutter.desktop}` }}>
      <Button href={href} style={{ ...type.body, background: color.brand, color: color.onBrand, padding: button.padding, fontWeight: weight.semibold }}>
        {label}
      </Button>
    </Section>
  );
}
