/**
 * Oferta PDF din calculatorul de preț (/calculator-pret-site/): butonul pune bonul calculat într-o
 * ofertă A4 (antetul firmei, data, numărul, liniile, totalul, tranșele, valabilitatea și un cod QR
 * spre configurație), pe care omul o salvează ca PDF din dialogul de print. Construcția:
 * scripts/oferta-pdf.ts. În 3 limbi; paritatea e verificată la build.
 */
import type { Locale } from './config';
import { assertParity } from './parity';

const RO = {
  button: 'Descarcă oferta (PDF)',
  title: 'Ofertă orientativă',
  number: 'Nr.',
  date: 'Data',
  for: 'Configurația ta',
  validity: 'Valabilă 30 de zile de la data de mai sus.',
  note: 'Prețurile sunt orientative; oferta finală o stabilim împreună, după o scurtă discuție. Domeniul și conturile rămân pe numele tău.',
  qr: 'Scanează ca să redeschizi configurația în calculator',
  contact: 'Contact',
  save: 'În fereastra care se deschide, alege „Salvează ca PDF”.',
};

export type OfertaTexts = typeof RO;

const EN: OfertaTexts = {
  button: 'Download the quote (PDF)',
  title: 'Indicative quote',
  number: 'No.',
  date: 'Date',
  for: 'Your configuration',
  validity: 'Valid for 30 days from the date above.',
  note: 'Prices are indicative; we set the final quote together after a short call. The domain and accounts stay in your name.',
  qr: 'Scan to reopen your configuration in the calculator',
  contact: 'Contact',
  save: 'In the window that opens, choose “Save as PDF”.',
};

const DE: OfertaTexts = {
  button: 'Angebot herunterladen (PDF)',
  title: 'Unverbindliches Angebot',
  number: 'Nr.',
  date: 'Datum',
  for: 'Ihre Konfiguration',
  validity: 'Gültig 30 Tage ab dem obigen Datum.',
  note: 'Die Preise sind Richtwerte; das endgültige Angebot legen wir gemeinsam nach einem kurzen Gespräch fest. Domain und Konten bleiben auf Ihren Namen.',
  qr: 'Scannen, um Ihre Konfiguration im Rechner wieder zu öffnen',
  contact: 'Kontakt',
  save: 'Wählen Sie im sich öffnenden Fenster „Als PDF speichern“.',
};

const OFERTA: Record<Locale, OfertaTexts> = { ro: RO, en: EN, de: DE };
for (const l of ['en', 'de'] as const) assertParity(RO, OFERTA[l], l, 'oferta');

export const oferta = (locale: Locale): OfertaTexts => OFERTA[locale];
