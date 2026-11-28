/** /en/kindergarten-website/: the English version of /creare-site-gradinita/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a kindergarten / an after-school and I’d like a website.';

export const gradinitaEn: BlockPage = {
  meta: {
    title: 'Private kindergarten website | Nova Visio Tech',
    description:
      'A website for a private kindergarten or after-school: daily schedule, menu with allergens, team, fees and enrolment, with children’s photos protected.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for kindergartens', href: pageHref('gradinita', 'en') },
  ],
  service: {
    name: 'Website design for kindergartens and after-school programs',
    type: 'Web design',
  },
  hero: {
    eyebrow: 'Website for kindergartens, nurseries and after-school',
    title: 'A kindergarten website',
    accent: 'that parents read to the very end.',
    lead: 'A parent choosing a kindergarten reads everything: what a day looks like, what the child eats, who looks after them, what it costs and when enrolment opens. The website calmly answers every question and invites them to visit, without showing children’s faces without their parents’ consent.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'business website, the Start package' },
      { value: '0', label: 'photos of children without written parental consent' },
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
      title: { main: 'What a parent', accent: 'wants to know.' },
      items: [
        {
          tag: 'The day',
          title: 'The daily schedule',
          text: 'From drop-off to pick-up: activities, meals, naps, time outdoors. Hour by hour, so the parent can picture their child’s day.',
        },
        {
          tag: 'Menu',
          title: 'The weekly menu, with allergens',
          text: 'What’s cooked, where (your own kitchen or catering) and which allergens each dish contains. It changes from the CMS every week.',
        },
        {
          title: 'The team',
          text: 'The teachers and carers, with their training and the languages they speak. Parents want to know who is with their child.',
        },
        {
          title: 'Fees and enrolment',
          text: 'The monthly fee, what it includes, the enrolment period and a pre-registration form. No “call for details”.',
        },
        {
          title: 'Accreditations',
          text: 'The authorizations you hold, for example from ARACIP for kindergartens. They’re among the first things a parent checks.',
        },
        {
          tag: 'Visit',
          title: 'The open day',
          text: 'The date of the next visit and a booking button. Most enrolments start here.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Photos of children',
      title: { main: 'Atmosphere,', accent: 'without exposing the children.' },
      text: 'Photos of children are personal data. We use them only with the parents’ written consent and, even then, with care.',
      bad: {
        title: 'What we avoid',
        items: [
          'Children’s faces without written consent',
          'Children’s names in the photo captions',
          'Public galleries with hundreds of photos from every day',
        ],
      },
      good: {
        title: 'What we do',
        items: [
          'Photos of hands, toys, spaces, from behind or from a distance',
          'Faces only with written consent, kept by the kindergarten',
          'Daily photos stay in the parents’ private group, not on the website',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Start for a kindergarten or an after-school with a single location, Business for a menu and news changed from the CMS, several groups or several locations.',
      plans: plansOf('site-uri', ['Start', 'Business'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What kindergartens', accent: 'ask us.' },
      items: [
        {
          q: 'Can we take enrolments online?',
          a: 'Pre-registration, yes: the parent’s details, the child’s age, when they’d like to start. The contract and documents stay for the visit, not the form.',
        },
        {
          q: 'Can we put the fee on the website?',
          a: 'Yes, and we recommend it: a parent who finds out the fee at the visit and leaves has cost you an hour. With the fee on the website, only those for whom it fits come to visit.',
        },
        {
          q: 'Can I change the menu myself every week?',
          a: 'Yes. The Business package includes a CMS: you change the dishes and allergens in a few minutes.',
        },
        {
          q: 'Does the website help us show up for “kindergarten near me”?',
          a: 'For map searches, the Google profile matters most, with photos, opening hours and reviews. We put it in order with Local Visibility, and the website gives it weight.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More enrolments,', accent: 'from the neighborhood.' },
      services: ['web-design', 'vizibil-local', 'social-media'],
      niches: ['fitness', 'judetul-sibiu', 'landing-page'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'GDPR for a small website: what you must have',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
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
