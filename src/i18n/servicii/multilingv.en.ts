/** /en/multilingual-website/: the English version of /creare-site-multilingv/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { linkIn, plansOf } from './shared';

const MESSAGE = 'Hi! I’d like a website in several languages: ';

export const multilingvEn: BlockPage = {
  meta: {
    title: 'Multilingual website: RO, EN, DE | Nova Visio Tech',
    description:
      'A website in Romanian, English and German, with one address per language and hreflang, so Google shows everyone their own version. Included in Premium.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Multilingual website', href: pageHref('multilingv', 'en') },
  ],
  service: { name: 'Multilingual website development', type: 'Web design' },
  hero: {
    eyebrow: 'Multilingual website · RO / EN / DE',
    title: 'A multilingual website',
    accent: 'that Google understands in every language.',
    lead: 'An automatic translate button won’t bring you customers from Germany. A multilingual website has one address per language, copy adapted for the reader there and the signals that tell Google which version to show to whom. That’s exactly how we built our own website, in Romanian, English and German.',
    facts: [
      { value: '3 languages', label: 'on our website: Romanian, English, German' },
      { value: '1 address', label: 'for every page, in every language' },
      { value: '0', label: 'automatic redirects by country' },
    ],
    visual: 'search',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'How to do it right',
      title: { main: 'What makes a website', accent: 'truly multilingual.' },
      items: [
        {
          tag: 'Addresses',
          title: 'One address per language',
          text: 'novavisiotech.ro/en/ and /de/, not the same address with the text swapped by JavaScript. Google indexes each version separately and can show it in the right country.',
        },
        {
          tag: 'hreflang',
          title: 'The pages know about each other',
          text: 'Through hreflang, every page says which versions it has in the other languages. A German searcher sees you in German, not in Romanian.',
        },
        {
          tag: 'No redirect',
          title: 'Suggest the language, don’t force it',
          text: 'Google discourages automatic redirects by IP: its crawler comes mostly from the US and would only ever see English. We show a discreet banner with the right language, and the visitor’s choice is remembered.',
        },
        {
          tag: 'Copy',
          title: 'Adapted, not translated word for word',
          text: 'A German tourist searches for “Hermannstadt”, not “Sibiu”. Prices, units and examples are written for the reader there.',
        },
        {
          tag: 'Details',
          title: 'Everything people see is in their language',
          text: 'The menu, the buttons, the prefilled WhatsApp message, the form errors, the 404 page. Not just the main text.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Who needs it',
      title: { main: 'Who gains', accent: 'from a second language.' },
      items: [
        {
          tag: 'Tourism',
          title: 'Guesthouses, hotels, restaurants',
          text: 'Sibiu and the Mărginimea area welcome tourists from Germany, Austria and all over Europe. An English or German version brings direct bookings, without the platforms’ commission.',
        },
        {
          title: 'Exporting companies',
          text: 'Manufacturers and suppliers with customers in Germany or Austria: the buyer checks the website before asking for a quote.',
        },
        {
          title: 'Clinics and practices',
          text: 'Patients from the diaspora or foreigners living in the city.',
        },
        {
          tag: 'IT',
          title: 'Startups and IT companies',
          text: 'The customers are international from day one, so English is the main version.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Real examples',
      title: { main: 'Websites in several languages,', accent: 'already online.' },
      text: 'Maison Ducil, a lash extension school in Bangkok, has its website in Thai and English. Sofiaman sells in Romanian and English, with a choice of country and currency.',
      clients: ['maisonducil', 'sofiaman'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Multilingual,', accent: 'included in Premium.' },
      text: 'Premium includes the Romanian, English and German versions. For a smaller website with a second language, we make you a separate offer.',
      plans: plansOf('site-uri', ['Business', 'Premium'], 'en'),
      split: true,
      footnote:
        'Who translates the copy (you, a translator or us) is settled in the offer. In Shopify stores, languages and currencies are added from the platform.',
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What people ask us', accent: 'about languages.' },
      items: [
        {
          q: 'Isn’t Google Translate on the website enough?',
          a: 'It may be enough for the visitor, but not for Google: text translated automatically in the browser isn’t indexed, so you don’t show up in searches in other languages. And a machine translation shows, especially in German.',
        },
        {
          q: 'Do all pages have to be translated?',
          a: 'No. You can start with the pages that matter to foreign customers (services, prices, contact) and add the rest along the way. On our website, the homepage was translated first.',
        },
        {
          q: 'Can I have a separate domain for each country?',
          a: 'You can (.de, .at), but for a small business we recommend the same domain with /en/ and /de/: all the authority in Google stays with a single website.',
        },
        {
          q: 'How do I change the copy in each language?',
          a: 'From the website’s CMS, where each language has its own copy, separately. You change the German text without touching the Romanian version.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'Customers from', accent: 'abroad too.' },
      services: ['web-design', 'google-ads', 'magazin'],
      niches: ['pensiune', 'productie', 'shopify'],
      guidesTitle: 'Useful guides',
      guides: [
        { label: 'How much a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
