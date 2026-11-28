/** /en/bakery-cafe-website/: the English version of /creare-site-cofetarie-cafenea/. */
import { pageHref } from '../config';
import { linkIn, planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a bakery / café and I’d like a website.';
const EU =
  'https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation/distance-selling_en';

export const cofetarieEn: BlockPage = {
  meta: {
    title: 'Website for a bakery or café | Nova Visio Tech',
    description:
      'A website for a bakery or café: cake orders with the date and the message on the cake, pastries with allergens shown, a menu on your phone, hours and map.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for bakeries and cafés', href: pageHref('cofetarie', 'en') },
  ],
  service: { name: 'Website design for bakeries and cafés', type: 'Web design' },
  hero: {
    eyebrow: 'Website for bakeries, patisseries and cafés',
    title: 'A bakery website,',
    accent: 'with cakes ordered without ten phone calls.',
    lead: 'A cake order needs five pieces of information: the date, the number of people, the flavor, the message and a reference photo. Over the phone, half of them get lost. On the website, the customer fills them all in, and the order reaches you on WhatsApp, ready to confirm.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'business website, the Start package' },
      {
        value: planByName('Shop Mini', 'en').price,
        label: 'with online orders and payment, Shop Mini',
      },
      { value: '14', label: 'allergens to display, under EU Regulation 1169/2011' },
    ],
    visual: 'shop',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What it includes',
      title: { main: 'What a bakery’s', accent: 'customers look for.' },
      items: [
        {
          tag: 'Cakes',
          title: 'The cake order, step by step',
          text: 'Pick-up date and time, number of people, flavor, the message and a reference photo on WhatsApp. With the minimum ordering notice clearly shown.',
        },
        {
          tag: 'The counter',
          title: 'The pastries, with allergens',
          text: 'Every product with its photo, price, weight and allergens. A customer with a nut allergy no longer has to call and ask.',
        },
        {
          tag: 'Café',
          title: 'The menu, on the phone',
          text: 'Coffee, drinks, breakfast, with prices. It opens from the QR code on the table and changes from the CMS, without reprinting.',
        },
        {
          title: 'Events',
          text: 'Candy bars, wedding and christening cakes, office platters: a page with what you offer and an enquiry form.',
        },
        {
          title: 'Hours and map',
          text: 'Opening hours by day, the address, parking. For “café near me”, your Google profile and your website say the same thing.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'What the law requires',
      title: { main: 'Allergens,', accent: 'before the order.' },
      paragraphs: [
        'Regulation (EU) No 1169/2011 (art. 14) requires that, when food is sold at a distance, the mandatory information, allergens included, is available before the customer completes the order, not just on the label at delivery.',
        'That’s why, on the website, allergens sit on every product, next to the price, and a product can’t be published without its allergens filled in.',
      ],
      link: { label: 'Distance selling, on the European Commission website', href: EU },
    },
    {
      type: 'proof',
      eyebrow: 'A real example',
      title: { main: 'Savoarea Transilvaniei,', accent: 'online orders in Sibiu.' },
      text: 'The daily menu with allergens and nutritional values for every dish, online ordering with card payment, pick-up or delivery.',
      clients: ['savoarea'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'With or without', accent: 'online orders.' },
      text: 'Start if you want the presentation and cake orders on WhatsApp, Shop Mini if you want a cart and online payment.',
      plans: [
        ...plansOf('site-uri', ['Start', 'Business'], 'en'),
        ...plansOf('magazine', ['Shop Mini'], 'en'),
      ],
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What bakeries', accent: 'ask us.' },
      items: [
        {
          q: 'Can I take a deposit on a cake order?',
          a: 'Yes, with card payment on the Shop Mini package or with a payment link sent after confirmation. You write the deposit rule on the page yourself.',
        },
        {
          q: 'Can I change the products on the counter myself?',
          a: 'Yes. You add the product, photo, price and allergens from the CMS; Shop Mini comes with video training.',
        },
        {
          q: 'Do I need delivery?',
          a: 'Not necessarily. Many bakeries start with pick-up only, then add delivery within the city. The website supports both.',
        },
        {
          q: 'Can I put the café menu on a QR code?',
          a: 'Yes. The menu is a page of the website, so the QR code doesn’t change when you change the prices.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More orders,', accent: 'fewer phone calls.' },
      services: ['magazin', 'social-media', 'vizibil-local'],
      niches: ['restaurant', 'woocommerce', 'hotel'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Business website or online store?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'Facebook and Instagram ads for local businesses',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
