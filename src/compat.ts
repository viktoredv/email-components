type Schema = Record<string, { fields: { name: string; required?: boolean }[] }>;

/** Fields are add-only: approved emails store content by field name, so anything else breaks them. */
export function breakingChanges(base: Schema, head: Schema): string[] {
  const problems: string[] = [];
  for (const [type, b] of Object.entries(base)) {
    const h = head[type];
    if (!h) { problems.push(`Block "${type}" was removed`); continue; }
    for (const f of b.fields)
      if (!h.fields.some((x) => x.name === f.name)) problems.push(`${type}.${f.name} was removed or renamed`);
    for (const f of h.fields) {
      const old = b.fields.find((x) => x.name === f.name);
      if (f.required && !old?.required) problems.push(`${type}.${f.name} is ${old ? 'now required' : 'a new required field'}`);
    }
  }
  return problems;
}
