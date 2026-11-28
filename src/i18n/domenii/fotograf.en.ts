/** /en/photographer-website/: the English version of /creare-site-fotograf/. */
import { articlePaths, pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I’m a photographer and I’d like a portfolio website.';
const GDPR = articlePaths('gdpr-site-mic-ce-esti-obligat-sa-ai').en;

export const fotografEn: BlockPage = {
  meta: {
    title: 'Photographer website, a fast portfolio | Nova Visio Tech',
    description:
      'A website for a wedding, event or product photographer: large galleries that open fast on a phone, packages with prices and an enquiry with the event date.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for photographers', href: pageHref('fotograf', 'en') },
  ],
  service: { name: 'Website design for photographers', type: 'Web design' },
  hero: {
    eyebrow: 'Website for photographers and videographers',
    title: 'A photographer’s website,',
    accent: 'with your photos at the quality they deserve.',
    lead: 'On Instagram, your photos are small, cropped and mixed in with ads. On your website, a whole wedding shows on a big screen, opens fast on a phone and ends with one button: “Check the date”. The client who gets there has already chosen your style.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'portfolio website, the Start package' },
      { value: 'AVIF', label: 'images compressed automatically, with no visible loss' },
      { value: '1 tap', label: 'from the gallery to checking the date' },
    ],
    visual: 'reels',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What it includes',
      title: { main: 'What a client looks for', accent: 'when choosing a photographer.' },
      items: [
        {
          tag: 'Galleries',
          title: 'One story per event',
          text: 'Ioana and Andrei’s wedding, not “Gallery 7”. 30–40 chosen frames, in the order of the day, with full-screen images.',
        },
        {
          tag: 'Speed',
          title: 'Large, but fast',
          text: 'Every photo is compressed automatically to AVIF and WebP, at the size of the screen. On 4G, the gallery opens in a few seconds, not half a minute.',
        },
        {
          title: 'Packages, with prices',
          text: 'Hours of coverage, number of photos, album, second shooter. A “from” price on each package filters the enquiries.',
        },
        {
          title: 'Check the date',
          text: 'The form starts with the date and place of the event. You can answer straight away whether you’re free.',
        },
        {
          title: 'Client galleries',
          text: 'If you already use a private gallery service for delivery, we connect it to the website; we don’t reinvent what works.',
        },
        {
          title: 'About you',
          text: 'How you work on the day, what gear you use, what delivery looks like. People choose the person, not just the photos.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Rights in the photos',
      title: { main: 'Photos of people,', accent: 'with their consent.' },
      paragraphs: [
        'A photograph in which a person can be recognized is personal data. For your portfolio, get your clients’ written consent in the contract and keep it; for children, the parents’ consent.',
        'On the website we add a privacy page written for what the form collects and how you use the photos, not a copied text.',
      ],
      link: GDPR
        ? { label: 'GDPR for a small website: what you must have', href: GDPR }
        : undefined,
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Start for a portfolio with a few galleries, Business for galleries you add yourself, an events blog and analytics.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What photographers', accent: 'ask us.' },
      items: [
        {
          q: 'Do the photos lose quality when compressed?',
          a: 'Not visibly. You upload the file at your own resolution, and the build creates versions for every screen; the original stays untouched.',
        },
        {
          q: 'Can I add new galleries myself?',
          a: 'Yes. The Business package includes a CMS: you upload the photos, write the title and the gallery appears on the website.',
        },
        {
          q: 'Can I block downloading the photos?',
          a: 'It can be made harder, but not prevented: any image that’s displayed can be saved. A discreet watermark on the most important frames is more effective.',
        },
        {
          q: 'Is a blog worth it?',
          a: 'Yes, for searches like “wedding photographer + venue”: one article per event, with the venue’s name, brings searches from people getting married there.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More dates', accent: 'booked.' },
      services: ['web-design', 'social-media', 'meta-ads'],
      niches: ['arhitect', 'beauty', 'landing-page'],
      guidesTitle: 'Useful guides',
      guides: [
        { label: 'Why your website is slow', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Facebook and Instagram ads for local businesses',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
