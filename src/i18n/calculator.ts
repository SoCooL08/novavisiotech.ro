/**
 * /calculator-pret-site/: calculatorul de preț, în 3 limbi (EN/DE: calculator.en.ts, calculator.de.ts,
 * aceleași câmpuri; paritatea e verificată la build). Pachetele se numesc peste tot cu numele lor
 * românesc (`plan`); `calcData()` pune lângă ele numele și prețul din limba paginii.
 *
 * Nicio sumă nu se scrie aici de mână: opțiunile numesc pachetele de pe /preturi/ (pricing.ts)
 * și Vizibil Local, iar `calcData()` scoate cifrele din ele la build. Un nume greșit sau tranșe
 * care nu dau prețul întreg opresc build-ul.
 * `client` ajunge în scriptul paginii ca JSON; acolo {x}, {plan}, {n}, {list} se înlocuiesc la rulare.
 */
import { pathIn, type Locale } from './config';
import { pricing } from './pricing';
import { assertParity } from './parity';
import { servicesIn } from './servicii/catalog-limbi';
import { footnoteOf, planByName, planKey } from './servicii/shared';
import { vizibilLocal } from './servicii/vizibil-local';
import { vizibilLocalDe } from './servicii/vizibil-local.de';
import { vizibilLocalEn } from './servicii/vizibil-local.en';
import { calculatorDe } from './calculator.de';
import { calculatorEn } from './calculator.en';
import type { Plan } from './types';
import { CALC_PARAM } from './calc-param';

export type CalcKind = 'site' | 'shop' | 'none';
type Option = { plan: string; label: string };
type Feature = { id: string; plan: string; label: string };

