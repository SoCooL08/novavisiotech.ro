/** /en/accounting-firm-website/: the English version of /creare-site-contabilitate/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I run an accounting firm and I’d like a website.';

export const contabilitateEn: BlockPage = {
  meta: {
    title: 'Website for an accounting firm | Nova Visio Tech',
    description:
      'A website for an accounting firm or chartered accountant: services in packages, quotes by number of documents, articles about tax deadlines.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for accountants', href: pageHref('contabilitate', 'en') },
  ],
  service: { name: 'Website design for accounting firms', type: 'Web design' },
  hero: {
    eyebrow: 'Website for accountants and accounting firms',
    title: 'A website for an accounting firm',
    accent: 'that brings the right clients.',
    lead: 'Business owners look for an accountant at two moments: when they open the company and when they’re no longer happy with the old one. Both times they want to find out quickly whether you work with businesses like theirs, roughly what it costs and how handing over the paperwork works. The website answers all of that before the first conversation.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'business website, the Start package' },
      { value: '1 form', label: 'with the company type and the number of documents' },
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
      title: { main: 'What a business owner', accent: 'wants to know.' },
      items: [
        {
          tag: 'Services',
          title: 'What you do, in packages',
          text: 'Accounting for SRLs and PFAs (limited companies and sole traders), payroll, company formation, tax advice. A page for each, so you show up for “PFA accounting” or “payroll”.',
        },
        {
          tag: 'Prices',
          title: 'A starting price',
          text: '“From X lei a month, up to Y documents.” The client looking for the cheapest accountant filters themselves out.',
        },
        {
          title: 'A quote request that helps you',
          text: 'The form asks what a quote needs: legal form, VAT-registered or not, employees, documents per month.',
        },
        {
          title: 'Who signs',
          text: 'The chartered accountant, with their number in the CECCAR register, which clients can check publicly.',
        },
        {
          tag: 'Articles',
          title: 'The deadlines, explained',
          text: 'What has to be filed by the 25th, what changed with e-Factura or SAF-T. Articles bring searches and show you’re up to date.',
        },
        {
          title: 'How documents are handed over',
          text: 'By email, in a shared folder or at the office: clients know from the start how they’ll work with you.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Clients from anywhere',
      title: { main: 'Accounting', accent: 'for businesses in other cities too.' },
      text: 'The paperwork travels electronically, so the client doesn’t have to be in your city. The website is what gets you found there.',
      steps: [
        {
          title: 'Pages per service',
          text: 'Google shows the payroll page to someone searching for “payroll company”, from any city.',
        },
        {
          title: 'Useful articles',
          text: 'A good article about the month’s deadlines brings searches year after year.',
        },
        {
          title: 'Your Google profile',
          text: 'For clients in your own city, who search for “accountant” on the map.',
        },
        {
          title: 'The online conversation',
          text: 'Phone, WhatsApp or video, straight from the website.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Start for an accountant who works alone, Business for a firm with more services and articles published from the CMS.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What accountants', accent: 'ask us.' },
      items: [
        {
          q: 'Is it a good idea to put prices on the website?',
          a: 'A starting price, yes: it cuts out conversations with people who only want the lowest price. The exact offer still comes after you see the volume of documents.',
        },
        {
          q: 'Who writes the articles?',
          a: 'You do, because you know the topics and the deadlines. In the Business CMS you publish them yourself, any time, and the video training shows you how.',
        },
        {
          q: 'Can I have a portal where clients upload documents?',
          a: 'It can be built, as a custom feature. Often a shared folder you already use is enough; we’ll tell you honestly what makes sense.',
        },
        {
          q: 'What personal data does the form collect?',
          a: 'Only what the quote needs: name, phone, email and a few details about the company. No personal ID numbers, no documents uploaded through the form.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More clients,', accent: 'from across the city and the country.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['avocati', 'startup', 'romania'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'GDPR for a small website: what you must have',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        { label: 'How much a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
