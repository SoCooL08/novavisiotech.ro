/** /en/manufacturing-company-website/: the English version of /creare-site-firma-productie/. */
import { pageHref } from '../config';
import { linkIn } from '../servicii/shared';
import type { BlockPage } from '../types';
import { auditCta, monthlyPlans } from './shared';

const MESSAGE = 'Hi! I run a manufacturing company and I’d like a free analysis of my website.';

export const productieEn: BlockPage = {
  meta: {
    title: 'Website for a manufacturing company in Sibiu | Nova Visio Tech',
    description:
      'A website for manufacturing companies: a page for every operation, executed projects with real photos, a capacity sheet. Pass your B2B client’s vetting.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Manufacturing company website', href: pageHref('productie', 'en') },
  ],
  service: { name: 'Website design for manufacturing companies', type: 'B2B web design' },
  hero: {
    eyebrow: 'Industrial manufacturing · Sibiu and Brașov',
    title: 'A manufacturing company website',
    accent: 'that passes the B2B client’s filter.',
    lead: 'In industry you don’t lose contracts on price, you lose them before you get to price. The buyer gets three suppliers, looks them up one by one and drops the one who can’t be vetted quickly. If all they find about you is a CUI on a company-listing site, you’re out of the conversation without knowing it.',
    facts: [
      { value: '1 page', label: 'for every operation' },
      { value: '10 days', label: 'working days, for the basic version' },
      { value: '30 days', label: 'guarantee: we refund the setup' },
    ],
    visual: 'build',
    primary: { label: 'Get the free analysis', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'table',
      eyebrow: 'The vetting',
      title: { main: 'What a buyer checks', accent: 'before asking for a quote.' },
      columns: ['How much it matters'],
      highlight: 0,
      rows: [
        { label: 'Has a website of their own', values: ['Yes / No'] },
        { label: 'It’s clear what you make', values: ['Critical'] },
        { label: 'Executed projects, with photos', values: ['Critical'] },
        { label: 'Equipment and capacity', values: ['Important'] },
        { label: 'Certifications, if you have them', values: ['Important'] },
        { label: 'Who to call for a quote', values: ['Critical'] },
      ],
    },
    {
      type: 'story',
      eyebrow: 'How they decide',
      title: { main: 'How an industrial', accent: 'client decides.' },
      text: 'Not like a consumer. They don’t buy on impulse and you won’t impress them with animations. They go through a process:',
      items: [
        {
          tag: 'Step 1',
          title: 'They get a need and look for suppliers',
          text: 'On Google, with technical terms: “welded metal fabrications”, “laser cutting sheet metal”, “metal halls Sibiu”. If your website doesn’t contain those words, you don’t exist at this step.',
        },
        {
          tag: 'Step 2',
          title: 'They open a few websites and cut fast',
          text: 'They look for proof that you can make what they need. An old or empty website means risk, and they don’t take risks with the company’s money.',
        },
        {
          tag: 'Step 3',
          title: 'They look for work like theirs',
          text: 'They don’t want “vast experience”. They want to see you’ve made exactly that part, that structure before. Photos from your shop floor beat any text.',
        },
        {
          tag: 'Step 4',
          title: 'They ask for a quote from whoever is left',
          text: 'Usually from two suppliers. This is where price negotiation starts, but only if you got past the first three steps.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'What you get',
      title: { main: 'What they usually find', accent: 'and what they find with you.' },
      bad: {
        title: 'On most websites',
        items: [
          '“Metalworking”, with no details',
          'Stock photos',
          'Nothing about machines or dimensions',
          'Certifications nowhere to be seen',
          'An anonymous form',
        ],
      },
      good: {
        title: 'On your website',
        items: [
          'A page for every operation: laser cutting, bending, MIG/TIG welding, sandblasting, painting',
          'Executed projects, by project type, with photos from the shop floor',
          'A capacity sheet: equipment, maximum dimensions, materials',
          'Certifications (EN 1090, ISO 9001), if you have them',
          'The contact person, with name and phone, plus a quote request with the drawing attached',
        ],
      },
    },
    {
      type: 'proof',
      eyebrow: 'We’ve worked with a manufacturer',
      title: { main: 'We know what', accent: 'a technical client looks for.' },
      text: 'We delivered the website for Fideliana, which makes equipment for heavy machinery, with products by machine type and ordering from the cart. We know the difference between “metal fabrications” and what a client who needs one specific part is looking for.',
      clients: ['fideliana'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    monthlyPlans(
      'The Growth package has 5–8 pages, enough for a page for every operation, plus Google and Meta ads.',
      'en',
    ),
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What manufacturers', accent: 'ask us.' },
      items: [
        {
          q: 'My clients come from referrals. Do I need a website?',
          a: 'A referral gets you into the conversation, the website keeps you in it. Even when someone recommends you, the buyer looks you up before calling, and what they find then decides whether they call.',
        },
        {
          q: 'I don’t have good photos from the shop floor.',
          a: 'We take them. On-site photography is included in the bigger packages, and in industry it’s the part that matters most.',
        },
        {
          q: 'How long does it take?',
          a: '10 working days for the basic version, 15–20 for a full website, with a portfolio and pages for operations. The deadline is fixed.',
        },
        {
          q: 'Who writes the technical texts?',
          a: 'We write them, after a conversation with you or your person in production. You correct whatever isn’t accurate.',
        },
        {
          q: 'Do you also run ads for industry?',
          a: 'Yes, but honestly: in industrial B2B, a good Google ranking on technical terms usually beats ads. We start with the website done right and see after.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'After the website,', accent: 'the next step.' },
      services: ['google-ads', 'mentenanta', 'web-design'],
      niches: ['transport', 'constructii', 'service-auto', 'brasov', 'romania'],
      guidesTitle: 'Guides for a manufacturing company website',
      guides: [
        {
          label: 'What a B2B client looks for on your company’s website',
          href: '/site-firma-productie-client-b2b/',
        },
        { label: 'Why your website loads slowly', href: '/de-ce-site-ul-tau-este-lent/' },
        { label: 'What a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE, 'en'),
};
