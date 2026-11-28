/**
 * Prețurile în fiecare limbă. Sursa e textul românesc din pricing.ts („de la 1.900 €”, „129 €”,
 * „2 × 400 €”); engleza și germana îl primesc reformatat, cu aceleași cifre:
 * „from €1,900” / „ab 1.900 €”. Un format necunoscut oprește build-ul, nu ajunge greșit pe site.
 */
import type { Locale } from './config';

const EN = new Intl.NumberFormat('en-US');
// ro-RO nu pune punct la mii sub 10.000 („1100”); de-DE scrie „1.100”, ca pe site
const DE = new Intl.NumberFormat('de-DE');

/** 1100 → „1.100 €” (RO, DE) sau „€1,100” (EN). */
export const euro = (amount: number, locale: Locale) =>
  locale === 'en' ? `€${EN.format(amount)}` : `${DE.format(amount)} €`;

/** „/ lună” în fiecare limbă (unitatea abonamentelor). */
export const PER_MONTH: Record<Locale, string> = { ro: '/ lună', en: '/ month', de: '/ Monat' };
const FROM: Record<Locale, string> = { ro: 'de la ', en: 'from ', de: 'ab ' };

/** Prețuri fără cifră (aplicațiile: ofertă după apel, Serban 26 nov). */
const WORDS: Record<string, Record<'en' | 'de', string>> = {
  'preț fix după apel': { en: 'fixed price after a call', de: 'Festpreis nach Gespräch' },
};

/** „1.100” → 1100 */
const num = (s: string) => Number(s.replace(/\./g, ''));

/**
 * Un preț din pricing.ts, în limba cerută: „de la 1.900 €” → „from €1,900”, „290 € / lună” →
 * „€290 / month”, „2 × 400 €” → „2 × €400”.
 */
export function localizePrice(text: string, locale: Locale): string {
  if (locale === 'ro') return text;
  let m = text.match(/^(de la )?(\d[\d.]*) €( \/ lună)?$/);
  if (m)
    return `${m[1] ? FROM[locale] : ''}${euro(num(m[2]), locale)}${m[3] ? ` ${PER_MONTH[locale]}` : ''}`;
  m = text.match(/^(\d+) × (\d[\d.]*) €$/);
  if (m) return `${m[1]} × ${euro(num(m[2]), locale)}`;
  const word = WORDS[text]?.[locale];
  if (word) return word;
  throw new Error(`Prețul „${text}” nu are un format cunoscut (i18n/format.ts)`);
}
