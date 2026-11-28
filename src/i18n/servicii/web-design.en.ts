/** /en/web-design-services/: the English version of /servicii-web-design/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { linkIn, plansOf } from './shared';

const MESSAGE = 'Hi! I’d like a new website. Can we talk?';

export const webDesignEn: BlockPage = {
  meta: {
    title: 'Web design services and coded websites | Nova Visio Tech',
    description:
      'Business websites coded from scratch, fast on mobile and built to bring in enquiries. Web design agency in Sibiu, Romania, from €260, also in 3 installments.',
  },
  crumbs: [{ label: 'Services', href: pageHref('web-design', 'en') }],
  service: { name: 'Business website design', type: 'Web design' },
  hero: {
    eyebrow: 'Web design services · Sibiu',
    title: 'Everything you need to be',
    accent: 'found, chosen and bought from.',
    lead: 'A pretty website doesn’t pay the bills. We build business websites coded from scratch that turn visitors into enquiries, plus the campaigns that bring them there: from the first impression to the WhatsApp message.',
    facts: [
      { value: '€260', label: 'lowest price: a landing page' },
      { value: '5 days', label: 'working days, for a landing page' },
      { value: '3 installments', label: 'no interest, no bank' },
    ],
    visual: 'build',
    primary: { label: 'Talk about your project', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Why coded',
      title: { main: 'A website that works for you,', accent: 'not one that just exists.' },
      text: 'Most websites are expensive brochures: they look good, but bring in nothing. We build them differently.',
      items: [
        {
          tag: 'Speed',
          title: 'It loads before people leave',
          text: 'A visitor who waits is a lost client. Our websites are written directly in code, with no themes and no plugins, so they start fast, even on mobile data.',
        },
        {
          tag: 'Purpose',
          title: 'Every page leads to a message',
          text: 'The structure guides visitors to contact you or order: phone one tap away, WhatsApp built in, a form that actually reaches you.',
        },
        {
          tag: 'Google',
          title: 'Technical SEO from day one',
          text: 'Titles, descriptions, structured data and optimized Core Web Vitals, so Google understands what you do and where.',
        },
        {
          tag: 'Security',
          title: 'Fewer doors for anyone to get in',
          text: 'No WordPress and no plugins to update: a coded website has far fewer weak spots an attacker could use. Hosting is on Cloudflare.',
        },
        {
          tag: 'Yours',
          title: 'You can edit it yourself',
          text: 'With the Business package you get a CMS where you change texts and photos, plus video training, so you don’t depend on us for every comma.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What you get',
      title: { main: 'What you get,', accent: 'with every package.' },
      items: [
        {
          title: 'Design built on your identity',
          text: 'Designed for mobile first, in your company’s colors and tone, not on a template someone bought.',
        },
        {
          title: 'A structure that sells',
          text: 'The page structure starts from what your clients search for and what sets you apart from the competition.',
        },
        {
          title: 'Measured speed',
          text: 'We test the website with Google PageSpeed before handover. The promise is a number, not an adjective.',
        },
        {
          title: 'Technical SEO',
          text: 'So Google understands you and shows you: titles, descriptions, sitemap, structured data.',
        },
        {
          title: 'Form + WhatsApp',
          text: 'Enquiries come straight to you, and clients call you or message you in one tap.',
        },
        {
          tag: 'Included',
          title: 'Maintenance at the start',
          text: 'The first 1–3 months of maintenance are included, depending on the package. We don’t deliver and disappear.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'How we work',
      title: { main: 'From the first conversation', accent: 'to a live website.' },
      steps: [
        {
          title: 'We understand the business',
          text: 'Who buys, what they look for, what sets you apart. Without that, any design is guesswork.',
        },
        {
          title: 'We structure and design',
          text: 'The page structure and a design built on your brand. You approve the look before the first line of code.',
        },
        {
          title: 'We build and test',
          text: 'Development, content, integrations and testing on every screen, from phone to monitor.',
        },
        {
          title: 'We launch and hand over',
          text: 'We put the website online and show you how to manage it. Then we stay around.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'No WordPress, no themes and no plugins to update. Pay in full or in 3 installments, interest-free.',
      plans: plansOf('site-uri', undefined, 'en'),
      split: true,
      link: linkIn('prices', 'en'),
    },
    {
      type: 'proof',
      eyebrow: 'Portfolio',
      title: { main: 'Websites delivered,', accent: 'for real businesses.' },
      text: 'A few of our projects.',
      clients: ['fideliana', 'sonnenhaus', 'arulash'],
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'What everyone', accent: 'asks us.' },
      items: [
        {
          q: 'How long does a website take?',
          a: 'A landing page is ready in 5 working days. For bigger websites we set the deadline in the quote, based on the number of pages and how quickly we get the texts and photos, and we put it in the contract.',
        },
        {
          q: 'Why coded and not WordPress?',
          a: 'For speed and security: with no themes and plugins that constantly need updating, the website loads faster and has far fewer weak spots an attacker could use. For online stores we use Shopify or WooCommerce, proven platforms for payments and stock.',
        },
        {
          q: 'Can I edit the texts myself?',
          a: 'Yes. With the Business package you get a CMS where you change texts and photos, plus video training. On the smaller packages, changes are covered by the maintenance hours.',
        },
        {
          q: 'Can I pay in installments?',
          a: 'Yes, in 3 interest-free installments: a deposit when you sign, the second installment at launch, the third after 30 days. No bank and no extra paperwork.',
        },
        {
          q: 'Do you work with companies outside Sibiu?',
          a: 'Yes. We talk on WhatsApp, by phone or on a video call, so we don’t need to meet to get started. Our portfolio even includes a client in Thailand.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Next steps',
      title: { main: 'A website is just the start.', accent: 'Our other services.' },
      services: [
        'magazin',
        'google-ads',
        'meta-ads',
        'social-media',
        'mentenanta',
        'vizibil-local',
      ],
      niches: [
        'landing-page',
        'refacere-site',
        'multilingv',
        'abonament',
        'optimizare-seo',
        'judetul-sibiu',
        'service-auto',
        'productie',
        'pensiune',
        'restaurant',
        'stomatologic',
        'beauty',
        'brasov',
        'romania',
      ],
      guidesTitle: 'Guides before you get a website',
      guides: [
        { label: 'How much a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
        {
          label: 'Landing page or business website?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        {
          label: 'How to choose a web design agency in Sibiu',
          href: '/cum-alegi-firma-web-design-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'The first conversation is free',
    title: 'Let’s talk.',
    text: 'Tell us what you want to achieve and we’ll suggest the right solution: a website, ads or both. No jargon and no strings attached.',
    label: 'Message us on WhatsApp',
    message: MESSAGE,
    secondary: linkIn('calc', 'en'),
  },
};
