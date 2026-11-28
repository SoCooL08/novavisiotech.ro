/**
 * /calculator-buget-reclame/: din bugetul lunar de reclame (Google sau Meta) ies clicurile, cererile,
 * costul unei cereri și, dacă omul știe cât valorează un client, venitul estimat. Totul în browser
 * (scripts/reclame.ts). Cifrele de pornire sunt presupuneri spuse deschis, nu medii de piață; taxa
 * noastră vine din i18n/pricing.ts (prețul pachetului sau 15% din buget, cea mai mare valoare).
 * În 3 limbi; paritatea e verificată la build. În textele din `client`, {x} e o valoare.
 */
import type { Locale } from './config';
import { assertParity } from './parity';

const RO = {
  meta: {
    title: 'Calculator buget reclame Google și Facebook | Nova Visio Tech',
    description:
      'Calculează gratuit ce aduce bugetul tău de reclame pe Google sau Facebook: clicuri, cereri, cost pe cerere și venit estimat. Cu presupunerile la vedere.',
  },
  crumb: { label: 'Calculator buget reclame', href: '/calculator-buget-reclame/' },
  schema: {
    name: 'Calculator de buget pentru reclame',
    description: 'Estimează clicurile, cererile și costul pe cerere pentru un buget de reclame.',
  },
  hero: {
    eyebrow: 'Unealtă gratuită · Reclame',
    title: 'Ce aduce bugetul tău',
    accent: 'de reclame, în cifre.',
    lead: 'Alegi platforma și bugetul lunar, iar calculatorul îți arată câte clicuri și câte cereri să aștepți și cât te costă o cerere. Pornim de la presupuneri spuse deschis, pe care le poți schimba cu cifrele tale.',
  },
  form: {
    platform: 'Unde faci reclamă',
    platforms: { google: 'Google (căutări)', meta: 'Facebook și Instagram' },
    budget: 'Bugetul de reclame pe lună',
    cpc: 'Cost pe clic (€)',
    conv: 'Din 100 de vizitatori, câți îți cer o ofertă',
    close: 'Din 10 cereri, câte devin clienți',
    value: 'Cât valorează un client nou (€, opțional)',
    assumptions:
      'Cifrele de pornire sunt presupuneri, nu medii de piață: la Google, 0,60 € pe clic și 5 cereri la 100 de vizitatori; la Meta, 0,30 € pe clic și 2 la 100. După prima lună de campanie, le vezi pe cele reale în cont.',
  },
  result: {
    eyebrow: 'Estimarea',
    clicks: 'clicuri pe lună',
    leads: 'cereri pe lună',
    cpl: 'cost pe cerere',
    customers: 'clienți noi pe lună',
    revenue: 'venit estimat pe lună',
    fee: 'Administrarea campaniei (taxa noastră)',
    total: 'Total pe lună: bugetul plus administrarea',
    note: 'Sunt estimări: în realitate, rezultatele variază de la o lună la alta, mai ales la început.',
  },
  faq: {
    eyebrow: '[01] · Întrebări',
    title: { main: 'Ce să știi', accent: 'despre buget.' },
    items: [
      {
        q: 'De ce recomandați minimum 800 € pe lună?',
        a: 'Sub acest prag, campania adună prea puține clicuri și conversii ca să știm ce funcționează. Plătești pentru ghicit. Dacă bugetul e mai mic, e mai bine să începi cu site-ul și cu profilul de Google.',
      },
      {
        q: 'Bugetul îl plătesc vouă?',
        a: 'Nu. Bugetul îl plătești direct la Google sau Meta, cu cardul tău, în contul tău. Nouă ne plătești doar administrarea campaniei.',
      },
      {
        q: 'De unde iau costul pe clic real?',
        a: 'Google îl estimează în Planificatorul de cuvinte cheie, iar după prima lună de campanie îl vezi exact în cont. La Meta, costul pe clic depinde mult de reclamă: una bună poate costa de câteva ori mai puțin.',
      },
      {
        q: 'Google sau Facebook?',
        a: 'Google aduce oameni care deja caută ce vinzi, deci cererile vin mai repede. Facebook și Instagram creează cerere: merg bine pentru produse vizuale și oferte noi.',
      },
    ],
  },
  cta: {
    eyebrow: 'Vrei cifre reale?',
    title: 'Îți facem un plan de campanie.',
    text: 'Ne spui ce vinzi și unde, iar noi îți spunem bugetul realist, cuvintele cheie și ce să aștepți în prima lună, gratuit și fără obligații.',
    message: 'Salut! Am folosit calculatorul de buget și aș vrea un plan de campanie.',
  },
  client: {
    warnLow:
      'Sub 800 € pe lună, campania nu adună destule date ca să fie optimizată. Recomandarea noastră: minimum 800 €.',
    feeNote: '{x} sau 15% din buget, se aplică valoarea mai mare',
  },
};

