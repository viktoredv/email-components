// Deprecated: the layout renders a locale-aware footer on every email. Kept so approved emails that
// contain this block still validate (fields are add-only); it renders nothing.
export type FooterProps = { text: string; unsubscribeUrl: string };
export function Footer(_: FooterProps) {
  return null;
}
