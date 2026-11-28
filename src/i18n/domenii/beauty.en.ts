/** /en/beauty-salon-website/: the English version of /creare-site-salon-beauty/. */
import { pageHref } from '../config';
import { linkIn, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a beauty salon and I’d like a website.';

export const beautyEn: BlockPage = {
  meta: {
    title: 'Website for a beauty salon or academy | Nova Visio Tech',
    description:
      'A website for a beauty salon or academy: your work in a gallery, courses, reviews and booking in one tap. Real examples: AruLash, Maison Ducil.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Beauty salon website', href: pageHref('beauty', 'en') },
  ],
  service: { name: 'Website design for beauty salons', type: 'Beauty web design' },
  hero: {
    eyebrow: 'Website for beauty salons and academies',
    title: 'A beauty salon website,',
    accent: 'with your work up front.',
    lead: 'In beauty, clients choose with their eyes: they want to see the work, the styles and who does it. A good website shows exactly that and takes them in one tap to booking, on WhatsApp or Instagram.',
    facts: [
      { value: 'Instagram', label: 'AruLash bookings come straight to DMs' },
      { value: 'TH · EN', label: 'bilingual website for Maison Ducil' },
      { value: '3 installments', label: 'no interest and no bank' },
    ],
    visual: 'reels',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the real examples', href: '#exemple' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What a client wants to see',
      title: { main: 'What a new client', accent: 'wants to see.' },
      items: [
        {
          title: 'The work, in a gallery',
          text: 'Before and after, by style, with photos from you. It’s the argument that sells best.',
        },
        {
          title: 'Services and styles',
          text: 'What you do, what each style is called and how long it takes, explained for people who don’t know the terms.',
        },
        {
          title: 'The courses, in detail',
          text: 'For academies: what you learn, how many days, how many students per group, the support after the course.',
        },
        {
          title: 'The reviews',
          text: 'What clients and students say, brought onto the website from Google or Instagram.',
        },
        {
          tag: 'Essential',
          title: 'Booking in one tap',
          text: 'The buttons go straight to WhatsApp or Instagram messages, wherever it’s easiest for you to reply.',
        },
        {
          title: 'Instagram, linked to the website',
          text: 'The website gets you into Google for “lash extensions + city”, Instagram shows the latest work. Each completes the other.',
        },
      ],
    },
    {
      type: 'proof',
      id: 'exemple',
      eyebrow: 'Real examples',
      title: { main: 'Two academies,', accent: 'two countries.' },
      text: 'AruLash Academy in Mangalia (courses, portfolio, bookings through Instagram) and Maison Ducil in Bangkok (a website in Thai and English, online courses and products).',
      clients: ['arulash', 'maisonducil'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prices',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'A landing page is enough for a salon just starting out. An academy with several courses needs Start or Business.',
      plans: plansOf('site-uri', ['Landing', 'Start', 'Business'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What salons', accent: 'ask us.' },
      items: [
        {
          q: 'I already have Instagram. Why would I need a website?',
          a: 'Instagram shows your work to people who already follow you. The website gets you into Google when someone searches for your service in your city, and puts prices, courses and booking in one place.',
        },
        {
          q: 'Can bookings stay on Instagram?',
          a: 'Yes. At AruLash, the booking buttons go straight to Instagram messages, where bookings are made. It works the same way with WhatsApp.',
        },
        {
          q: 'Can I sell products too?',
          a: 'Yes, with an online store. Or, as with Maison Ducil, the website can send people to the store you already use.',
        },
        {
          q: 'Can I have the website in English too?',
          a: 'Yes. The Premium package includes the website in several languages.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More clients,', accent: 'from more places.' },
      services: ['social-media', 'meta-ads', 'vizibil-local'],
      niches: ['fitness', 'fotograf', 'stomatologic', 'brasov', 'romania'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Facebook and Instagram ads for local businesses',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        {
          label: 'Google reviews: how to ask for them',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        {
          label: 'Landing page or business website?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
