// Prints the block field schema of a components tree as JSON. Usage: tsx scripts/schema.ts <path to src/index.tsx>
import { resolve } from 'node:path';
const { blocks } = await import(resolve(process.argv[2]));
const schema = Object.fromEntries(Object.entries(blocks as Record<string, { fields: unknown }>).map(([k, v]) => [k, { fields: v.fields }]));
console.log(JSON.stringify(schema));
