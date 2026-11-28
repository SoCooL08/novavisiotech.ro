/** /en/transport-logistics-website/: the English version of /creare-site-firma-transport/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a transport company and I’d like a website.';

export const transportEn: BlockPage = {
  meta: {
    title: 'Transport and logistics company website | Nova Visio Tech',
    description:
      'A website for a freight company: a quote request with loading, unloading and tonnage, the fleet, the routes, driver recruitment and an English version.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for transport', href: pageHref('transport', 'en') },
  ],
  service: { name: 'Website design for transport companies', type: 'B2B web design' },
  hero: {
    eyebrow: 'Website for freight transport and logistics',
    title: 'A transport company website',
    accent: 'that brings quotes and drivers.',
    lead: 'A transport company needs a website for two different people: the client who wants a quick quote and the driver looking for a job. For the first, a form with exactly the data you need to give a price. For the second, a careers page that answers the questions they’d otherwise ask you on the phone.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'business website, the Start package' },
      { value: '1 form', label: 'with everything a quote needs' },
      { value: '3 installments', label: 'no interest and no bank' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What it includes',
      title: { main: 'What a client checks', accent: 'before handing you the cargo.' },
      items: [
        {
          tag: 'Quote',
          title: 'The quote request, complete',
          text: 'Loading and unloading points, type of goods, weight or number of pallets, the date. You reply with a price, not with five questions.',
        },
        {
          tag: 'Fleet',
          title: 'The fleet, by type',
          text: 'Curtainsider, refrigerated, oversized, vans: capacities and real photos of your trucks.',
        },
        {
          title: 'Routes and areas',
          text: 'Domestic, international, the countries you go to often. A client in Germany sees straight away that you reach them.',
        },
        {
          title: 'Licenses and insurance',
          text: 'The transport license and cargo insurance (CMR, for international), with their numbers. For a new client, they’re the first things to check.',
        },
        {
          tag: 'Careers',
          title: 'The page for drivers',
          text: 'Which routes, which trucks, what the schedule is like, which license category you require. A short form or WhatsApp straight to dispatch.',
        },
        {
          title: 'English or German',
          text: 'For freight forwarders and clients abroad, a version in their language.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Quotes',
      title: { main: 'Less time', accent: 'on incomplete requests.' },
      bad: {
        title: 'Without a form',
        items: [
          '“How much for a transport to Arad?”, with no tonnage and no date',
          'The client calls while you’re driving',
          'The request sent by email gets lost among the invoices',
        ],
      },
      good: {
        title: 'With a form',
        items: [
          'All the data for a price, the first time',
          'The request reaches dispatch on WhatsApp or by email',
          'You reply when you have time, with an accurate quote',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Start for a company with one type of transport, Business for more services and the careers page, Premium for the English and German versions.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What carriers', accent: 'ask us.' },
      items: [
        {
          q: 'My clients come from freight exchanges. Do I still need a website?',
          a: 'The exchange brings you loads, the website brings you direct clients who come back. And every new client from the exchange searches your name on Google before working with you.',
        },
        {
          q: 'Can I recruit drivers through the website?',
          a: 'Yes. A good careers page, plus a Facebook campaign pointing to it, brings candidates who already know the conditions.',
        },
        {
          q: 'Can cargo be tracked on the website?',
          a: 'If your GPS or management system has a tracking page, we connect it to the website. A tracking platform of your own is quoted separately.',
        },
        {
          q: 'Can I change the routes and the fleet myself?',
          a: 'Yes. The Business package includes a CMS with video training.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More direct clients,', accent: 'fewer loads from the exchange.' },
      services: ['web-design', 'meta-ads', 'google-ads'],
      niches: ['productie', 'multilingv', 'judetul-sibiu'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Manufacturing websites: the B2B client',
          href: '/site-firma-productie-client-b2b/',
        },
        { label: 'How much a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
