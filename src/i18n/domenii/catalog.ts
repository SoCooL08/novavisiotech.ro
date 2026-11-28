/**
 * Paginile comerciale adăugate după lansare (oct 2026), deocamdată doar în română: servicii mai precise
 * (SEO, refacere, landing page, Shopify…) și site-uri pe domenii. NU intră în mega-meniu și nici în
 * footer, care apar pe fiecare pagină (bugetul primei pagini, AGENTS.md): le leagă blocurile „Vezi și”,
 * căutarea rapidă, llms.txt și hub-ul pe domenii.
 *
 * Fiecare pagină are un cuvânt principal al ei (harta e în docs/STADIU.md, „Paginile SEO”): două pagini
 * nu țintesc același cuvânt, iar paginile pe domenii nu sunt copii cu alt nume de oraș sau de meserie.
 */
export interface PageEntry {
  id: string;
  href: string;
  /** Numele scurt, ca pastilă în „Vezi și” și ca titlu în căutare. */
  name: string;
  /** O frază: ce găsești pe pagină (căutarea rapidă, llms.txt, hub). */
  short: string;
  /** `service` = un serviciu mai precis; `industry` / `place` = site pentru un domeniu / o zonă. */
  kind: 'service' | 'industry' | 'place';
  /** Cuvinte în plus pentru căutarea rapidă, fără diacritice. */
  words?: string;
  /** Grupa din hub-ul /site-uri-pe-domenii/ (serviciile mai precise au grupa lor, automat). */
  hub?: HubGroup;
}

/** Grupele din hub: zone, profesii (sănătate, juridic, cifre), turism și mâncare, construcții și meserii, oameni. */
export type HubGroup = 'zone' | 'profesii' | 'turism' | 'meserii' | 'oameni';