const RO = {
  meta: {
    title: 'Calculator preț site și magazin online | Nova Visio Tech',
    description:
      'Află în 1 minut cât costă site-ul sau magazinul tău: alegi paginile și serviciile lunare și vezi prețul, integral sau în 3 tranșe.',
  },
  crumb: { label: 'Calculator de preț', href: '/calculator-pret-site/' },
  hero: {
    eyebrow: 'Calculator de preț · 1 minut',
    title: 'Cât costă',
    // U+2011: titlul mare nu se rupe la cratimă
    accent: 'site‑ul tău?',
    lead: 'Alegi ce îți trebuie și vezi pe loc prețul, din pachetele noastre, integral sau în 3 tranșe fără dobândă. Apoi ne trimiți configurația pe WhatsApp și primești oferta scrisă.',
  },
  title: 'Calculatorul de preț',
  noscript: 'Calculatorul are nevoie de JavaScript. Toate prețurile sunt și pe',
  kind: {
    eyebrow: 'Ce construim',
    title: 'Ce îți trebuie?',
    options: [
      {
        id: 'site',
        label: 'Site de prezentare',
        text: 'Codat de la zero: rapid și sigur.',
        from: 'Landing',
      },
      {
        id: 'shop',
        label: 'Magazin online',
        text: 'Pe Shopify sau WooCommerce.',
        from: 'Shop Mini',
      },
      { id: 'none', label: 'Am deja site', text: 'Doar reclame, social media sau mentenanță.' },
    ] as { id: CalcKind; label: string; text: string; from?: string }[],
  },
  size: {
    eyebrow: 'Cât de mare',
    site: {
      title: 'Câte pagini?',
      options: [
        { plan: 'Landing', label: 'O pagină' },
        { plan: 'Start', label: 'Până la 3 pagini' },
        { plan: 'Business', label: '4–8 pagini' },
        { plan: 'Premium', label: 'Peste 8 pagini' },
      ] as Option[],
      features: [
        { id: 'cms', plan: 'Business', label: 'Îmi editez singur textele' },
        { id: 'blog', plan: 'Business', label: 'Blog / articole' },
        { id: 'pixel', plan: 'Business', label: 'Analytics și pixeli Google / Meta' },
        { id: 'limbi', plan: 'Premium', label: 'Mai multe limbi (RO / EN / DE)' },
        { id: 'custom', plan: 'Premium', label: 'Funcții la comandă (programări, calcule)' },
      ] as Feature[],
    },
    shop: {
      title: 'Câte produse?',
      options: [
        { plan: 'Shop Mini', label: 'Până la 30' },
        { plan: 'Shop Start', label: 'Până la 50' },
        { plan: 'Shop Pro', label: 'Peste 50' },
      ] as Option[],
      features: [
        { id: 'curieri', plan: 'Shop Start', label: 'Mai mulți curieri' },
        { id: 'plati', plan: 'Shop Pro', label: 'Mai multe metode de plată' },
        { id: 'variante', plan: 'Shop Pro', label: 'Variante: mărimi, culori' },
        { id: 'facturi', plan: 'Shop Pro', label: 'Facturare automată' },
        { id: 'cont', plan: 'Shop Pro', label: 'Cont de client, cupoane' },
      ] as Feature[],
    },
    featuresTitle: 'Ce mai trebuie să facă?',
    featureFrom: 'de la {plan}',
    ladderAria: 'Pachetul care se potrivește',
    yours: 'Pachetul tău',
  },
  monthly: {
    eyebrow: 'Lunar',
    title: 'Ce mai vrei, lunar?',
    none: 'Nu',
    rows: [
      {
        id: 'care',
        label: 'Mentenanță',
        text: 'Backup, securitate, monitorizare; la pachetele mari, și ore de modificări.',
        plans: ['Esențial', 'Parteneriat', 'Business+'],
      },
      {
        id: 'ads',
        label: 'Reclame',
        text: 'Onorariul nostru. Bugetul de reclamă îl plătești direct la Google sau Meta.',
        plans: ['Google Ads', 'Meta Ads', 'Google + Meta'],
      },
      {
        id: 'social',
        label: 'Social media',
        text: 'Reel-uri și postări pe Instagram și Facebook, cu filmare la pachetele mari.',
        plans: ['Social Light', 'Social', 'Social + Comunitate'],
      },
    ] as { id: 'care' | 'ads' | 'social'; label: string; text: string; plans: string[] }[],
    extrasTitle: 'O singură dată',
    extras: [
      {
        id: 'local',
        plan: 'Vizibil Local',
        label: 'Vizibil Local',
        text: 'Profilul de Google pus la punct, recenzii și testul ChatGPT.',
      },
    ],
  },
  pay: {
    eyebrow: 'Plata',
    title: 'Cum plătești?',
    full: { label: 'Integral', text: 'O singură plată, la semnare.' },
    split: { label: 'În 3 tranșe', text: 'Avans, la lansare, la 30 de zile. Fără dobândă.' },
  },
  receipt: {
    eyebrow: 'Configurația ta',
    now: 'Acum',
    monthly: 'Lunar',
    perMonth: '/ lună',
    empty: 'Alege măcar un serviciu și prețul apare aici.',
    whatsapp: 'Trimite pe WhatsApp',
    form: 'Prin formular',
    copy: 'Copiază linkul',
    copied: 'Link copiat',
    note: 'Prețurile sunt cele de pe',
    noteLink: { label: 'pagina de prețuri', href: '/preturi/' },
    noteAfter:
      '; oferta finală o stabilim după o scurtă discuție. Separat plătești doar ce rămâne pe numele tău: domeniul (de obicei sub 15 €/an), bugetul de reclamă și, la magazine, abonamentul Shopify, dacă alegi Shopify.',
    pill: 'Oferta',
  },
  faq: {
    eyebrow: 'Întrebări',
    title: { main: 'Despre', accent: 'calculator.' },
    own: [
      {
        q: 'Prețul din calculator e cel final?',
        a: 'E prețul pachetelor de pe pagina de prețuri, pentru ce ai ales. Oferta finală o stabilim după o scurtă discuție, în care vedem ce texte, poze și funcții ai deja. Dacă îți trebuie ceva ce nu e în pachet, îți spunem prețul înainte, în scris.',
      },
      {
        q: 'De ce se schimbă pachetul când bifez o funcție?',
        a: 'Fiecare funcție e inclusă de la un anumit pachet: blogul și editarea textelor de la Business, mai multe limbi de la Premium. Calculatorul alege cel mai mic pachet care le are pe toate, ca să nu plătești pentru ce nu folosești.',
      },
    ],
    /** Întrebările de pe /preturi/ care au loc și aici (după text, din pricing.ts). */
    fromPricing: [
      'Se poate plăti în rate?',
      'Bugetul de reclamă e inclus în prețul campaniilor?',
      'Există costuri ascunse?',
    ],
  },
  cta: {
    eyebrow: 'Nu știi ce să alegi?',
    title: 'Hai să vorbim',
    text: 'Ne spui ce faci și unde vrei să ajungi, iar noi îți spunem sincer ce pachet are sens, chiar dacă e cel mai mic.',
    message: 'Salut! Am văzut calculatorul de preț și aș vrea un sfat: ce pachet mi s-ar potrivi?',
  },
  schema: {
    name: 'Calculator preț site',
    description:
      'Calculator gratuit pentru prețul unui site de prezentare sau al unui magazin online, cu mentenanță, reclame și social media, integral sau în 3 tranșe.',
  },
  /**
   * Pachetele complete (site inclus, plată lunară): când le propune calculatorul. Doar cele cu preț
   * fix; Scalare („de la 449 €”) nu se poate compara cinstit, rămâne „Cere ofertă” pe /preturi/.
   */
  bundles: [
    { plan: 'Lansare', kinds: ['site'], upTo: 'Start', ads: ['Google Ads', 'Meta Ads'] },
    { plan: 'Creștere', kinds: ['site'], upTo: 'Business' },
  ] as { plan: string; kinds: CalcKind[]; upTo?: string; ads?: string[] }[],
  /** Serviciul precompletat în formularul de contact (id-uri din catalogul de servicii). */
  formService: {
    site: 'web-design',
    shop: 'magazin',
    'Google Ads': 'google-ads',
    'Meta Ads': 'meta-ads',
    'Google + Meta': 'google-ads',
    social: 'social-media',
    care: 'mentenanta',
    local: 'vizibil-local',
  } as Record<string, string>,
  client: {
    money: '{x} €',
    perMonth: '{x} / lună',
    now: 'Acum',
    thousands: '.',
    from: 'de la {x}',
    site: 'Site · {plan}',
    shop: 'Magazin · {plan}',
    why: 'pentru: {list}',
    included1: 'prima lună inclusă în {plan}',
    includedN: 'primele {n} luni incluse în {plan}',
    adsBudget: '+ bugetul de reclamă, plătit direct (recomandat minimum {x}/lună)',
    socialMin: 'contract minim {n} luni',
    split: 'apoi {n} × {x}',
    splitSteps: ['La semnare', 'La lansare', 'La 30 de zile'],
    onRequest: 'La {plan}, tranșele le stabilim la ofertă.',
    deposit: 'Avans',
    bundle: {
      eyebrow: 'Mai avantajos',
      title: 'Cu site inclus: {plan}',
      text: '{setup} acum + {monthly} / lună, contract {n} luni. La final, site-ul rămâne al tău.',
      // comparația lasă mentenanța deoparte (pachetul o include, dar nu la nivelul ales de om)
      year: 'În primul an: {bundle} în loc de {separate}, fără mentenanță și fără bugetul de reclamă.',
      yearFrom:
        'În primul an: {bundle} în loc de minimum {separate}, fără mentenanță și fără bugetul de reclamă.',
      care: 'Mentenanță și găzduire',
      show: 'Arată varianta asta',
      hide: 'Înapoi la plata separată',
      line: 'Pachet complet {plan}',
      setup: '{x} setup',
      sub: 'contract {n} luni, site, mentenanță și reclame incluse',
      included: 'inclus',
      pay: 'Setup-ul se plătește la semnare, apoi lunar.',
    },
    message: {
      intro: 'Salut! Am folosit calculatorul de preț de pe site:',
      split: 'în 3 tranșe: {deposit} avans + {rest}',
      total: 'Total: {now} acum',
      totalMonthly: ' + {monthly} / lună',
      link: 'Configurația: {url}',
      outro: 'Putem discuta oferta?',
    },
    live: 'Acum: {now}. Lunar: {monthly}.',
  },
};

