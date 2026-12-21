// Per-locale data the layout needs. Legal and governed: changes go through a PR like any component.
// Fictional "Acme" entities stand in for real ones in this POC.
type Country = { entity: string; address: string };
const countries: Record<string, Country> = {
  SE: { entity: 'Acme Sverige AB', address: 'Storgatan 1, 211 42 Malmö' },
  DK: { entity: 'Acme Danmark A/S', address: 'Vesterbrogade 1, 1620 København' },
  NO: { entity: 'Acme Norge AS', address: 'Karl Johans gate 1, 0154 Oslo' },
  FI: { entity: 'Acme Suomi Oy', address: 'Mannerheimintie 1, 00100 Helsinki' },
  DE: { entity: 'Acme Deutschland GmbH', address: 'Friedrichstraße 1, 10117 Berlin' },
  AT: { entity: 'Acme Österreich GmbH', address: 'Kärntner Straße 1, 1010 Wien' },
  CH: { entity: 'Acme Schweiz AG', address: 'Bahnhofstrasse 1, 8001 Zürich' },
  FR: { entity: 'Acme France SAS', address: '1 rue de Rivoli, 75001 Paris' },
  BE: { entity: 'Acme Belgium NV', address: 'Rue Neuve 1, 1000 Bruxelles' },
  NL: { entity: 'Acme Nederland B.V.', address: 'Damrak 1, 1012 LG Amsterdam' },
  GB: { entity: 'Acme UK Ltd', address: '1 Oxford Street, London W1D 1AN' },
  IE: { entity: 'Acme Ireland Ltd', address: '1 Grafton Street, Dublin 2' },
  ES: { entity: 'Acme España S.L.', address: 'Gran Vía 1, 28013 Madrid' },
  PT: { entity: 'Acme Portugal Lda', address: 'Rua Augusta 1, 1100-048 Lisboa' },
  IT: { entity: 'Acme Italia S.r.l.', address: 'Via del Corso 1, 00186 Roma' },
  PL: { entity: 'Acme Polska Sp. z o.o.', address: 'ul. Marszałkowska 1, 00-624 Warszawa' },
  CZ: { entity: 'Acme Česko s.r.o.', address: 'Václavské nám. 1, 110 00 Praha' },
  SK: { entity: 'Acme Slovensko s.r.o.', address: 'Obchodná 1, 811 06 Bratislava' },
  HU: { entity: 'Acme Magyarország Kft.', address: 'Váci utca 1, 1052 Budapest' },
  RO: { entity: 'Acme România S.R.L.', address: 'Calea Victoriei 1, 030023 București' },
  HR: { entity: 'Acme Hrvatska d.o.o.', address: 'Ilica 1, 10000 Zagreb' },
  SI: { entity: 'Acme Slovenija d.o.o.', address: 'Slovenska cesta 1, 1000 Ljubljana' },
  RS: { entity: 'Acme Srbija d.o.o.', address: 'Knez Mihailova 1, 11000 Beograd' },
  BG: { entity: 'Acme България ЕООД', address: 'бул. Витоша 1, 1000 София' },
  GR: { entity: 'Acme Ελλάς Μ.Ε.Π.Ε.', address: 'Ερμού 1, 105 63 Αθήνα' },
  US: { entity: 'Acme US Inc.', address: '1 Main Street, New York, NY 10001' },
  CA: { entity: 'Acme Canada Ltd', address: '1 Yonge Street, Toronto, ON M5E 1E5' },
  MX: { entity: 'Acme México S.A. de C.V.', address: 'Av. Reforma 1, 06600 Ciudad de México' },
  BR: { entity: 'Acme Brasil Ltda', address: 'Av. Paulista 1, 01310-100 São Paulo' },
  AU: { entity: 'Acme Australia Pty Ltd', address: '1 George Street, Sydney NSW 2000' },
  NZ: { entity: 'Acme New Zealand Ltd', address: '1 Queen Street, Auckland 1010' },
  JP: { entity: 'Acme Japan K.K.', address: '東京都千代田区丸の内1-1' },
  KR: { entity: 'Acme Korea Ltd', address: '서울특별시 중구 세종대로 1' },
  CN: { entity: 'Acme China Co., Ltd', address: '上海市黄浦区南京东路1号' },
  HK: { entity: 'Acme Hong Kong Ltd', address: '1 Queen\'s Road Central, Hong Kong' },
  SG: { entity: 'Acme Singapore Pte Ltd', address: '1 Orchard Road, Singapore 238824' },
  IN: { entity: 'Acme India Pvt Ltd', address: '1 MG Road, Bengaluru 560001' },
  AE: { entity: 'Acme Gulf LLC', address: 'Sheikh Zayed Road 1, Dubai' },
  IL: { entity: 'Acme Israel Ltd', address: 'Rothschild Blvd 1, Tel Aviv' },
  TR: { entity: 'Acme Türkiye A.Ş.', address: 'İstiklal Cd. 1, 34433 İstanbul' },
  UA: { entity: 'Acme Ukraine LLC', address: 'вул. Хрещатик 1, Київ 01001' },
  LT: { entity: 'Acme Lietuva UAB', address: 'Gedimino pr. 1, 01103 Vilnius' },
};

