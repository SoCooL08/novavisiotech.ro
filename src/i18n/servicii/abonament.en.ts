/** /en/website-subscription/: the English version of /site-web-abonament-lunar/. */
import { pageHref } from '../config';
import { euro } from '../format';
import type { BlockPage } from '../types';
import { monthlyPlans, quoteCta } from '../domenii/shared';
import { footnoteOf, planByName } from './shared';

const MESSAGE = 'Hi! I’m interested in the website on a monthly plan. My business is ';

/** „€1,100” / „from €449” → 1100 / 449 */
const eur = (text: string) => Number(text.replace(/[^\d]/g, ''));
const fmt = (n: number) => euro(n, 'en');

const lansare = planByName('Lansare', 'en');
const crestere = planByName('Creștere', 'en');
const scalare = planByName('Scalare', 'en');
const start = planByName('Start', 'en');
/** The setup fee is in the package note: „€390 setup · 12-month contract · …” */
const setup = eur(lansare.note?.split('·')[0] ?? '');
if (!setup) throw new Error('The Launch setup fee is missing from its note (pricing.ts)');
const year = setup + 12 * eur(lansare.price);

export const abonamentEn: BlockPage = {
  meta: {
    title: `Website on a monthly plan, from ${lansare.price} | Nova Visio Tech`,
    description: `Website, maintenance and ads in one monthly plan: ${fmt(setup)} setup, then from ${lansare.price}/month, 12-month contract. The website is yours at the end.`,
  },
  crumbs: [
    { label: 'Pricing', href: pageHref('pricing', 'en') },
    { label: 'Website on a monthly plan', href: pageHref('abonament', 'en') },
  ],
  service: { name: 'Website on a monthly subscription', type: 'Web design and marketing' },
  hero: {
    eyebrow: 'Monthly plan · website included',
    title: 'A website on a monthly plan:',
    accent: 'no development cost up front.',
    lead: `Instead of paying ${start.price} for a website and then paying separately for maintenance and ads, you pay ${fmt(setup)} up front and a fixed amount each month. It covers the website, hosting, maintenance, monthly changes and ad management. The contract runs for 12 months, and the website stays yours.`,
    facts: [
      { value: fmt(setup), label: 'setup, paid once' },
      { value: lansare.price, label: `a month, the ${lansare.name} package` },
      { value: '12 months', label: 'contract, then the website is yours' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the packages', href: '#preturi' },
  },
  blocks: [
    {
      type: 'breakdown',
      eyebrow: 'The maths for one year',
      title: { main: 'What you pay', accent: 'in the first year.' },
      text: `The ${lansare.name} package, with nothing hidden. The ad budget (the money that goes to Google or Meta) is paid separately, directly from your card.`,
      caption: `${lansare.name} · 12 months`,
      rows: [
        { label: 'Setup', hint: 'once, at signing', value: fmt(setup) },
        {
          label: `12 × ${lansare.price}`,
          hint: 'website, hosting, maintenance, ads, 2 hours of changes',
          value: fmt(12 * eur(lansare.price)),
        },
        { label: 'Total in the first year', value: fmt(year), accent: true },
      ],
      note: `The same website (${start.name}, 1–3 pages) costs ${start.price} paid on its own, plus maintenance and the ad management fee. The monthly plan makes sense if you want the ads too, not just the website.`,
    },
    {
      type: 'compare',
      eyebrow: 'Who it’s for',
      title: {
        main: 'Monthly plan or one-off payment?',
        accent: 'It depends on what you want from the website.',
      },
      bad: {
        title: 'A one-off payment is better if',
        items: [
          'You only want the website, without ads',
          'You already have someone for maintenance',
          'You don’t want a 12-month contract',
          'You can pay for the website in 3 installments',
        ],
      },
      good: {
        title: 'The monthly plan is better if',
        items: [
          'You’re starting a business and don’t want a large sum up front',
          'You want the website and the ads from the same team',
          'You want monthly changes without asking for a quote every time',
          'You want a report and a strategy call every month',
        ],
      },
    },
    monthlyPlans(
      `${lansare.name} for a 1–3 page website and one ad platform, ${crestere.name} for a 5–8 page website with Google and Meta, ${scalare.name} for stores and businesses with several campaigns.`,
      'en',
    ),
    {
      type: 'steps',
      eyebrow: 'How it starts',
      title: { main: 'From signing', accent: 'to the first campaign.' },
      steps: [
        {
          title: 'The conversation',
          text: 'What you sell, to whom, what ad budget you have. You get a package recommendation, usually within 2 hours.',
        },
        {
          title: 'Contract and setup',
          text: `You pay ${fmt(setup)} and we sign the 12-month contract. 30-day guarantee: if you change your mind, we refund the setup fee.`,
        },
        {
          title: 'The website',
          text: 'We build the website with your copy and photos.',
        },
        {
          title: 'The ads and the report',
          text: 'We launch the campaigns, optimize them, and you get the monthly report, with a strategy call.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What people ask us', accent: 'about the monthly plan.' },
      items: [
        {
          q: 'What happens after 12 months?',
          a: 'The website stays yours. You can keep it with us on maintenance only, or move it to another company, domain included.',
        },
        {
          q: 'Is the ad budget included?',
          a: 'No. The plan covers our work. You pay the ad budget directly to Google or Meta, from your own card, and you see every leu spent.',
        },
        {
          q: 'What do the hours of changes cover?',
          a: footnoteOf('mentenanta', 'en')?.replace('* ', '') ?? '',
        },
        {
          q: 'Is it the same as a website in installments?',
          a: `No. With installments you only pay for the website, in 3 interest-free payments (for ${start.name}: ${start.deposit} up front + ${start.installments}). The monthly plan also includes maintenance, changes and ads, for 12 months.`,
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'Other ways', accent: 'to get started.' },
      services: ['web-design', 'google-ads', 'mentenanta'],
      niches: ['landing-page', 'judetul-sibiu', 'romania'],
      guidesTitle: 'Useful guides',
      guides: [
        { label: 'A website in installments: how it works', href: '/site-web-in-rate/' },
        {
          label: 'Website or Google Ads: where to start',
          href: '/site-sau-google-ads-cu-ce-incepi/',
        },
        { label: 'How much a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
