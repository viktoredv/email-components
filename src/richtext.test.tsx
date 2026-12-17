import { describe, expect, it } from 'vitest';
import { render } from '@react-email/render';
import { parseRichText, richTextToPlain, RichText } from './richtext';

const html = async (v: string) => (await render(<p><RichText value={v} /></p>)).match(/<p>([\s\S]*)<\/p>/)![1];

describe('rich text', () => {
  it('keeps legacy plain text as is', () => {
    expect(parseRichText("Tom's order & more")).toEqual([{ kind: 'text', text: "Tom's order & more" }]);
  });
  it('parses bold, italic, links and breaks', () => {
    expect(parseRichText('a <strong>b <em>c</em></strong><br><a href="https://x.com/?a=1&amp;b=2">d</a>')).toEqual([
      { kind: 'text', text: 'a ' },
      { kind: 'text', text: 'b ', bold: true },
      { kind: 'text', text: 'c', bold: true, italic: true },
      { kind: 'br' },
      { kind: 'text', text: 'd', href: 'https://x.com/?a=1&b=2' },
    ]);
  });
  it('decodes entities so typed "<" and "&" survive a round trip', () => {
    expect(richTextToPlain('1 &lt; 2 &amp;&amp; 3 &gt; 2')).toBe('1 < 2 && 3 > 2');
  });
  it('never renders HTML outside the subset: unknown tags stay visible text', async () => {
    const out = await html('<script>alert(1)</script><img src=x onerror=alert(1)><span style="color:red">x</span>');
    expect(out).not.toMatch(/<script|<img|<span/);
    expect(out).toContain('&lt;script&gt;');
  });
  it('drops unsafe link targets but keeps the text', async () => {
    const out = await html('<a href="javascript:alert(1)">click</a> <a href="data:text/html,x">d</a>');
    expect(out).not.toMatch(/href=/);
    expect(out).toContain('click');
  });
  it('allows https, http and mailto links', () => {
    expect(parseRichText('<a href="mailto:hi@example.com">m</a>')[0]).toMatchObject({ href: 'mailto:hi@example.com' });
  });
  it('treats unbalanced tags safely', () => {
    expect(richTextToPlain('</strong>x<strong>y')).toBe('xy');
  });
});
