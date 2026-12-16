import type { ComponentType } from 'react';
import { Body, Container, Head, Html, Preview } from '@react-email/components';
import { render } from '@react-email/render';
import { theme } from './theme';
import { Hero } from './blocks/Hero';
import { Paragraph } from './blocks/Paragraph';
import { Cta } from './blocks/Cta';
import { Divider } from './blocks/Divider';
import { Footer } from './blocks/Footer';

export type Field = { name: string; label: string; type: 'text' | 'textarea' | 'url'; required?: boolean };
type BlockDef = { label: string; description: string; fields: Field[]; component: ComponentType<any> };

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
    fields: [{ name: 'body', label: 'Text', type: 'textarea', required: true }],
  },
  cta: {
    label: 'Button', description: 'Call to action', component: Cta,
    fields: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'href', label: 'Link', type: 'url', required: true },
    ],
  },
  divider: { label: 'Divider', description: 'Horizontal rule', component: Divider, fields: [] },
  footer: {
    label: 'Footer', description: 'Legal text + unsubscribe', component: Footer,
    fields: [
      { name: 'text', label: 'Legal text', type: 'textarea', required: true },
      { name: 'unsubscribeUrl', label: 'Unsubscribe URL', type: 'url', required: true },
    ],
  },
};

export type Block = { id: string; type: string };
export type Content = Record<string, Record<string, string>>; // blockId -> field -> value
export type EmailDoc = { subject: string; preview?: string; blocks: Block[]; content: Content };

/** Returns human-readable problems; empty array means the content fits this component version. */
export function validate(doc: EmailDoc): string[] {
  const errors: string[] = [];
  for (const b of doc.blocks) {
    const def = blocks[b.type];
    if (!def) { errors.push(`Unknown block type "${b.type}"`); continue; }
    const values = doc.content[b.id] ?? {};
    for (const f of def.fields) {
      if (f.required && !values[f.name]?.trim()) errors.push(`${def.label}: "${f.label}" is required`);
    }
    for (const key of Object.keys(values)) {
      if (values[key] && !def.fields.some((f) => f.name === key)) errors.push(`${def.label}: field "${key}" no longer exists`);
    }
  }
  return errors;
}

export async function renderEmail(doc: EmailDoc): Promise<string> {
  return render(
    <Html lang="en">
      <Head />
      {doc.preview && <Preview>{doc.preview}</Preview>}
      <Body style={{ background: theme.color.page, fontFamily: theme.font, margin: 0, padding: `${theme.space.lg} 0` }}>
        <Container style={{ background: theme.color.surface, maxWidth: 600 }}>
          {doc.blocks.map((b) => {
            const def = blocks[b.type];
            if (!def) throw new Error(`Unknown block type "${b.type}"`);
            const C = def.component;
            return <C key={b.id} {...(doc.content[b.id] ?? {})} />;
          })}
        </Container>
      </Body>
    </Html>,
  );
}
