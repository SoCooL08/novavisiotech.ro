/**
 * „Cât costă?” de pe prima pagină: 3 întrebări (ce construim, cât de mare, cum plătești), apoi
 * pachetul potrivit cu prețul de pe /preturi/. Dialogul îl construiește src/scripts/cat-costa.ts la
 * primul click; textele de aici și cifrele vin din /cat-costa.json (src/lib/cat-costa.ts), deci nu
 * intră în HTML-ul primei pagini. Întrebările și opțiunile sunt cele din calculator (calculator.ts).
 * {x}, {n}, {deposit}, {kind}, {plan}, {price} se înlocuiesc în browser.
 */
import type { Locale } from './config';
import { assertParity } from './parity';

const RO = {
  title: 'Cât costă?',
  step: '{n} din 3',
  close: 'Închide',
  back: 'Înapoi',
  result: {
    eyebrow: 'Pachetul potrivit',
    split: 'Avans {deposit}, apoi {n} × {x}',
    full: 'O singură plată, la semnare',
    care1: 'Prima lună de mentenanță inclusă',
    careN: 'Primele {n} luni de mentenanță incluse',
    whatsapp: 'Trimite pe WhatsApp',
    calc: 'Calculatorul complet',
    again: 'De la capăt',
    note: 'Prețul e cel de pe pagina de prețuri. Oferta finală o stabilim după o scurtă discuție.',
  },
  message:
    'Salut! Am răspuns la „Cât costă?” pe site: {kind}, pachetul {plan}, {price}. Putem discuta oferta?',
  /** Plata în tranșe, în paranteză după preț; fără tranșe fixe (Landing, Premium), doar `splitAsk`. */
  messageSplit: 'avans {deposit}, apoi {n} × {x}',
  messageSplitAsk: 'în 3 tranșe',
};

const EN: typeof RO = {
  title: 'What does it cost?',
  step: '{n} of 3',
  close: 'Close',
  back: 'Back',
  result: {
    eyebrow: 'The right package',
    split: 'Deposit {deposit}, then {n} × {x}',
    full: 'One payment, at signing',
    care1: 'First month of maintenance included',
    careN: 'First {n} months of maintenance included',
    whatsapp: 'Send on WhatsApp',
    calc: 'Full calculator',
    again: 'Start over',
    note: 'The price is the one on our pricing page. We set the final offer after a short chat.',
  },
  message:
    'Hi! I answered “What does it cost?” on your website: {kind}, package {plan}, {price}. Can we talk about an offer?',
  messageSplit: 'deposit {deposit}, then {n} × {x}',
  messageSplitAsk: 'in 3 instalments',
};

const DE: typeof RO = {
  title: 'Was kostet es?',
  step: '{n} von 3',
  close: 'Schließen',
  back: 'Zurück',
  result: {
    eyebrow: 'Das passende Paket',
    split: 'Anzahlung {deposit}, dann {n} × {x}',
    full: 'Eine Zahlung, bei Vertragsabschluss',
    care1: 'Erster Monat Wartung inklusive',
    careN: 'Die ersten {n} Monate Wartung inklusive',
    whatsapp: 'Per WhatsApp senden',
    calc: 'Zum vollständigen Rechner',
    again: 'Neu beginnen',
    note: 'Der Preis ist der von unserer Preisseite. Das endgültige Angebot legen wir nach einem kurzen Gespräch fest.',
  },
  message:
    'Hallo! Ich habe „Was kostet es?“ auf Ihrer Website beantwortet: {kind}, Paket {plan}, {price}. Können wir über ein Angebot sprechen?',
  messageSplit: 'Anzahlung {deposit}, dann {n} × {x}',
  messageSplitAsk: 'in 3 Raten',
};

assertParity(RO, EN, 'en', 'cat-costa');
assertParity(RO, DE, 'de', 'cat-costa');

export type CatCostaText = typeof RO;
export const CAT_COSTA: Record<Locale, CatCostaText> = { ro: RO, en: EN, de: DE };
