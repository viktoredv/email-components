import { describe, expect, it } from 'vitest';
import { blocks, renderEmail, validate, type EmailDoc } from './index';

const sample: Record<string, Record<string, string>> = {
  hero: { heading: 'Winter sale', subheading: 'Up to 40% off', imageUrl: 'https://example.com/a.png' },
  paragraph: { body: 'First para.\n\nSecond para.' },
  cta: { label: 'Shop now', href: 'https://example.com/shop' },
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
    for (const values of Object.values(sample)) {
      for (const v of Object.values(values)) {
        for (const part of v.split(/\n+/)) expect(html).toContain(part);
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
