/** Tipuri comune pentru conținutul paginilor, în toate limbile. */

/** Un pachet de preț (card). Prețurile sunt texte gata formatate pe limbă: „550 €”, „€550”. */
export interface Plan {
  name: string;
  /**
   * Numele românesc al pachetului, pe cardurile traduse („Lansare” pentru „Launch”): după el se
   * caută pachetul în calculator, în articole și pe paginile de servicii. Lipsă = `name`.
   */
  key?: string;
  badge?: string;
  price: string;
  /** Unitatea prețului, ex. „/ lună”. Lipsă = „/ proiect” (din etichete). */
  per?: string;
  /** Avansul și tranșele, la plata în 3 tranșe. Lipsă = „tranșe la cerere”. */
  deposit?: string;
  installments?: string;
  /** true = site codat de la zero, false = platformă de magazin, lipsă = fără etichetă. */
  coded?: boolean;
  tech?: string;
  /** O frază scurtă sub preț (ex. „sau 15% din buget”). */
  note?: string;
  features: string[];
  /** Textul butonului; lipsă = „Alege {name}”. */
  cta?: string;
}

/** Etichetele de pe carduri, pe limbă. */
export interface PlanLabels {
  perProject: string;
  deposit: string;
  onRequest: string;
  chipCoded: string;
  chipShop: string;
  choose: string;
}

/** Comutatorul „Integral / În 3 tranșe”. */
export interface PayLabels {
  payAria: string;
  full: string;
  split: string;
}

export interface Crumb {
  label: string;
  href: string;
}

/* ------------------------------------------------------------------------------------------------
 * Paginile construite din blocuri (servicii acum; pagini locale, de industrie și „Despre” după).
 * O pagină = hero + o listă ordonată de blocuri tipizate + CTA. Componentele sunt în
 * src/components/blocks/, una pe tip; textele stau în src/i18n/servicii/<pagina>.ts.
 * --------------------------------------------------------------------------------------------- */

/** Titlu de secțiune: partea principală + partea în mentă (opțională). */
export interface Title {
  main: string;
  accent?: string;
}

export interface Link {
  label: string;
  href: string;
}

/** Ilustrațiile animate din hero (CSS pur, fără imagini). */
export type VisualKey = 'build' | 'search' | 'reels' | 'uptime' | 'shop' | 'local' | 'apps';

export interface PageHeroContent {
  eyebrow: string;
  title: string;
  accent?: string;
  lead: string;
  facts?: { value: string; label: string }[];
  visual?: VisualKey;
  /** Butonul principal duce pe WhatsApp cu mesajul ăsta precompletat. */
  primary: { label: string; message: string };
  secondary?: Link;
}

/** Antetul comun al blocurilor. `id` devine ancora secțiunii. */
interface BlockHead {
  id?: string;
  eyebrow: string;
  title: Title;
  text?: string;
}

