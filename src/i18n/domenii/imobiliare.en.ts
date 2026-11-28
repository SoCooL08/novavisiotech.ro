/** /en/real-estate-agency-website/: the English version of /creare-site-imobiliare/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a real estate agency and I’d like a website with listings.';

export const imobiliareEn: BlockPage = {
  meta: {
    title: 'Real estate agency website | Nova Visio Tech',
    description:
      'A website for a real estate agency: listings with filters, a property page with the energy class, viewings on WhatsApp and a page for property owners.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Real estate website', href: pageHref('imobiliare', 'en') },
  ],
  service: { name: 'Website design for real estate agencies', type: 'Web design' },
  hero: {
    eyebrow: 'Website for real estate agencies and agents',
    title: 'A real estate agency website',
    accent: 'that brings owners too, not just buyers.',
    lead: 'On the portals, your listing sits next to dozens of others just like it. On your own website, buyers see only your offers, with big photos, the energy class and a viewing button. And owners who want to sell find a page that tells them why to work with you.',
    facts: [
      {
        value: planByName('Business', 'en').price,
        label: 'a complete website with a CMS, the Business package',
      },
      { value: '1 tap', label: 'from the listing to the viewing request' },
      { value: '3 installments', label: 'no interest and no bank' },
    ],
    visual: 'search',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What it includes',
      title: { main: 'A real estate website', accent: 'that’s easy to use on a phone.' },
      items: [
        {
          tag: 'Listings',
          title: 'The list, with filters that matter',
          text: 'Sale or rent, type, area, price, number of rooms. The filters stay in the address, so a link sent on WhatsApp opens exactly the same search.',
        },
        {
          tag: 'The listing page',
          title: 'Every property, with its own page',
          text: 'A big gallery, floor areas, year, floor, energy class, a map of the area. A page of its own means it can show up on Google too.',
        },
        {
          title: 'Viewings on WhatsApp',
          text: 'The button opens WhatsApp with the listing code already typed. The agent knows straight away which property it’s about.',
        },
        {
          title: 'The page for owners',
          text: 'How you value, how you promote, what your commission is. For an agency, owners who want to sell matter as much as the people buying.',
        },
        {
          title: 'The team of agents',
          text: 'Every agent with their area, their phone number and the listings they handle.',
        },
        {
          tag: 'Areas',
          title: 'Pages per neighborhood',
          text: 'What sells in each neighborhood and at what prices you’ve closed deals. They answer searches like “apartment for sale Turnișor”.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'What the law requires',
      title: { main: 'The energy class,', accent: 'in every listing.' },
      paragraphs: [
        'Romanian Law 372/2005 on the energy performance of buildings, amended by Law 101/2020, requires sale and rental listings to include the indicators from the energy performance certificate: the energy class, the specific primary energy consumption, CO2 emissions and the share of renewable energy.',
        'On the website, these fields are part of every listing’s form: you can’t publish a property without them. That way you don’t depend on each agent’s memory.',
      ],
    },
    {
      type: 'steps',
      eyebrow: 'The listings',
      title: { main: 'Where the listings', accent: 'on the website come from.' },
      steps: [
        {
          title: 'From the CMS',
          text: 'The agent adds the listing from a phone or computer: photos, fields, description. It appears on the website a few minutes after publishing.',
        },
        {
          title: 'From your CRM',
          text: 'If the real estate CRM you use exports listings (for example, as an XML file), we can import them automatically. That’s quoted separately, once we’ve seen the export.',
        },
        {
          title: 'Sold or rented',
          text: 'A closed listing gets a “sold” label or points to similar offers, not to an error page.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Business for an agent or a small agency adding listings from the CMS, Premium for automatic import from a CRM, advanced filters or several languages.',
      plans: plansOf('site-uri', ['Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What real estate agencies', accent: 'ask us.' },
      items: [
        {
          q: 'Do I still need the portals if I have a website?',
          a: 'Yes. The portals bring the search volume, the website brings trust and direct enquiries. People who see a listing on a portal often visit the website to see who you are and what other offers you have.',
        },
        {
          q: 'Do we show the property’s exact address?',
          a: 'We recommend a map of the area, not the exact address: you protect the owner and you get the viewing request before someone goes to the building on their own.',
        },
        {
          q: 'Can I advertise individual listings?',
          a: 'Yes. Every listing has its own page, so it can be promoted on Meta or Google, and the enquiries show up in the report for each property.',
        },
        {
          q: 'What about the energy class for land?',
          a: 'The energy certificate is required for buildings. For land, the field doesn’t appear in the form.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More enquiries,', accent: 'fewer missed calls.' },
      services: ['web-design', 'meta-ads', 'google-ads'],
      niches: ['constructii', 'arhitect', 'judetul-sibiu'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Facebook and Instagram ads for local businesses',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'GDPR for a small website', href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
