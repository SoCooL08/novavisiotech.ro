/** /en/architect-interior-design-website/: the English version of /creare-site-arhitect-design-interior/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I’m an architect / interior designer and I’d like a portfolio website.';

export const arhitectEn: BlockPage = {
  meta: {
    title: 'Architect and interior design website | Nova Visio Tech',
    description:
      'A portfolio website for an architect or interior designer: projects with large images that load fast, the process in phases and an enquiry with a brief.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for architects', href: pageHref('arhitect', 'en') },
  ],
  service: {
    name: 'Website design for architects and interior designers',
    type: 'Web design',
  },
  hero: {
    eyebrow: 'Website for architects and interior designers',
    title: 'A website for an architect,',
    accent: 'where the projects speak first.',
    lead: 'For an architect or an interior designer, the website is the portfolio. The images have to be large and sharp, yet open fast on a phone too; the projects have to tell a story, not just look pretty; and the client has to understand how you work before calling you.',
    facts: [
      {
        value: planByName('Business', 'en').price,
        label: 'portfolio website with a CMS, the Business package',
      },
      { value: 'AVIF', label: 'images compressed automatically, at build time' },
      { value: '3 installments', label: 'no interest and no bank' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'The projects',
      title: { main: 'A project,', accent: 'told as a story.' },
      text: 'This is how each project page is built.',
      items: [
        {
          tag: 'Brief',
          title: 'What the client asked for',
          text: 'A house for a family with three children on a sloping plot; a 52 m² apartment for someone who works from home.',
        },
        {
          tag: 'Constraints',
          title: 'What was hard',
          text: 'The budget, the orientation, the zoning rules, the existing structure. This is where people see how you think.',
        },
        {
          tag: 'The solution',
          title: 'What you proposed',
          text: 'Plans, renderings, materials. With large images that expand to full screen.',
        },
        {
          tag: 'The result',
          title: 'What it looks like now',
          text: 'The final photographs and, if you like, the client’s own words.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What else it includes',
      title: { main: 'What a new client', accent: 'wants to know.' },
      items: [
        {
          tag: 'Process',
          title: 'How you work, in phases',
          text: 'For architects: the brief, the feasibility study, the DTAC documentation for the building permit, the technical design, site supervision. For designers: consultation, 3D design, the shopping list, execution.',
        },
        {
          tag: 'Images',
          title: 'Fast on mobile',
          text: 'Every image is compressed automatically to AVIF and WebP, at the size of the screen. The portfolio no longer takes 10 seconds on 4G.',
        },
        {
          title: 'An enquiry with a brief',
          text: 'A short form: project type, floor area, location, indicative budget and timeline. The first call starts from something concrete.',
        },
        {
          title: 'The studio and the team',
          text: 'Who signs the projects, what training they have, where the studio is.',
        },
        {
          title: 'Filters by project type',
          text: 'Houses, apartments, retail spaces, offices. Clients go straight to projects like theirs.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Websites', accent: 'coded from scratch.' },
      text: 'Business for a studio that adds new projects itself, Premium for animations, advanced filters or an English version.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What architects and designers', accent: 'ask us.' },
      items: [
        {
          q: 'My portfolio is already on Instagram or Behance. Why a website?',
          a: 'There you’re one profile among thousands, and the photos are small and cropped. On the website, each project has its own page, shows up on Google for “architect + city” and ends with a contact form.',
        },
        {
          q: 'Can I show renderings, not just photographs?',
          a: 'Yes, labelled as renderings. Clients need to know what’s built and what’s a proposal.',
        },
        {
          q: 'How large can the images be?',
          a: 'You upload the file at your own resolution. The build creates the small versions for phones and the large ones for wide screens by itself.',
        },
        {
          q: 'Can I add projects myself?',
          a: 'Yes. The Business package includes a CMS with video training: you add the project’s text, images and filters.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'Your portfolio,', accent: 'seen by the right people.' },
      services: ['web-design', 'social-media', 'meta-ads'],
      niches: ['constructii', 'imobiliare', 'multilingv'],
      guidesTitle: 'Useful guides',
      guides: [
        { label: 'Why your website is slow', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Landing page or business website?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
