import type { ReactNode } from 'react';
import { Body, Container, Font, Head, Html, Preview } from '@react-email/components';
import { theme } from '../theme';
import type { Locale } from '../locales';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout({ locale, preview, children }: { locale: Locale; preview?: string; children: ReactNode }) {
  const { color, space, email, font, gutter } = theme;
  // Phones get side padding back; !important beats the inline desktop padding on each block.
  const mobileCss = `@media (max-width: ${gutter.breakpoint}px) { .${gutter.className} { padding-left: ${gutter.mobile} !important; padding-right: ${gutter.mobile} !important; } }`;
  return (
    <Html lang={locale.code} dir={locale.dir}>
      <Head>
        {font.web.files.map((f) => (
          // fallbacks come from Carbon's stack; React Email's type only lists generic names, hence the cast.
          <Font key={f.weight} fontFamily={font.web.name} fallbackFontFamily={font.web.fallbacks as any} webFont={{ url: f.url, format: 'woff2' }} fontWeight={f.weight} />
        ))}
        <style>{mobileCss}</style>
      </Head>
      {preview && <Preview>{preview}</Preview>}
      <Body style={{ background: color.surface, fontFamily: font.stack, margin: 0, padding: `${space.lg} 0` }}>
        <Container style={{ background: color.surface, maxWidth: email.width }}>
          <Header />
          <div data-part="content" style={{ padding: `${space.sm} 0 ${space.md}` }}>{children}</div>
          <Footer locale={locale} />
        </Container>
      </Body>
    </Html>
  );
}
