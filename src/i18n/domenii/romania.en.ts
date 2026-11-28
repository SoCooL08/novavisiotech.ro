/** /en/web-design-romania/: the English version of /creare-site-romania/. */
import { pageHref } from '../config';
import { linkIn } from '../servicii/shared';
import type { BlockPage } from '../types';
import { projectPlans, quoteCta } from './shared';

const MESSAGE = 'Hi! I’d like a website for my business. I’m from';

export const romaniaEn: BlockPage = {
  meta: {
    title: 'Web design for businesses across Romania | Nova Visio Tech',
    description:
      'Website creation for businesses across Romania: landing page from €260, business website from €550, store from €790, paid in 3 installments. We work remotely, on WhatsApp.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'A website anywhere in Romania', href: pageHref('romania', 'en') },
  ],
  service: { name: 'Website design for businesses in Romania', type: 'Web design' },
  hero: {
    eyebrow: 'Web design · all of Romania',
    title: 'Web design',
    accent: 'for businesses across the country.',
    lead: 'We’re a web design agency from Sibiu and we work remotely with businesses from any city. We talk on WhatsApp or by phone, the price is public, and the payment installments are written in the contract. Whether you’re in Bucharest, Cluj or Constanța, the process is the same.',
    facts: [
      { value: '€260', label: 'lowest price: a landing page' },
      { value: '3 installments', label: 'no interest and no bank' },
      { value: '≤ 2 hours', label: 'until you get the indicative quote' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: `${MESSAGE} …` },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Why it works',
      title: { main: 'Why a website built', accent: 'remotely works.' },
      items: [
        {
          title: 'You don’t waste time on trips and meetings',
          text: 'The first conversation lasts about as long as a coffee. After that, questions and changes go through WhatsApp, and everything we agreed stays written in the conversation.',
        },
        {
          title: 'The price doesn’t depend on the city',
          text: 'Prices are public and the same for a business in Bucharest or in Sibiu. You see them before you write to us.',
        },
        {
          title: 'The website is written for your city',
          text: 'Clients search with the city up front: “dentist Cluj”, “car repair shop Iași”. We write the service pages with the city and the area you work in.',
        },
        {
          title: 'Distance really doesn’t matter',
          text: 'We have clients in Sibiu, in Mangalia and in Thailand. For each of them the process was the same, from the first conversation to launch.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'How it goes',
      title: { main: 'Four steps,', accent: 'all remote.' },
      text: 'You take care of the business, we take care of the website.',
      steps: [
        {
          title: 'You tell us what you need',
          text: 'What you sell, to whom and what website you have now. You get a recommendation and an indicative quote, usually within 2 hours.',
        },
        {
          title: 'We sign and you pay the deposit',
          text: 'The price and installments are written in the contract, and work starts right after the deposit.',
        },
        {
          title: 'We build the website',
          text: 'You send us the texts and photos, and we place them in the design. We sort out questions on WhatsApp as they come up.',
        },
        {
          title: 'We launch it',
          text: 'The website goes online and you pay the second installment; the third comes at 30 days. The first months of maintenance are included.',
        },
      ],
    },
    projectPlans(
      'Public prices, the same across the country. In full or in 3 installments, with no interest.',
      'en',
    ),
    {
      type: 'proof',
      eyebrow: 'Projects delivered remotely',
      title: { main: 'From Sibiu', accent: 'to Thailand.' },
      text: 'Every project built from scratch, with the conversations on WhatsApp and by phone.',
      clients: ['savoarea', 'arulash', 'maisonducil'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'About a website', accent: 'built remotely.' },
      items: [
        {
          q: 'Do you also work with businesses in Bucharest, Cluj or Iași?',
          a: 'Yes. We work remotely with businesses from any city in Romania, and the prices are the same as for our clients in Sibiu.',
        },
        {
          q: 'Do we need to meet to start?',
          a: 'No. Everything is done on WhatsApp, phone and email. You have someone who answers you directly, not a form that waits.',
        },
        {
          q: 'How long does a website take?',
          a: 'A landing page is ready in 5 working days, if you have the texts and photos prepared. A business website usually takes 1–2 weeks, and an online store 3–5 weeks.',
        },
        {
          q: 'How do I pay?',
          a: 'In full or in 3 installments, with no interest: a deposit at signing, the second at launch and the last at 30 days. The €550 Start website, for example, means €250 deposit + 2 × €150.',
        },
        {
          q: 'Will you help me show up on Google in my city?',
          a: 'Every website ships with basic SEO: titles, descriptions, speed, pages for services. For local searches the Google profile matters a lot too, and we can set it up with Local Visibility. If you want results faster, we also run Google Ads campaigns.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'What else we can do', accent: 'for you.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: [
        'judetul-sibiu',
        'avocati',
        'clinica',
        'imobiliare',
        'constructii',
        'brasov',
        'service-auto',
        'productie',
        'pensiune',
        'restaurant',
        'stomatologic',
        'beauty',
      ],
      guidesTitle: 'Before you order a website',
      guides: [
        { label: 'What a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
        {
          label: 'Business website or online store?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'The first 30 days after your website launches',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
      ],
    },
  ],
  cta: quoteCta(`${MESSAGE} …`, 'Tell us where you’re from.', 'en'),
};
