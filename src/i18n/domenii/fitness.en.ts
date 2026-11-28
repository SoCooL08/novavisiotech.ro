/** /en/gym-website/: the English version of /creare-site-sala-fitness/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a gym / studio and I’d like a website.';

export const fitnessEn: BlockPage = {
  meta: {
    title: 'Website for a gym or fitness studio | Nova Visio Tech',
    description:
      'A website for a gym, a Pilates studio or a personal trainer: memberships with prices, the class timetable, the trainers and a trial session in one tap.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for gyms', href: pageHref('fitness', 'en') },
  ],
  service: { name: 'Website design for gyms', type: 'Web design' },
  hero: {
    eyebrow: 'Website for gyms, studios and trainers',
    title: 'A gym website,',
    accent: 'from the search to the first session.',
    lead: 'Anyone looking for a new gym wants to know three things before coming in: how much the membership costs, when the classes they care about run and what the gym looks like. If they find them in 30 seconds, they book a trial session. If not, they move on to the gym next door.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'business website, the Start package' },
      { value: '1 tap', label: 'to the trial session' },
      { value: '3 installments', label: 'no interest and no bank' },
    ],
    visual: 'reels',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What it includes',
      title: { main: 'What someone switching gyms', accent: 'looks for.' },
      items: [
        {
          tag: 'Memberships',
          title: 'Prices, in plain sight',
          text: 'Monthly membership, single sessions, student packages. A hidden price is the first reason people don’t call.',
        },
        {
          tag: 'Timetable',
          title: 'The class timetable, by day',
          text: 'Pilates, spinning, functional training, with the trainer and the level. It changes from the CMS, not from a photo posted on Facebook.',
        },
        {
          tag: 'Trial',
          title: 'A trial session in one tap',
          text: 'The button opens WhatsApp with the class and the day already typed. If you already use a booking app, we connect it to the website.',
        },
        {
          title: 'The trainers',
          text: 'Who they are, what certifications they hold, what they focus on. Many people choose a gym for its trainer.',
        },
        {
          title: 'The gym, on video',
          text: 'The equipment, the changing rooms, the parking. A short clip shot at your place says more than ten stock photos.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'How we write',
      title: { main: 'No promises', accent: 'you can’t keep.' },
      bad: {
        title: 'What we don’t write',
        items: [
          '“Lose 10 kg in 30 days”',
          'Stock photos of models who don’t train with you',
          'Prices “at reception”',
          'A timetable one season out of date',
        ],
      },
      good: {
        title: 'What we write',
        items: [
          'What each class does and who it suits',
          'Photos and clips from your gym, with your people',
          'Prices for every membership type',
          'An up-to-date timetable, changed by you',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Start for a trainer or a small studio, Business for a gym with a class timetable, several trainers and a blog.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What gyms and trainers', accent: 'ask us.' },
      items: [
        {
          q: 'Can I sell memberships online?',
          a: 'Yes, with card payment. It can be built as a small store (Shop Mini) or connected to the gym’s management app, if it has online payments.',
        },
        {
          q: 'I already use a booking app. Do I lose it?',
          a: 'No. The website links to it or embeds it in the page, depending on what the app allows. We check before the quote.',
        },
        {
          q: 'What brings more members: a website or Instagram?',
          a: 'Instagram makes you known, the website gets you chosen: that’s where people check the price and the timetable. They work best together, which is why we make reels too.',
        },
        {
          q: 'Can I change the timetable myself?',
          a: 'Yes. The Business package includes a CMS with video training.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More members,', accent: 'from the neighborhood and the city.' },
      services: ['social-media', 'meta-ads', 'vizibil-local'],
      niches: ['beauty', 'landing-page', 'judetul-sibiu'],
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
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
