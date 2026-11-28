/** Textele portofoliului și ale studiilor de caz, pe limbă (originalul român: portofoliu.ts). */
import { assertParity } from './parity';
import type { Locale } from './config';
import { CASE_UI, CASES, TAG_LABELS } from './portofoliu';
import { CASE_UI_DE, CASES_DE, TAG_LABELS_DE } from './portofoliu.de';
import { CASE_UI_EN, CASES_EN, TAG_LABELS_EN } from './portofoliu.en';

const BY_LOCALE = {
  ro: { ui: CASE_UI, cases: CASES, tags: TAG_LABELS },
  en: { ui: CASE_UI_EN, cases: CASES_EN, tags: TAG_LABELS_EN },
  de: { ui: CASE_UI_DE, cases: CASES_DE, tags: TAG_LABELS_DE },
} as const;

// fiecare studiu de caz tradus are aceeași structură și aceleași cifre ca în română
for (const l of ['en', 'de'] as const) {
  assertParity(CASE_UI, BY_LOCALE[l].ui, l, 'portofoliu: interfața studiilor de caz');
  assertParity(CASES, BY_LOCALE[l].cases, l, 'portofoliu: studii de caz');
}

export const caseUi = (locale: Locale) => BY_LOCALE[locale].ui;
export const casesIn = (locale: Locale) => BY_LOCALE[locale].cases;
export const tagLabelsIn = (locale: Locale) => BY_LOCALE[locale].tags;
/** Id-urile studiilor de caz (aceleași în toate limbile). */
export const CASE_IDS = Object.keys(CASES);