export type ReclameContent = typeof RO;

const EN: ReclameContent = {
  meta: {
    title: 'Google & Facebook ad budget calculator | Nova Visio Tech',
    description:
      'Work out for free what your ad budget brings on Google or Facebook: clicks, enquiries, cost per enquiry and estimated revenue. With the assumptions in plain sight.',
  },
  crumb: { label: 'Ad budget calculator', href: '/en/ad-budget-calculator/' },
  schema: {
    name: 'Ad budget calculator',
    description: 'Estimates clicks, enquiries and cost per enquiry for an ad budget.',
  },
  hero: {
    eyebrow: 'Free tool · Ads',
    title: 'What your ad budget',
    accent: 'brings, in numbers.',
    lead: 'Pick the platform and your monthly budget, and the calculator shows how many clicks and enquiries to expect and what an enquiry costs you. We start from assumptions stated in plain sight, which you can swap for your own numbers.',
  },
  form: {
    platform: 'Where you advertise',
    platforms: { google: 'Google (search)', meta: 'Facebook and Instagram' },
    budget: 'Monthly ad budget',
    cpc: 'Cost per click (€)',
    conv: 'Out of 100 visitors, how many ask for a quote',
    close: 'Out of 10 enquiries, how many become customers',
    value: 'What a new customer is worth (€, optional)',
    assumptions:
      'The starting numbers are assumptions, not market averages: on Google, €0.60 per click and 5 enquiries per 100 visitors; on Meta, €0.30 per click and 2 per 100. After the first month of a campaign you see the real ones in your account.',
  },
  result: {
    eyebrow: 'The estimate',
    clicks: 'clicks a month',
    leads: 'enquiries a month',
    cpl: 'cost per enquiry',
    customers: 'new customers a month',
    revenue: 'estimated revenue a month',
    fee: 'Campaign management (our fee)',
    total: 'Total a month: budget plus management',
    note: 'These are estimates: in reality results vary from month to month, especially at the start.',
  },
  faq: {
    eyebrow: '[01] · Questions',
    title: { main: 'What to know', accent: 'about your budget.' },
    items: [
      {
        q: 'Why do you recommend at least €800 a month?',
        a: 'Below that, a campaign gathers too few clicks and conversions to know what works. You pay for guesswork. If your budget is smaller, start with your website and your Google profile.',
      },
      {
        q: 'Do I pay the budget to you?',
        a: 'No. You pay the budget directly to Google or Meta, with your card, in your own account. You only pay us for managing the campaign.',
      },
      {
        q: 'Where do I get the real cost per click?',
        a: 'Google estimates it in Keyword Planner, and after the first month of a campaign you see it exactly in your account. On Meta, the cost per click depends a lot on the ad: a good one can cost several times less.',
      },
      {
        q: 'Google or Facebook?',
        a: 'Google brings people already searching for what you sell, so enquiries come faster. Facebook and Instagram create demand: they work well for visual products and new offers.',
      },
    ],
  },
  cta: {
    eyebrow: 'Want real numbers?',
    title: 'We’ll make you a campaign plan.',
    text: 'Tell us what you sell and where, and we’ll tell you the realistic budget, the keywords and what to expect in the first month, free and with no strings attached.',
    message: 'Hi! I used the budget calculator and I’d like a campaign plan.',
  },
  client: {
    warnLow:
      'Below €800 a month, a campaign doesn’t gather enough data to be optimised. Our recommendation: at least €800.',
    feeNote: '{x} or 15% of the budget, whichever is higher',
  },
};

