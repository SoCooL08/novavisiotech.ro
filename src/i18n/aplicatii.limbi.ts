/** Textele aplicațiilor, pe limbă (originalul român: aplicatii.ts). */
import { APP_IDS } from '../data/aplicatii';
import { APP_UI, APPS_HOME, APPS_TEXT } from './aplicatii';
import { APP_UI_DE, APPS_HOME_DE, APPS_TEXT_DE } from './aplicatii.de';
import { APP_UI_EN, APPS_HOME_EN, APPS_TEXT_EN } from './aplicatii.en';
import type { Locale } from './config';
import { assertParity } from './parity';

const BY_LOCALE = {
  ro: { ui: APP_UI, apps: APPS_TEXT, home: APPS_HOME },
  en: { ui: APP_UI_EN, apps: APPS_TEXT_EN, home: APPS_HOME_EN },
  de: { ui: APP_UI_DE, apps: APPS_TEXT_DE, home: APPS_HOME_DE },
} as const;

for (const l of ['en', 'de'] as const) {
  assertParity(APP_UI, BY_LOCALE[l].ui, l, 'aplicații: interfața');
  assertParity(APPS_TEXT, BY_LOCALE[l].apps, l, 'aplicații: texte');
  assertParity(APPS_HOME, BY_LOCALE[l].home, l, 'aplicații: prima pagină');
}
// fiecare aplicație din data/aplicatii.ts are texte (și invers)
for (const id of APP_IDS)
  if (!APPS_TEXT[id]) throw new Error(`Aplicația „${id}” nu are texte în i18n/aplicatii.ts`);

export const appUi = (locale: Locale) => BY_LOCALE[locale].ui;
export const appsIn = (locale: Locale) => BY_LOCALE[locale].apps;
export const appsHome = (locale: Locale) => BY_LOCALE[locale].home;
