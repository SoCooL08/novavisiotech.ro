import { pathIn, ROUTES, type Locale, type RouteKey } from './config';

/**
 * Textele interfeței (header, meniu, bara de jos, footer, 404), pe limbi. Linkurile spun pagina
 * (cheia din ROUTES), nu adresa: adresa vine din ROUTES, în limba paginii. Un link spre o pagină
 * netradusă duce la secțiunea `hash` a primei pagini sau, fără `hash`, nu apare.
 */
export interface NavLink {
  label: string;
  key: RouteKey;
  /** Secțiunea primei pagini, cât timp pagina nu există în limba respectivă. */
  hash?: string;
}

/** Adresa unui link din meniu sau footer, în limba cerută; `undefined` = linkul nu apare. */
export const navHref = (link: NavLink, locale: Locale): string | undefined =>
  pathIn(link.key, locale) ?? (link.hash ? `${ROUTES.home[locale]}#${link.hash}` : undefined);

/** Linkurile care există în limba cerută, cu adresa lor. */
export const navLinks = (links: NavLink[], locale: Locale) =>
  links.flatMap((l) => {
    const href = navHref(l, locale);
    return href ? [{ ...l, href }] : [];
  });

export interface UiStrings {
  skip: string;
  homeAria: string;
  nav: NavLink[];
  navAria: string;
  cta: string;
  menuOpen: string;
  menuClose: string;
  menuTitle: string;
  menuAria: string;
  whatsapp: string;
  call: string;
  /** Bara de jos pe paginile de aplicații (pagina serviciului și cele două aplicații). */
  idea: { label: string; message: string };
  toTop: string;
  language: string;
  breadcrumb: { aria: string; home: string };
  suggest: { aria: string; text: string; cta: string; close: string };
  footer: { about: string; columns: { title: string; links: NavLink[] }[]; legal: string };
  notFound: {
    title: string;
    eyebrow: string;
    h1: string;
    h1Accent: string;
    text: string;
    home: string;
  };
}

