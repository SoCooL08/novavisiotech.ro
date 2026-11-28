/** /en/hotel-website/: the English version of /creare-site-hotel/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a hotel and I’d like a website with direct bookings.';

export const hotelEn: BlockPage = {
  meta: {
    title: 'Hotel website with direct bookings | Nova Visio Tech',
    description:
      'A hotel website: rooms and rates, your channel manager’s booking engine, English and German, pages for events and the restaurant.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for hotels', href: pageHref('hotel', 'en') },
  ],
  service: { name: 'Hotel website design', type: 'Web design for tourism' },
  hero: {
    eyebrow: 'Website for hotels',
    title: 'A hotel website',
    accent: 'that brings direct bookings.',
    lead: 'Guests often find you on a booking platform, then search your name on Google to take a closer look at the hotel. If your website loads slowly, looks bad on a phone or has no booking button, they go back to the platform and you pay the commission. A good website keeps them with you.',
    facts: [
      {
        value: planByName('Premium', 'en').price,
        label: 'multilingual website, the Premium package',
      },
      { value: '3 languages', label: 'Romanian, English, German in Premium' },
      { value: '1 tap', label: 'from the room to the booking' },
    ],
    visual: 'local',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What it includes',
      title: { main: 'What guests look for', accent: 'before booking.' },
      items: [
        {
          tag: 'Rooms',
          title: 'Every room type, with its own page',
          text: 'Size, beds, view, amenities, large photos and the starting price. The booking button opens that exact room.',
        },
        {
          tag: 'Bookings',
          title: 'The booking engine you already have',
          text: 'We connect the website to the booking engine of the channel manager you already use, so availability is the same everywhere.',
        },
        {
          tag: 'Languages',
          title: 'English and German',
          text: 'With one address per language and hreflang, so a tourist from Germany finds you in German.',
        },
        {
          title: 'Events and conferences',
          text: 'Halls, capacities, menus, an enquiry form for weddings, christenings or corporate events.',
        },
        {
          title: 'Restaurant, spa, extras',
          text: 'Everything a guest can buy on top, with opening hours and prices.',
        },
        {
          title: 'What to see nearby',
          text: 'The attractions around, with travel times. It answers searches and keeps guests on the website.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Direct bookings',
      title: { main: 'What sends guests back', accent: 'to the platform.' },
      bad: {
        title: 'A website that loses bookings',
        items: [
          'A “Book” button that opens an email',
          'Higher prices than on the platform',
          'Photos from 10 years ago',
          'Only in Romanian, for foreign tourists',
          'Loads in 8 seconds on a phone',
        ],
      },
      good: {
        title: 'A website that keeps them with you',
        items: [
          'Live availability and price, from the channel manager',
          'A reason to book direct: breakfast, parking, a later check-out',
          'Recent, large photos for every room',
          'English and German, written for the readers there',
          'Coded from scratch, fast on 4G',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Business for a small hotel in Romanian only, Premium for several languages, events and the booking engine integration.',
      plans: plansOf('site-uri', ['Business', 'Premium'], 'en'),
      split: true,
      footnote:
        'The booking engine integration depends on the channel manager you use; we confirm it in the offer, once we’ve seen what you have.',
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What hoteliers', accent: 'ask us.' },
      items: [
        {
          q: 'I don’t have a channel manager. What do I do?',
          a: 'For a small hotel, a booking request on WhatsApp or through a form, confirmed by reception, can be enough to start with. As the number of rooms grows, a channel manager prevents overbookings.',
        },
        {
          q: 'Can I have lower prices on the website than on the platforms?',
          a: 'That depends on your contract with each platform. What you can almost always offer is an extra perk for booking direct: breakfast, parking, check-out time.',
        },
        {
          q: 'Who translates the copy?',
          a: 'We settle it in the offer: you can bring it from a translator or we can take care of it. For German, we recommend a final read by a native speaker.',
        },
        {
          q: 'Do you take the photos too?',
          a: 'Room photos are best taken by an interior photographer. We optimize them so they’re sharp and open fast.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More bookings,', accent: 'less commission.' },
      services: ['web-design', 'google-ads', 'social-media'],
      niches: ['pensiune', 'restaurant', 'multilingv'],
      guidesTitle: 'Useful guides',
      guides: [
        { label: 'Why your website is slow', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Google Business Profile: 3 settings',
          href: '/google-business-profile-sibiu-3-setari/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
