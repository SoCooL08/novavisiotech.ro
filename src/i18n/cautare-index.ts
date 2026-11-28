/**
 * Ce intră în indexul căutării rapide, pe limbă: numele grupelor, paginile care nu sunt în
 * catalog, cuvintele cu care oamenii caută paginile pe domenii și sugestiile de dinainte de a
 * scrie. Folosit doar la build (src/lib/cautare-index.ts); textele ferestrei sunt în cautare.ts.
 * Paginile și sugestiile sunt chei din ROUTES, deci adresa vine din config.ts în fiecare limbă.
 */
import type { Locale, RouteKey } from './config';
import type { SearchKind } from './cautare';

type Page = { key: RouteKey; t: string; d: string; k: string };

interface IndexTexts {
  groups: Record<SearchKind, string>;
  /** Eticheta din dreapta la unelte. */
  free: string;
  /** Cuvintele adăugate la fiecare pagină pe domenii („site creare”). */
  nicheBase: string;
  /** Descrierea și cuvintele intrării spre hub-ul „Toate domeniile”. */
  hub: { d: string; k: string };
  pages: Page[];
  /** Cuvinte cu care oamenii caută paginile pe domenii (după id-ul din NICHES). */
  nicheWords: Record<string, string>;
  suggestions: RouteKey[];
}

const SUGGESTIONS: RouteKey[] = [
  'calculator',
  'viteza',
  'web-design',
  'magazin',
  'pricing',
  'portfolio',
  'contact',
];

const RO: IndexTexts = {
  groups: {
    tool: 'Unelte',
    service: 'Servicii',
    plan: 'Pachete și prețuri',
    niche: 'Site-uri pentru',
    case: 'Proiecte',
    post: 'Articole',
    page: 'Pagini',
  },
  free: 'gratuit',
  nicheBase: 'site creare',
  hub: {
    d: 'Ce trebuie să conțină site-ul, pe domenii de activitate.',
    k: 'site creare domenii industrii meserii lista toate',
  },
  pages: [
    {
      key: 'pricing',
      t: 'Prețuri',
      d: 'Toate pachetele, cu prețurile publice și plata în 3 tranșe.',
      k: 'pret cost tarif pachete oferta',
    },
    {
      key: 'portfolio',
      t: 'Portofoliu',
      d: 'Site-urile și magazinele făcute de noi, cu rezultatele clienților.',
      k: 'proiecte lucrari clienti exemple',
    },
    {
      key: 'about',
      t: 'Despre noi',
      d: 'Cine suntem, cum lucrăm și cu ce tehnologie.',
      k: 'agentie echipa fondator sibiu',
    },
    {
      key: 'contact',
      t: 'Contact',
      d: 'WhatsApp, telefon, email, adresă și formular.',
      k: 'telefon email adresa formular whatsapp program',
    },
    {
      key: 'blog',
      t: 'Blog',
      d: 'Ghiduri practice despre site-uri, reclame și social media.',
      k: 'articole ghiduri sfaturi',
    },
    {
      key: 'legal',
      t: 'Termeni și confidențialitate',
      d: 'Termeni, date personale și cookie-uri.',
      k: 'gdpr cookie confidentialitate termeni conditii anpc',
    },
  ],
  nicheWords: {
    'service-auto': 'mecanic atelier auto vulcanizare programari',
    productie: 'fabrica b2b industrie productie',
    pensiune: 'cazare hotel turism rezervari agroturism',
    restaurant: 'meniu livrare mancare comenzi bistro',
    stomatologic: 'dentist clinica dentara stomatolog medic',
    beauty: 'salon gene unghii cosmetica coafor',
    brasov: 'brasov',
    romania: 'national toata tara',
  },
  suggestions: SUGGESTIONS,
};