const DE: ReclameContent = {
  meta: {
    title: 'Werbebudget-Rechner für Google und Facebook | Nova Visio Tech',
    description:
      'Berechnen Sie kostenlos, was Ihr Werbebudget auf Google oder Facebook bringt: Klicks, Anfragen, Kosten pro Anfrage und geschätzten Umsatz. Mit offenen Annahmen.',
  },
  crumb: { label: 'Werbebudget-Rechner', href: '/de/werbebudget-rechner/' },
  schema: {
    name: 'Werbebudget-Rechner',
    description: 'Schätzt Klicks, Anfragen und Kosten pro Anfrage für ein Werbebudget.',
  },
  hero: {
    eyebrow: 'Kostenloses Tool · Werbung',
    title: 'Was Ihr Werbebudget bringt,',
    accent: 'in Zahlen.',
    lead: 'Wählen Sie die Plattform und Ihr monatliches Budget, und der Rechner zeigt, wie viele Klicks und Anfragen Sie erwarten können und was eine Anfrage kostet. Wir starten mit offen genannten Annahmen, die Sie durch Ihre eigenen Zahlen ersetzen können.',
  },
  form: {
    platform: 'Wo Sie werben',
    platforms: { google: 'Google (Suche)', meta: 'Facebook und Instagram' },
    budget: 'Monatliches Werbebudget',
    cpc: 'Kosten pro Klick (€)',
    conv: 'Von 100 Besuchern: Wie viele fragen ein Angebot an',
    close: 'Von 10 Anfragen: Wie viele werden Kunden',
    value: 'Was ein Neukunde wert ist (€, optional)',
    assumptions:
      'Die Startwerte sind Annahmen, keine Marktdurchschnitte: bei Google 0,60 € pro Klick und 5 Anfragen pro 100 Besucher, bei Meta 0,30 € pro Klick und 2 pro 100. Nach dem ersten Kampagnenmonat sehen Sie die echten Werte im Konto.',
  },
  result: {
    eyebrow: 'Die Schätzung',
    clicks: 'Klicks pro Monat',
    leads: 'Anfragen pro Monat',
    cpl: 'Kosten pro Anfrage',
    customers: 'Neukunden pro Monat',
    revenue: 'geschätzter Umsatz pro Monat',
    fee: 'Kampagnenbetreuung (unser Honorar)',
    total: 'Gesamt pro Monat: Budget plus Betreuung',
    note: 'Das sind Schätzungen: In der Praxis schwanken die Ergebnisse von Monat zu Monat, vor allem am Anfang.',
  },
  faq: {
    eyebrow: '[01] · Fragen',
    title: { main: 'Was Sie über', accent: 'Ihr Budget wissen sollten.' },
    items: [
      {
        q: 'Warum empfehlen Sie mindestens 800 € pro Monat?',
        a: 'Darunter sammelt eine Kampagne zu wenige Klicks und Conversions, um zu wissen, was funktioniert. Sie zahlen fürs Raten. Ist Ihr Budget kleiner, beginnen Sie besser mit Website und Google-Profil.',
      },
      {
        q: 'Zahle ich das Budget an Sie?',
        a: 'Nein. Das Budget zahlen Sie direkt an Google oder Meta, mit Ihrer Karte, in Ihrem eigenen Konto. Uns zahlen Sie nur die Kampagnenbetreuung.',
      },
      {
        q: 'Woher bekomme ich die echten Kosten pro Klick?',
        a: 'Google schätzt sie im Keyword-Planer, und nach dem ersten Kampagnenmonat sehen Sie sie genau im Konto. Bei Meta hängen die Kosten pro Klick stark von der Anzeige ab: Eine gute kann ein Vielfaches weniger kosten.',
      },
      {
        q: 'Google oder Facebook?',
        a: 'Google bringt Menschen, die bereits suchen, was Sie verkaufen, deshalb kommen Anfragen schneller. Facebook und Instagram schaffen Nachfrage: Sie funktionieren gut für visuelle Produkte und neue Angebote.',
      },
    ],
  },
  cta: {
    eyebrow: 'Möchten Sie echte Zahlen?',
    title: 'Wir erstellen Ihnen einen Kampagnenplan.',
    text: 'Sagen Sie uns, was Sie wo verkaufen, und wir nennen Ihnen das realistische Budget, die Keywords und was Sie im ersten Monat erwarten können, kostenlos und unverbindlich.',
    message: 'Hallo! Ich habe den Budgetrechner benutzt und hätte gern einen Kampagnenplan.',
  },
  client: {
    warnLow:
      'Unter 800 € pro Monat sammelt eine Kampagne nicht genug Daten für die Optimierung. Unsere Empfehlung: mindestens 800 €.',
    feeNote: '{x} oder 15 % des Budgets, je nachdem, was höher ist',
  },
};

const RECLAME: Record<Locale, ReclameContent> = { ro: RO, en: EN, de: DE };
for (const l of ['en', 'de'] as const) assertParity(RO, RECLAME[l], l, 'reclame');

export const reclame = (locale: Locale): ReclameContent => RECLAME[locale];
/** Ce ajunge în browser: textele plus prețurile pachetelor (numere) și formatul banilor. */
export type ReclameClient = ReclameContent['client'] & {
  locale: Locale;
  fee: { google: number; meta: number; share: number };
};
