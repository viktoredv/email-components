import type { ComponentType } from 'react';
import { render } from '@react-email/render';
import { Layout } from './layout/Layout';
import { richTextToPlain } from './richtext';
import { locale as getLocale } from './locales';
import { Hero } from './blocks/Hero';
import { Paragraph } from './blocks/Paragraph';
import { Cta } from './blocks/Cta';
import { Divider } from './blocks/Divider';
import { Footer } from './blocks/Footer';
import { Summary } from './blocks/Summary';
import { Address } from './blocks/Address';

// richtext: inline <strong>, <em>, <a href>, <br> (see richtext.tsx). Plain text is valid richtext.
export type Field = { name: string; label: string; type: 'text' | 'textarea' | 'richtext' | 'url'; required?: boolean };
// deprecated: still validates and renders (possibly nothing), but editors can no longer add it.
type BlockDef = { label: string; description: string; fields: Field[]; component: ComponentType<any>; deprecated?: boolean };

// The contract with the editor: content is validated against `fields`, so renaming
// or removing a field is a breaking change for already-approved emails.
export const blocks: Record<string, BlockDef> = {
  hero: {
    label: 'Hero', description: 'Big heading, optional image', component: Hero,
    fields: [
      { name: 'heading', label: 'Heading', type: 'text', required: true },
      { name: 'subheading', label: 'Subheading', type: 'text' },
      { name: 'imageUrl', label: 'Image URL', type: 'url' },
    ],
  },
  paragraph: {
    label: 'Paragraph', description: 'Body copy', component: Paragraph,
    fields: [{ name: 'body', label: 'Text', type: 'richtext', required: true }],
  },
  cta: {
    label: 'Button', description: 'Call to action', component: Cta,
    fields: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'href', label: 'Link', type: 'url', required: true },
    ],
  },
  summary: {
    label: 'Summary', description: 'Order facts: number, date, total', component: Summary,
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'rows', label: 'Rows, one "Label: value" per line', type: 'textarea', required: true },
    ],
  },
  address: {
    label: 'Address', description: 'Delivery or pickup address', component: Address,
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'address', label: 'Address', type: 'textarea', required: true },
    ],
  },
  divider: { label: 'Divider', description: 'Horizontal rule', component: Divider, fields: [] },
  footer: {
    label: 'Footer (old)', description: 'Replaced by the layout footer; renders nothing', component: Footer, deprecated: true,
    fields: [
      { name: 'text', label: 'Legal text', type: 'textarea', required: true },
      { name: 'unsubscribeUrl', label: 'Unsubscribe URL', type: 'url', required: true },
    ],
  },
};

export type Block = { id: string; type: string };
export type Content = Record<string, Record<string, string>>; // blockId -> field -> value
export type EmailDoc = { subject: string; preview?: string; locale?: string; blocks: Block[]; content: Content };
export { LOCALES, SOURCE_LOCALE, locale } from './locales';
// For editors that draw an inline canvas: the same tokens the components use, so the canvas follows the repo.
export { theme } from './theme';

/** Returns human-readable problems; empty array means the content fits this component version. */
export function validate(doc: EmailDoc): string[] {
  const errors: string[] = [];
  for (const b of doc.blocks) {
    const def = blocks[b.type];
    if (!def) { errors.push(`Unknown block type "${b.type}"`); continue; }
    const values = doc.content[b.id] ?? {};
    for (const f of def.fields) {
      const value = f.type === 'richtext' ? richTextToPlain(values[f.name] ?? '') : values[f.name];
      if (f.required && !value?.trim()) errors.push(`${def.label}: "${f.label}" is required`);
    }
    for (const key of Object.keys(values)) {
      if (values[key] && !def.fields.some((f) => f.name === key)) errors.push(`${def.label}: field "${key}" no longer exists`);
    }
  }
  return errors;
}

export async function renderEmail(doc: EmailDoc): Promise<string> {
  return render(
    <Layout locale={getLocale(doc.locale)} preview={doc.preview}>
      {doc.blocks.map((b) => {
        const def = blocks[b.type];
        if (!def) throw new Error(`Unknown block type "${b.type}"`);
        const C = def.component;
        return <C key={b.id} {...(doc.content[b.id] ?? {})} />;
      })}
    </Layout>,
  );
}
