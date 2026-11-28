/** Limbile site-ului. Româna stă la rădăcină (URL-urile de acum), engleza sub /en/, germana sub /de/. */
export const LOCALES = ['ro', 'en', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'ro';
/** Limbile traduse (fără sursa, româna). */
export type OtherLocale = Exclude<Locale, 'ro'>;

export const LOCALE_META: Record<
  Locale,
  { html: string; og: string; label: string; name: string }
> = {
  ro: { html: 'ro-RO', og: 'ro_RO', label: 'RO', name: 'Română' },
  en: { html: 'en', og: 'en_US', label: 'EN', name: 'English' },
  de: { html: 'de', og: 'de_DE', label: 'DE', name: 'Deutsch' },
};

export const asLocale = (value: string | undefined): Locale =>
  (LOCALES as readonly string[]).includes(value ?? '') ? (value as Locale) : DEFAULT_LOCALE;

/** Adresele unei pagini: româna mereu, engleza și germana doar când pagina e tradusă. */
export type Paths = { ro: string } & Partial<Record<OtherLocale, string>>;

/**
 * Paginile site-ului, cu adresa lor în fiecare limbă. Cheia unui serviciu, domeniu sau unelte e
 * id-ul lui din catalog (i18n/servicii/index.ts). Adresele românești sunt cele de pe WordPress și NU
 * se schimbă. O pagină fără `en`/`de` există doar în română: switch-ul de limbă duce atunci la
 * prima pagină a limbii, fără hreflang. Paginile EN/DE se fac din src/pages/{en,de}/[...slug].astro,
 * după registrul din i18n/pagini.ts.
 */
const R = {
  home: { ro: '/', en: '/en/', de: '/de/' },
  pricing: { ro: '/preturi/', en: '/en/pricing/', de: '/de/preise/' },
  portfolio: { ro: '/portofoliu/', en: '/en/portfolio/', de: '/de/referenzen/' },
  contact: { ro: '/contact-agentie-web-design/', en: '/en/contact/', de: '/de/kontakt/' },
  about: { ro: '/agentie-marketing-digital-sibiu/', en: '/en/about-us/', de: '/de/ueber-uns/' },
  legal: { ro: '/legal/', en: '/en/legal/', de: '/de/rechtliches/' },
  blog: { ro: '/blog/', en: '/en/blog/', de: '/de/blog/' },
  // serviciile (id-urile din SERVICES)
  'web-design': {
    ro: '/servicii-web-design/',
    en: '/en/web-design-services/',
    de: '/de/webdesign-leistungen/',
  },
  magazin: {
    ro: '/magazin-online-sibiu/',
    en: '/en/online-store-development/',
    de: '/de/onlineshop-erstellen/',
  },
  'google-ads': {
    ro: '/google-ads-sibiu/',
    en: '/en/google-ads-management/',
    de: '/de/google-ads-betreuung/',
  },
  'meta-ads': {
    ro: '/facebook-ads-sibiu/',
    en: '/en/facebook-instagram-ads/',
    de: '/de/facebook-instagram-werbung/',
  },
  'social-media': {
    ro: '/social-media-sibiu/',
    en: '/en/social-media-management/',
    de: '/de/social-media-betreuung/',
  },
  mentenanta: {
    ro: '/mentenanta-site/',
    en: '/en/website-maintenance/',
    de: '/de/website-wartung/',
  },
  'vizibil-local': {
    ro: '/vizibil-local-google-chatgpt/',
    en: '/en/local-visibility-google-chatgpt/',
    de: '/de/lokale-sichtbarkeit-google-chatgpt/',
  },
  aplicatii: {
    ro: '/dezvoltare-aplicatii/',
    en: '/en/app-development/',
    de: '/de/app-entwicklung/',
  },
  // uneltele (TOOLS)
  calculator: {
    ro: '/calculator-pret-site/',
    en: '/en/website-cost-calculator/',
    de: '/de/website-kostenrechner/',
  },
  viteza: {
    ro: '/test-viteza-site/',
    en: '/en/website-speed-test/',
    de: '/de/website-speedtest/',
  },
  programare: {
    ro: '/programare-apel/',
    en: '/en/book-a-call/',
    de: '/de/termin-buchen/',
  },
  qr: {
    ro: '/cod-qr-recenzii-google/',
    en: '/en/google-review-qr-code/',
    de: '/de/google-bewertungen-qr-code/',
  },
  domeniu: {
    ro: '/verificare-domeniu-ro/',
    en: '/en/ro-domain-checker/',
    de: '/de/ro-domain-check/',
  },
  audit: {
    ro: '/audit-seo-gratuit/',
    en: '/en/free-seo-audit/',
    de: '/de/kostenloser-seo-check/',
  },
  buget: {
    ro: '/calculator-buget-reclame/',
    en: '/en/ad-budget-calculator/',
    de: '/de/werbebudget-rechner/',
  },
  // aplicațiile proprii, construite în public (LabPage)
  laborator: { ro: '/laborator/', en: '/en/lab/', de: '/de/labor/' },
  // pagina lui Serban pentru recrutori și colaborări (FounderPage), legată doar din footer
  fondator: { ro: '/serban-hila/', en: '/en/serban-hila/', de: '/de/serban-hila/' },
  // pagina de status a clienților cu mentenanță (noindex, scoasă din sitemap în astro.config.mjs)
  status: { ro: '/status/', en: '/en/status/', de: '/de/status/' },
  // portalul clienților (noindex, scos din sitemap în astro.config.mjs)
  portal: { ro: '/portal/', en: '/en/client-portal/', de: '/de/kundenportal/' },
  // domeniile și orașele (NICHES)
  'service-auto': {
    ro: '/creare-site-service-auto/',
    en: '/en/car-repair-shop-website/',
    de: '/de/website-autowerkstatt/',
  },
  productie: {
    ro: '/creare-site-firma-productie/',
    en: '/en/manufacturing-company-website/',
    de: '/de/website-produktionsbetrieb/',
  },
  pensiune: {
    ro: '/creare-site-pensiune/',
    en: '/en/guesthouse-website/',
    de: '/de/website-pension/',
  },
  restaurant: {
    ro: '/creare-site-restaurant/',
    en: '/en/restaurant-website/',
    de: '/de/website-restaurant/',
  },
  stomatologic: {
    ro: '/creare-site-cabinet-stomatologic/',
    en: '/en/dental-clinic-website/',
    de: '/de/website-zahnarztpraxis/',
  },
  beauty: {
    ro: '/creare-site-salon-beauty/',
    en: '/en/beauty-salon-website/',
    de: '/de/website-kosmetikstudio/',
  },
  brasov: {
    ro: '/creare-site-brasov/',
    en: '/en/web-design-brasov/',
    de: '/de/webdesign-kronstadt-brasov/',
  },
  romania: {
    ro: '/creare-site-romania/',
    en: '/en/web-design-romania/',
    de: '/de/webdesign-rumaenien/',
  },
  // paginile SEO din domenii/catalog.ts (oct 2026); cheia = id-ul din catalog
  'optimizare-seo': {
    ro: '/optimizare-seo-sibiu/',
    en: '/en/seo-services/',
    de: '/de/seo-optimierung/',
  },
  'refacere-site': {
    ro: '/refacere-site/',
    en: '/en/website-redesign/',
    de: '/de/website-relaunch/',
  },
  'landing-page': {
    ro: '/creare-landing-page/',
    en: '/en/landing-page-design/',
    de: '/de/landingpage-erstellen/',
  },
  shopify: {
    ro: '/magazin-online-shopify/',
    en: '/en/shopify-store/',
    de: '/de/shopify-shop-erstellen/',
  },
  woocommerce: {
    ro: '/magazin-online-woocommerce/',
    en: '/en/woocommerce-store/',
    de: '/de/woocommerce-shop-erstellen/',
  },
  abonament: {
    ro: '/site-web-abonament-lunar/',
    en: '/en/website-subscription/',
    de: '/de/website-abo/',
  },
  multilingv: {
    ro: '/creare-site-multilingv/',
    en: '/en/multilingual-website/',
    de: '/de/mehrsprachige-website/',
  },
  'judetul-sibiu': {
    ro: '/creare-site-judetul-sibiu/',
    en: '/en/web-design-sibiu-county/',
    de: '/de/webdesign-kreis-hermannstadt/',
  },
  avocati: {
    ro: '/creare-site-avocat/',
    en: '/en/law-firm-website/',
    de: '/de/website-anwaltskanzlei/',
  },
  clinica: {
    ro: '/creare-site-clinica-medicala/',
    en: '/en/medical-clinic-website/',
    de: '/de/website-arztpraxis-klinik/',
  },
  imobiliare: {
    ro: '/creare-site-imobiliare/',
    en: '/en/real-estate-agency-website/',
    de: '/de/website-immobilienmakler/',
  },
  constructii: {
    ro: '/creare-site-firma-constructii/',
    en: '/en/construction-company-website/',
    de: '/de/website-bauunternehmen/',
  },
  arhitect: {
    ro: '/creare-site-arhitect-design-interior/',
    en: '/en/architect-interior-design-website/',
    de: '/de/website-architekt-innenarchitektur/',
  },
  contabilitate: {
    ro: '/creare-site-contabilitate/',
    en: '/en/accounting-firm-website/',
    de: '/de/website-buchhaltungsbuero/',
  },
  hotel: {
    ro: '/creare-site-hotel/',
    en: '/en/hotel-website/',
    de: '/de/website-hotel/',
  },
  cofetarie: {
    ro: '/creare-site-cofetarie-cafenea/',
    en: '/en/bakery-cafe-website/',
    de: '/de/website-konditorei-cafe/',
  },
  fitness: {
    ro: '/creare-site-sala-fitness/',
    en: '/en/gym-website/',
    de: '/de/website-fitnessstudio/',
  },
  startup: {
    ro: '/creare-site-startup/',
    en: '/en/startup-website/',
    de: '/de/website-startup/',
  },
  transport: {
    ro: '/creare-site-firma-transport/',
    en: '/en/transport-logistics-website/',
    de: '/de/website-spedition-logistik/',
  },
  gradinita: {
    ro: '/creare-site-gradinita/',
    en: '/en/kindergarten-website/',
    de: '/de/website-kindergarten/',
  },
  fotograf: {
    ro: '/creare-site-fotograf/',
    en: '/en/photographer-website/',
    de: '/de/website-fotograf/',
  },
  meseriasi: {
    ro: '/creare-site-meseriasi/',
    en: '/en/plumber-electrician-website/',
    de: '/de/website-handwerker/',
  },
  // hub-ul paginilor pe domenii (NICHES_UI.all / hubLinkIn)
  hub: {
    ro: '/site-uri-pe-domenii/',
    en: '/en/websites-by-industry/',
    de: '/de/websites-nach-branche/',
  },
};

export type RouteKey = keyof typeof R;
/** Prima pagină există în toate limbile. */
export const ROUTES: Record<RouteKey, Paths> & { home: Record<Locale, string> } = R;

export const isRouteKey = (key: string): key is RouteKey => key in ROUTES;

/** Adresa paginii în limba cerută; `undefined` dacă pagina nu e tradusă (încă). */
export const pathIn = (key: RouteKey, locale: Locale): string | undefined => ROUTES[key][locale];

/**
 * Linkul spre o pagină, din textele unei limbi (ex. `pageHref('pricing', 'en', '#magazine')`).
 * O pagină netradusă oprește build-ul: un link din textul englez nu trimite pe o pagină în română.
 */
export function pageHref(key: RouteKey, locale: Locale, hash = ''): string {
  const path = pathIn(key, locale);
  if (!path) throw new Error(`Linkul spre „${key}” cere pagina în ${locale}, care nu există încă`);
  return path + hash;
}

/**
 * Studiile de caz (/portofoliu/<id>/) și articolele (/<adresa>/) au adrese generate. Sub /en/ și
 * /de/ stau sub pagina-mamă tradusă: /en/portfolio/<id>/, /en/blog/<adresa-tradusă>/.
 * Adresele traduse ale articolelor: i18n/blog-slugs.ts.
 */
export const casePaths = (id: string): Paths => {
  const paths: Paths = { ro: `/portofoliu/${id}/` };
  for (const l of ['en', 'de'] as const) {
    const base = pathIn('portfolio', l);
    if (base) paths[l] = `${base}${id}/`;
  }
  return paths;
};

/** Câte limbi are o pagină (hreflang-ul are sens doar de la două în sus). */
export const localesOf = (paths: Paths | undefined) =>
  paths ? LOCALES.filter((l) => paths[l] !== undefined) : [];

/** Adresa la care duce switch-ul de limbă: pagina pereche sau, fără ea, prima pagină a limbii. */
export function switchHref(paths: Paths | undefined, target: Locale): string {
  return paths?.[target] ?? ROUTES.home[target];
}

/**
 * Adresele traduse ale articolelor: folderul din src/content/blog (= adresa în română) → adresa
 * articolului în engleză și germană, sub /en/blog/ și /de/blog/. Un articol fără intrare aici există
 * doar în română. Traducerile stau lângă original: index.en.mdx, index.de.mdx.
 */
export const BLOG_SLUGS: Record<string, Partial<Record<OtherLocale, string>>> = {
  'audit-seo-in-30-de-minute': { en: 'seo-audit-in-30-minutes', de: 'seo-audit-in-30-minuten' },
  'cat-costa-google-ads-sibiu-buget-real': {
    en: 'google-ads-cost-sibiu-real-budget',
    de: 'google-ads-kosten-hermannstadt-echtes-budget',
  },
  'cat-costa-un-site-in-romania': {
    en: 'how-much-does-a-website-cost-in-romania',
    de: 'was-kostet-eine-website-in-rumaenien',
  },
  'core-web-vitals-pe-intelesul-tau': {
    en: 'core-web-vitals-explained',
    de: 'core-web-vitals-einfach-erklaert',
  },
  'cum-alegi-firma-web-design-sibiu': {
    en: 'how-to-choose-a-web-design-company-sibiu',
    de: 'webdesign-agentur-auswaehlen-hermannstadt',
  },
  'cum-apari-in-chatgpt-si-in-ai-google': {
    en: 'how-to-show-up-in-chatgpt-and-google-ai',
    de: 'in-chatgpt-und-google-ki-erscheinen',
  },
  'cum-deschizi-un-magazin-online-romania': {
    en: 'how-to-open-an-online-store-in-romania',
    de: 'onlineshop-in-rumaenien-eroeffnen',
  },
  'cum-muti-un-site-fara-sa-pierzi-pozitiile': {
    en: 'how-to-move-a-website-without-losing-rankings',
    de: 'website-umziehen-ohne-rankings-zu-verlieren',
  },
  'de-ce-nu-apari-pe-prima-pagina-google-sibiu': {
    en: 'why-you-dont-show-up-on-the-first-page-of-google-sibiu',
    de: 'nicht-auf-der-ersten-google-seite-hermannstadt',
  },
  'de-ce-site-ul-tau-este-lent': {
    en: 'why-your-website-is-slow',
    de: 'warum-deine-website-langsam-ist',
  },
  'facebook-ads-sau-google-ads-sibiu': {
    en: 'facebook-ads-or-google-ads',
    de: 'facebook-ads-oder-google-ads',
  },
  'gdpr-site-mic-ce-esti-obligat-sa-ai': {
    en: 'gdpr-for-a-small-website',
    de: 'dsgvo-fuer-eine-kleine-website',
  },
  'ghid-seo-startup': { en: 'seo-guide-for-startups', de: 'seo-leitfaden-fuer-startups' },
  'google-business-profile-sibiu-3-setari': {
    en: 'google-business-profile-3-settings-sibiu',
    de: 'google-business-profile-3-einstellungen-hermannstadt',
  },
  'greseli-google-ads-buget': {
    en: 'google-ads-mistakes-that-burn-your-budget',
    de: 'google-ads-fehler-die-dein-budget-verbrennen',
  },
  'landing-page-sau-site-de-prezentare': {
    en: 'landing-page-or-business-website',
    de: 'landingpage-oder-unternehmenswebsite',
  },
  'mentenanta-site-de-ce-conteaza': {
    en: 'why-website-maintenance-matters',
    de: 'warum-website-wartung-wichtig-ist',
  },
  'pagina-de-contact-care-aduce-mesaje': {
    en: 'contact-page-that-brings-messages',
    de: 'kontaktseite-die-anfragen-bringt',
  },
  'primele-30-de-zile-dupa-lansarea-site-ului': {
    en: 'first-30-days-after-launching-your-website',
    de: 'die-ersten-30-tage-nach-dem-website-launch',
  },
  'procesatori-plati-online-romania': {
    en: 'online-payment-processors-romania',
    de: 'online-zahlungsanbieter-rumaenien',
  },
  'recenzii-google-cum-le-ceri-sibiu': {
    en: 'google-reviews-how-to-ask-for-them',
    de: 'google-bewertungen-richtig-erbitten',
  },
  'reclame-facebook-instagram-afaceri-locale': {
    en: 'facebook-instagram-ads-for-local-businesses',
    de: 'facebook-instagram-werbung-fuer-lokale-unternehmen',
  },
  'seo-local-google-maps': { en: 'local-seo-google-maps', de: 'lokales-seo-google-maps' },
  'shopify-sau-woocommerce-romania': {
    en: 'shopify-or-woocommerce-romania',
    de: 'shopify-oder-woocommerce-rumaenien',
  },
  'site-firma-productie-client-b2b': {
    en: 'what-b2b-clients-look-for-on-a-manufacturing-website',
    de: 'was-b2b-kunden-auf-produktions-websites-suchen',
  },
  'site-ieftin-sau-site-premium': {
    en: 'cheap-website-or-premium-website',
    de: 'guenstige-website-oder-premium-website',
  },
  'site-prezentare-sau-magazin-online-sibiu': {
    en: 'business-website-or-online-store',
    de: 'unternehmenswebsite-oder-onlineshop',
  },
  'site-sau-google-ads-cu-ce-incepi': {
    en: 'website-or-google-ads-where-to-start',
    de: 'website-oder-google-ads-womit-anfangen',
  },
  'site-service-auto-ce-trebuie-sa-contina': {
    en: 'what-a-car-repair-shop-website-needs',
    de: 'was-die-website-einer-autowerkstatt-enthalten-muss',
  },
  'site-web-in-rate': { en: 'website-in-installments', de: 'website-in-raten-bezahlen' },
  'texte-pentru-site-care-aduc-cereri': {
    en: 'website-copy-that-brings-inquiries',
    de: 'website-texte-die-anfragen-bringen',
  },
  'wordpress-sau-site-codat': {
    en: 'wordpress-or-custom-coded-website',
    de: 'wordpress-oder-programmierte-website',
  },
};

export const articlePaths = (id: string): Paths => {
  const paths: Paths = { ro: `/${id}/` };
  for (const l of ['en', 'de'] as const) {
    const base = pathIn('blog', l);
    const slug = BLOG_SLUGS[id]?.[l];
    if (base && slug) paths[l] = `${base}${slug}/`;
  }
  return paths;
};

/**
 * Adresele paginii pereche, după adresa paginii curente (în oricare limbă): paginile din ROUTES,
 * studiile de caz și articolele traduse. Din ele vin hreflang-ul, switch-ul de limbă și sitemap-ul.
 */
export function findPaths(pathname: string): Paths | undefined {
  const page = Object.values(ROUTES).find((p) => Object.values(p).includes(pathname));
  if (page) return page;
  for (const l of LOCALES) {
    const base = l === 'ro' ? '/portofoliu/' : pathIn('portfolio', l);
    const id =
      base && pathname.startsWith(base) && pathname.slice(base.length).match(/^([\w-]+)\/$/)?.[1];
    if (id) return casePaths(id);
  }
  const rootSlug = pathname.match(/^\/([\w-]+)\/$/)?.[1];
  if (rootSlug && BLOG_SLUGS[rootSlug]) return articlePaths(rootSlug);
  for (const l of ['en', 'de'] as const) {
    const base = pathIn('blog', l);
    if (!base || !pathname.startsWith(base)) continue;
    const slug = pathname.slice(base.length, -1);
    const id = Object.keys(BLOG_SLUGS).find((k) => BLOG_SLUGS[k][l] === slug);
    if (id) return articlePaths(id);
  }
  return undefined;
}
