/**
 * Căutarea rapidă (Ctrl+K, butonul cu lupă din header), în fiecare limbă. Aici stau doar textele
 * ferestrei: le folosește și search.ts în browser, deci fișierul rămâne mic. Ce intră în index
 * (grupele, paginile, cuvintele-cheie, sugestiile) e în cautare-index.ts; indexul se face la build
 * în /cautare.json, /en/cautare.json și /de/cautare.json și se descarcă abia când omul deschide
 * căutarea.
 */
import type { Locale } from './config';

const RO = {
  open: 'Caută pe site',
  label: 'Caută',
  shortcut: 'Ctrl K',
  placeholder: 'Caută servicii, prețuri, articole…',
  close: 'Închide căutarea',
  results: 'Rezultate',
  suggest: 'Sugestii',
  count: '{n} rezultate',
  one: 'Un rezultat',
  empty: 'Nimic pentru „{q}”. Încearcă alt cuvânt sau',
  emptyLink: 'întreabă-ne pe WhatsApp',
  emptyMessage: 'Salut! Am căutat pe site „{q}” și n-am găsit. Mă puteți ajuta?',
  loading: 'Se încarcă…',
  keys: { move: 'alegi', open: 'deschizi', close: 'închizi' },
};

export type SearchUi = typeof RO;

const EN: SearchUi = {
  open: 'Search the website',
  label: 'Search',
  shortcut: 'Ctrl K',
  placeholder: 'Search services, prices, articles…',
  close: 'Close search',
  results: 'Results',
  suggest: 'Suggestions',
  count: '{n} results',
  one: 'One result',
  empty: 'Nothing for “{q}”. Try another word or',
  emptyLink: 'ask us on WhatsApp',
  emptyMessage: 'Hi! I searched your website for “{q}” and didn’t find it. Can you help?',
  loading: 'Loading…',
  keys: { move: 'choose', open: 'open', close: 'close' },
};

const DE: SearchUi = {
  open: 'Website durchsuchen',
  label: 'Suchen',
  shortcut: 'Strg K',
  placeholder: 'Leistungen, Preise, Artikel suchen…',
  close: 'Suche schließen',
  results: 'Ergebnisse',
  suggest: 'Vorschläge',
  count: '{n} Ergebnisse',
  one: 'Ein Ergebnis',
  empty: 'Nichts für „{q}“. Versuch ein anderes Wort oder',
  emptyLink: 'frag uns per WhatsApp',
  emptyMessage:
    'Hallo! Ich habe auf eurer Website nach „{q}“ gesucht und nichts gefunden. Könnt ihr helfen?',
  loading: 'Wird geladen…',
  keys: { move: 'auswählen', open: 'öffnen', close: 'schließen' },
};

const UI: Record<Locale, SearchUi> = { ro: RO, en: EN, de: DE };
/** Textele ferestrei de căutare în limba cerută. */
export const searchUi = (locale: Locale): SearchUi => UI[locale];

/** Adresa indexului în limba cerută (româna la rădăcină, ca până acum). */
export const indexUrl = (locale: Locale) =>
  locale === 'ro' ? '/cautare.json' : `/${locale}/cautare.json`;

/**
 * Felul fiecărei grupe din index, în ordinea în care apar când au același scor. search.ts alege
 * după el iconița rândului și stilul (`data-k`); numele grupei, pe limbă, vine din index.
 */
export const SEARCH_KINDS = ['tool', 'service', 'plan', 'niche', 'case', 'post', 'page'] as const;
export type SearchKind = (typeof SEARCH_KINDS)[number];

/**
 * O intrare din index: grupa (index în `groups`), titlu, descriere, adresă, eticheta din dreapta,
 * cuvinte-cheie, miniatura (proiecte, articole) și culoarea brandului clientului (proiecte).
 */
export interface SearchEntry {
  g: number;
  t: string;
  d: string;
  u: string;
  m?: string;
  k?: string;
  i?: string;
  c?: string;
}

export interface SearchIndex {
  /** Numele grupelor, în limba indexului, în ordinea din SEARCH_KINDS. */
  groups: string[];
  kinds: readonly SearchKind[];
  suggestions: string[];
  items: SearchEntry[];
}
