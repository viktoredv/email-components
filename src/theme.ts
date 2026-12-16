// The only place style values come from. Components never contain literal sizes, colors or weights
// (src/no-hardcoded.test.ts enforces it). To swap design systems (e.g. Carbon -> Skapa), change this file only.
// Email clients don't support CSS variables and handle rem badly, so tokens are resolved to px/hex here.
import { blue60, gray10, gray20, gray70, gray100, white } from '@carbon/colors';
import { baseFontSize, spacing03, spacing04, spacing05, spacing07 } from '@carbon/layout';
import { body02, fontFamilies, fontWeights, heading03, heading04, label01 } from '@carbon/type';

type TypeToken = { fontSize: string; fontWeight: number; lineHeight: number; letterSpacing: string | number };
const toPx = (rem: string) => parseFloat(rem) * baseFontSize;
const px = (rem: string) => `${toPx(rem)}px`;
const type = (t: TypeToken, fontWeight = t.fontWeight) => ({ fontSize: px(t.fontSize), fontWeight, lineHeight: t.lineHeight, letterSpacing: t.letterSpacing });

const color = { text: gray100, muted: gray70, brand: blue60, onBrand: white, page: gray10, surface: white, border: gray20 };
const space = { sm: px(spacing03), md: px(spacing05), lg: px(spacing07) };

// Not design tokens: constraints of email itself and brand content. No design system defines these.
const EMAIL_WIDTH = 600; // the de facto email width; wider gets cropped or scaled in many inboxes
const HAIRLINE = '1px';
export const brand = { name: 'Acme' };

export const theme = {
  font: fontFamilies.sans, // IBM Plex Sans where installed (Apple Mail), system fallback elsewhere
  color,
  space,
  weight: { regular: fontWeights.regular, semibold: fontWeights.semibold },
  // Carbon's product headings are light; emails need more weight to scan in an inbox.
  type: {
    heading: type(heading04, fontWeights.semibold),
    wordmark: type(heading03, fontWeights.semibold),
    body: type(body02),
    small: type(label01),
    eyebrow: { ...type(label01), textTransform: 'uppercase' as const },
  },
  link: { textDecoration: 'underline' },
  line: `${HAIRLINE} solid ${color.border}`,
  button: { padding: `${px(spacing04)} ${space.lg}` },
  email: {
    width: EMAIL_WIDTH,
    contentWidth: EMAIL_WIDTH - 2 * toPx(spacing07), // full-width images inside the lg side padding
    fill: '100%', // images shrink with the column on small screens
  },
};
