// The only place that knows about the design system. Email clients don't support CSS variables and
// handle rem badly, so tokens are resolved to literal hex/px here when the email renders.
// To swap design systems (e.g. Carbon -> Skapa), change this file only.
import { blue60, gray10, gray20, gray70, gray100, white } from '@carbon/colors';
import { spacing03, spacing05, spacing07 } from '@carbon/layout';
import { body02, fontFamilies, fontWeights, heading04, label01 } from '@carbon/type';

type TypeToken = { fontSize: string; fontWeight: number; lineHeight: number };
const px = (rem: string) => `${parseFloat(rem) * 16}px`;
const type = (t: TypeToken) => ({ fontSize: px(t.fontSize), fontWeight: t.fontWeight, lineHeight: t.lineHeight });

export const theme = {
  font: fontFamilies.sans, // IBM Plex Sans where installed (Apple Mail), system fallback elsewhere
  color: { text: gray100, muted: gray70, brand: blue60, onBrand: white, page: gray10, surface: white, border: gray20 },
  space: { sm: px(spacing03), md: px(spacing05), lg: px(spacing07) },
  // Carbon's product headings are light; emails need more weight to scan in an inbox.
  type: { heading: { ...type(heading04), fontWeight: fontWeights.semibold }, body: type(body02), small: type(label01) },
};
