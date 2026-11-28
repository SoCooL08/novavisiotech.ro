/**
 * Catalogul serviciilor: o singură listă, folosită de mega-meniu, footer, blocul „Vezi și”,
 * llms.txt și JSON-LD. Adresele sunt cele de pe WordPress (docs/url-uri-existente.txt),
 * plus /social-media-sibiu/ (pagină nouă, oct 2026). Deocamdată doar în română.
 */
export type ServiceIcon = 'code' | 'cart' | 'search' | 'meta' | 'reels' | 'shield' | 'pin' | 'app';

export interface ServiceEntry {
  id: string;
  href: string;
  /** Numele scurt, din meniu. */
  name: string;
  /** O frază: ce rezolvă. */
  short: string;
  /** Prețul de pornire, ca text (vine din /preturi/). */
  from: string;
  icon: ServiceIcon;
}

export const SERVICES: ServiceEntry[] = [
  // aplicațiile primele (27 nov, Serban: „mă shiftez pe aplicații”)
  {
    id: 'aplicatii',
    href: '/dezvoltare-aplicatii/',
    name: 'Aplicații la comandă',
    short: 'iOS, Android și web, construite ca Mai e loc? și Azi Pot.',
    from: 'preț fix după apel',
    icon: 'app',
  },
  {
    id: 'web-design',
    href: '/servicii-web-design/',
    name: 'Site-uri de prezentare',
    short: 'Codate de la zero, rapide pe telefon, gândite să aducă cereri.',
    from: 'de la 260 €',
    icon: 'code',
  },
  {
    id: 'magazin',
    href: '/magazin-online-sibiu/',
    name: 'Magazine online',
    short: 'Plăți, curieri, facturare automată, pe Shopify sau WooCommerce.',
    from: 'de la 790 €',
    icon: 'cart',
  },
  {
    id: 'google-ads',
    href: '/google-ads-sibiu/',
    name: 'Google Ads',
    short: 'Apari primul la cei care te caută deja, fără click-uri irosite.',
    from: '290 € / lună',
    icon: 'search',
  },
  {
    id: 'meta-ads',
    href: '/facebook-ads-sibiu/',
    name: 'Facebook și Instagram Ads',
    short: 'Construiești cererea: reclame care opresc scroll-ul.',
    from: '250 € / lună',
    icon: 'meta',
  },
  {
    id: 'social-media',
    href: '/social-media-sibiu/',
    name: 'Social media',
    short: 'Reel-uri și postări: idee, filmare, montaj, publicare.',
    from: '320 € / lună',
    icon: 'reels',
  },
  {
    id: 'mentenanta',
    href: '/mentenanta-site/',
    name: 'Mentenanță site',
    short: 'Backup, actualizări, securitate și modificări, lună de lună.',
    from: '49 € / lună',
    icon: 'shield',
  },
  {
    id: 'vizibil-local',
    href: '/vizibil-local-google-chatgpt/',
    name: 'Vizibil Local',
    short: 'Profilul de Google și ce răspunde ChatGPT despre tine, în 3 zile.',
    from: '149 €',
    icon: 'pin',
  },
];

export const serviceById = (id: string) => SERVICES.find((s) => s.id === id);

/**
 * Paginile pe domenii și orașe. Cele de pe WordPress (service auto, producție, Brașov, România) plus
 * domeniile în care avem proiecte reale în portofoliu (oct 2026). Fără pagini pe orașe fără dovezi:
 * Google le tratează ca „doorway pages”.
 */
export interface NicheEntry {
  id: string;
  href: string;
  name: string;
  kind: 'industry' | 'place';
}

export const NICHES: NicheEntry[] = [
  {
    id: 'service-auto',
    href: '/creare-site-service-auto/',
    name: 'Service auto',
    kind: 'industry',
  },
  {
    id: 'productie',
    href: '/creare-site-firma-productie/',
    name: 'Firme de producție',
    kind: 'industry',
  },
  { id: 'pensiune', href: '/creare-site-pensiune/', name: 'Pensiuni', kind: 'industry' },
  { id: 'restaurant', href: '/creare-site-restaurant/', name: 'Restaurante', kind: 'industry' },
  {
    id: 'stomatologic',
    href: '/creare-site-cabinet-stomatologic/',
    name: 'Cabinete stomatologice',
    kind: 'industry',
  },
  { id: 'beauty', href: '/creare-site-salon-beauty/', name: 'Saloane beauty', kind: 'industry' },
  { id: 'brasov', href: '/creare-site-brasov/', name: 'Firme din Brașov', kind: 'place' },
  { id: 'romania', href: '/creare-site-romania/', name: 'Firme din toată țara', kind: 'place' },
];

export const NICHES_UI = {
  title: 'Site-uri pentru',
  /** Hub-ul cu toate domeniile și paginile noi (domenii/catalog.ts), ultimul link din listă. */
  all: { label: 'Toate domeniile', href: '/site-uri-pe-domenii/' },
};

/** Uneltele gratuite: mega-meniul, meniul de pe telefon, căutarea și footer-ul. */
export interface ToolEntry {
  id: string;
  href: string;
  name: string;
  short: string;
}

export const TOOLS: ToolEntry[] = [
  {
    id: 'calculator',
    href: '/calculator-pret-site/',
    name: 'Calculator de preț',
    short: 'Vezi pe loc cât costă, integral sau în 3 tranșe.',
  },
  {
    id: 'viteza',
    href: '/test-viteza-site/',
    name: 'Test viteză site',
    short: 'Scorul Google PageSpeed al site-ului tău, gratuit.',
  },
  {
    id: 'qr',
    href: '/cod-qr-recenzii-google/',
    name: 'Cod QR recenzii Google',
    short: 'Codul QR și cardul de pe tejghea, gata de printat.',
  },
  {
    id: 'domeniu',
    href: '/verificare-domeniu-ro/',
    name: 'Verificare domeniu .ro',
    short: 'Află pe loc dacă domeniul firmei tale e liber.',
  },
  {
    id: 'audit',
    href: '/audit-seo-gratuit/',
    name: 'Audit SEO gratuit',
    short: '14 verificări pe prima pagină, cu ce e de reparat.',
  },
  {
    id: 'buget',
    href: '/calculator-buget-reclame/',
    name: 'Calculator buget reclame',
    short: 'Ce aduce bugetul de reclame: clicuri, cereri, cost.',
  },
];

export const TOOLS_UI = { title: 'Unelte gratuite' };

/** Textele mega-meniului și ale blocului „Vezi și”. */
export const SERVICES_UI = {
  menuLabel: 'Servicii',
  menuToggle: 'Arată serviciile',
  menuAll: 'Toate serviciile',
  menuPricing: 'Vezi toate prețurile',
  featured: {
    eyebrow: 'Ai o idee de aplicație?',
    title: 'Îți spunem în 20 de minute dacă merită și cum ar arăta.',
    text: 'Aplicație, site sau doar un formular bun: primești o recomandare sinceră, gratuit. Construim la fel ca Mai e loc? și Azi Pot.',
    cta: 'Spune-ne ideea',
    message: 'Salut! Am o idee de aplicație și aș vrea să vorbim 20 de minute.',
  },
  guide: 'Citește ghidul',
  /** Valorile din tabelele de comparație: „Da” devine bifă, „—” devine liniuță. */
  yes: 'Da',
  no: 'Nu',
};