export type CalculatorContent = typeof RO;
export type CalcClientText = CalculatorContent['client'];

const CALCULATOR: Record<Locale, CalculatorContent> = {
  ro: RO,
  en: calculatorEn,
  de: calculatorDe,
};

for (const l of ['en', 'de'] as const) assertParity(RO, CALCULATOR[l], l, 'calculator');

export const calculator = (locale: Locale): CalculatorContent => CALCULATOR[locale];

/* ------------------------------------------------------------------------------------------------
 * Cifrele, scoase la build din textele de preț („de la 1.900 €”, „2 × 400 €”).
 * --------------------------------------------------------------------------------------------- */

const amount = (text: string, where: string) => {
  const m = text.match(/(\d[\d.]*)\s*€/);
  if (!m) throw new Error(`Calculator: nu găsesc suma în „${text}” (${where})`);
  return Number(m[1].replace(/\./g, ''));
};

const match = (text: string, re: RegExp, where: string) => {
  const m = text.match(re);
  if (!m) throw new Error(`Calculator: „${where}” nu mai are textul căutat (${re})`);
  return Number(m[1].replace(/\./g, ''));
};

export interface CalcPlan {
  /** Numele pachetului în limba paginii. */
  name: string;
  /** Numele românesc, cheia pachetului în calculator (listele, pachetele complete). */
  key: string;
  /** Prețul așa cum apare pe /preturi/, în limba paginii („de la 260 €”, „from €260”). */
  price: string;
  amount: number;
  from: boolean;
  monthly: boolean;
  /** Plata în 3 tranșe: avansul + n tranșe egale de câte x. Lipsă = tranșe la cerere. */
  deposit?: number;
  rest?: { n: number; x: number };
  /** Câte luni de mentenanță include pachetul (din lista lui). */
  care?: number;
}

