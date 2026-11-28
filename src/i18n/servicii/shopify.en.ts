/** /en/shopify-store/: the English version of /magazin-online-shopify/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { footnoteOf, linkIn, planByName, plansOf } from './shared';

const mini = planByName('Shop Mini', 'en');

const MESSAGE = 'Hi! I’d like an online store on Shopify. I sell: ';

export const shopifyEn: BlockPage = {
  meta: {
    title: 'A Shopify online store for Romania | Nova Visio Tech',
    description: `A Shopify store set up for Romania: payments, Sameday or FAN Courier labels, SmartBill or Oblio invoices, legal pages. From ${mini.price}, in 3 installments.`,
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Online stores', href: pageHref('magazin', 'en') },
    { label: 'Shopify', href: pageHref('shopify', 'en') },
  ],
  service: { name: 'Shopify online store development', type: 'eCommerce' },
  hero: {
    eyebrow: 'Online store · Shopify',
    title: 'An online store on Shopify,',
    accent: 'set up properly for Romania.',
    lead: 'Shopify takes care of the servers, security and updates. We connect the Romanian part: invoices in SmartBill or Oblio, shipping labels with your courier, card payments and the pages required by ANPC, the consumer protection authority. You add products and see orders from your phone.',
    facts: [
      { value: mini.price, label: 'Shop Mini, up to 30 products' },
      { value: '3 installments', label: 'no interest and no bank' },
      { value: 'RO · EN', label: 'Sofiaman: a Shopify store in two languages' },
    ],
    visual: 'shop',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What we connect',
      title: { main: 'Shopify knows how to sell.', accent: 'We make it sell in Romania.' },
      text: 'Shopify is built for the American market. Without the pieces below, the first orders get handled by hand.',
      items: [
        {
          tag: 'Invoices',
          title: 'The invoice goes out by itself',
          text: 'Through Shopify App Store apps (e.g. Fluxsales, Facturier, Expedly), a paid order issues the invoice in SmartBill, Oblio or FGO, with your own series.',
        },
        {
          tag: 'Couriers',
          title: 'Shipping labels from the order',
          text: 'Sameday, FAN Courier, Cargus, GLS or DPD, on your own contract with the courier. The customer gets the tracking number by email.',
        },
        {
          tag: 'Payments',
          title: 'Card, cash on delivery, express checkout',
          text: 'Card payments, cash on delivery and, where available, Apple Pay and Google Pay. We test them with real orders before launch.',
        },
        {
          tag: 'Legal',
          title: 'The pages the law requires',
          text: 'Terms, 14-day returns, GDPR, cookies and the ANPC information on dispute resolution, written in Romanian, not machine-translated.',
        },
        {
          tag: 'Language',
          title: 'Checkout in Romanian',
          text: 'The cart, confirmation emails and error messages, translated and checked. Customers don’t run into “Shipping address” at checkout.',
        },
        {
          tag: 'Google',
          title: 'Products in Google Shopping',
          text: 'A product feed for Google Merchant Center and a catalogue for Meta, so the ads show the product and its price.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Shopify or WooCommerce',
      title: { main: 'Which platform', accent: 'should you build on?' },
      text: 'We work with both, at the same price. We choose by how you want to work, not by what’s more convenient for us.',
      columns: ['Shopify', 'WooCommerce'],
      rows: [
        {
          label: 'Hosting and security',
          values: ['Included in the subscription', 'Paid separately'],
        },
        { label: 'Monthly platform subscription', values: ['Yes', '—'] },
        { label: 'Plugin updates', values: ['—', 'Yes, monthly'] },
        { label: 'Full control over the code', values: ['—', 'Yes'] },
        { label: 'Managed from the phone app', values: ['Yes', 'Yes'] },
        { label: 'Good for a first store', values: ['Yes', 'Yes'] },
      ],
      note: 'The Shopify subscription and paid apps are paid directly to Shopify and the providers, not through us. Their prices are on their websites.',
    },
    {
      type: 'proof',
      eyebrow: 'Stores on Shopify',
      title: { main: 'Two Shopify stores', accent: 'already online.' },
      text: 'Sofiaman sells pyjamas and home textiles, in Romanian and English, with express checkout. OTI sells HoReCa supplies in volume, with prices with and without VAT.',
      clients: ['sofiaman', 'oti'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'The same price,', accent: 'on Shopify or WooCommerce.' },
      text: 'The package grows with the number of products and the automations.',
      plans: plansOf('magazine', undefined, 'en'),
      split: true,
      footnote: footnoteOf('magazine', 'en'),
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What people ask us', accent: 'about Shopify.' },
      items: [
        {
          q: 'How much does Shopify cost me per month?',
          a: 'You pay the subscription directly to Shopify, depending on the plan you choose; current prices are on shopify.com. On top of it come the invoicing and shipping apps, most with a small monthly fee. We give you the full calculation in the quote, before you sign.',
        },
        {
          q: 'Who owns the store?',
          a: 'You do. The Shopify account is in your company’s name, with your card, and we work as collaborators. If we stop working together, you remove our access and the store keeps running.',
        },
        {
          q: 'Can I move my store from another platform?',
          a: 'Yes. Products, customers and orders can be imported, and the old addresses get a 301 redirect, so you don’t lose your Google rankings.',
        },
        {
          q: 'Can I sell in another country too?',
          a: 'Yes. Shopify supports several languages and currencies in the same store. Sofiaman is in Romanian and English, with a choice of country and currency.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'A store also needs', accent: 'traffic.' },
      services: ['magazin', 'google-ads', 'meta-ads'],
      niches: ['woocommerce', 'multilingv', 'refacere-site'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Shopify or WooCommerce for Romania',
          href: '/shopify-sau-woocommerce-romania/',
        },
        {
          label: 'How to open an online store in Romania',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        {
          label: 'Business website or online store?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, 'Let’s open your store.', 'en'),
};
