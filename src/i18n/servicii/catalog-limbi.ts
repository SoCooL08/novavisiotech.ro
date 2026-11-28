/**
 * Catalogul (servicii, domenii, unelte) în fiecare limbă. Lista, ordinea, iconițele și prețurile
 * vin din catalogul românesc (./index.ts); aici stau doar textele EN/DE, după id. Adresa vine din
 * ROUTES (i18n/config.ts): o intrare a cărei pagină nu e tradusă nu apare în limba respectivă
 * (meniu, footer, „Vezi și”). O intrare nouă în română fără text aici oprește build-ul doar dacă
 * pagina ei are deja adresă EN/DE.
 */
import { pathIn, isRouteKey, type Locale, type OtherLocale } from '../config';
import { localizePrice } from '../format';
import {
  NICHES,
  NICHES_UI,
  SERVICES,
  SERVICES_UI,
  TOOLS,
  TOOLS_UI,
  type NicheEntry,
  type ServiceEntry,
  type ToolEntry,
} from './index';

type Texts = {
  services: Record<string, { name: string; short: string }>;
  niches: Record<string, string>;
  tools: Record<string, { name: string; short: string }>;
  nichesTitle: string;
  toolsTitle: string;
  ui: typeof SERVICES_UI;
};

const EN: Texts = {
  services: {
    'web-design': {
      name: 'Business websites',
      short: 'Coded from scratch, fast on mobile, built to bring in enquiries.',
    },
    magazin: {
      name: 'Online stores',
      short: 'Payments, couriers, automatic invoicing, on Shopify or WooCommerce.',
    },
    'google-ads': {
      name: 'Google Ads',
      short: 'Show up first for people already searching for you, without wasted clicks.',
    },
    'meta-ads': {
      name: 'Facebook and Instagram Ads',
      short: 'You build demand: ads that stop the scroll.',
    },
    'social-media': {
      name: 'Social media',
      short: 'Reels and posts: idea, filming, editing, publishing.',
    },
    mentenanta: {
      name: 'Website maintenance',
      short: 'Backups, updates, security and changes, month after month.',
    },
    'vizibil-local': {
      name: 'Local Visibility',
      short: 'Your Google profile and what ChatGPT says about you, in 3 days.',
    },
    aplicatii: {
      name: 'Custom apps',
      short: 'iOS, Android and web, built like Mai e loc? and Azi Pot.',
    },
  },
  niches: {
    'service-auto': 'Car repair shops',
    productie: 'Manufacturers',
    pensiune: 'Guesthouses',
    restaurant: 'Restaurants',
    stomatologic: 'Dental clinics',
    beauty: 'Beauty salons',
    brasov: 'Businesses in Brașov',
    romania: 'Businesses across Romania',
  },
  tools: {
    calculator: {
      name: 'Price calculator',
      short: 'See the price on the spot, in full or in 3 installments.',
    },
    viteza: { name: 'Website speed test', short: 'Your website’s Google PageSpeed score, free.' },
    qr: { name: 'Google review QR code', short: 'The QR code and a counter card, ready to print.' },
    domeniu: {
      name: '.ro domain check',
      short: 'Find out on the spot whether your domain is free.',
    },
    audit: { name: 'Free SEO audit', short: '14 checks on your home page, with what to fix.' },
    buget: {
      name: 'Ad budget calculator',
      short: 'What your ad budget brings: clicks, enquiries, cost.',
    },
  },
  nichesTitle: 'Websites for',
  toolsTitle: 'Free tools',
  ui: {
    menuLabel: 'Services',
    menuToggle: 'Show services',
    menuAll: 'All services',
    menuPricing: 'See all prices',
    featured: {
      eyebrow: 'Got an app idea?',
      title: 'In 20 minutes we’ll tell you whether it’s worth it and what it would look like.',
      text: 'An app, a website or just a good form: you get an honest recommendation, free. We build the way we built Mai e loc? and Azi Pot.',
      cta: 'Tell us your idea',
      message: 'Hi! I have an app idea and would like a 20-minute call.',
    },
    guide: 'Read the guide',
    yes: 'Yes',
    no: 'No',
  },
};