export const PAGES: PageEntry[] = [
  {
    id: 'optimizare-seo',
    href: '/optimizare-seo-sibiu/',
    name: 'Optimizare SEO',
    short:
      'SEO construit în site: viteză, structură, texte și profilul de Google, măsurate în Search Console.',
    kind: 'service',
    words: 'seo google pozitii cautare audit agentie seo sibiu',
  },
  {
    id: 'refacere-site',
    href: '/refacere-site/',
    name: 'Refacere site',
    short:
      'Redesign și mutare de pe WordPress pe cod, cu adresele vechi păstrate și redirecturi 301.',
    kind: 'service',
    words: 'redesign migrare mutare wordpress elementor site vechi',
  },
  {
    id: 'landing-page',
    href: '/creare-landing-page/',
    name: 'Landing page',
    short: 'O singură pagină cu un singur scop, pentru o campanie, un produs sau un eveniment.',
    kind: 'service',
    words: 'landing pagina campanie reclame o pagina',
  },
  {
    id: 'shopify',
    href: '/magazin-online-shopify/',
    name: 'Magazin pe Shopify',
    short: 'Magazin Shopify adaptat pentru România: plăți, AWB, facturi și pagini legale.',
    kind: 'service',
    words: 'shopify magazin ecommerce',
  },
  {
    id: 'woocommerce',
    href: '/magazin-online-woocommerce/',
    name: 'Magazin pe WooCommerce',
    short: 'Magazin WooCommerce pe WordPress, cu control total și mentenanța făcută de noi.',
    kind: 'service',
    words: 'woocommerce wordpress magazin ecommerce',
  },
  {
    id: 'abonament',
    href: '/site-web-abonament-lunar/',
    name: 'Site cu abonament lunar',
    short: 'Site, mentenanță și reclame într-o sumă lunară, cu setup mic și contract de 12 luni.',
    kind: 'service',
    words: 'abonament lunar plata lunara pachet complet rate',
  },
  {
    id: 'multilingv',
    href: '/creare-site-multilingv/',
    name: 'Site multilingv',
    short: 'Site în română, engleză și germană, cu o adresă pe limbă și hreflang pentru Google.',
    kind: 'service',
    words: 'multilingv engleza germana traducere limbi straine bilingv',
  },
  {
    id: 'judetul-sibiu',
    href: '/creare-site-judetul-sibiu/',
    name: 'Firme din județul Sibiu',
    short:
      'Site-uri pentru firme din Mediaș, Cisnădie, Avrig, Agnita, Săliște și restul județului.',
    kind: 'place',
    hub: 'zone',
    words:
      'medias cisnadie avrig agnita saliste talmaciu ocna sibiului copsa mica dumbraveni miercurea sibiului judet',
  },
  {
    id: 'avocati',
    href: '/creare-site-avocat/',
    name: 'Avocați',
    short: 'Site pentru cabinet de avocatură, cu domeniul și reclamele în regulile UNBR.',
    kind: 'industry',
    hub: 'profesii',
    words: 'avocat avocatura cabinet barou juridic drept',
  },
  {
    id: 'clinica',
    href: '/creare-site-clinica-medicala/',
    name: 'Clinici medicale',
    short: 'Specialități, medici, tarife și programări, după codul de deontologie al CMR.',
    kind: 'industry',
    hub: 'profesii',
    words: 'clinica medic medical cabinet medical policlinica specialitati programari',
  },
  {
    id: 'imobiliare',
    href: '/creare-site-imobiliare/',
    name: 'Agenții imobiliare',
    short: 'Anunțuri cu filtre, clasa energetică în fiecare anunț și pagină pentru proprietari.',
    kind: 'industry',
    hub: 'meserii',
    words: 'imobiliare agentie imobiliara agent anunturi apartamente case vanzare inchiriere',
  },
  {
    id: 'constructii',
    href: '/creare-site-firma-constructii/',
    name: 'Construcții și renovări',
    short: 'Lucrări cu poze înainte și după, zona în care lucrezi și cereri de ofertă cu poze.',
    kind: 'industry',
    hub: 'meserii',
    words: 'constructii renovari amenajari constructor case hale acoperisuri',
  },
  {
    id: 'arhitect',
    href: '/creare-site-arhitect-design-interior/',
    name: 'Arhitecți și design interior',
    short: 'Portofoliu de proiecte cu imagini rapide, procesul pe faze și cerere cu brief.',
    kind: 'industry',
    hub: 'meserii',
    words: 'arhitect arhitectura design interior designer amenajari portofoliu',
  },
  {
    id: 'contabilitate',
    href: '/creare-site-contabilitate/',
    name: 'Firme de contabilitate',
    short:
      'Servicii pe pachete, cerere de ofertă după numărul de documente și articole despre termene.',
    kind: 'industry',
    hub: 'profesii',
    words: 'contabilitate contabil expert contabil ceccar salarizare pfa srl',
  },
  {
    id: 'hotel',
    href: '/creare-site-hotel/',
    name: 'Hoteluri',
    short: 'Camere, motorul de rezervări al channel managerului, engleză și germană, evenimente.',
    kind: 'industry',
    hub: 'turism',
    words: 'hotel cazare rezervari directe channel manager booking camere turism',
  },
  {
    id: 'cofetarie',
    href: '/creare-site-cofetarie-cafenea/',
    name: 'Cofetării și cafenele',
    short: 'Comenzi de torturi, prăjituri cu alergenii afișați și meniul cafenelei pe telefon.',
    kind: 'industry',
    hub: 'turism',
    words: 'cofetarie patiserie cafenea torturi prajituri cafea alergeni',
  },
  {
    id: 'fitness',
    href: '/creare-site-sala-fitness/',
    name: 'Săli de fitness',
    short: 'Abonamente cu prețuri, orarul claselor, antrenorii și ședința de probă la un click.',
    kind: 'industry',
    hub: 'oameni',
    words: 'fitness sala sport gym antrenor personal pilates yoga crossfit',
  },
  {
    id: 'startup',
    href: '/creare-site-startup/',
    name: 'Startup-uri și aplicații',
    short: 'Landing de validare cu listă de așteptare, apoi prețuri, documentație și engleză.',
    kind: 'industry',
    hub: 'oameni',
    words: 'startup saas aplicatie it software lansare produs waitlist',
  },
  {
    id: 'transport',
    href: '/creare-site-firma-transport/',
    name: 'Transport și logistică',
    short: 'Cerere de cotație completă, flota, rutele și pagina de angajări pentru șoferi.',
    kind: 'industry',
    hub: 'meserii',
    words: 'transport marfa logistica camioane expeditii soferi casa de expeditii',
  },
  {
    id: 'gradinita',
    href: '/creare-site-gradinita/',
    name: 'Grădinițe și after-school',
    short:
      'Programul zilei, meniul cu alergeni, taxele și înscrierile, cu pozele copiilor protejate.',
    kind: 'industry',
    hub: 'oameni',
    words: 'gradinita particulara after school afterschool cresa copii inscrieri',
  },
  {
    id: 'fotograf',
    href: '/creare-site-fotograf/',
    name: 'Fotografi',
    short: 'Galerii mari care se deschid repede, pachete cu prețuri și verificarea datei.',
    kind: 'industry',
    hub: 'oameni',
    words: 'fotograf fotografie nunta botez evenimente videograf portofoliu galerie',
  },
  {
    id: 'meseriasi',
    href: '/creare-site-meseriasi/',
    name: 'Instalatori și electricieni',
    short: 'Telefon mare pe ecran, zona și timpul de intervenție, prețuri orientative și ANRE.',
    kind: 'industry',
    hub: 'meserii',
    words: 'instalator electrician meserias urgente interventii anre sanitar centrale',
  },
];

/** Textele comune ale listelor de pagini. */
export const PAGES_UI = {
  /** Titlul pastilelor cu servicii mai precise, în „Vezi și”. */
  services: 'Mai precis',
};
