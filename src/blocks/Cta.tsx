import { Button, Section } from '@react-email/components';
import { theme } from '../theme';

export type CtaProps = { label: string; href: string };

export function Cta({ label, href }: CtaProps) {
  return (
    <Section style={{ padding: '16px 32px' }}>
      <Button href={href} style={{ background: theme.brand, color: '#fff', padding: '14px 28px', borderRadius: 999, fontSize: 16, fontWeight: 600 }}>
        {label}
      </Button>
    </Section>
  );
}
