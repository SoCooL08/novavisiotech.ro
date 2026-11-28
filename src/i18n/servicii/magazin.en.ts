/** /en/online-store-development/: the English version of /magazin-online-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { linkIn, plansOf } from './shared';

const MESSAGE = 'Hi! I’d like an online store. Can we talk?';

export const magazinEn: BlockPage = {
  meta: {
    title: 'Online store with payments and couriers | Nova Visio Tech',
    description:
      'An online store on Shopify or WooCommerce: payments, couriers, automatic invoicing and a Google feed. From €790, delivered in 20–30 days, also in 3 installments.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Online store', href: pageHref('magazin', 'en') },
  ],
  service: { name: 'Online store development', type: 'E-commerce development' },
  hero: {
    eyebrow: 'Online store · Sibiu',
    title: 'An online store, launched in time',
    accent: 'to catch the season.',
    lead: 'A store doesn’t start selling on launch day. Google needs weeks to index it, and ads need data to learn who to target. That’s why we build it with the calendar in mind.',
    facts: [
      { value: '€790', label: 'smallest store: Shop Mini' },
      { value: '20–30', label: 'working days, Shop Start' },
      { value: '3 installments', label: 'no interest, no bank' },
    ],
    visual: 'shop',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'The real calendar',
      title: { main: 'The real calendar', accent: 'of a new online store.' },
      text: 'This isn’t made-up pressure to get you to sign today. These are the technical timelines if you want to sell at the peak of the season (Black Friday, for example).',
      items: [
        {
          tag: 'Month 1',
          title: 'Build and launch',
          text: 'Structure, products, payments, couriers, invoicing: 20–30 working days, depending on how many products you have.',
        },
        {
          tag: 'Month 2',
          title: 'Google indexing',
          text: 'Product pages start appearing in search. It takes weeks, not days, and money can’t speed it up.',
        },
        {
          tag: 'Month 3',
          title: 'Ads on real data',
          text: 'Campaigns learn from the first sales. Without that history, at peak season you pay more for the same customer.',
        },
        {
          tag: 'The peak',
          title: 'This is where you harvest',
          text: 'If you start in the peak month itself, your competitors have already collected the data you’re only starting to gather. That’s why we don’t recommend launching then: you’d pay for a store that doesn’t get the chance to work for you this year.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What’s included',
      title: { main: 'What the store', accent: 'includes.' },
      items: [
        {
          title: 'Online payments that work',
          text: 'Netopia or Stripe, card and cash on delivery. Tested with real transactions before launch, not “should work”.',
        },
        {
          title: 'Couriers and automatic invoicing',
          text: 'Fan, Cargus or Sameday connected directly, plus SmartBill or Oblio. The order comes in, the invoice goes out, the shipping label is generated on its own.',
        },
        {
          title: 'Categories built for search',
          text: 'Not grouped the way you feel like, but the way people search. This is where it’s decided whether you show up on Google.',
        },
        {
          title: 'Google Merchant and Meta feed',
          text: 'Your products go automatically to Google Shopping and the Facebook catalog. Without a feed, you can’t run product ads.',
        },
        {
          title: 'Automatic emails',
          text: 'Abandoned cart and welcome message. An abandoned cart is the cheapest sale you can win back.',
        },
        {
          tag: 'Included',
          title: 'Training, so you don’t depend on us',
          text: 'We show you on video how to add products, change prices and process orders.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Shop Start or Shop Pro',
      title: { main: 'A simple store', accent: 'or a complete one?' },
      text: 'The difference isn’t the number of products. It’s how much you automate and how much manual work you do after every order.',
      columns: ['Shop Start', 'Shop Pro'],
      highlight: 1,
      rows: [
        { label: 'Number of products', values: ['up to 50', 'unlimited, bulk import'] },
        { label: 'Online payments + couriers', values: ['Yes', 'Yes'] },
        { label: 'Invoicing', values: ['manual', 'automatic'] },
        { label: 'Merchant and Meta feed', values: ['—', 'Yes'] },
        { label: 'Filters and attribute search', values: ['—', 'Yes'] },
        { label: 'Customer account and order history', values: ['—', 'Yes'] },
        { label: 'Automatic emails', values: ['basic', 'complete + segmentation'] },
        { label: 'Integration with your existing stock system', values: ['—', 'Yes'] },
      ],
      note: 'If you have fewer than 50 products and process a few orders a day, Start is enough. If your stock changes often or you sell in volume, Pro pays for itself in the hours you no longer lose.',
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'What an online store', accent: 'costs.' },
      text: 'For online stores we use proven platforms: payments, couriers, invoices and stock work from day one, and you add products yourself.',
      plans: plansOf('magazine', undefined, 'en'),
      split: true,
      footnote:
        'The ad budget is separate and you pay it directly to Google or Meta: we recommend at least €800/month, so there’s data to work with. Want the store on a monthly plan, with ads and maintenance included? See the Scale package on the pricing page.',
      link: linkIn('prices', 'en'),
    },
    {
      type: 'proof',
      eyebrow: 'Stores delivered',
      title: { main: 'Stores', accent: 'already online.' },
      text: 'Online stores we built, from hospitality supplies to clothing.',
      clients: ['sofiaman', 'oti'],
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'What people who want', accent: 'a store ask us.' },
      items: [
        {
          q: 'I have a physical shop. Is it worth going online too?',
          a: 'It depends on what you sell. If people search for your products by name on Google, yes. If you sell something people only buy after seeing it in the shop, we’ll honestly tell you no.',
        },
        {
          q: 'I already have a store on a subscription platform. Is it worth moving?',
          a: 'Not automatically. If you’re selling and it works, we leave it alone. It’s worth discussing when the platform limits your SEO or costs you more than a store of your own.',
        },
        {
          q: 'How many products can I add myself after launch?',
          a: 'As many as you like. You get video training and add products without calling us.',
        },
        {
          q: 'How long does the build take?',
          a: '20–30 working days for Shop Start, 30–40 for Shop Pro with bulk import and integrations. The deadline is fixed and written into the contract.',
        },
        {
          q: 'Who takes care of VAT and GDPR?',
          a: 'We do the technical setup: VAT rates, invoices, policies, cookie banner. The accounting side stays with your accountant.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'A store also needs', accent: 'traffic.' },
      services: ['google-ads', 'meta-ads', 'mentenanta'],
      niches: ['shopify', 'woocommerce', 'cofetarie'],
      guidesTitle: 'Guides before you open an online store',
      guides: [
        {
          label: 'Business website or online store?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'GDPR on a small website: what you must have',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'How to open an online store in Romania',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'A 20-minute conversation',
    title: 'Does it make sense for you?',
    text: 'Tell us what you sell and we’ll tell you whether an online store is worth it in your case and how long it would take. If it isn’t worth it, we’ll tell you that too.',
    label: 'Let’s talk',
    message: MESSAGE,
    secondary: linkIn('calc', 'en'),
  },
};