/** Poveste cu titlul lipit în stânga și pașii care trec prin dreapta (ex. „ce se strică încet”). */
export interface StoryBlock extends BlockHead {
  type: 'story';
  items: { tag: string; title: string; text: string }[];
}
/** Grilă „bento” de beneficii, cu lumină care urmărește cursorul. Cu `href`, tot cardul e un link (hub). */
export interface BentoBlock extends BlockHead {
  type: 'bento';
  items: { tag?: string; title: string; text: string; href?: string }[];
}
/** Două coloane: cum se pierd bani (gri) vs. cum facem noi (mentă). */
export interface CompareBlock extends BlockHead {
  type: 'compare';
  bad: { title: string; items: string[] };
  good: { title: string; items: string[] };
}
/** Tabel de comparație între pachete. */
export interface TableBlock extends BlockHead {
  type: 'table';
  columns: string[];
  /** Indexul coloanei recomandate (evidențiată). */
  highlight?: number;
  rows: { label: string; values: string[] }[];
  note?: string;
}
/** „Bonul”: cum se împarte o sumă (ex. bugetul de reclamă vs. onorariul). */
export interface BreakdownBlock extends BlockHead {
  type: 'breakdown';
  caption: string;
  rows: { label: string; hint?: string; value: string; accent?: boolean }[];
  note?: string;
}
/** Pașii de lucru, pe orizontală, cu o linie care se desenează la scroll. */
export interface StepsBlock extends BlockHead {
  type: 'steps';
  steps: { tag?: string; title: string; text: string }[];
}
/** Un mesaj sincer, scos în evidență (ex. „când îți spun să nu faci reclame”). */
export interface CalloutBlock extends BlockHead {
  type: 'callout';
  paragraphs: string[];
  link?: Link;
}
/** Pachetele de preț (aceleași carduri ca pe /preturi/). */
export interface PlansBlock extends BlockHead {
  type: 'plans';
  plans: Plan[];
  /** Comutatorul „Integral / În 3 tranșe”. */
  split?: boolean;
  footnote?: string;
  link?: Link;
}
/** Proiecte din portofoliu, ca dovadă (id-uri din src/data/clients.ts). */
export interface ProofBlock extends BlockHead {
  type: 'proof';
  clients: string[];
  /** Aplicațiile proprii (id-uri din src/data/aplicatii.ts), primele în grilă. */
  apps?: string[];
  link?: Link;
  /** Cardurile duc la studiul de caz (/portofoliu/<id>/), nu pe site-ul clientului. */
  internal?: boolean;
  /** Filtre deasupra grilei (CSS pur): „toate”, site-uri sau magazine (proiectele cu eticheta eCommerce). */
  filters?: {
    all: string;
    aria: string;
    options: { label: string; kind: 'site' | 'shop' | 'app' }[];
  };
}
/** Tehnologii sau competențe, pe grupe (pagina „Despre”). */
export interface StackBlock extends BlockHead {
  type: 'stack';
  groups: { title: string; items: string[] }[];
}
/** Omul din spatele agenției (fără fotografie). */
export interface FounderBlock extends BlockHead {
  type: 'founder';
  name: string;
  role: string;
  paragraphs: string[];
  values: { title: string; text: string }[];
}
export interface FaqBlock extends BlockHead {
  type: 'faq';
  items: { q: string; a: string }[];
}
/** „Vezi și”: servicii legate (id-uri din catalog) + ghiduri de pe blog. */
export interface RelatedBlock extends BlockHead {
  type: 'related';
  services: string[];
  guides?: Link[];
  guidesTitle?: string;
  /**
   * Pastile sub servicii: paginile pe domenii și orașe (id-uri din NICHES) și paginile noi din
   * domenii/catalog.ts (serviciile mai precise apar separat, sub „Mai precis”).
   */
  niches?: string[];
}

/** Codurile de eroare întoarse de /api/contact; textele lor stau în pagină (ContactBlock.form.errors). */
export type ContactError =
  'required' | 'email' | 'tooLong' | 'consent' | 'captcha' | 'rate' | 'config' | 'server';

/** Canalele directe + formularul (pagina de contact). */
export interface ContactBlock extends BlockHead {
  type: 'contact';
  channels: { label: string; value: string; href: string; note: string; primary?: boolean }[];
  address: { label: string; value: string; href: string; hours: string };
  form: {
    title: string;
    text: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    optional: string;
    services: string[];
    consent: { before: string; link: Link; after: string };
    submit: string;
    sending: string;
    success: { title: string; text: string };
    errors: Record<ContactError, string>;
    fallback: { text: string; label: string; message: string };
  };
}

export type Block =
  | ContactBlock
  | StoryBlock
  | BentoBlock
  | CompareBlock
  | TableBlock
  | BreakdownBlock
  | StepsBlock
  | CalloutBlock
  | PlansBlock
  | ProofBlock
  | StackBlock
  | FounderBlock
  | FaqBlock
  | RelatedBlock;

export interface BlockPage {
  meta: { title: string; description: string };
  /** Calea de navigare fără „Acasă”; ultimul element e pagina curentă. */
  crumbs: Crumb[];
  hero: PageHeroContent;
  blocks: Block[];
  /** CTA-ul final (lipsă pe pagina de contact, unde formularul e chiar CTA-ul). */
  cta?: {
    eyebrow: string;
    title: string;
    text: string;
    label: string;
    message: string;
    secondary?: Link;
  };
  /** Pentru JSON-LD de tip Service (lipsă = pagina nu e un serviciu, ex. „Despre”). */
  service?: { name: string; type: string };
}
