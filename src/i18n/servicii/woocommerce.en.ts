/** /en/woocommerce-store/: the English version of /magazin-online-woocommerce/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { linkIn, planByName, plansOf } from './shared';

const mini = planByName('Shop Mini', 'en');

const MESSAGE = 'Hi! I’d like an online store on WooCommerce. I sell: ';

export const woocommerceEn: BlockPage = {
  meta: {
    title: 'WooCommerce online store, with maintenance | Nova Visio Tech',
    description: `A WooCommerce store: full control, Netopia or Stripe payments, automatic labels and invoices, updates and backups done by us. From ${mini.price}, in 3 installments.`,
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Online stores', href: pageHref('magazin', 'en') },
    { label: 'WooCommerce', href: pageHref('woocommerce', 'en') },
  ],
  service: { name: 'WooCommerce online store development', type: 'eCommerce' },
  hero: {
    eyebrow: 'Online store · WooCommerce',
    title: 'An online store on WooCommerce,',
    accent: 'yours down to the last file.',
    lead: 'WooCommerce runs on WordPress, on your own hosting: no platform subscription and no limits on what can be built. The price of that freedom is upkeep: plugins need updating, backups need checking. We do it, month after month.',
    facts: [
      { value: mini.price, label: 'Shop Mini, up to 30 products' },
      { value: '3', label: 'ways to pay at Fideliana: transfer, card, cash on delivery' },
      { value: planByName('Esențial', 'en').price, label: 'a month, basic maintenance' },
    ],
    visual: 'shop',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'Shopify or WooCommerce?', href: pageHref('shopify', 'en') },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'When it makes sense',
      title: { main: 'When we choose WooCommerce', accent: 'over Shopify.' },
      text: 'It isn’t the “better” platform, it’s the right one for certain stores.',
      items: [
        {
          tag: 'Special orders',
          title: 'You sell differently from a regular store',
          text: 'A daily menu with order times, prices with and without VAT, a quote request next to the cart, configurable products. On WordPress they can be built without the limits of a closed platform.',
        },
        {
          tag: 'Content',
          title: 'You have a lot to explain',
          text: 'A blog, guides, long category pages: WordPress is made for content. Fideliana has guides on excavator buckets and teeth right next to the products.',
        },
        {
          tag: 'Costs',
          title: 'You don’t want a platform subscription',
          text: 'You pay for hosting and maintenance, not a monthly subscription to the platform and its apps. For a large store, the difference shows over a year.',
        },
        {
          tag: 'Already on WordPress',
          title: 'Your website is already on WordPress',
          text: 'We add the store to your existing website, after checking that the old theme and plugins don’t slow it down.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What we connect',
      title: { main: 'The Romanian part,', accent: 'connected from the start.' },
      items: [
        {
          tag: 'Payments',
          title: 'Netopia or Stripe',
          text: 'Online card payments, cash on delivery, bank transfer for companies. Every method is tested with a real order before launch.',
        },
        {
          title: 'SmartBill or Oblio invoices',
          text: 'A paid order issues the invoice with your series and emails it to the customer.',
        },
        {
          title: 'Shipping labels with your courier',
          text: 'Fan Courier, Sameday or Cargus, on your own contract, with the label generated from the order.',
        },
        {
          title: 'Legal pages and ANPC',
          text: 'Terms, returns, GDPR, cookies and the ANPC consumer information, included in Shop Mini.',
        },
        {
          tag: 'Maintenance',
          title: 'Updates without surprises',
          text: 'First a backup, then the WordPress, WooCommerce and plugin updates, then a test order. Never on your busiest day.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Stores on WooCommerce',
      title: { main: 'Two WooCommerce stores', accent: 'from Sibiu.' },
      text: 'Savoarea Transilvaniei takes orders for its daily menu, with card payment and the allergens for every dish. Fideliana sells equipment for heavy machinery, with payment by transfer, card or cash on delivery.',
      clients: ['savoarea', 'fideliana'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'The build', accent: 'and the upkeep.' },
      text: 'The store is paid once, in 3 installments if you like. Maintenance is monthly and starts after the months included in the package.',
      plans: [
        ...plansOf('magazine', ['Shop Mini', 'Shop Start'], 'en'),
        ...plansOf('mentenanta', ['Parteneriat'], 'en'),
      ],
      footnote:
        'WordPress hosting is paid separately, to the provider you choose. Shop Pro (from €2,290), for unlimited products and automatic invoicing, is on the pricing page.',
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What people ask us', accent: 'about WooCommerce.' },
      items: [
        {
          q: 'Is WooCommerce free?',
          a: 'The plugin is free. You pay for hosting, the domain, any licensed extensions and maintenance. They’re all listed in our quote, so you see the cost for a full year.',
        },
        {
          q: 'Can I skip maintenance?',
          a: 'You can, but an un-updated WordPress store is the favorite target of automated attacks. The first months of maintenance are included in the package; after that, it’s your call.',
        },
        {
          q: 'Why aren’t your business websites on WordPress?',
          a: 'A business website doesn’t need a database and plugins, so we write it in code: it’s faster and has fewer points of attack. A store needs a cart, stock and orders, and there a proven platform is the right choice.',
        },
        {
          q: 'Can I move the store to Shopify later?',
          a: 'Yes. Products and customers are exported, and the old addresses get a 301 redirect. It’s a move of a few days, not a new store from scratch.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'The store, then', accent: 'the customers.' },
      services: ['magazin', 'mentenanta', 'google-ads'],
      niches: ['shopify', 'refacere-site', 'restaurant'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Shopify or WooCommerce for Romania',
          href: '/shopify-sau-woocommerce-romania/',
        },
        { label: 'WordPress or a coded website?', href: '/wordpress-sau-site-codat/' },
        {
          label: 'How to open an online store in Romania',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        { label: 'Website maintenance: why it matters', href: '/mentenanta-site-de-ce-conteaza/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, 'Let’s open your store.', 'en'),
};