/** Cifrele vin din textul românesc; numele și prețul afișate, din cardul în limba cerută. */
const toCalc = (p: Plan, shown: Plan): CalcPlan => {
  const plan: CalcPlan = {
    name: shown.name,
    key: planKey(p),
    price: shown.price,
    amount: amount(p.price, p.name),
    from: /^de la /.test(p.price),
    monthly: Boolean(p.per),
  };
  if (p.deposit && p.installments) {
    const inst = p.installments.match(/^(\d+)\s*×\s*(\d[\d.]*)\s*€/);
    if (!inst) throw new Error(`Calculator: tranșele lui ${p.name} nu sunt „N × X €”`);
    plan.deposit = amount(p.deposit, p.name);
    plan.rest = { n: Number(inst[1]), x: Number(inst[2].replace(/\./g, '')) };
    if (plan.deposit + plan.rest.n * plan.rest.x !== plan.amount)
      throw new Error(`Calculator: avansul și tranșele lui ${p.name} nu dau ${p.price}`);
  }
  for (const f of p.features) {
    const m = f.match(/^(?:Prima lună|Primele (\d+) luni) de mentenanță/);
    if (m) plan.care = m[1] ? Number(m[1]) : 1;
  }
  return plan;
};

const VIZIBIL = { ro: vizibilLocal, en: vizibilLocalEn, de: vizibilLocalDe };

const vizibilPlan = (name: string, locale: Locale = 'ro'): Plan => {
  for (const block of VIZIBIL[locale].blocks) {
    if (block.type !== 'plans') continue;
    const plan = block.plans.find((p) => planKey(p) === name);
    if (plan) return plan;
  }
  throw new Error(`Calculator: pachetul „${name}” nu e pe /vizibil-local-google-chatgpt/`);
};

export interface CalcBundle {
  /** Numele românesc (cheia). */
  plan: string;
  /** Numele în limba paginii. */
  name: string;
  kinds: CalcKind[];
  /** Ultimul pachet de site acoperit (Lansare: până la Start). */
  upTo?: string;
  /** Doar cu aceste reclame (Lansare: o singură platformă); lipsă = oricare. */
  ads?: string[];
  setup: number;
  monthly: number;
  from: boolean;
  months: number;
}

