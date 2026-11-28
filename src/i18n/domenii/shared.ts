/** Bucăți comune paginilor pe domenii și orașe (src/i18n/domenii/), în cele trei limbi. */
import { casePaths, pageHref, type Locale } from '../config';
import type { BlockPage, Link, PlansBlock } from '../types';
import { linkIn, plansOf, PRICES_LINK } from '../servicii/shared';
import { vizibilLocal } from '../servicii/vizibil-local';
import { vizibilLocalDe } from '../servicii/vizibil-local.de';
import { vizibilLocalEn } from '../servicii/vizibil-local.en';

const LOCAL_PAGES: Record<Locale, BlockPage> = {
  ro: vizibilLocal,
  en: vizibilLocalEn,
  de: vizibilLocalDe,
};

/** Pachetul Vizibil Local în limba cerută, din pagina lui (nu e pe /preturi/ ca grilă). */
export const localPlanIn = (locale: Locale) => {
  const plan = LOCAL_PAGES[locale].blocks
    .filter((b): b is PlansBlock => b.type === 'plans')
    .flatMap((b) => b.plans)
    .find((p) => (p.key ?? p.name) === 'Vizibil Local');
  if (!plan)
    throw new Error(`Pachetul „Vizibil Local” lipsește din pagina Vizibil Local (${locale})`);
  return plan;
};

export const localPlan = localPlanIn('ro');

/** „Vezi toate prețurile” în limba paginii. */
export const pricesLink = (locale: Locale): Link | undefined =>
  locale === 'ro' ? PRICES_LINK : linkIn('prices', locale);

const TEXTS = {
  ro: {
    plansEyebrow: 'Prețuri',
    monthlyTitle: { main: 'Prețuri publice,', accent: 'fără „depinde”.' },
    monthlyFootnote:
      'Plătești doar setup-ul (390 €), fără costul de dezvoltare al site-ului, în schimbul unui contract de 12 luni. Site-ul rămâne al tău la final. Garanție 30 de zile: dacă te răzgândești, îți returnăm setup-ul. Bugetul de reclamă se plătește separat, direct în Google sau Meta.',
    monthlyLink: 'Preferi plată unică? Vezi site-urile',
    projectTitle: { main: 'Aceleași prețuri,', accent: 'oriunde în țară.' },
    projectFootnote:
      'Pentru site-uri mai mari, magazine cu multe produse sau pachete lunare cu site inclus, vezi toate prețurile.',
    audit: {
      eyebrow: 'Analiză gratuită',
      title: 'Hai să vedem ce ai.',
      text: 'Îți facem o analiză de 3 minute pe site-ul actual: ce vede un client când intră, ce se pierde și ce ar schimba cel mai mult. Gratuit, fără obligații.',
      label: 'Cere analiza gratuită',
    },
    quote: {
      eyebrow: 'Ofertă gratuită',
      title: 'Hai să vorbim.',
      text: 'Spune-ne pe scurt ce vrei să construiești și primești o recomandare și o ofertă orientativă, de obicei în cel mult 2 ore. Gratuit, fără obligații.',
      label: 'Cere o ofertă',
    },
  },
  en: {
    plansEyebrow: 'Prices',
    monthlyTitle: { main: 'Public prices,', accent: 'no “it depends”.' },
    monthlyFootnote:
      'You only pay the setup (€390), without the website’s development cost, in exchange for a 12-month contract. The website stays yours at the end. 30-day guarantee: if you change your mind, we refund the setup. The ad budget is paid separately, directly to Google or Meta.',
    monthlyLink: 'Prefer a one-time payment? See the websites',
    projectTitle: { main: 'The same prices,', accent: 'anywhere in the country.' },
    projectFootnote:
      'For bigger websites, stores with many products or monthly packages with the website included, see all the prices.',
    audit: {
      eyebrow: 'Free analysis',
      title: 'Let’s see what you have.',
      text: 'We run a 3-minute analysis of your current website: what a client sees when they land, what gets lost and what would change the most. Free, no strings attached.',
      label: 'Get the free analysis',
    },
    quote: {
      eyebrow: 'Free quote',
      title: 'Let’s talk.',
      text: 'Tell us briefly what you want to build and you get a recommendation and an indicative quote, usually within 2 hours. Free, no strings attached.',
      label: 'Get a quote',
    },
  },
  de: {
    plansEyebrow: 'Preise',
    monthlyTitle: { main: 'Öffentliche Preise,', accent: 'ohne „kommt drauf an“.' },
    monthlyFootnote:
      'Sie zahlen nur die Einrichtung (390 €), ohne die Entwicklungskosten der Website, im Gegenzug für einen Vertrag über 12 Monate. Die Website gehört am Ende Ihnen. 30 Tage Garantie: Wenn Sie sich umentscheiden, erstatten wir die Einrichtung. Das Werbebudget wird separat gezahlt, direkt an Google oder Meta.',
    monthlyLink: 'Lieber Einmalzahlung? Zu den Websites',
    projectTitle: { main: 'Dieselben Preise,', accent: 'überall im Land.' },
    projectFootnote:
      'Für größere Websites, Shops mit vielen Produkten oder Monatspakete mit inklusive Website sehen Sie sich alle Preise an.',
    audit: {
      eyebrow: 'Kostenlose Analyse',
      title: 'Schauen wir, was Sie haben.',
      text: 'Wir analysieren Ihre aktuelle Website in 3 Minuten: was ein Kunde beim Öffnen sieht, was verloren geht und was am meisten ändern würde. Kostenlos, unverbindlich.',
      label: 'Kostenlose Analyse anfragen',
    },
    quote: {
      eyebrow: 'Kostenloses Angebot',
      title: 'Lassen Sie uns reden.',
      text: 'Sagen Sie uns kurz, was Sie bauen wollen, und Sie bekommen eine Empfehlung und ein Richtangebot, meist innerhalb von 2 Stunden. Kostenlos, unverbindlich.',
      label: 'Angebot anfragen',
    },
  },
} as const;

