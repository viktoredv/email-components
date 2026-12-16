import type { ReactNode } from 'react';
import { Body, Container, Head, Html, Preview } from '@react-email/components';
import { theme } from '../theme';
import type { Locale } from '../locales';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout({ locale, preview, children }: { locale: Locale; preview?: string; children: ReactNode }) {
  const { color, space } = theme;
  return (
    <Html lang={locale.code} dir={locale.dir}>
      <Head />
      {preview && <Preview>{preview}</Preview>}
      <Body style={{ background: color.page, fontFamily: theme.font, margin: 0, padding: `${space.lg} 0` }}>
        <Container style={{ background: color.surface, maxWidth: 600, border: `1px solid ${color.border}` }}>
          <Header />
          <div style={{ padding: `${space.sm} 0 ${space.md}` }}>{children}</div>
          <Footer locale={locale} />
        </Container>
      </Body>
    </Html>
  );
}
