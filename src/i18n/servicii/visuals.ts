import type { Locale } from '../config';

/** Textele din ilustrațiile animate ale paginilor de servicii (cele noi; restul vin din home.ts). */
export const SERVICE_VISUALS = {
  shop: {
    domain: 'magazinul-tau.ro',
    toast: 'Comandă nouă',
    order: 'Comanda #1042',
    steps: [
      'Plată cu cardul aprobată',
      'Factură emisă automat',
      'AWB generat la curier',
      'Email trimis clientului',
    ],
    done: 'Gata, fără nicio apăsare de buton',
  },
  local: {
    query: 'service auto lângă mine',
    business: 'Afacerea ta',
    category: 'Service auto · Sibiu',
    open: 'Deschis acum',
    actions: ['Traseu', 'Sună', 'Site'],
    reply: 'Ai răspuns la recenzie',
    ask: 'Cine e bun la service auto în Sibiu?',
    answer:
      'Îți recomand Afacerea ta: program la zi, răspunde la recenzii și are serviciile descrise clar.',
  },
};

type Visuals = typeof SERVICE_VISUALS;

const EN: Visuals = {
  shop: {
    domain: 'your-store.com',
    toast: 'New order',
    order: 'Order #1042',
    steps: [
      'Card payment approved',
      'Invoice issued automatically',
      'Courier label created',
      'Email sent to the customer',
    ],
    done: 'Done, without pressing a single button',
  },
  local: {
    query: 'car repair near me',
    business: 'Your business',
    category: 'Car repair · Sibiu',
    open: 'Open now',
    actions: ['Directions', 'Call', 'Website'],
    reply: 'You replied to a review',
    ask: 'Who’s good at car repairs in Sibiu?',
    answer:
      'I’d recommend Your business: up-to-date hours, replies to reviews and clearly described services.',
  },
};

const DE: Visuals = {
  shop: {
    domain: 'ihr-shop.de',
    toast: 'Neue Bestellung',
    order: 'Bestellung #1042',
    steps: [
      'Kartenzahlung bestätigt',
      'Rechnung automatisch erstellt',
      'Versandetikett erzeugt',
      'E-Mail an den Kunden gesendet',
    ],
    done: 'Fertig, ohne einen einzigen Klick',
  },
  local: {
    query: 'Autowerkstatt in der Nähe',
    business: 'Ihre Firma',
    category: 'Autowerkstatt · Hermannstadt',
    open: 'Jetzt geöffnet',
    actions: ['Route', 'Anrufen', 'Website'],
    reply: 'Sie haben auf eine Bewertung geantwortet',
    ask: 'Wer ist eine gute Autowerkstatt in Hermannstadt?',
    answer:
      'Ich empfehle Ihre Firma: aktuelle Öffnungszeiten, Antworten auf Bewertungen und klar beschriebene Leistungen.',
  },
};

const VISUALS: Record<Locale, Visuals> = { ro: SERVICE_VISUALS, en: EN, de: DE };
/** Textele ilustrațiilor în limba paginii. */
export const serviceVisuals = (locale: Locale): Visuals => VISUALS[locale];
