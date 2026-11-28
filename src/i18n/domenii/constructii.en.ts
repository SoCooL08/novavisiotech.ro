/** /en/construction-company-website/: the English version of /creare-site-firma-constructii/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a construction company and I’d like a website. We work on: ';

export const constructiiEn: BlockPage = {
  meta: {
    title: 'Website for construction companies | Nova Visio Tech',
    description:
      'A website for a construction or renovation company: projects with before-and-after photos, the area you cover and quote requests with photos on WhatsApp.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Construction website', href: pageHref('constructii', 'en') },
  ],
  service: { name: 'Website design for construction companies', type: 'Web design' },
  hero: {
    eyebrow: 'Website for construction, renovation and fit-out',
    title: 'A construction company website,',
    accent: 'with your projects as proof.',
    lead: 'Anyone renovating a house or building a warehouse fears one thing: that the company disappears halfway through the job. The website shows them your finished projects, the area you cover, how the quote works and who answers the phone. The rest you settle at the site visit.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'business website, the Start package' },
      { value: '1 tap', label: 'to WhatsApp, with photos of the job' },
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
      title: { main: 'What a client checks', accent: 'before calling you in.' },
      items: [
        {
          tag: 'Projects',
          title: 'Real projects, before and after',
          text: 'One page per project: what was asked for, what you did, how long it took, photos from the site and at the end. Stock photos show from a mile away.',
        },
        {
          tag: 'Services',
          title: 'What you do, piece by piece',
          text: 'Shell-and-core houses, apartment renovations, roofs, façades, warehouses. A page for each, so you show up for “apartment renovation” and not just for your company name.',
        },
        {
          title: 'The area you cover',
          text: 'The real towns and villages, how far you travel and from what job value.',
        },
        {
          title: 'How the quote works',
          text: 'Visit, measurements, estimate, timeline. The client knows from the start how many steps there are and how long they take.',
        },
        {
          title: 'The team and the machinery',
          text: 'Who actually does the work, with what equipment, for how many years. Facts, not “professionalism and reliability”.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Quote requests',
      title: { main: 'Fewer trips', accent: 'to clients who don’t buy.' },
      bad: {
        title: 'Without a website',
        items: [
          'Calls asking “how much does a renovation cost?”, with no information',
          'Visits to jobs that are too small or too far away',
          'The client compares only the price, not the work',
          'Referrals have nowhere to check you out',
        ],
      },
      good: {
        title: 'With a website',
        items: [
          'The enquiry arrives on WhatsApp with photos and dimensions',
          'The area and the minimum job value are written on the website',
          'The client has already seen projects like theirs',
          'Whoever gets the referral sees the company in 30 seconds',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Start for a crew with 2–3 types of work, Business for a company with more services, a project gallery you update yourself and a blog.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What builders', accent: 'ask us.' },
      items: [
        {
          q: 'Should I put prices on the website?',
          a: 'An indicative price per square meter or a minimum job value filters out the enquiries that don’t fit. The final price still comes after the visit and the estimate.',
        },
        {
          q: 'Can I post photos from clients’ homes?',
          a: 'With their consent, yes. No people in the frame and no exact address: “apartment renovation, 3 rooms, Sibiu” is enough.',
        },
        {
          q: 'Can I add new projects myself?',
          a: 'Yes. The Business package includes a CMS: you upload the photos from your phone, write two lines and the project appears on the website.',
        },
        {
          q: 'Is Google Ads worth it for construction?',
          a: 'For searches like “apartment renovation Sibiu” the person already has the need, so yes, if the website has the right page for the ad. The recommended minimum budget is on the Google Ads page.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More of the right', accent: 'enquiries.' },
      services: ['web-design', 'google-ads', 'vizibil-local'],
      niches: ['productie', 'imobiliare', 'judetul-sibiu'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'What Google Ads costs in Sibiu',
          href: '/cat-costa-google-ads-sibiu-buget-real/',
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
