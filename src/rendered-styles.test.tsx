// Proves every style value in the rendered HTML comes from theme.ts, however it was written in code.
// How: swap every theme value for a unique marker, render all blocks and the layout, then require every
// CSS value in the output to be a marker (or React Email's own default for that property). A hardcoded
// value, even one equal to a token like "16px", survives the swap and fails the test.
import * as Email from '@react-email/components';
import { render } from '@react-email/render';
import { createElement } from 'react';
import { beforeAll, describe, expect, it } from 'vitest';
import { blocks, renderEmail, type EmailDoc } from './index';
import { theme } from './theme';

const sample: Record<string, Record<string, string>> = {
  hero: { heading: 'Heading', subheading: 'Sub', imageUrl: 'https://example.com/a.png' },
  paragraph: { body: 'One <strong>bold</strong> <em>it</em>.\n\nTwo <a href="https://example.com">link</a>.' },
  summary: { title: 'Summary', rows: 'Order: 1\nTotal: 2' },
  address: { title: 'To', address: 'A\nB' },
  cta: { label: 'Go', href: 'https://example.com' },
  divider: {},
  footer: { text: 'x', unsubscribeUrl: 'https://example.com' },
};

// ---- 1. Replace every theme leaf with unique markers (same shape: px stays px, hex stays hex) ----
// Markers are spaced 1000 apart and end in 7 (1007, 2007, …): clear of React Email's own defaults, and
// arithmetic on a token (token + 1, token * 2) never lands on another marker, so derived values are caught too.
let k = 0;
const nextMarker = () => ++k * 1000 + 7;
const markers = new Set<string>();
const words = new Set<string>(); // non-value words inside theme strings, e.g. "solid", font names
const mark = (s: string) => (markers.add(s), s);
function swap(v: unknown): unknown {
  if (typeof v === 'number') { const n = nextMarker(); markers.add(String(n)); markers.add(`${n}px`); return n; }
  if (typeof v === 'string') {
    if (/^https?:\/\//.test(v)) return mark(`https://marker.test/${nextMarker()}.woff2`); // font file addresses
    if (!/\d|#/.test(v)) words.add(v.replace(/^['"]|['"]$/g, '').toLowerCase()); // whole names, e.g. "IBM Plex Sans"
    if (v.includes(',')) for (const f of v.split(',')) words.add(f.trim().replace(/^['"]|['"]$/g, '').toLowerCase()); // font stacks
    // One pass, so a marker is never rewritten by a later rule.
    return v.replace(/#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|em|rem|%)?|[A-Za-z][\w.-]*/g, (t) => {
      if (t.startsWith('#')) return mark(`#${(0xa00000 + nextMarker()).toString(16)}`);
      const num = /^-?\d*\.?\d+((?:px|em|rem|%)?)$/.exec(t);
      if (num) return mark(`${nextMarker()}${num[1]}`);
      words.add(t.toLowerCase());
      return t;
    });
  }
  if (v && typeof v === 'object') for (const k of Object.keys(v)) (v as any)[k] = swap((v as any)[k]);
  return v;
}

// ---- 2. Collect CSS declarations and dimension attributes from HTML ----
type Decl = { prop: string; value: string; where: string };
function declarations(html: string): Decl[] {
  const out: Decl[] = [];
  const decode = (x: string) => x.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  for (const m of html.matchAll(/<(\w+)[^>]*?\sstyle="([^"]*)"/g))
    for (const d of decode(m[2]).split(';')) {
      const i = d.indexOf(':');
      if (i > 0) out.push({ prop: d.slice(0, i).trim().toLowerCase(), value: d.slice(i + 1).trim(), where: `<${m[1]} style>` });
    }
  // <style> blocks too (web fonts, or anything someone adds to the head): every declaration is checked.
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
    // Media query conditions, e.g. (max-width: 600px): the breakpoint must come from the theme as well.
    for (const q of decode(m[1]).matchAll(/@media[^{]*/g))
      for (const c of q[0].matchAll(/\(\s*([\w-]+)\s*:\s*([^)]*)\)/g))
        out.push({ prop: `@media ${c[1].toLowerCase()}`, value: c[2].trim(), where: '<style> @media' });
    for (const block of m[1].matchAll(/\{([^{}]*)\}/g))
      for (const d of decode(block[1]).split(';')) {
        const i = d.indexOf(':');
        if (i > 0) out.push({ prop: d.slice(0, i).trim().toLowerCase(), value: d.slice(i + 1).trim(), where: '<style>' });
      }
  }
  for (const m of html.matchAll(/<(\w+)[^>]*?\s(width|height|bgcolor|color)="([^"]*)"/g))
    out.push({ prop: `@${m[2]}`, value: m[3], where: `<${m[1]} ${m[2]}>` });
  return out;
}
const atoms = (d: Decl) =>
  d.prop === 'font-family'
    ? d.value.split(',').map((f) => f.trim().replace(/^['"]|['"]$/g, ''))
    : d.value.split(/[\s,]+/).filter((a) => a && a !== '!important').map((a) => a.replace(/^(url|format)\(|\)$/g, '').replace(/^['"]|['"]$/g, ''));

// ---- 3. React Email's own defaults, per property: render each primitive with no styling ----
const baseline = new Map<string, Set<string>>();
async function collectBaseline() {
  const bare: [string, Record<string, unknown>][] = [
    ['Html', {}], ['Head', {}], ['Body', {}], ['Container', {}], ['Section', {}], ['Row', {}], ['Column', {}],
    ['Font', { fontFamily: 'zz-baseline', fallbackFontFamily: 'zz-baseline', webFont: { url: 'zz-baseline', format: 'woff2' } }],
    ['Text', {}], ['Heading', {}], ['Link', { href: 'x' }], ['Button', { href: 'x' }], ['Hr', {}], ['Img', { src: 'x' }], ['Preview', {}],
  ];
  for (const [name, props] of bare) {
    const selfClosing = ['Hr', 'Img', 'Head', 'Font'].includes(name);
    const html = await render(createElement((Email as any)[name], props, ...(selfClosing ? [] : [name === 'Preview' ? 'p' : 'x'])));
    for (const d of declarations(html)) for (const a of atoms(d)) (baseline.get(d.prop) ?? baseline.set(d.prop, new Set()).get(d.prop)!).add(a);
  }
}

const allowed = (d: Decl, a: string) =>
  markers.has(a) || words.has(a.toLowerCase()) || a === '0' || a === '0px' || baseline.get(d.prop)?.has(a);

describe('rendered styles come only from theme.ts', () => {
  let html = '';
  beforeAll(async () => {
    await collectBaseline();
    swap(theme);
    const doc: EmailDoc = { subject: 's', preview: 'p', locale: 'en-GB', blocks: Object.keys(blocks).map((t) => ({ id: t, type: t })), content: sample };
    html = await renderEmail(doc) + await renderEmail({ ...doc, locale: 'he-IL' });
  });

  it('renders every block, so nothing escapes the check', () => {
    expect(Object.keys(sample).sort()).toEqual(Object.keys(blocks).sort());
  });

  it('links no external stylesheets', () => {
    expect(html.match(/<link[^>]+rel=["']?stylesheet[^>]*>/gi) ?? []).toEqual([]);
  });

  it('contains no value that survived swapping the theme', () => {
    const problems = new Set<string>();
    for (const d of declarations(html)) {
      // Outlook-only values React Email computes from our (themed) padding; not authored, not checkable.
      if (d.prop.startsWith('mso-')) continue;
      for (const a of atoms(d)) if (!allowed(d, a)) problems.add(`${d.where} ${d.prop}: ${a}   (in "${d.value}")`);
    }
    expect([...problems], 'These values do not come from theme.ts. Add a token to theme.ts and use it.').toEqual([]);
  });
});
