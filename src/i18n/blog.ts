/**
 * Blogul: categoriile și textele din /blog/ și din pagina unui articol, în fiecare limbă. Articolele
 * în sine stau în src/content/blog/<adresa>/ (MDX): index.mdx (română), index.en.mdx, index.de.mdx.
 */
import { pathIn, ROUTES, type Locale, type OtherLocale } from './config';

/** Ordinea din filtre. Un id nou trebuie adăugat și în BLOG_CATEGORIES. */
export const BLOG_CATEGORY_IDS = [
  'site-uri',
  'magazine',
  'reclame',
  'seo',
  'vizibilitate',
  'dupa-lansare',
] as const;
export type BlogCategoryId = (typeof BLOG_CATEGORY_IDS)[number];

export const BLOG_CATEGORIES: Record<
  BlogCategoryId,
  { label: string; /** Serviciile din „Te putem ajuta” (i18n/servicii). */ services: string[] }
> = {
  'site-uri': { label: 'Site-uri', services: ['web-design', 'mentenanta', 'vizibil-local'] },
  magazine: { label: 'Magazine online', services: ['magazin', 'google-ads', 'meta-ads'] },
  reclame: {
    label: 'Reclame Google și Meta',
    services: ['google-ads', 'meta-ads', 'social-media'],
  },
  seo: {
    label: 'SEO și Google',
    services: ['vizibil-local', 'web-design', 'mentenanta'],
  },
  vizibilitate: {
    label: 'Vizibilitate locală',
    services: ['vizibil-local', 'google-ads', 'web-design'],
  },
  'dupa-lansare': {
    label: 'După lansare',
    services: ['mentenanta', 'vizibil-local', 'web-design'],
  },
};

export const BLOG = {
  meta: {
    title: 'Blog: site-uri, Ads și SEO local | Nova Visio Tech',
    description:
      'Ghiduri practice despre site-uri, reclame Google și Meta și vizibilitate locală în Sibiu, fără generalități, cu pași concreți și prețuri reale.',
  },
  crumb: { label: 'Blog', href: '/blog/' },
  hero: {
    eyebrow: 'Blog',
    // U+2011 (cratimă care nu se rupe): altfel titlul mare se rupe în „SITE- / URI”
    title: 'Ghiduri practice despre site‑uri, reclame și',
    accent: 'vizibilitate locală.',
    lead: 'Fără generalități. Fiecare articol pornește de la o întrebare concretă pe care ne-o pun clienții și se termină cu ce ai de făcut, pas cu pas.',
  },
  filters: { aria: 'Filtrează articolele după temă', all: 'Toate' },
  listAria: 'Articole',
  // „20 de ghiduri”, dar „19 ghiduri” (de la 20 în sus, româna cere „de”)
  count: (n: number) => `${n} ${n % 100 >= 20 || (n >= 100 && n % 100 === 0) ? 'de ' : ''}ghiduri`,
  topics: (n: number) => `${n} teme`,
  latest: 'Cel mai nou',
  read: 'Citește articolul',
  minutes: (n: number) => `${n} min de citit`,
  readingTime: 'Timp de citit',
  updated: 'Actualizat',
  published: 'Publicat',
  rss: 'Abonează-te prin RSS',
  rssTitle: 'Blogul Nova Visio Tech',
  rssDescription:
    'Ghiduri practice despre site-uri, reclame și vizibilitate locală, de la o agenție din Sibiu.',
  article: {
    toc: 'Cuprins',
    tocOpen: 'Arată cuprinsul',
    progress: 'Cât ai citit din articol',
    author: {
      name: 'Hila Șerban Mihai',
      role: 'Fondator Nova Visio Tech, web developer',
      bio: 'Construiesc site-uri codate de la zero și campanii pentru firme din Sibiu și din toată țara. Scriu aici răspunsurile la întrebările pe care le primesc cel mai des de la clienți.',
      href: '/agentie-marketing-digital-sibiu/',
      more: 'Despre noi',
    },
    help: {
      eyebrow: 'Te putem ajuta',
      title: 'Vrei să facem asta pentru tine?',
    },
    related: { eyebrow: 'Citește și', title: 'Alte ghiduri utile' },
    all: 'Toate articolele',
    share: 'Trimite articolul',
    copied: 'Link copiat',
    copy: 'Copiază linkul',
    whatsapp: 'Întreabă pe WhatsApp',
    next: 'Mai departe',
    /** Pe telefon, sub graficele și tabelele mai late decât ecranul. */
    swipe: 'Glisează pentru tot graficul →',
    swipeTable: 'Glisează pentru tot tabelul →',
    /** Rândul unui pachet în lista de tranșe (componenta <Transe> din articole). */
    installments: (deposit?: string, rest?: string) =>
      deposit && rest
        ? `${deposit} avans, apoi ${rest} (la lansare și la 30 de zile).`
        : 'tranșele le stabilim la cerere.',
    /** Mesajul precompletat din butonul de WhatsApp de la finalul articolului. */
    askMessage: (title: string) =>
      `Salut! Am citit articolul „${title}” de pe site și aș avea o întrebare.`,
  },
};

