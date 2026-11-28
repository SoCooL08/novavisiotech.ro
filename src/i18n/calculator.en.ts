/** /en/website-cost-calculator/: the English version of calculator.ts (same fields, same plan keys). */
import { pageHref } from './config';
import type { CalculatorContent } from './calculator';

export const calculatorEn: CalculatorContent = {
  meta: {
    title: 'Website and online store cost calculator | Nova Visio Tech',
    description:
      'Find out in 1 minute what your website or online store costs: pick the pages and monthly services and see the price, paid in full or in 3 installments.',
  },
  crumb: { label: 'Price calculator', href: pageHref('calculator', 'en') },
  hero: {
    eyebrow: 'Price calculator · 1 minute',
    title: 'What does',
    accent: 'your website cost?',
    lead: 'Pick what you need and see the price right away, taken from our packages, paid in full or in 3 interest-free installments. Then send us your setup on WhatsApp and get the written quote.',
  },
  title: 'The price calculator',
  noscript: 'The calculator needs JavaScript. All prices are also on the',
  kind: {
    eyebrow: 'What we build',
    title: 'What do you need?',
    options: [
      {
        id: 'site',
        label: 'Business website',
        text: 'Coded from scratch: fast and secure.',
        from: 'Landing',
      },
      {
        id: 'shop',
        label: 'Online store',
        text: 'On Shopify or WooCommerce.',
        from: 'Shop Mini',
      },
      {
        id: 'none',
        label: 'I already have a website',
        text: 'Just ads, social media or maintenance.',
      },
    ],
  },
  size: {
    eyebrow: 'How big',
    site: {
      title: 'How many pages?',
      options: [
        { plan: 'Landing', label: 'One page' },
        { plan: 'Start', label: 'Up to 3 pages' },
        { plan: 'Business', label: '4–8 pages' },
        { plan: 'Premium', label: 'More than 8 pages' },
      ],
      features: [
        { id: 'cms', plan: 'Business', label: 'I edit the texts myself' },
        { id: 'blog', plan: 'Business', label: 'Blog / articles' },
        { id: 'pixel', plan: 'Business', label: 'Analytics and Google / Meta pixels' },
        { id: 'limbi', plan: 'Premium', label: 'Several languages (RO / EN / DE)' },
        { id: 'custom', plan: 'Premium', label: 'Custom features (bookings, calculations)' },
      ],
    },
    shop: {
      title: 'How many products?',
      options: [
        { plan: 'Shop Mini', label: 'Up to 30' },
        { plan: 'Shop Start', label: 'Up to 50' },
        { plan: 'Shop Pro', label: 'More than 50' },
      ],
      features: [
        { id: 'curieri', plan: 'Shop Start', label: 'Several couriers' },
        { id: 'plati', plan: 'Shop Pro', label: 'Several payment methods' },
        { id: 'variante', plan: 'Shop Pro', label: 'Variants: sizes, colors' },
        { id: 'facturi', plan: 'Shop Pro', label: 'Automatic invoicing' },
        { id: 'cont', plan: 'Shop Pro', label: 'Customer account, coupons' },
      ],
    },
    featuresTitle: 'What else should it do?',
    featureFrom: 'from {plan}',
    ladderAria: 'The package that fits',
    yours: 'Your package',
  },
  monthly: {
    eyebrow: 'Monthly',
    title: 'Anything else, monthly?',
    none: 'No',
    rows: [
      {
        id: 'care',
        label: 'Maintenance',
        text: 'Backup, security, monitoring; on the bigger packages, hours of changes too.',
        plans: ['Esențial', 'Parteneriat', 'Business+'],
      },
      {
        id: 'ads',
        label: 'Ads',
        text: 'Our fee. You pay the ad budget directly to Google or Meta.',
        plans: ['Google Ads', 'Meta Ads', 'Google + Meta'],
      },
      {
        id: 'social',
        label: 'Social media',
        text: 'Reels and posts on Instagram and Facebook, with filming on the bigger packages.',
        plans: ['Social Light', 'Social', 'Social + Comunitate'],
      },
    ],
    extrasTitle: 'One time only',
    extras: [
      {
        id: 'local',
        plan: 'Vizibil Local',
        label: 'Local Visibility',
        text: 'Your Google profile set up properly, reviews and the ChatGPT test.',
      },
    ],
  },
  pay: {
    eyebrow: 'Payment',
    title: 'How do you pay?',
    full: { label: 'In full', text: 'A single payment, at signing.' },
    split: { label: 'In 3 installments', text: 'Deposit, at launch, at 30 days. No interest.' },
  },
  receipt: {
    eyebrow: 'Your setup',
    now: 'Now',
    monthly: 'Monthly',
    perMonth: '/ month',
    empty: 'Pick at least one service and the price shows up here.',
    whatsapp: 'Send on WhatsApp',
    form: 'Via the form',
    copy: 'Copy the link',
    copied: 'Link copied',
    note: 'Prices are the same as on the',
    noteLink: { label: 'pricing page', href: pageHref('pricing', 'en') },
    noteAfter:
      '; we set the final quote after a short conversation. Separately, you only pay for what stays in your name: the domain (usually under €15/year), the ad budget and, for stores, the Shopify subscription if you choose Shopify.',
    pill: 'Quote',
  },
  faq: {
    eyebrow: 'Questions',
    title: { main: 'About the', accent: 'calculator.' },
    own: [
      {
        q: 'Is the calculator price the final one?',
        a: 'It’s the price of the packages on the pricing page, for what you picked. We set the final quote after a short conversation, where we look at which texts, photos and features you already have. If you need something that isn’t in the package, we tell you the price first, in writing.',
      },
      {
        q: 'Why does the package change when I tick a feature?',
        a: 'Each feature is included from a certain package: the blog and text editing from Business, several languages from Premium. The calculator picks the smallest package that has them all, so you don’t pay for what you don’t use.',
      },
    ],
    fromPricing: [
      'Can I pay in installments?',
      'Is the ad budget included in the campaign price?',
      'Are there hidden costs?',
    ],
  },
  cta: {
    eyebrow: 'Not sure what to pick?',
    title: 'Let’s talk',
    text: 'Tell us what you do and where you want to get, and we’ll honestly tell you which package makes sense, even if it’s the smallest one.',
    message:
      'Hi! I saw the price calculator and I’d like some advice: which package would suit me?',
  },
  schema: {
    name: 'Website cost calculator',
    description:
      'Free calculator for the price of a business website or an online store, with maintenance, ads and social media, paid in full or in 3 installments.',
  },
  bundles: [
    { plan: 'Lansare', kinds: ['site'], upTo: 'Start', ads: ['Google Ads', 'Meta Ads'] },
    { plan: 'Creștere', kinds: ['site'], upTo: 'Business' },
  ],
  formService: {
    site: 'web-design',
    shop: 'magazin',
    'Google Ads': 'google-ads',
    'Meta Ads': 'meta-ads',
    'Google + Meta': 'google-ads',
    social: 'social-media',
    care: 'mentenanta',
    local: 'vizibil-local',
  },
  client: {
    money: '€{x}',
    perMonth: '{x} / month',
    now: 'Now',
    thousands: ',',
    from: 'from {x}',
    site: 'Website · {plan}',
    shop: 'Store · {plan}',
    why: 'for: {list}',
    included1: 'first month included in {plan}',
    includedN: 'first {n} months included in {plan}',
    adsBudget: '+ the ad budget, paid directly (recommended minimum {x}/month)',
    socialMin: 'minimum contract {n} months',
    split: 'then {n} × {x}',
    splitSteps: ['At signing', 'At launch', 'At 30 days'],
    onRequest: 'With {plan}, we set the installments in the quote.',
    deposit: 'Deposit',
    bundle: {
      eyebrow: 'Better value',
      title: 'With the website included: {plan}',
      text: '{setup} now + {monthly} / month, {n}-month contract. At the end, the website stays yours.',
      year: 'In the first year: {bundle} instead of {separate}, without maintenance and without the ad budget.',
      yearFrom:
        'In the first year: {bundle} instead of at least {separate}, without maintenance and without the ad budget.',
      care: 'Maintenance and hosting',
      show: 'Show this option',
      hide: 'Back to paying separately',
      line: 'Full package {plan}',
      setup: '{x} setup',
      sub: '{n}-month contract, website, maintenance and ads included',
      included: 'included',
      pay: 'The setup is paid at signing, then monthly.',
    },
    message: {
      intro: 'Hi! I used the price calculator on your website:',
      split: 'in 3 installments: {deposit} deposit + {rest}',
      total: 'Total: {now} now',
      totalMonthly: ' + {monthly} / month',
      link: 'The setup: {url}',
      outro: 'Can we talk about the quote?',
    },
    live: 'Now: {now}. Monthly: {monthly}.',
  },
};
