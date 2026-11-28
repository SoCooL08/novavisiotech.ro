/**
 * Pachetele de pe paginile de servicii vin din aceeași sursă ca /preturi/ (i18n/pricing.ts),
 * ca un preț să se schimbe într-un singur loc. Un nume greșit oprește build-ul, nu ajunge pe site.
 * Pachetele se cer după numele românesc („Esențial”), în orice limbă: pe /en/ vine cardul englez
 * („Essential”), cu aceleași cifre, formatate pe limbă.
 */
import { pathIn, type Locale, type OtherLocale, type RouteKey } from '../config';
import { pricing } from '../pricing';
import type { Link, Plan } from '../types';

const groupOf = (id: string, locale: Locale) => {
  const group = pricing(locale).groups.find((g) => g.id === id);
  if (!group) throw new Error(`Grupa de prețuri „${id}” nu există în i18n/pricing.ts`);
  return group;
};

/** Numele românesc al unui pachet (pe cardurile traduse, `key`). */
export const planKey = (plan: Plan) => plan.key ?? plan.name;

/** Pachetele unei grupe de pe /preturi/, toate sau doar cele numite (în ordinea dată). */
export const plansOf = (groupId: string, names?: string[], locale: Locale = 'ro'): Plan[] => {
  const { plans } = groupOf(groupId, locale);
  if (!names) return plans;
  return names.map((name) => {
    const plan = plans.find((p) => planKey(p) === name);
    if (!plan) throw new Error(`Pachetul „${name}” nu există în grupa „${groupId}”`);
    return plan;
  });
};

export const footnoteOf = (groupId: string, locale: Locale = 'ro') =>
  groupOf(groupId, locale).footnote;

/** Un pachet după numele românesc, din oricare grupă (numele sunt unice pe /preturi/). Folosit de articole. */
export const planByName = (name: string, locale: Locale = 'ro'): Plan => {
  const plan = pricing(locale)
    .groups.flatMap((g) => g.plans)
    .find((p) => planKey(p) === name);
  if (!plan) throw new Error(`Pachetul „${name}” nu există în i18n/pricing.ts`);
  return plan;
};

/** Linkurile care apar pe aproape toate paginile. */
export const PRICES_LINK = { label: 'Vezi toate prețurile', href: '/preturi/' };
export const CALC_LINK = { label: 'Calculează-ți prețul', href: '/calculator-pret-site/' };
export const PORTFOLIO_LINK = { label: 'Vezi tot portofoliul', href: '/portofoliu/' };

const LINKS: Record<OtherLocale, Record<'prices' | 'calc' | 'portfolio', string>> = {
  en: {
    prices: 'See all prices',
    calc: 'Calculate your price',
    portfolio: 'See the full portfolio',
  },
  de: {
    prices: 'Alle Preise ansehen',
    calc: 'Preis berechnen',
    portfolio: 'Alle Referenzen ansehen',
  },
};
const KEYS = { prices: 'pricing', calc: 'calculator', portfolio: 'portfolio' } as const;

/**
 * Aceleași linkuri în engleză sau germană; `undefined` (linkul nu apare) cât timp pagina-țintă nu e
 * tradusă. Paritatea (i18n/parity.ts) permite unui link să lipsească din traducere.
 */
export const linkIn = (which: keyof typeof KEYS, locale: OtherLocale): Link | undefined => {
  const href = pathIn(KEYS[which], locale);
  return href ? { label: LINKS[locale][which], href } : undefined;
};

/** Un link spre o pagină din ROUTES, în limba cerută; `undefined` cât timp pagina nu e tradusă. */
export const pageLink = (
  key: RouteKey,
  locale: Locale,
  label: string,
  hash = '',
): Link | undefined => {
  const href = pathIn(key, locale);
  return href ? { label, href: href + hash } : undefined;
};