const DE: Texts = {
  services: {
    'web-design': {
      name: 'Firmen-Websites',
      short: 'Von Grund auf programmiert, schnell auf dem Handy, gebaut für Anfragen.',
    },
    magazin: {
      name: 'Onlineshops',
      short: 'Zahlungen, Versand, automatische Rechnungen, auf Shopify oder WooCommerce.',
    },
    'google-ads': {
      name: 'Google Ads',
      short: 'Ganz oben, wenn Leute Sie schon suchen – ohne verschenkte Klicks.',
    },
    'meta-ads': {
      name: 'Facebook- und Instagram-Werbung',
      short: 'Nachfrage wecken: Anzeigen, die beim Scrollen auffallen.',
    },
    'social-media': {
      name: 'Social Media',
      short: 'Reels und Posts: Idee, Dreh, Schnitt, Veröffentlichung.',
    },
    mentenanta: {
      name: 'Website-Wartung',
      short: 'Backups, Updates, Sicherheit und Änderungen, Monat für Monat.',
    },
    'vizibil-local': {
      name: 'Lokale Sichtbarkeit',
      short: 'Ihr Google-Profil und was ChatGPT über Sie sagt – fertig in 3 Tagen.',
    },
    aplicatii: {
      name: 'Apps nach Maß',
      short: 'iOS, Android und Web, gebaut wie Mai e loc? und Azi Pot.',
    },
  },
  niches: {
    'service-auto': 'Autowerkstätten',
    productie: 'Produktionsbetriebe',
    pensiune: 'Pensionen',
    restaurant: 'Restaurants',
    stomatologic: 'Zahnarztpraxen',
    beauty: 'Kosmetikstudios',
    brasov: 'Firmen in Kronstadt (Brașov)',
    romania: 'Firmen in ganz Rumänien',
  },
  tools: {
    calculator: {
      name: 'Preisrechner',
      short: 'Sofort sehen, was es kostet, komplett oder in 3 Raten.',
    },
    viteza: {
      name: 'Website-Speedtest',
      short: 'Der Google-PageSpeed-Wert Ihrer Website, kostenlos.',
    },
    qr: {
      name: 'QR-Code für Google-Bewertungen',
      short: 'QR-Code und Thekenkarte, druckfertig.',
    },
    domeniu: {
      name: '.ro-Domain-Check',
      short: 'Sofort sehen, ob Ihre Domain frei ist.',
    },
    audit: {
      name: 'Kostenloser SEO-Check',
      short: '14 Prüfungen der Startseite, mit Lösungen.',
    },
    buget: {
      name: 'Werbebudget-Rechner',
      short: 'Was Ihr Werbebudget bringt: Klicks, Anfragen, Kosten.',
    },
  },
  nichesTitle: 'Websites für',
  toolsTitle: 'Kostenlose Tools',
  ui: {
    menuLabel: 'Leistungen',
    menuToggle: 'Leistungen anzeigen',
    menuAll: 'Alle Leistungen',
    menuPricing: 'Alle Preise ansehen',
    featured: {
      eyebrow: 'Sie haben eine App-Idee?',
      title: 'Wir sagen Ihnen in 20 Minuten, ob sie sich lohnt und wie sie aussehen würde.',
      text: 'App, Website oder nur ein gutes Formular: Sie bekommen eine ehrliche Empfehlung, kostenlos. Wir bauen so wie Mai e loc? und Azi Pot.',
      cta: 'Idee schildern',
      message: 'Hallo! Ich habe eine App-Idee und würde gern 20 Minuten mit Ihnen sprechen.',
    },
    guide: 'Ratgeber lesen',
    yes: 'Ja',
    no: 'Nein',
  },
};

const TEXTS: Record<OtherLocale, Texts> = { en: EN, de: DE };

/** Adresa unei intrări din catalog în limba cerută; `undefined` dacă pagina nu e tradusă. */
const hrefOf = (id: string, locale: OtherLocale) =>
  isRouteKey(id) ? pathIn(id, locale) : undefined;

const missing = (what: string, id: string, locale: Locale): never => {
  throw new Error(
    `Catalog: „${id}” (${what}) are pagină în ${locale}, dar nu are text în i18n/servicii/catalog-limbi.ts`,
  );
};

/** Serviciile cu pagină în limba cerută, cu numele, descrierea și prețul în limba ei. */
export const servicesIn = (locale: Locale): ServiceEntry[] =>
  locale === 'ro'
    ? SERVICES
    : SERVICES.flatMap((s) => {
        const href = hrefOf(s.id, locale);
        if (!href) return [];
        const t = TEXTS[locale].services[s.id] ?? missing('serviciu', s.id, locale);
        return [{ ...s, ...t, href, from: localizePrice(s.from, locale) }];
      });

export const nichesIn = (locale: Locale): NicheEntry[] =>
  locale === 'ro'
    ? NICHES
    : NICHES.flatMap((x) => {
        const href = hrefOf(x.id, locale);
        if (!href) return [];
        return [
          { ...x, href, name: TEXTS[locale].niches[x.id] ?? missing('domeniu', x.id, locale) },
        ];
      });

export const toolsIn = (locale: Locale): ToolEntry[] =>
  locale === 'ro'
    ? TOOLS
    : TOOLS.flatMap((x) => {
        const href = hrefOf(x.id, locale);
        if (!href) return [];
        return [{ ...x, href, ...(TEXTS[locale].tools[x.id] ?? missing('unealtă', x.id, locale)) }];
      });

/** Textele mega-meniului, ale blocului „Vezi și” și ale tabelelor, pe limbă. */
export const catalogUi = (locale: Locale) =>
  locale === 'ro'
    ? { ...SERVICES_UI, nichesTitle: NICHES_UI.title, toolsTitle: TOOLS_UI.title }
    : {
        ...TEXTS[locale].ui,
        nichesTitle: TEXTS[locale].nichesTitle,
        toolsTitle: TEXTS[locale].toolsTitle,
      };
