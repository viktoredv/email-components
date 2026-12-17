// Rich text stored in content as a tiny, safe HTML subset: <strong>, <em>, <a href>, <br>.
// It is parsed into React elements, never injected as HTML, so anything outside the subset becomes plain text.
// Plain text from before rich text existed is valid rich text: it renders exactly as it did.
import { Fragment, type ReactNode } from 'react';
import { theme } from './theme';

export type Run =
  | { kind: 'text'; text: string; bold?: boolean; italic?: boolean; href?: string }
  | { kind: 'br' };

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", nbsp: ' ' };
const decode = (s: string) => s.replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/g, (_, e) => ENTITIES[e]);
const SAFE_HREF = /^(https:\/\/|http:\/\/|mailto:)/i;

/** Parses the subset into flat runs. Unknown or malformed tags are kept as literal text. */
export function parseRichText(input: string): Run[] {
  const runs: Run[] = [];
  let bold = 0, italic = 0;
  const links: (string | undefined)[] = [];
  const re = /<(\/?)(strong|b|em|i|a|br)(\s+href="([^"]*)")?\s*\/?>/gi;
  let last = 0;
  const pushText = (raw: string) => {
    if (!raw) return;
    const href = links.at(-1);
    runs.push({ kind: 'text', text: decode(raw), ...(bold && { bold: true }), ...(italic && { italic: true }), ...(href && { href }) });
  };
  for (const m of input.matchAll(re)) {
    const [whole, close, tagRaw, , hrefRaw] = m;
    const tag = tagRaw.toLowerCase();
    pushText(input.slice(last, m.index));
    last = m.index! + whole.length;
    if (tag === 'br') { runs.push({ kind: 'br' }); continue; }
    if (tag === 'strong' || tag === 'b') bold = Math.max(0, bold + (close ? -1 : 1));
    else if (tag === 'em' || tag === 'i') italic = Math.max(0, italic + (close ? -1 : 1));
    else if (tag === 'a') {
      if (close) links.pop();
      else { const href = hrefRaw && decode(hrefRaw); links.push(href && SAFE_HREF.test(href) ? href : undefined); }
    }
  }
  pushText(input.slice(last));
  return runs;
}

/** Text without markup, for emptiness checks and plain-text output. */
export const richTextToPlain = (input: string) => parseRichText(input).map((r) => (r.kind === 'br' ? '\n' : r.text)).join('');

export function RichText({ value }: { value: string }): ReactNode {
  const { weight, link, color } = theme;
  return parseRichText(value).map((r, i) => {
    if (r.kind === 'br') return <br key={i} />;
    // Legacy plain text used "\n" for line breaks.
    let node: ReactNode = r.text.split('\n').map((t, j) => <Fragment key={j}>{j > 0 && <br />}{t}</Fragment>);
    if (r.italic) node = <em style={theme.emphasis.em}>{node}</em>;
    if (r.bold) node = <strong style={{ fontWeight: weight.semibold }}>{node}</strong>;
    if (r.href) node = <a href={r.href} style={{ ...link, color: color.brand }}>{node}</a>;
    return <Fragment key={i}>{node}</Fragment>;
  });
}
