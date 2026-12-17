// The only place style values come from. Components never contain literal sizes, colors or weights
// (src/no-hardcoded.test.ts enforces it). To swap design systems (e.g. Carbon -> Skapa), change this file only.
// Email clients don't support CSS variables and handle rem badly, so tokens are resolved to px/hex here.
import { createRequire } from 'node:module';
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
const DESKTOP_GUTTER = 0; // content runs flush to the 600px column on desktop
const HAIRLINE = '1px';
export const brand = { name: 'Acme' };

// IBM Plex Sans as a web font. The file address follows the installed @ibm/plex-sans version, so a font update
// is a normal dependency PR. For production, self-host these files on your own domain (privacy: every open
// fetches the font, sending the recipient's IP to whoever hosts it). Gmail and Outlook on Windows ignore web
// fonts and use the fallbacks.
const plexVersion: string = createRequire(import.meta.url)('@ibm/plex-sans/package.json').version;
const PLEX_FILES = `https://cdn.jsdelivr.net/npm/@ibm/plex-sans@${plexVersion}/fonts/complete/woff2`;
const [webFontName, ...carbonFallbacks] = fontFamilies.sans.split(',').map((f) => f.trim().replace(/^'|'$/g, ''));
// Outlook on Windows only reads the first fallback (mso-font-alt) and shows Times New Roman for names it doesn't
// know, like system-ui. Arial goes first; names that aren't plain identifiers (e.g. .SFNSText-Regular) get quoted.
const EMAIL_SAFE_FALLBACK = 'Arial';
const fallbacks = [EMAIL_SAFE_FALLBACK, ...carbonFallbacks].map((f) => (/^[A-Za-z-][\w-]*$/.test(f) ? f : `'${f}'`));

export const theme = {
  font: {
    stack: fontFamilies.sans,
    web: {
      name: webFontName,
      fallbacks,
      files: [
        { weight: fontWeights.regular, url: `${PLEX_FILES}/IBMPlexSans-Regular.woff2` },
        { weight: fontWeights.semibold, url: `${PLEX_FILES}/IBMPlexSans-SemiBold.woff2` },
      ],
    },
  },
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
  emphasis: { em: { fontStyle: 'italic' as const } },
  line: `${HAIRLINE} solid ${color.border}`,
  // Side padding of every block: none on desktop, a Carbon gutter on phones so text never touches the screen edge.
  // Phones get it through a media query (Layout), which Gmail and Apple Mail honor; Outlook on Windows is desktop-only.
  gutter: { desktop: `${DESKTOP_GUTTER}px`, mobile: space.md, className: 'gutter', breakpoint: EMAIL_WIDTH },
  button: { padding: `${px(spacing04)} ${space.lg}` },
  email: {
    width: EMAIL_WIDTH,
    contentWidth: EMAIL_WIDTH - 2 * DESKTOP_GUTTER, // full-width images
    fill: '100%', // images shrink with the column on small screens
  },
};
