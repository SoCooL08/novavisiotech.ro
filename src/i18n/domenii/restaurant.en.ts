/** /en/restaurant-website/: the English version of /creare-site-restaurant/. */
import { pageHref } from '../config';
import { linkIn, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { caseHref, pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a restaurant and I’d like a website with online ordering.';

export const restaurantEn: BlockPage = {
  meta: {
    title: 'Website for a restaurant, with online ordering | Nova Visio Tech',
    description:
      'A restaurant website with online ordering: menu of the day, card payment, pickup or delivery, allergens and company invoices. A real example: Savoarea Transilvaniei.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Restaurant website', href: pageHref('restaurant', 'en') },
  ],
  service: { name: 'Website design with online ordering for restaurants', type: 'Online ordering' },
  hero: {
    eyebrow: 'Website for restaurants and catering',
    title: 'A restaurant website,',
    accent: 'with orders coming straight to you.',
    lead: 'Delivery apps bring orders, but they take a commission on each one. A website of your own, with the menu of the day and card payment, lets the customers who already know you order directly from you.',
    facts: [
      { value: '€790', label: 'the smallest store: Shop Mini' },
      { value: 'Card', label: 'online payment or at pickup' },
      { value: '3 installments', label: 'no interest and no bank' },
    ],
    visual: 'shop',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the real example', href: caseHref('savoarea', 'en') },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What it needs',
      title: { main: 'What a restaurant', accent: 'website needs.' },
      items: [
        {
          title: 'The menu, clear and up to date',
          text: 'The menu of the day or of the week, with photos and prices, easy to read on a phone.',
        },
        {
          title: 'Ordering and payment online',
          text: 'A cart, card payment (Stripe or Netopia) or cash at pickup or on delivery.',
        },
        {
          title: 'Pickup or delivery',
          text: 'Delivery areas, minimum order and time window, shown before the cart.',
        },
        {
          title: 'Allergens on every dish',
          text: 'Allergens and nutritional values next to each dish, not in a forgotten PDF.',
        },
        {
          title: 'For companies',
          text: 'Lunch delivered to the office and invoices on the company tax ID (CUI), with automatic invoicing on the Shop Pro package.',
        },
        {
          tag: 'Essential',
          title: 'Hours and phone in plain sight',
          text: 'When you cook, when you take orders and where people find you, on every page.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'A real example',
      title: { main: 'Savoarea Transilvaniei:', accent: 'online orders in Sibiu.' },
      text: 'Savoarea cooks Transylvanian lunch every day. On the website, customers choose from the menu of the day, pay by card and pick up the food or have it delivered; companies get an invoice on their CUI.',
      clients: ['savoarea'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prices',
      title: { main: 'Online ordering,', accent: 'on proven platforms.' },
      text: 'Shopify or WooCommerce: payments, orders and invoices work from day one, and you change the menu and prices yourself.',
      plans: plansOf('magazine', undefined, 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What restaurants', accent: 'ask us.' },
      items: [
        {
          q: 'I’m already on the delivery apps. Do I still need a website?',
          a: 'The apps put you in front of new customers. The website is for those who already know you and want to order directly, without the app’s commission, plus for companies that want an invoice on their CUI.',
        },
        {
          q: 'Can I change the menu of the day myself?',
          a: 'Yes. You get video training and you change the dishes, prices and availability without calling us.',
        },
        {
          q: 'How do customers pay?',
          a: 'By card online, through Stripe or Netopia, or cash at pickup or on delivery, as you choose.',
        },
        {
          q: 'Can you issue company invoices automatically?',
          a: 'Yes, on the Shop Pro package invoicing is automatic (SmartBill or Oblio). On the smaller packages, invoices are issued manually.',
        },
        {
          q: 'How long does it take?',
          a: '20–30 working days for Shop Start, 30–40 for Shop Pro with integrations. The deadline is fixed and written in the contract.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More orders,', accent: 'from more places.' },
      services: ['magazin', 'meta-ads', 'vizibil-local'],
      niches: ['cofetarie', 'hotel', 'pensiune', 'brasov', 'romania'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'How to open an online store in Romania',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        {
          label: 'Facebook and Instagram ads for local businesses',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        {
          label: 'Google reviews: how to ask for them',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