export type BlogText = typeof BLOG;

const EN: BlogText = {
  meta: {
    title: 'Blog: websites, ads and local SEO | Nova Visio Tech',
    description:
      'Practical guides on websites, Google and Meta ads and local visibility, from an agency in Sibiu, Romania: no fluff, concrete steps and real prices.',
  },
  crumb: { label: 'Blog', href: pathIn('blog', 'en') ?? '/en/blog/' },
  hero: {
    eyebrow: 'Blog',
    title: 'Practical guides on websites, ads and',
    accent: 'local visibility.',
    lead: 'No fluff. Every article starts from a concrete question our clients ask us and ends with what you need to do, step by step.',
  },
  filters: { aria: 'Filter articles by topic', all: 'All' },
  listAria: 'Articles',
  count: (n: number) => `${n} ${n === 1 ? 'guide' : 'guides'}`,
  topics: (n: number) => `${n} topics`,
  latest: 'Latest',
  read: 'Read the article',
  minutes: (n: number) => `${n} min read`,
  readingTime: 'Reading time',
  updated: 'Updated',
  published: 'Published',
  rss: 'Subscribe via RSS',
  rssTitle: 'The Nova Visio Tech blog',
  rssDescription:
    'Practical guides on websites, ads and local visibility, from an agency in Sibiu, Romania.',
  article: {
    toc: 'Contents',
    tocOpen: 'Show contents',
    progress: 'How much of the article you’ve read',
    author: {
      name: 'Hila Șerban Mihai',
      role: 'Founder of Nova Visio Tech, web developer',
      bio: 'I build websites coded from scratch and ad campaigns for businesses in Sibiu and across Romania. Here I write the answers to the questions clients ask me most often.',
      href: pathIn('about', 'en') ?? ROUTES.home.en,
      more: 'About us',
    },
    help: {
      eyebrow: 'We can help',
      title: 'Want us to do this for you?',
    },
    related: { eyebrow: 'Read next', title: 'More useful guides' },
    all: 'All articles',
    share: 'Share the article',
    copied: 'Link copied',
    copy: 'Copy link',
    whatsapp: 'Ask on WhatsApp',
    next: 'Next steps',
    swipe: 'Swipe to see the whole chart →',
    swipeTable: 'Swipe to see the whole table →',
    installments: (deposit?: string, rest?: string) =>
      deposit && rest
        ? `${deposit} deposit, then ${rest} (at launch and after 30 days).`
        : 'installments agreed on request.',
    askMessage: (title: string) =>
      `Hi! I read the article “${title}” on your website and I have a question.`,
  },
};

