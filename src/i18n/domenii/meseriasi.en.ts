/** /en/plumber-electrician-website/: the English version of /creare-site-meseriasi/. */
import { pageHref } from '../config';
import { linkIn, planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { localPlanIn, quoteCta } from './shared';

const MESSAGE = 'Hi! I’m a tradesperson (plumber / electrician / …) and I’d like a website.';

const local = localPlanIn('en');
const landing = planByName('Landing', 'en').price.replace(/^from\s+/, '');

export const meseriasiEn: BlockPage = {
  meta: {
    title: 'Website for plumbers and electricians | Nova Visio Tech',
    description: `A website for a plumber, electrician or other tradesperson: a big phone number on screen, area and response time, indicative prices. Landing from ${landing}.`,
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for tradespeople', href: pageHref('meseriasi', 'en') },
  ],
  service: { name: 'Website design for plumbers and electricians', type: 'Local web design' },
  hero: {
    eyebrow: 'Website for plumbers, electricians and other trades',
    title: 'A website for tradespeople,',
    accent: 'made for the person with a burst pipe.',
    lead: 'Someone looking for a plumber at 10 in the evening doesn’t read. They want to see a big phone number, find out that you reach their neighborhood and roughly what the call-out costs. A simple website, fast on mobile, plus a Google profile in good order, brings you exactly those calls.',
    facts: [
      { value: landing, label: 'one page, the Landing package' },
      { value: local.price, label: 'your Google profile, with Local Visibility' },
      { value: '1 tap', label: 'from Google to the call' },
    ],
    visual: 'local',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See Local Visibility', href: pageHref('vizibil-local', 'en') },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What it includes',
      title: { main: 'What the person calling you', accent: 'wants to know.' },
      items: [
        {
          tag: 'Phone',
          title: 'The number, big and fixed on screen',
          text: 'The call button and WhatsApp sit at the bottom of the screen, across the whole website. Customers don’t search, they tap.',
        },
        {
          tag: 'Area',
          title: 'Where you go and how fast',
          text: 'The real neighborhoods and towns, plus your usual response time. “We reach Cisnădie in 30 minutes” convinces more than “the whole area”.',
        },
        {
          tag: 'Prices',
          title: 'Indicative prices',
          text: 'The call-out, the hourly labor rate, common jobs (replacing a tap, unblocking a drain). The final price is set on site.',
        },
        {
          title: 'Your authorizations',
          text: 'For electricians and gas fitters, the ANRE authorization with its number. For the customer, it’s the difference between a tradesperson and “some guy”.',
        },
        {
          title: 'Jobs and reviews',
          text: 'A few before-and-after photos and your Google reviews, on the website.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Google',
      title: { main: 'How you show up for', accent: '“plumber + neighborhood”.' },
      items: [
        {
          tag: 'Map',
          title: 'Your Google profile, first',
          text: 'For “electrician near me”, the map shows above the websites. The right category, service area, opening hours and photos matter most.',
        },
        {
          tag: 'Reviews',
          title: 'Reviews, asked for after every job',
          text: 'A short link on WhatsApp, sent when the customer is happy. A few new reviews a month weigh more than any text.',
        },
        {
          tag: 'Website',
          title: 'One page per service',
          text: 'Drain unblocking, boilers, electrical installations: each with its own page, so you show up for precise searches too.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Small and fast,', accent: 'or complete.' },
      text: 'Landing if you do one type of job, Start if you want a page per service. Local Visibility puts your Google profile in order.',
      plans: [local, ...plansOf('site-uri', ['Landing', 'Start'], 'en')],
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What tradespeople', accent: 'ask us.' },
      items: [
        {
          q: 'I get enough work from referrals. Why a website?',
          a: 'Because whoever gets the referral searches for you on Google before calling. If they find nothing, they call the next name on the list.',
        },
        {
          q: 'Where do I start on a small budget?',
          a: `With your Google profile (Local Visibility, ${local.price}). For emergencies, the map brings the most calls. The website comes after.`,
        },
        {
          q: 'Can I show prices if every job is different?',
          a: 'Yes, as “from” prices for common jobs and the call-out. Customers understand that the final price is set on site.',
        },
        {
          q: 'Is Google Ads worth it?',
          a: 'For emergencies (a burst pipe, a power cut), yes: people call the first result. The recommended minimum budget and the fee are on the Google Ads page.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More calls,', accent: 'from your area.' },
      services: ['vizibil-local', 'google-ads', 'web-design'],
      niches: ['constructii', 'service-auto', 'judetul-sibiu'],
      guidesTitle: 'Useful guides',
      guides: [
        { label: 'Local SEO: how to show up on Google Maps', href: '/seo-local-google-maps/' },
        {
          label: 'Google reviews: how to ask for them',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        {
          label: 'Google Business Profile: 3 settings',
          href: '/google-business-profile-sibiu-3-setari/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