const EN: IndexTexts = {
  groups: {
    tool: 'Tools',
    service: 'Services',
    plan: 'Packages and prices',
    niche: 'Websites for',
    case: 'Projects',
    post: 'Articles',
    page: 'Pages',
  },
  free: 'free',
  nicheBase: 'website build',
  hub: {
    d: 'What the website should include, by industry.',
    k: 'website build industries trades list all',
  },
  pages: [
    {
      key: 'pricing',
      t: 'Pricing',
      d: 'All packages, with public prices and payment in 3 installments.',
      k: 'price cost rates packages offer quote',
    },
    {
      key: 'portfolio',
      t: 'Portfolio',
      d: 'The websites and stores we’ve built, with our clients’ results.',
      k: 'projects work clients examples case studies',
    },
    {
      key: 'about',
      t: 'About us',
      d: 'Who we are, how we work and what technology we use.',
      k: 'agency team founder sibiu',
    },
    {
      key: 'contact',
      t: 'Contact',
      d: 'WhatsApp, phone, email, address and form.',
      k: 'phone email address form whatsapp hours',
    },
    {
      key: 'blog',
      t: 'Blog',
      d: 'Practical guides about websites, ads and social media.',
      k: 'articles guides tips',
    },
    {
      key: 'legal',
      t: 'Terms and privacy',
      d: 'Terms, personal data and cookies.',
      k: 'gdpr cookies privacy terms conditions',
    },
  ],
  nicheWords: {
    'service-auto': 'mechanic garage car tyres appointments',
    productie: 'factory b2b industry manufacturing',
    pensiune: 'accommodation hotel tourism bookings b&b',
    restaurant: 'menu delivery food orders bistro',
    stomatologic: 'dentist dental clinic doctor',
    beauty: 'salon lashes nails cosmetics hairdresser',
    brasov: 'brasov',
    romania: 'national whole country',
  },
  suggestions: SUGGESTIONS,
};

const DE: IndexTexts = {
  groups: {
    tool: 'Tools',
    service: 'Leistungen',
    plan: 'Pakete und Preise',
    niche: 'Websites für',
    case: 'Projekte',
    post: 'Artikel',
    page: 'Seiten',
  },
  free: 'kostenlos',
  nicheBase: 'website erstellen',
  hub: {
    d: 'Was die Website enthalten sollte, nach Branche.',
    k: 'website erstellen branchen gewerbe liste alle',
  },
  pages: [
    {
      key: 'pricing',
      t: 'Preise',
      d: 'Alle Pakete, mit öffentlichen Preisen und Zahlung in 3 Raten.',
      k: 'preis kosten tarif pakete angebot',
    },
    {
      key: 'portfolio',
      t: 'Referenzen',
      d: 'Die Websites und Shops, die wir gebaut haben, mit den Ergebnissen der Kunden.',
      k: 'projekte arbeiten kunden beispiele portfolio',
    },
    {
      key: 'about',
      t: 'Über uns',
      d: 'Wer wir sind, wie wir arbeiten und mit welcher Technologie.',
      k: 'agentur team gründer hermannstadt sibiu',
    },
    {
      key: 'contact',
      t: 'Kontakt',
      d: 'WhatsApp, Telefon, E-Mail, Adresse und Formular.',
      k: 'telefon email adresse formular whatsapp zeiten',
    },
    {
      key: 'blog',
      t: 'Blog',
      d: 'Praktische Leitfäden zu Websites, Werbung und Social Media.',
      k: 'artikel leitfäden tipps ratgeber',
    },
    {
      key: 'legal',
      t: 'AGB und Datenschutz',
      d: 'Bedingungen, personenbezogene Daten und Cookies.',
      k: 'dsgvo gdpr cookies datenschutz agb impressum bedingungen',
    },
  ],
  nicheWords: {
    'service-auto': 'mechaniker werkstatt auto reifen termine kfz',
    productie: 'fabrik b2b industrie produktion hersteller',
    pensiune: 'unterkunft hotel tourismus buchungen ferienhaus',
    restaurant: 'speisekarte lieferung essen bestellungen bistro',
    stomatologic: 'zahnarzt zahnklinik praxis arzt',
    beauty: 'salon wimpern nägel kosmetik friseur',
    brasov: 'brasov kronstadt',
    romania: 'national ganzes land',
  },
  suggestions: SUGGESTIONS,
};

const TEXTS: Record<Locale, IndexTexts> = { ro: RO, en: EN, de: DE };
/** Ce intră în index în limba cerută. */
export const indexTexts = (locale: Locale): IndexTexts => TEXTS[locale];