const DE: BlogText = {
  meta: {
    title: 'Blog: Websites, Werbung und lokales SEO | Nova Visio Tech',
    description:
      'Praxis-Ratgeber zu Websites, Google- und Meta-Werbung und lokaler Sichtbarkeit, von einer Agentur aus Hermannstadt (Sibiu): konkrete Schritte, echte Preise.',
  },
  crumb: { label: 'Blog', href: pathIn('blog', 'de') ?? '/de/blog/' },
  hero: {
    eyebrow: 'Blog',
    title: 'Praxis-Ratgeber zu Websites, Werbung und',
    accent: 'lokaler Sichtbarkeit.',
    lead: 'Ohne Allgemeinplätze. Jeder Artikel beginnt mit einer konkreten Frage, die uns Kunden stellen, und endet mit dem, was Sie Schritt für Schritt tun können.',
  },
  filters: { aria: 'Artikel nach Thema filtern', all: 'Alle' },
  listAria: 'Artikel',
  count: (n: number) => `${n} Ratgeber`,
  topics: (n: number) => `${n} Themen`,
  latest: 'Neuester Artikel',
  read: 'Artikel lesen',
  minutes: (n: number) => `${n} Min. Lesezeit`,
  readingTime: 'Lesezeit',
  updated: 'Aktualisiert',
  published: 'Veröffentlicht',
  rss: 'Per RSS abonnieren',
  rssTitle: 'Der Blog von Nova Visio Tech',
  rssDescription:
    'Praxis-Ratgeber zu Websites, Werbung und lokaler Sichtbarkeit, von einer Agentur aus Hermannstadt (Sibiu).',
  article: {
    toc: 'Inhalt',
    tocOpen: 'Inhalt anzeigen',
    progress: 'Wie viel Sie vom Artikel gelesen haben',
    author: {
      name: 'Hila Șerban Mihai',
      role: 'Gründer von Nova Visio Tech, Webentwickler',
      bio: 'Ich baue von Grund auf programmierte Websites und Werbekampagnen für Firmen in Hermannstadt (Sibiu) und ganz Rumänien. Hier beantworte ich die Fragen, die mir Kunden am häufigsten stellen.',
      href: pathIn('about', 'de') ?? ROUTES.home.de,
      more: 'Über uns',
    },
    help: {
      eyebrow: 'Wir helfen Ihnen',
      title: 'Sollen wir das für Sie übernehmen?',
    },
    related: { eyebrow: 'Weiterlesen', title: 'Weitere hilfreiche Ratgeber' },
    all: 'Alle Artikel',
    share: 'Artikel teilen',
    copied: 'Link kopiert',
    copy: 'Link kopieren',
    whatsapp: 'Auf WhatsApp fragen',
    next: 'Wie es weitergeht',
    swipe: 'Wischen für die ganze Grafik →',
    swipeTable: 'Wischen für die ganze Tabelle →',
    installments: (deposit?: string, rest?: string) =>
      deposit && rest
        ? `${deposit} Anzahlung, dann ${rest} (zum Launch und nach 30 Tagen).`
        : 'Raten nach Absprache.',
    askMessage: (title: string) =>
      `Hallo! Ich habe den Artikel „${title}“ auf Ihrer Website gelesen und habe eine Frage.`,
  },
};

const TEXTS: Record<Locale, BlogText> = { ro: BLOG, en: EN, de: DE };
/** Textele blogului în limba cerută. */
export const blogIn = (locale: Locale): BlogText => TEXTS[locale];

/** Fluxul RSS al blogului în limba cerută (româna la rădăcină: /feed/ de pe WordPress duce aici). */
export const rssHref = (locale: Locale) => (locale === 'ro' ? '/rss.xml' : `/${locale}/rss.xml`);

const CATEGORY_LABELS: Record<OtherLocale, Record<BlogCategoryId, string>> = {
  en: {
    'site-uri': 'Websites',
    magazine: 'Online stores',
    reclame: 'Google and Meta ads',
    seo: 'SEO and Google',
    vizibilitate: 'Local visibility',
    'dupa-lansare': 'After launch',
  },
  de: {
    'site-uri': 'Websites',
    magazine: 'Onlineshops',
    reclame: 'Google- und Meta-Werbung',
    seo: 'SEO und Google',
    vizibilitate: 'Lokale Sichtbarkeit',
    'dupa-lansare': 'Nach dem Launch',
  },
};

/** Numele unei teme în limba cerută. */
export const categoryLabel = (id: BlogCategoryId, locale: Locale) =>
  locale === 'ro' ? BLOG_CATEGORIES[id].label : CATEGORY_LABELS[locale][id];

/**
 * Titlul împărțit în bucăți: cea din mentă (`highlight`) și cuvintele cu cratimă („site-ul”), care
 * nu trebuie rupte la capăt de rând („site- / ul”). Cratima rămâne cea obișnuită, pentru Google.
 */
export const titleTokens = (title: string, highlight?: string) => {
  const parts = highlight ? title.split(highlight) : [title];
  if (highlight && parts.length !== 2)
    throw new Error(`„${highlight}” trebuie să apară o singură dată în titlul „${title}”`);
  const words = (text: string, mint: boolean) =>
    text
      .split(/(\S*\p{L}-\p{L}\S*)/u)
      .filter(Boolean)
      .map((t) => ({ t, mint, nowrap: /\p{L}-\p{L}/u.test(t) }));
  return highlight
    ? [...words(parts[0], false), ...words(highlight, true), ...words(parts[1], false)]
    : words(title, false);
};

const DATE_LOCALE: Record<Locale, string> = { ro: 'ro-RO', en: 'en-GB', de: 'de-DE' };

/** „5 octombrie 2026”, „5 October 2026”, „5. Oktober 2026” */
export const formatDate = (d: Date, locale: Locale = 'ro') =>
  d.toLocaleDateString(DATE_LOCALE[locale], { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * Minutele de citit, din textul MDX: fără importuri, componente și marcaje, ~200 de cuvinte pe minut
 * (ritmul obișnuit pentru un text în română citit pe ecran).
 */
export const readingMinutes = (body = '') => {
  const words = body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>|[\]()-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};
