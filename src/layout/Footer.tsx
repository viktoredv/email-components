import { Link, Section, Text } from '@react-email/components';
import { theme } from '../theme';
import type { Locale } from '../locales';

// Legal footer on every email, filled from the locale table. Transactional: no unsubscribe link.
export function Footer({ locale }: { locale: Locale }) {
  const { space, color, type } = theme;
  const small = { ...type.small, color: color.muted, margin: 0 };
  const link = { ...type.small, ...theme.link, color: color.text };
  return (
    <Section data-part="footer" style={{ padding: `${space.lg} ${space.md}`, background: color.page }}>
      <Text style={{ ...small, marginBottom: space.sm }}>
        <Link href={locale.links.help} style={link}>{locale.labels.help}</Link>
        {'  ·  '}
        <Link href={locale.links.privacy} style={link}>{locale.labels.privacy}</Link>
      </Text>
      <Text style={small}>{locale.labels.why}</Text>
      <Text style={small}>{locale.entity}, {locale.address}</Text>
    </Section>
  );
}
