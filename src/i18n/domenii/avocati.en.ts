/** /en/law-firm-website/: the English version of /creare-site-avocat/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I’m a lawyer and I’d like a website for my practice.';
const UNBR =
  'https://www.unbr.ro/wp-content/uploads/2025/05/01_08_Anexa-08_Decizie-interpretativa-125-2024_publicitate.pdf';

export const avocatiEn: BlockPage = {
  meta: {
    title: 'Website for lawyers, within the UNBR rules | Nova Visio Tech',
    description:
      'A website for a law practice: practice areas, discreet contact, a domain and ads in line with the Romanian Bar Statute and UNBR Decision 125/2024.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for lawyers', href: pageHref('avocati', 'en') },
  ],
  service: { name: 'Website design for law practices', type: 'Web design' },
  hero: {
    eyebrow: 'Website for lawyers and law firms',
    title: 'A website for a lawyer,',
    accent: 'sober, clear and within the rules of the profession.',
    lead: 'A client looking for a lawyer wants to find out three things quickly: whether you handle their problem, who you are and how to get to a conversation. The website answers all three, without superlatives and without promises, because lawyer advertising in Romania has rules written into the law and into the Statute of the profession.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'business website, the Start package' },
      { value: '0', label: 'comparisons with other lawyers or promised outcomes' },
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
      title: { main: 'What a client looks for', accent: 'before calling you.' },
      items: [
        {
          tag: 'Practice',
          title: 'Practice areas, in plain words',
          text: 'One page each for family law, inheritance, employment law or commercial disputes: which situations you cover and how the collaboration works. That’s how people searching for their exact problem find you.',
        },
        {
          title: 'Who you are',
          text: 'Your professional background, your bar association, the languages you work in. Verifiable facts, not adjectives.',
        },
        {
          title: 'Discreet contact',
          text: 'The form only asks for a name, a phone number and the area of law, not the details of the case. The rest is discussed at the consultation.',
        },
        {
          title: 'Where and when',
          text: 'The office address, opening hours, the map and how to book a consultation.',
        },
        {
          tag: 'Articles',
          title: 'Articles that explain the steps',
          text: 'Which documents an inheritance needs, how a divorce works at the notary or in court. They answer the searches where people are still researching.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'The rules of the profession',
      title: { main: 'What we don’t write', accent: 'on a lawyer’s website.' },
      paragraphs: [
        'The Statute of the legal profession (art. 243¹) requires everything you publish, online included, to be transparent, truthful and fair, and not comparative with other professionals, ambiguous or misleading. So the website never says “the best lawyer in Sibiu”, never shows percentages of cases won and never promises outcomes.',
        'UNBR Interpretative Decision no. 125/2024 adds two rules that apply directly to the website: the domain name may use generic terms only together with the practice’s name or its initials (so not “divorcelawyer.ro”), and promotion in search engines and on social media can’t rely on generic terms alone, without the practice’s name.',
      ],
      link: { label: 'Read UNBR Decision 125/2024 (PDF, Romanian)', href: UNBR },
    },
    {
      type: 'steps',
      eyebrow: 'Google',
      title: { main: 'How you show up on Google', accent: 'within the rules.' },
      steps: [
        {
          title: 'A domain with your name',
          text: 'E.g. “popescu-avocat.ro”. We choose a domain from the start that you won’t have to change.',
        },
        {
          title: 'Pages per practice area',
          text: 'Google shows the inheritance page to someone searching for “inheritance lawyer Sibiu”, without you using the term in your name.',
        },
        {
          title: 'Your Google profile',
          text: 'The right category, opening hours, address. Client reviews remain theirs: we don’t write them and we don’t buy them.',
        },
        {
          title: 'Ads with the practice’s name',
          text: 'If you want Google Ads, the ads carry the practice’s name, not just “divorce lawyer”. We check them with you before launch.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Start for a lawyer with 2–3 practice areas, Business for a firm with several lawyers, a page for each practice area and articles.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What lawyers', accent: 'ask us.' },
      items: [
        {
          q: 'Can I advertise on Google as a lawyer?',
          a: 'The law allows advertising, provided it is objective and truthful (Law 51/1995, art. 47). Under UNBR Decision 125/2024, search engine promotion can’t rely on generic terms alone, without the practice’s name. Before a campaign, check with your bar association as well.',
        },
        {
          q: 'I already have a domain like “lawyer-city.ro”. What do I do?',
          a: 'UNBR Decision 125/2024 considers it ambiguous. We move the website to a domain with the practice’s name and add a 301 redirect from the old one, so you don’t lose existing links.',
        },
        {
          q: 'Can I publish client names or cases won?',
          a: 'Professional secrecy and the advertising rules make that risky ground. On the websites we build, we don’t publish client names, percentages of cases won or invented reviews.',
        },
        {
          q: 'Can I change the articles myself?',
          a: 'Yes. The Business package includes a CMS where you write and publish articles, plus video training.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More clients,', accent: 'from search.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['refacere-site', 'multilingv', 'judetul-sibiu'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'GDPR for a small website: what you must have',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'Why you don’t show up on the first page of Google',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