/** Tot ce trebuie scriptului din pagină: cifrele, regulile și textele dinamice. */
export const calcData = (locale: Locale) => {
  const t = calculator(locale);
  const plans: Record<string, CalcPlan> = {};
  const add = (p: Plan, shown: Plan) => (plans[planKey(p)] = toCalc(p, shown));

  const names = [
    ...t.size.site.options.map((o) => o.plan),
    ...t.size.shop.options.map((o) => o.plan),
    ...t.monthly.rows.flatMap((r) => r.plans),
  ];
  names.forEach((n) => add(planByName(n), planByName(n, locale)));
  t.monthly.extras.forEach((x) => add(vizibilPlan(x.plan), vizibilPlan(x.plan, locale)));
  for (const f of [...t.size.site.features, ...t.size.shop.features])
    if (!plans[f.plan]) throw new Error(`Calculator: funcția „${f.id}” cere un pachet necunoscut`);

  const bundles: CalcBundle[] = t.bundles.map((b) => {
    const p = planByName(b.plan);
    if (!p.note) throw new Error(`Calculator: pachetul complet ${b.plan} nu are nota cu setup-ul`);
    return {
      ...b,
      name: planByName(b.plan, locale).name,
      setup: match(p.note, /(\d[\d.]*)\s*€ setup/, b.plan),
      monthly: amount(p.price, b.plan),
      from: /^de la /.test(p.price),
      months: match(p.note, /contract (\d+) luni/, b.plan),
    };
  });

  const services = Object.fromEntries(
    Object.entries(t.formService).map(([key, id]) => {
      const s = servicesIn(locale).find((x) => x.id === id);
      if (!s) throw new Error(`Calculator: serviciul „${id}” nu e în catalog (${locale})`);
      return [key, s.name];
    }),
  );

  return {
    plans,
    ladders: {
      site: t.size.site.options.map((o) => o.plan),
      shop: t.size.shop.options.map((o) => o.plan),
    },
    features: {
      site: t.size.site.features,
      shop: t.size.shop.features,
    },
    rows: t.monthly.rows.map((r) => ({ id: r.id, plans: r.plans })),
    rowLabels: Object.fromEntries(t.monthly.rows.map((r) => [r.id, r.label])) as Record<
      'care' | 'ads' | 'social',
      string
    >,
    extras: t.monthly.extras.map((x) => ({ id: x.id, plan: x.plan })),
    bundles,
    services,
    adsMin: match(footnoteOf('reclame') ?? '', /minim recomandat e (\d[\d.]*)\s*€/, 'reclame'),
    socialMonths: match(footnoteOf('social-media') ?? '', /Contract minim (\d+) luni/, 'social'),
    kinds: Object.fromEntries(t.kind.options.map((o) => [o.id, o.label])) as Record<
      CalcKind,
      string
    >,
    t: t.client,
  };
};

export type CalcData = ReturnType<typeof calcData>;

/** Întrebările de pe /preturi/ refolosite aici; o întrebare schimbată acolo oprește build-ul. */
export const calcFaq = (locale: Locale) => {
  const t = calculator(locale);
  const all = pricing(locale).faq.items;
  const reused = t.faq.fromPricing.map((q) => {
    const item = all.find((i) => i.q === q);
    if (!item) throw new Error(`Calculator: întrebarea „${q}” nu mai e pe /preturi/`);
    return item;
  });
  return [...t.faq.own, ...reused];
};

/** Textul linkului de pe cardurile de preț spre calculator. */
export const CALC_CARD_LINK: Record<Locale, string> = {
  ro: 'Configurează în calculator',
  en: 'Configure in the calculator',
  de: 'Im Rechner konfigurieren',
};

/**
 * Linkul spre calculator cu pachetul deja ales, pentru cardurile de preț: un pachet de proiect
 * alege tipul și mărimea (`?tip=site&marime=3`), unul lunar își alege rândul, cu „am deja site”
 * (`?tip=none&mentenanta=2`), Vizibil Local extra-ul. Pachetele complete (Lansare, Creștere,
 * Scalare) n-au un loc fix în calculator, deci n-au link. `plan` = numele românesc (`Plan.key`);
 * fără calculator în limba cerută, niciun link.
 */
export function calcHref(plan: string, locale: Locale = 'ro'): string | undefined {
  const t = calculator('ro');
  const page = pathIn('calculator', locale);
  if (!page) return undefined;
  const base = `${page}?`;
  for (const kind of ['site', 'shop'] as const) {
    const i = t.size[kind].options.findIndex((o) => o.plan === plan);
    if (i >= 0) return `${base}tip=${kind}&marime=${i + 1}`;
  }
  for (const row of t.monthly.rows) {
    const i = row.plans.indexOf(plan);
    if (i >= 0) return `${base}tip=none&${CALC_PARAM[row.id]}=${i + 1}`;
  }
  const extra = t.monthly.extras.find((x) => x.plan === plan);
  return extra ? `${base}tip=none&extra=${extra.id}` : undefined;
}
