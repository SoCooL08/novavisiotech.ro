/**
 * /cat-costa.json (și /en/, /de/): tot ce îi trebuie dialogului „Cât costă?” de pe prima pagină
 * (src/scripts/cat-costa.ts): întrebările și opțiunile din calculator, pachetul din spatele fiecărei
 * opțiuni cu prețul și tranșele din pricing.ts (prin calcData), textele din i18n/cat-costa.ts.
 * Se face la build; dialogul îl cere doar la primul click.
 */
import { calcData, calcHref, calculator } from '../i18n/calculator';
import { CAT_COSTA } from '../i18n/cat-costa';
import { pathIn, type Locale } from '../i18n/config';

export const catCostaData = (locale: Locale) => {
  const c = calculator(locale);
  const d = calcData(locale);
  const calc = pathIn('calculator', locale);
  const size = (kind: 'site' | 'shop') => ({
    title: c.size[kind].title,
    options: c.size[kind].options.map((o) => {
      const p = d.plans[o.plan];
      return {
        label: o.label,
        plan: p.name,
        price: p.price,
        deposit: p.deposit,
        rest: p.rest,
        care: p.care,
        calc: calcHref(o.plan, locale),
      };
    }),
  });
  return {
    t: CAT_COSTA[locale],
    money: d.t.money,
    thousands: d.t.thousands,
    onRequest: d.t.onRequest,
    kind: {
      title: c.kind.title,
      options: c.kind.options.map((o) => ({
        id: o.id,
        label: o.label,
        text: o.text,
        // „Am deja site” nu are pachet de site: duce în calculator, la serviciile lunare
        href: o.id === 'none' && calc ? `${calc}?tip=none` : undefined,
      })),
    },
    size: { site: size('site'), shop: size('shop') },
    pay: { title: c.pay.title, full: c.pay.full, split: c.pay.split },
  };
};

export type CatCostaData = ReturnType<typeof catCostaData>;

export const catCostaResponse = (locale: Locale) =>
  new Response(JSON.stringify(catCostaData(locale)), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
