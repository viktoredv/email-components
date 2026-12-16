import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Components take every style value from theme.ts, so swapping design systems means changing one file.
const DIRS = ['src/blocks', 'src/layout'];
const RULES: [string, RegExp][] = [
  ['a CSS length (px/em/rem/%)', /\d(\.\d+)?(px|em|rem|%)\b/],
  ['a hex color', /#[0-9a-fA-F]{3,8}\b/],
  ['an rgb/hsl color', /\b(rgba?|hsla?)\(/],
  // A plain 0 (a reset, e.g. margin: 0) is allowed: it is the absence of a value, not a design decision.
  ['a numeric style value', /\b(fontSize|fontWeight|lineHeight|letterSpacing|width|maxWidth|minWidth|height|padding\w*|margin\w*|borderRadius|border\w*Width)\s*[:=]\s*['"`{]?\s*(?!0(?![.\d]))\d/],
  ['a raw text-transform or decoration', /(textTransform|textDecoration)\s*:\s*['"`]/],
];

const files = DIRS.flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.tsx')).map((f) => join(d, f)));

describe('no hardcoded style values', () => {
  it('scans the component folders', () => expect(files.length).toBeGreaterThan(5));
  for (const file of files) {
    it(file, () => {
      const problems = readFileSync(file, 'utf8').split('\n').flatMap((line, i) =>
        RULES.filter(([, re]) => re.test(line.replace(/\/\/.*$/, ''))).map(([what]) => `line ${i + 1}: ${what}: ${line.trim()}`));
      expect(problems, 'Move the value into src/theme.ts and reference it from there').toEqual([]);
    });
  }
});
