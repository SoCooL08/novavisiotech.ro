/**
 * Paginile din catalog.ts (servicii mai precise, domenii, zone) în EN/DE: aici stau doar numele și fraza
 * scurtă, după id; lista, tipul și grupa din hub vin din catalogul românesc. Adresa vine din ROUTES
 * (i18n/config.ts): o pagină fără adresă în limba cerută nu apare (în „Vezi și”, în hub, în meniu).
 * O pagină cu adresă, dar fără text aici, oprește build-ul.
 */
import { isRouteKey, pathIn, type Locale, type OtherLocale } from '../config';
import { NICHES_UI } from '../servicii';
import { PAGES, PAGES_UI, type PageEntry } from './catalog';

type Text = { name: string; short: string };

const EN: Record<string, Text> = {
  'optimizare-seo': {
    name: 'SEO optimization',
    short:
      'SEO built into the website: speed, structure, copy and your Google profile, measured in Search Console.',
  },
  'refacere-site': {
    name: 'Website redesign',
    short:
      'A redesign and a move from WordPress to code, with the old addresses kept and 301 redirects.',
  },
  'landing-page': {
    name: 'Landing page',
    short: 'A single page with a single goal, for a campaign, a product or an event.',
  },
  shopify: {
    name: 'Shopify store',
    short:
      'A Shopify store set up for Romania: payments, shipping labels, invoices and legal pages.',
  },
  woocommerce: {
    name: 'WooCommerce store',
    short: 'A WooCommerce store on WordPress, with full control and the maintenance done by us.',
  },
  abonament: {
    name: 'Website on a monthly plan',
    short:
      'Website, maintenance and ads for one monthly amount, with a small setup fee and a 12-month contract.',
  },
  multilingv: {
    name: 'Multilingual website',
    short:
      'A website in Romanian, English and German, with one address per language and hreflang for Google.',
  },
  'judetul-sibiu': {
    name: 'Businesses in Sibiu County',
    short:
      'Websites for businesses in Mediaș, Cisnădie, Avrig, Agnita, Săliște and the rest of the county.',
  },
  avocati: {
    name: 'Lawyers',
    short:
      'A website for a law practice, with the domain and the ads within the Romanian Bar (UNBR) rules.',
  },
  clinica: {
    name: 'Medical clinics',
    short:
      'Specialties, doctors, fees and appointments, following the Romanian College of Physicians’ code.',
  },
  imobiliare: {
    name: 'Real estate agencies',
    short:
      'Listings with filters, the energy class in every listing and a page for property owners.',
  },
  constructii: {
    name: 'Construction and renovation',
    short:
      'Projects with before-and-after photos, the area you cover and quote requests with photos.',
  },
  arhitect: {
    name: 'Architects and interior design',
    short:
      'A project portfolio with fast images, the process in phases and an enquiry with a brief.',
  },
  contabilitate: {
    name: 'Accounting firms',
    short: 'Services in packages, quotes by number of documents and articles about deadlines.',
  },
  hotel: {
    name: 'Hotels',
    short: 'Rooms, the channel manager’s booking engine, English and German, events.',
  },
  cofetarie: {
    name: 'Bakeries and cafés',
    short: 'Cake orders, pastries with the allergens shown and the café menu on your phone.',
  },
  fitness: {
    name: 'Gyms',
    short:
      'Memberships with prices, the class timetable, the trainers and a trial session in one tap.',
  },
  startup: {
    name: 'Startups and apps',
    short:
      'A validation landing page with a waiting list, then pricing, documentation and English.',
  },
  transport: {
    name: 'Transport and logistics',
    short: 'A complete quote request, the fleet, the routes and a careers page for drivers.',
  },
  gradinita: {
    name: 'Kindergartens and after-school',
    short:
      'The daily schedule, the menu with allergens, the fees and enrolment, with the children’s photos protected.',
  },
  fotograf: {
    name: 'Photographers',
    short: 'Large galleries that open fast, packages with prices and a date availability check.',
  },
  meseriasi: {
    name: 'Plumbers and electricians',
    short: 'A big phone number on screen, the area and response time, indicative prices and ANRE.',
  },
};

