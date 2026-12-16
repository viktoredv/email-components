import { describe, expect, it } from 'vitest';
import { breakingChanges } from './compat';

const base = { hero: { fields: [{ name: 'heading', required: true }, { name: 'subheading' }] } };

describe('breakingChanges', () => {
  it('allows adding blocks and optional fields', () => {
    expect(breakingChanges(base, { ...base, hero: { fields: [...base.hero.fields, { name: 'kicker' }] }, quote: { fields: [] } })).toEqual([]);
  });
  it('flags removed or renamed fields', () => {
    expect(breakingChanges(base, { hero: { fields: [{ name: 'heading', required: true }, { name: 'kicker' }] } })).toEqual(['hero.subheading was removed or renamed']);
  });
  it('flags removed blocks', () => expect(breakingChanges(base, {})).toEqual(['Block "hero" was removed']));
  it('flags new and newly required fields', () => {
    expect(breakingChanges(base, { hero: { fields: [{ name: 'heading', required: true }, { name: 'subheading', required: true }, { name: 'alt', required: true }] } }))
      .toEqual(['hero.subheading is now required', 'hero.alt is a new required field']);
  });
});