// shortcut: footer labels exist for a handful of languages, others fall back to English; add per language as needed.
const labels: Record<string, { help: string; privacy: string; why: string }> = {
  en: { help: 'Customer service', privacy: 'Privacy policy', why: 'You received this email because of activity on your account.' },
  sv: { help: 'Kundservice', privacy: 'Integritetspolicy', why: 'Du får det här mejlet på grund av aktivitet på ditt konto.' },
  da: { help: 'Kundeservice', privacy: 'Privatlivspolitik', why: 'Du modtager denne e-mail på grund af aktivitet på din konto.' },
  nb: { help: 'Kundeservice', privacy: 'Personvernerklæring', why: 'Du får denne e-posten på grunn av aktivitet på kontoen din.' },
  fi: { help: 'Asiakaspalvelu', privacy: 'Tietosuojakäytäntö', why: 'Saat tämän viestin tililläsi tapahtuneen toiminnan vuoksi.' },
  de: { help: 'Kundenservice', privacy: 'Datenschutz', why: 'Du erhältst diese E-Mail aufgrund einer Aktivität in deinem Konto.' },
  fr: { help: 'Service client', privacy: 'Confidentialité', why: 'Vous recevez cet e-mail suite à une activité sur votre compte.' },
};

const RTL = new Set(['ar', 'he']);
export type Locale = { code: string; lang: string; dir: 'ltr' | 'rtl'; entity: string; address: string; site: string; links: { help: string; privacy: string }; labels: typeof labels.en };

export const LOCALES = [
  'sv-SE', 'da-DK', 'nb-NO', 'fi-FI', 'sv-FI', 'de-DE', 'de-AT', 'de-CH', 'fr-CH', 'it-CH', 'fr-FR', 'fr-BE', 'nl-BE', 'nl-NL', 'en-GB', 'en-IE',
  'es-ES', 'ca-ES', 'eu-ES', 'gl-ES', 'pt-PT', 'it-IT', 'pl-PL', 'cs-CZ', 'sk-SK', 'hu-HU', 'ro-RO', 'hr-HR', 'sl-SI', 'sr-RS', 'bg-BG', 'el-GR',
  'en-US', 'es-US', 'en-CA', 'fr-CA', 'es-MX', 'pt-BR', 'en-AU', 'en-NZ', 'ja-JP', 'ko-KR', 'zh-CN', 'zh-HK', 'en-SG', 'en-IN', 'ar-AE', 'en-AE',
  'he-IL', 'tr-TR', 'uk-UA', 'lt-LT',
];

// The scenario's source (parent) content. Never sent, so its footer shows placeholders instead of a legal entity.
export const SOURCE_LOCALE = 'EN-R1';

export function locale(code = 'en-GB'): Locale {
  if (code === SOURCE_LOCALE) {
    const base = 'https://example.com';
    return { code: 'en', lang: 'en', dir: 'ltr', entity: '[Market entity]', address: '[Market address]', site: base, links: { help: `${base}/customer-service`, privacy: `${base}/privacy` }, labels: labels.en };
  }
  const [lang, country] = code.split('-');
  const c = countries[country];
  if (!c) throw new Error(`Unknown locale "${code}": add its country to src/locales.ts`);
  const base = `https://example.com/${code.toLowerCase()}`;
  return { code, lang, dir: RTL.has(lang) ? 'rtl' : 'ltr', ...c, site: base, links: { help: `${base}/customer-service`, privacy: `${base}/privacy` }, labels: labels[lang] ?? labels.en };
}
