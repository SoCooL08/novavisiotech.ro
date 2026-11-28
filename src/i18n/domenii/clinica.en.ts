/** /en/medical-clinic-website/: the English version of /creare-site-clinica-medicala/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run a medical clinic and I’d like a website.';
const CMR =
  'https://www.cmr.ro/wp-content/uploads/2026/04/codul-de-deontologie-medicala-al-colegiului-medicilor-din-romania-actualizat-aprilie-2026.pdf';

export const clinicaEn: BlockPage = {
  meta: {
    title: 'Medical clinic website, per the CMR code | Nova Visio Tech',
    description:
      'A website for a clinic or medical practice: specialties, doctors, fees and appointments, following the CMR 2026 code, with patient data protected.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for medical clinics', href: pageHref('clinica', 'en') },
  ],
  service: { name: 'Website design for medical clinics', type: 'Medical web design' },
  hero: {
    eyebrow: 'Website for clinics and medical practices',
    title: 'A medical clinic website,',
    accent: 'informative, as the CMR code requires.',
    lead: 'In Romania, medical advertising is strictly informative: which services you offer, who the doctors are, where and when you work. A good clinic website does exactly that, very clearly, and leads patients to an appointment without asking for health data in a form.',
    facts: [
      {
        value: planByName('Business', 'en').price,
        label: 'a complete 5–8 page website, the Business package',
      },
      { value: '0', label: 'superlatives, comparisons or guaranteed results' },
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
      title: { main: 'Everything a medical website', accent: 'is allowed to say.' },
      text: 'The list below follows the content allowed by art. 42 of the CMR code (the Romanian College of Physicians).',
      items: [
        {
          tag: 'Specialties',
          title: 'One page per specialty',
          text: 'Cardiology, pediatrics, gynecology, lab tests: which licensed services the clinic offers in each. That way you show up for “cardiologist Sibiu”, not just for the clinic’s name.',
        },
        {
          tag: 'Doctors',
          title: 'The doctors, with verifiable facts',
          text: 'Specialization, competences, professional grade, titles and CV. No “the best”, no “leader”.',
        },
        {
          title: 'Fees and CAS',
          text: 'The price list for consultations and investigations, and what is covered under the contract with the national health insurance fund (CAS).',
        },
        {
          title: 'Preparing for tests',
          text: 'What patients do before a lab test or an ultrasound. Health education content, allowed by the code and searched for on Google.',
        },
        {
          title: 'Hours, address, parking',
          text: 'The schedule for each specialty, the map, how to get there and every contact channel.',
        },
        {
          tag: 'Appointments',
          title: 'Appointments in one tap',
          text: 'Phone and WhatsApp on every page. A booking system with a calendar connects to whatever the clinic already uses and is quoted separately.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'The CMR code',
      title: { main: 'What doesn’t appear', accent: 'on a clinic’s website.' },
      paragraphs: [
        'The code of medical ethics (art. 42) prohibits comparative, disparaging or superlative statements and promises of results in medical advertising; guarantees about the outcome of a medical act are a disciplinary offense (art. 49). Doctors don’t associate their image with price discounts or other material benefits.',
        'The website can’t advertise medicines, medical devices, supplements or cosmetics, nor carry advertising links to them (art. 45). Photos and videos with patients come only from the clinic’s own cases, with their consent.',
      ],
      link: { label: 'CMR code of medical ethics, April 2026 (PDF, Romanian)', href: CMR },
    },
    {
      type: 'compare',
      eyebrow: 'Patient data',
      title: { main: 'Health data:', accent: 'as little as possible, as protected as possible.' },
      text: 'Health data is a special category under GDPR (art. 9). The safest option is not to collect it through the website at all.',
      bad: {
        title: 'What we often see',
        items: [
          'A “describe your symptoms” form sent to a random email address',
          'The ad pixel on the appointment page',
          'Patient photos without written consent',
          'A privacy policy copied from another company',
        ],
      },
      good: {
        title: 'How we do it',
        items: [
          'The form only asks for a name, a phone number and the specialty',
          'No ad pixels on the appointment pages',
          'Images only from the clinic’s own cases, with the patient’s consent',
          'A privacy policy written for what the website actually collects',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Business for a clinic with a few specialties and a page for each, Premium for many specialties, several locations or an English version.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What clinics', accent: 'ask us.' },
      items: [
        {
          q: 'Can we advertise online?',
          a: 'The CMR code allows online ads (art. 43 and 48), with precise, easily verifiable information that doesn’t mislead patients. We write them under the same rules as the website, and you check them before launch.',
        },
        {
          q: 'Can we show patient reviews?',
          a: 'Real Google reviews can be displayed, without cherry-picking only the praising bits and without health data. We don’t write or buy reviews.',
        },
        {
          q: 'Can we offer online consultations through the website?',
          a: 'The CMR code prohibits consultations over the internet, except those regulated by law (art. 42). The website can book a consultation, but not replace it.',
        },
        {
          q: 'We already have a website. Is it worth rebuilding?',
          a: 'We check it for free: speed on mobile, the structure by specialty and whether the copy follows the code. Sometimes a few new pages are enough, sometimes it’s worth rebuilding.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More patients,', accent: 'from local searches.' },
      services: ['web-design', 'vizibil-local', 'mentenanta'],
      niches: ['stomatologic', 'multilingv', 'refacere-site'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'GDPR for a small website: what you must have',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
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
