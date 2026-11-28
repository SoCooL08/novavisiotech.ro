/** /en/dental-clinic-website/: the English version of /creare-site-cabinet-stomatologic/. */
import { pageHref } from '../config';
import { linkIn, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { caseHref, pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a dental clinic and I’d like a website.';

export const stomatologicEn: BlockPage = {
  meta: {
    title: 'Website for a dental clinic | Nova Visio Tech',
    description:
      'A website for a dental or medical clinic: the doctor, the clinic, treatments explained clearly, CAS coverage and booking in one tap. A real example: Dr. Sava Lidia.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Dental clinic website', href: pageHref('stomatologic', 'en') },
  ],
  service: { name: 'Website design for dental clinics', type: 'Medical web design' },
  hero: {
    eyebrow: 'Website for dental and medical clinics',
    title: 'A dental clinic website',
    accent: 'that inspires trust.',
    lead: 'Before calling, a patient wants to know three things: who the doctor is, what the clinic looks like and whether the treatment they need is done there. A clear website answers all three and puts the phone one tap away.',
    facts: [
      { value: '€550', label: 'business website, the Start package' },
      { value: '1 tap', label: 'to the phone or WhatsApp' },
      { value: '3 installments', label: 'no interest and no bank' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the real example', href: caseHref('drsava', 'en') },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What a patient looks for',
      title: { main: 'What a patient looks for', accent: 'before calling.' },
      items: [
        {
          title: 'The doctor and the team',
          text: 'Who treats you, what experience they have and what they focus on: children, prevention, implants.',
        },
        {
          title: 'The clinic, with real photos',
          text: 'The treatment room, the equipment, sterilization. Real photos calm a patient who is afraid of the dentist.',
        },
        {
          title: 'Treatments, explained',
          text: 'Every treatment in terms the patient understands: what it involves, how long it takes, what comes next.',
        },
        {
          title: 'Coverage through CAS',
          text: 'What can be covered by the national health insurance (CAS), said clearly, so people don’t have to call to ask.',
        },
        {
          title: 'Simple booking',
          text: 'Phone and WhatsApp one tap away, with the opening hours shown on every page.',
        },
        {
          title: 'Where you are',
          text: 'The address, the map and how to get there, including where to park.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'How we write',
      title: { main: 'Trust through clarity,', accent: 'not through superlatives.' },
      paragraphs: [
        'On a medical website we don’t write promises of results or “the best in town”. We write what the clinic does, who works there and how an appointment is made, in terms the patient understands.',
        'We bring the real Google reviews onto the website, so new patients see what those who have already been to you say.',
      ],
      link: {
        label: 'See Local Visibility (the Google profile)',
        href: pageHref('vizibil-local', 'en'),
      },
    },
    {
      type: 'proof',
      eyebrow: 'A real example',
      title: { main: 'Dr. Sava Lidia,', accent: 'dental clinic in Sibiu.' },
      text: 'A business website for a clinic that focuses on prevention and young patients: the doctor, the clinic, CAS coverage, the gallery and a blog for patients.',
      clients: ['drsava'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prices',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Start for a clinic with few treatments, Business if you want a page for every treatment and a blog.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What doctors', accent: 'ask us.' },
      items: [
        {
          q: 'Can I list the prices of treatments?',
          a: 'Yes, if you want. Many clinics list indicative prices for basic treatments, and for complex ones they write “after a consultation”.',
        },
        {
          q: 'Can I take bookings online?',
          a: 'Phone and WhatsApp one tap away are included. A booking system with a calendar is quoted separately, depending on what you already use in the clinic.',
        },
        {
          q: 'Can I change the hours or texts myself?',
          a: 'Yes. With the Business package you get a CMS where you change texts and photos, plus video training.',
        },
        {
          q: 'Will you help me show up on Google in my city?',
          a: 'The website ships with basic SEO and a page for every treatment. For “dentist + city” the Google profile matters a lot too, and we set it up with Local Visibility.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More patients,', accent: 'from local searches.' },
      services: ['vizibil-local', 'google-ads', 'mentenanta'],
      niches: ['clinica', 'beauty', 'brasov', 'romania'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Why you don’t show up on the first page of Google',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
        {
          label: 'Google reviews: how to ask for them',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        {
          label: 'GDPR on a small website: what you’re required to have',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