/** Pachetele lunare cu site inclus (Lansare, Creștere, Scalare), ca pe paginile WordPress de industrie. */
export const monthlyPlans = (text: string, locale: Locale = 'ro'): PlansBlock => {
  const t = TEXTS[locale];
  return {
    type: 'plans',
    id: 'preturi',
    eyebrow: t.plansEyebrow,
    title: { ...t.monthlyTitle },
    text,
    plans: plansOf('pachet-complet', undefined, locale),
    footnote: t.monthlyFootnote,
    link: { label: t.monthlyLink, href: pageHref('web-design', locale, '#preturi') },
  };
};

/** Site-urile cu plată unică (Landing, Start, Business) + magazinul cel mai mic, ca pe Brașov / România. */
export const projectPlans = (text: string, locale: Locale = 'ro'): PlansBlock => {
  const t = TEXTS[locale];
  return {
    type: 'plans',
    id: 'preturi',
    eyebrow: t.plansEyebrow,
    title: { ...t.projectTitle },
    text,
    plans: [
      ...plansOf('site-uri', ['Landing', 'Start', 'Business'], locale),
      ...plansOf('magazine', ['Shop Mini'], locale),
    ],
    split: true,
    footnote: t.projectFootnote,
    link: pricesLink(locale),
  };
};

/** CTA-ul cu analiza gratuită a site-ului actual (service auto, producție). */
export const auditCta = (
  message: string,
  locale: Locale = 'ro',
): NonNullable<BlockPage['cta']> => ({
  ...TEXTS[locale].audit,
  message,
  secondary: pricesLink(locale),
});

/** CTA-ul obișnuit, cu ofertă orientativă. */
export const quoteCta = (
  message: string,
  title?: string,
  locale: Locale = 'ro',
): NonNullable<BlockPage['cta']> => ({
  ...TEXTS[locale].quote,
  title: title ?? TEXTS[locale].quote.title,
  message,
  secondary: pricesLink(locale),
});

/** Adresa studiului de caz al unui proiect, în limba paginii. */
export const caseHref = (id: string, locale: Locale): string => {
  const href = casePaths(id)[locale];
  if (!href) throw new Error(`Studiul de caz „${id}” nu are adresă în ${locale}`);
  return href;
};
