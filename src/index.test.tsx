import { describe, expect, it } from 'vitest';
import { blocks, LOCALES, SOURCE_LOCALE, renderEmail, validate, type EmailDoc } from './index';
import { locale } from './locales';
import { richTextToPlain } from './richtext';

const sample: Record<string, Record<string, string>> = {
  hero: { heading: 'Winter sale', subheading: 'Up to 40% off', imageUrl: 'https://example.com/a.png' },
  paragraph: { body: 'First <strong>bold</strong> para.\n\nSecond <a href="https://example.com/x">linked</a> para.' },
  cta: { label: 'Shop now', href: 'https://example.com/shop' },
  summary: { title: 'Your order', rows: 'Order number: 123-456\nTotal: 499 kr' },
  address: { title: 'Delivering to', address: 'Anna Svensson\nStorgatan 1\n211 42 Malmö' },
  divider: {},
  footer: { text: 'Acme AB, Malmö', unsubscribeUrl: 'https://example.com/unsub' },
};

const doc: EmailDoc = {
  subject: 'Test',
  blocks: Object.keys(blocks).map((type) => ({ id: type, type })),
  content: sample,
};

describe('blocks', () => {
  it('has sample content for every block, so new blocks get tested', () => {
    expect(Object.keys(sample).sort()).toEqual(Object.keys(blocks).sort());
  });

  it('renders every block and keeps all content in the HTML', async () => {
    const html = await renderEmail(doc);
    const text = html.replace(/<[^>]+>/g, '');
    for (const [type, values] of Object.entries(sample)) {
      if (blocks[type].deprecated) continue;
      for (const [name, raw] of Object.entries(values)) {
        const v = blocks[type].fields.find((f) => f.name === name)?.type === 'richtext' ? richTextToPlain(raw) : raw;
        for (const part of v.split(/\n+|: /)) expect(text.includes(part) || html.includes(part), part).toBe(true); // URLs live in attributes
      }
    }
  });

  it('resolves design tokens to email-safe values (no rem, no CSS variables)', async () => {
    const html = await renderEmail(doc);
    expect(html).not.toMatch(/\d(\.\d+)?rem\b/);
    expect(html).not.toContain('var(--');
  });

  it('stays under the Gmail clipping limit', async () => {
    expect(Buffer.byteLength(await renderEmail(doc))).toBeLessThan(102 * 1024);
  });
});

describe('validate', () => {
  it('accepts complete content', () => expect(validate(doc)).toEqual([]));
  it('flags missing required fields', () => {
    expect(validate({ ...doc, content: { ...sample, cta: { label: 'x' } } })).toContain('Button: "Link" is required');
  });
  it('flags fields that no longer exist', () => {
    expect(validate({ ...doc, content: { ...sample, paragraph: { body: 'x', old: 'y' } } })[0]).toMatch(/no longer exists/);
  });
  it('flags unknown block types', () => {
    expect(validate({ ...doc, blocks: [{ id: 'z', type: 'nope' }] })).toEqual(['Unknown block type "nope"']);
  });
});

describe('layout', () => {
  it('knows every supported locale', () => {
    for (const code of LOCALES) expect(locale(code).entity, code).toBeTruthy();
  });

  it('sets language and direction from the locale', async () => {
    const sv = await renderEmail({ ...doc, locale: 'sv-SE' });
    expect(sv).toContain('lang="sv-SE"');
    expect(sv).toContain('dir="ltr"');
    expect(await renderEmail({ ...doc, locale: 'he-IL' })).toContain('dir="rtl"');
  });

  it('renders the legal footer from the locale table, without unsubscribe', async () => {
    const html = await renderEmail({ ...doc, locale: 'de-DE' });
    expect(html).toContain('Acme Deutschland GmbH');
    expect(html).toContain('Kundenservice');
    expect(html).not.toContain('Unsubscribe');
  });

  it('renders the source locale with a placeholder footer, and never as a market', async () => {
    const html = await renderEmail({ ...doc, locale: SOURCE_LOCALE });
    expect(html).toContain('lang="en"');
    expect(html).toContain('[Market entity]');
    expect(LOCALES).not.toContain(SOURCE_LOCALE);
  });

  it("gives each market its site base URL, for editors' {{site}} links", () => {
    expect(locale('sv-SE').site).toBe('https://example.com/sv-se');
  });

  it('rejects unknown locales instead of rendering a wrong legal entity', async () => {
    await expect(renderEmail({ ...doc, locale: 'xx-XX' })).rejects.toThrow(/Unknown locale/);
  });
});
