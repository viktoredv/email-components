// Usage: tsx scripts/compat.ts <base.json> <head.json>
import { readFileSync } from 'node:fs';
import { breakingChanges } from '../src/compat.ts';
const [base, head] = process.argv.slice(2).map((f) => JSON.parse(readFileSync(f, 'utf8')));
const problems = breakingChanges(base, head);
if (problems.length) {
  console.error(`This change would break approved emails:\n${problems.map((p) => `  - ${p}`).join('\n')}\n
Fields are add-only. Keep the old field (stop rendering it if the design dropped it),
or add a new optional field and fall back to the old one.`);
  process.exit(1);
}
console.log('Schema is backwards compatible.');