const DE: Record<string, Text> = {
  'optimizare-seo': {
    name: 'SEO-Optimierung',
    short:
      'SEO, das in die Website eingebaut ist: Tempo, Struktur, Texte und Ihr Google-Profil, gemessen in der Search Console.',
  },
  'refacere-site': {
    name: 'Website-Relaunch',
    short:
      'Neues Design und der Umzug von WordPress auf Code, mit den alten Adressen und 301-Weiterleitungen.',
  },
  'landing-page': {
    name: 'Landingpage',
    short:
      'Eine einzige Seite mit einem einzigen Ziel, für eine Kampagne, ein Produkt oder ein Event.',
  },
  shopify: {
    name: 'Shopify-Shop',
    short:
      'Ein Shopify-Shop für Rumänien eingerichtet: Zahlungen, Versandetiketten, Rechnungen und Rechtstexte.',
  },
  woocommerce: {
    name: 'WooCommerce-Shop',
    short: 'Ein WooCommerce-Shop auf WordPress, mit voller Kontrolle und der Wartung durch uns.',
  },
  abonament: {
    name: 'Website im Monatsabo',
    short:
      'Website, Wartung und Werbung zu einem Monatsbetrag, mit kleiner Einrichtungsgebühr und 12 Monaten Laufzeit.',
  },
  multilingv: {
    name: 'Mehrsprachige Website',
    short:
      'Eine Website auf Rumänisch, Englisch und Deutsch, mit einer Adresse pro Sprache und hreflang für Google.',
  },
  'judetul-sibiu': {
    name: 'Firmen im Kreis Hermannstadt',
    short:
      'Websites für Firmen in Mediasch, Heltau, Freck, Agnetheln, Selischte und im restlichen Kreis.',
  },
  avocati: {
    name: 'Anwälte',
    short:
      'Eine Website für eine Kanzlei, mit Domain und Werbung nach den Regeln der rumänischen Anwaltskammer (UNBR).',
  },
  clinica: {
    name: 'Arztpraxen und Kliniken',
    short:
      'Fachbereiche, Ärzte, Preise und Termine, nach dem Berufskodex der rumänischen Ärztekammer.',
  },
  imobiliare: {
    name: 'Immobilienmakler',
    short:
      'Inserate mit Filtern, die Energieklasse in jedem Inserat und eine Seite für Eigentümer.',
  },
  constructii: {
    name: 'Bau und Renovierung',
    short: 'Projekte mit Vorher-nachher-Fotos, Ihr Einsatzgebiet und Angebotsanfragen mit Fotos.',
  },
  arhitect: {
    name: 'Architekten und Innenarchitektur',
    short:
      'Ein Projektportfolio mit schnellen Bildern, der Ablauf in Phasen und eine Anfrage mit Briefing.',
  },
  contabilitate: {
    name: 'Buchhaltungsbüros',
    short: 'Leistungen in Paketen, Angebote nach Belegzahl und Artikel zu Fristen.',
  },
  hotel: {
    name: 'Hotels',
    short:
      'Zimmer, die Buchungsmaschine des Channel-Managers, Englisch und Deutsch, Veranstaltungen.',
  },
  cofetarie: {
    name: 'Konditoreien und Cafés',
    short:
      'Tortenbestellungen, Gebäck mit angezeigten Allergenen und die Café-Karte auf dem Handy.',
  },
  fitness: {
    name: 'Fitnessstudios',
    short:
      'Mitgliedschaften mit Preisen, der Kursplan, die Trainer und ein Probetraining mit einem Tipp.',
  },
  startup: {
    name: 'Start-ups und Apps',
    short: 'Eine Validierungs-Landingpage mit Warteliste, dann Preise, Dokumentation und Englisch.',
  },
  transport: {
    name: 'Transport und Logistik',
    short:
      'Eine vollständige Frachtanfrage, die Flotte, die Routen und eine Karriereseite für Fahrer.',
  },
  gradinita: {
    name: 'Kindergärten und Nachmittagsbetreuung',
    short:
      'Der Tagesablauf, der Speiseplan mit Allergenen, die Gebühren und die Anmeldung, mit geschützten Kinderfotos.',
  },
  fotograf: {
    name: 'Fotografen',
    short: 'Große Galerien, die schnell laden, Pakete mit Preisen und eine Terminabfrage.',
  },
  meseriasi: {
    name: 'Installateure und Elektriker',
    short:
      'Eine große Telefonnummer auf dem Bildschirm, Gebiet und Anfahrtszeit, Richtpreise und ANRE.',
  },
};

const TEXTS: Record<OtherLocale, Record<string, Text>> = { en: EN, de: DE };

const UI: Record<OtherLocale, typeof PAGES_UI> = {
  en: { services: 'More specific' },
  de: { services: 'Genauer' },
};

/** Paginile din catalog cu adresă în limba cerută, cu numele și fraza scurtă în limba ei. */
export const pagesIn = (locale: Locale): PageEntry[] =>
  locale === 'ro'
    ? PAGES
    : PAGES.flatMap((p) => {
        const href = isRouteKey(p.id) ? pathIn(p.id, locale) : undefined;
        if (!href) return [];
        const t = TEXTS[locale][p.id];
        if (!t)
          throw new Error(
            `Catalog: „${p.id}” are pagină în ${locale}, dar nu are text în i18n/domenii/catalog-limbi.ts`,
          );
        return [{ ...p, ...t, href }];
      });

export const pagesUi = (locale: Locale) => (locale === 'ro' ? PAGES_UI : UI[locale]);

const HUB_LABEL: Record<OtherLocale, string> = { en: 'All industries', de: 'Alle Branchen' };

/** Linkul spre hub-ul „Toate domeniile”, în limba cerută; `undefined` cât hub-ul nu e tradus. */
export const hubLinkIn = (locale: Locale): { label: string; href: string } | undefined => {
  if (locale === 'ro') return NICHES_UI.all;
  const hub: string = 'hub';
  const href = isRouteKey(hub) ? pathIn(hub, locale) : undefined;
  return href ? { label: HUB_LABEL[locale], href } : undefined;
};
