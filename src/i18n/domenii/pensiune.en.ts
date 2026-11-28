/** /en/guesthouse-website/: the English version of /creare-site-pensiune/. */
import { pageHref } from '../config';
import { linkIn, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { caseHref, pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a guesthouse and I’d like a website with direct bookings.';

export const pensiuneEn: BlockPage = {
  meta: {
    title: 'Website for a guesthouse, with bookings | Nova Visio Tech',
    description:
      'A website for a guesthouse or holiday home: rooms and rates, gallery, map, reviews and direct bookings on WhatsApp. A real example: Sonnenhaus, near Sibiu.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Guesthouse website', href: pageHref('pensiune', 'en') },
  ],
  service: { name: 'Website design for guesthouses', type: 'Web design for tourism' },
  hero: {
    eyebrow: 'Website for guesthouses and holiday homes',
    title: 'A guesthouse website,',
    accent: 'with direct bookings.',
    lead: 'Booking platforms bring guests, but they take a commission on every booking. A website of your own, with your rooms, your prices and a WhatsApp button, lets the guests who already found you book directly with you.',
    facts: [
      { value: 'WhatsApp', label: 'bookings straight to WhatsApp at Sonnenhaus' },
      { value: 'RO · EN · DE', label: 'a multilingual website, on Premium' },
      { value: '3 installments', label: 'no interest and no bank' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the real example', href: caseHref('sonnenhaus', 'en') },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What a guest looks for',
      title: { main: 'What a guest looks for', accent: 'before booking.' },
      text: 'If they don’t quickly find the answers, they go back to the platform and book there, with a commission.',
      items: [
        {
          title: 'The rooms, with real photos',
          text: 'Every room with its own photos, capacity and what it includes. No catalog photos.',
        },
        {
          title: 'The price, without having to ask',
          text: 'Seasonal rates, breakfast, children, renting the whole house. Whoever sees the price books more easily.',
        },
        {
          title: 'Where you are and what’s nearby',
          text: 'A map, directions and nearby attractions, by driving time.',
        },
        {
          title: 'The reviews',
          text: 'Reviews from Google, Booking or TripAdvisor, brought onto the website, so the guest doesn’t have to leave to look for them.',
        },
        {
          title: 'The house rules',
          text: 'Check-in, cancellation, pets, deposit. The frequent questions answered once, not on every phone call.',
        },
        {
          tag: 'Essential',
          title: 'Booking in one tap',
          text: 'A WhatsApp or phone button, visible on mobile, on every page.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'A real example',
      title: { main: 'Sonnenhaus:', accent: 'bookings straight to WhatsApp.' },
      text: 'The Sonnenhaus guesthouse in Marpod has its rooms, rates, gallery, a map of the area and booking on WhatsApp on its website, confirmed with a 50% deposit.',
      clients: ['sonnenhaus'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prices',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'For a guesthouse, Business is usually enough. Premium adds the website in several languages (Romanian, English, German), for foreign tourists.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What guesthouse owners', accent: 'ask us.' },
      items: [
        {
          q: 'I’m already on Booking. Do I still need a website?',
          a: 'Yes, if you want direct bookings. Guests who find you on Google or have stayed with you before can book directly, without the platform’s commission, and on your website you present the guesthouse the way you want.',
        },
        {
          q: 'Can I have the website in English or German too?',
          a: 'Yes. The Premium package includes the website in several languages (Romanian, English, German).',
        },
        {
          q: 'Can I change the prices and photos myself?',
          a: 'Yes. With the Business package you get a CMS where you change texts, prices and photos, plus video training.',
        },
        {
          q: 'Who takes the photos?',
          a: 'We use your photos. If you don’t have good ones, we tell you what to photograph and how, so the rooms look their best.',
        },
        {
          q: 'How long does it take?',
          a: 'We set the deadline in the quote, depending on the number of pages and languages, and write it in the contract. Ideally it’s ready before the season.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More bookings,', accent: 'from more places.' },
      services: ['vizibil-local', 'meta-ads', 'mentenanta'],
      niches: ['hotel', 'judetul-sibiu', 'restaurant', 'brasov', 'romania'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Google reviews: how to ask for them',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        {
          label: 'Google Business Profile: 3 settings that matter',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'What a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