const STRINGS: Record<Locale, UiStrings> = {
  ro: {
    skip: 'Sari la conținut',
    homeAria: 'Nova Visio Tech, pagina principală',
    nav: [
      { label: 'Servicii', key: 'web-design' },
      { label: 'Portofoliu', key: 'portfolio' },
      { label: 'Laborator', key: 'laborator' },
      { label: 'Prețuri', key: 'pricing' },
      { label: 'Blog', key: 'blog' },
      { label: 'Contact', key: 'contact' },
    ],
    navAria: 'Principal',
    cta: 'Cere ofertă',
    menuOpen: 'Deschide meniul',
    menuClose: 'Închide meniul',
    menuTitle: 'Meniu',
    menuAria: 'Meniu mobil',
    whatsapp: 'Scrie-ne pe WhatsApp',
    call: 'Sună',
    idea: {
      label: 'Spune-ne ideea',
      message: 'Salut! Am o idee de aplicație și aș vrea să vorbim 20 de minute.',
    },
    toTop: 'Înapoi sus',
    language: 'Limba',
    breadcrumb: { aria: 'Cale de navigare', home: 'Acasă' },
    suggest: {
      aria: 'Sugestie de limbă',
      text: 'Site-ul nostru este disponibil și în limba română.',
      cta: 'Treci pe română',
      close: 'Închide',
    },
    footer: {
      about:
        'Agenție de web design și marketing din Sibiu. Site-uri rapide, reclame și conținut care aduc clienți reali.',
      columns: [
        {
          title: 'Servicii',
          links: [
            { label: 'Site-uri de prezentare', key: 'web-design' },
            { label: 'Magazine online', key: 'magazin' },
            { label: 'Google Ads', key: 'google-ads' },
            { label: 'Facebook și Instagram Ads', key: 'meta-ads' },
            { label: 'Social media', key: 'social-media' },
            { label: 'Mentenanță web', key: 'mentenanta' },
            { label: 'Vizibil local (Google + ChatGPT)', key: 'vizibil-local' },
          ],
        },
        {
          title: 'Agenția',
          links: [
            { label: 'Portofoliu', key: 'portfolio' },
            { label: 'Laborator', key: 'laborator' },
            { label: 'Prețuri', key: 'pricing' },
            { label: 'Calculator de preț', key: 'calculator' },
            { label: 'Despre noi', key: 'about' },
            { label: 'Fondatorul', key: 'fondator' },
            { label: 'Blog', key: 'blog' },
            { label: 'Test viteză site', key: 'viteza' },
            { label: 'Contact', key: 'contact' },
          ],
        },
        {
          title: 'Site-uri pentru',
          links: [
            { label: 'Service auto', key: 'service-auto' },
            { label: 'Firme de producție', key: 'productie' },
            { label: 'Pensiuni', key: 'pensiune' },
            { label: 'Restaurante', key: 'restaurant' },
            { label: 'Cabinete stomatologice', key: 'stomatologic' },
            { label: 'Saloane beauty', key: 'beauty' },
            { label: 'Afaceri din Brașov', key: 'brasov' },
            { label: 'Afaceri din toată țara', key: 'romania' },
          ],
        },
      ],
      legal: 'Termeni, confidențialitate și cookie-uri',
    },
    notFound: {
      title: 'Pagina nu există | Nova Visio Tech',
      eyebrow: 'Eroare 404',
      h1: 'Pagina asta nu există.',
      h1Accent: 'Sau s-a mutat.',
      text: 'Poate adresa are o greșeală sau pagina are acum alt nume. Caută ce ai nevoie cu lupa de sus (Ctrl K) sau scrie-ne pe WhatsApp și te ajutăm.',
      home: 'Înapoi la prima pagină',
    },
  },
  en: {
    skip: 'Skip to content',
    homeAria: 'Nova Visio Tech, home page',
    nav: [
      { label: 'Services', key: 'web-design', hash: 'servicii' },
      { label: 'Portfolio', key: 'portfolio', hash: 'portofoliu' },
      { label: 'Lab', key: 'laborator' },
      { label: 'Pricing', key: 'pricing', hash: 'preturi' },
      { label: 'Blog', key: 'blog' },
      { label: 'Contact', key: 'contact', hash: 'contact-rapid' },
    ],
    navAria: 'Main',
    cta: 'Get a quote',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    menuTitle: 'Menu',
    menuAria: 'Mobile menu',
    whatsapp: 'Message us on WhatsApp',
    call: 'Call',
    idea: {
      label: 'Tell us your idea',
      message: 'Hi! I have an app idea and would like a 20-minute call.',
    },
    toTop: 'Back to top',
    language: 'Language',
    breadcrumb: { aria: 'Breadcrumb', home: 'Home' },
    suggest: {
      aria: 'Language suggestion',
      text: 'Our website is also available in English.',
      cta: 'Switch to English',
      close: 'Close',
    },
    footer: {
      about:
        'Web design and marketing agency in Sibiu, Romania. Fast websites, ads and content that bring in real clients.',
      columns: [
        {
          title: 'Services',
          links: [
            { label: 'Business websites', key: 'web-design', hash: 'servicii' },
            { label: 'Online stores', key: 'magazin' },
            { label: 'Google Ads', key: 'google-ads' },
            { label: 'Facebook and Instagram Ads', key: 'meta-ads' },
            { label: 'Social media', key: 'social-media', hash: 'reels' },
            { label: 'Website maintenance', key: 'mentenanta' },
            { label: 'Local Visibility (Google + ChatGPT)', key: 'vizibil-local' },
          ],
        },
        {
          title: 'Agency',
          links: [
            { label: 'Portfolio', key: 'portfolio', hash: 'portofoliu' },
            { label: 'Lab', key: 'laborator' },
            { label: 'Pricing', key: 'pricing', hash: 'preturi' },
            { label: 'Price calculator', key: 'calculator' },
            { label: 'About us', key: 'about', hash: 'proces' },
            { label: 'Founder', key: 'fondator' },
            { label: 'Blog', key: 'blog' },
            { label: 'Website speed test', key: 'viteza' },
            { label: 'Contact', key: 'contact', hash: 'contact-rapid' },
          ],
        },
        {
          title: 'Websites for',
          links: [
            { label: 'Car repair shops', key: 'service-auto' },
            { label: 'Manufacturers', key: 'productie' },
            { label: 'Guesthouses', key: 'pensiune' },
            { label: 'Restaurants', key: 'restaurant' },
            { label: 'Dental clinics', key: 'stomatologic' },
            { label: 'Beauty salons', key: 'beauty' },
            { label: 'Businesses in Brașov', key: 'brasov' },
            { label: 'Businesses across Romania', key: 'romania' },
          ],
        },
      ],
      legal: 'Terms, privacy and cookies',
    },
    notFound: {
      title: 'Page not found | Nova Visio Tech',
      eyebrow: 'Error 404',
      h1: 'This page doesn’t exist.',
      h1Accent: 'Or it has moved.',
      text: 'The address may have a typo, or the page now has a different name. Search for what you need with the magnifier at the top (Ctrl K), or message us on WhatsApp and we’ll help.',
      home: 'Back to the home page',
    },
  },
  de: {
    skip: 'Zum Inhalt springen',
    homeAria: 'Nova Visio Tech, Startseite',
    nav: [
      { label: 'Leistungen', key: 'web-design', hash: 'servicii' },
      { label: 'Referenzen', key: 'portfolio', hash: 'portofoliu' },
      { label: 'Labor', key: 'laborator' },
      { label: 'Preise', key: 'pricing', hash: 'preturi' },
      { label: 'Blog', key: 'blog' },
      { label: 'Kontakt', key: 'contact', hash: 'contact-rapid' },
    ],
    navAria: 'Hauptmenü',
    cta: 'Angebot anfragen',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    menuTitle: 'Menü',
    menuAria: 'Mobiles Menü',
    whatsapp: 'Per WhatsApp schreiben',
    call: 'Anrufen',
    idea: {
      label: 'Idee schildern',
      message: 'Hallo! Ich habe eine App-Idee und würde gern 20 Minuten mit Ihnen sprechen.',
    },
    toTop: 'Nach oben',
    language: 'Sprache',
    breadcrumb: { aria: 'Navigationspfad', home: 'Startseite' },
    suggest: {
      aria: 'Sprachvorschlag',
      text: 'Unsere Website gibt es auch auf Deutsch.',
      cta: 'Auf Deutsch wechseln',
      close: 'Schließen',
    },
    footer: {
      about:
        'Agentur für Webdesign und Marketing in Hermannstadt (Sibiu), Rumänien. Schnelle Websites, Werbung und Inhalte, die echte Kunden bringen.',
      columns: [
        {
          title: 'Leistungen',
          links: [
            { label: 'Firmen-Websites', key: 'web-design', hash: 'servicii' },
            { label: 'Onlineshops', key: 'magazin' },
            { label: 'Google Ads', key: 'google-ads' },
            { label: 'Facebook- und Instagram-Werbung', key: 'meta-ads' },
            { label: 'Social Media', key: 'social-media', hash: 'reels' },
            { label: 'Website-Wartung', key: 'mentenanta' },
            { label: 'Lokale Sichtbarkeit (Google + ChatGPT)', key: 'vizibil-local' },
          ],
        },
        {
          title: 'Agentur',
          links: [
            { label: 'Referenzen', key: 'portfolio', hash: 'portofoliu' },
            { label: 'Labor', key: 'laborator' },
            { label: 'Preise', key: 'pricing', hash: 'preturi' },
            { label: 'Preisrechner', key: 'calculator' },
            { label: 'Über uns', key: 'about', hash: 'proces' },
            { label: 'Gründer', key: 'fondator' },
            { label: 'Blog', key: 'blog' },
            { label: 'Website-Speedtest', key: 'viteza' },
            { label: 'Kontakt', key: 'contact', hash: 'contact-rapid' },
          ],
        },
        {
          title: 'Websites für',
          links: [
            { label: 'Autowerkstätten', key: 'service-auto' },
            { label: 'Produktionsbetriebe', key: 'productie' },
            { label: 'Pensionen', key: 'pensiune' },
            { label: 'Restaurants', key: 'restaurant' },
            { label: 'Zahnarztpraxen', key: 'stomatologic' },
            { label: 'Kosmetikstudios', key: 'beauty' },
            { label: 'Firmen in Kronstadt (Brașov)', key: 'brasov' },
            { label: 'Firmen in ganz Rumänien', key: 'romania' },
          ],
        },
      ],
      legal: 'AGB, Datenschutz und Cookies',
    },
    notFound: {
      title: 'Seite nicht gefunden | Nova Visio Tech',
      eyebrow: 'Fehler 404',
      h1: 'Diese Seite gibt es nicht.',
      h1Accent: 'Oder sie ist umgezogen.',
      text: 'Vielleicht hat die Adresse einen Tippfehler oder die Seite heißt jetzt anders. Suchen Sie mit der Lupe oben (Strg K), was Sie brauchen, oder schreiben Sie uns per WhatsApp – wir helfen Ihnen.',
      home: 'Zurück zur Startseite',
    },
  },
};

export const ui = (locale: Locale): UiStrings => STRINGS[locale];
