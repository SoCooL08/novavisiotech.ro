/** /en/landing-page-design/: the English version of /creare-landing-page/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { linkIn, planByName, plansOf } from './shared';

const MESSAGE = 'Hi! I need a landing page for ';
const landing = planByName('Landing', 'en');

export const landingPageEn: BlockPage = {
  meta: {
    title: `Landing page design, ${landing.price} | Nova Visio Tech`,
    description: `A landing page for an ad campaign, a new product or an event: one page, one goal, a form and WhatsApp. ${landing.price}, ready in 5 days.`,
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Landing page', href: pageHref('landing-page', 'en') },
  ],
  service: { name: 'Landing page design', type: 'Web design' },
  hero: {
    eyebrow: 'Landing page · Sibiu',
    title: 'A landing page',
    accent: 'that leads to one single step.',
    lead: 'A landing page is a single page with a single goal: a quote request, a booking or a sign-up. You use it for an ad campaign, a new product or an event. It’s coded from scratch, like the rest of our websites, and ready 5 working days after we receive the copy and photos.',
    facts: [
      {
        value: landing.price.replace(/^from\s+/, ''),
        label: 'the Landing package, starting price',
      },
      { value: '5 days', label: 'working days, after we receive the copy' },
      { value: '1 goal', label: 'a single button, repeated across the page' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the price', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'When you need one',
      title: { main: 'When you need', accent: 'a landing page.' },
      items: [
        {
          tag: 'Ads',
          title: 'A Google Ads or Meta campaign',
          text: 'The ad promises something specific, and the page picks up exactly from there. You don’t send people to your homepage, where they have to hunt for the offer themselves.',
        },
        {
          title: 'A new product or service',
          text: 'You present it separately from the rest of the business, with its own price, proof and questions.',
        },
        {
          title: 'An event or a sign-up',
          text: 'A course, a workshop, an opening, a seasonal offer: the date, the place, what you get and the form.',
        },
        {
          title: 'An idea to test',
          text: 'You want to see whether people actually ask for the service before investing in a full website.',
        },
        {
          title: 'Your first online presence',
          text: 'You don’t have a website yet and you need something proper, fast, with your phone and WhatsApp one tap away.',
        },
        {
          tag: 'Recruitment',
          title: 'Hiring',
          text: 'The role, the schedule, the salary (if you share it) and a short form. It works well with Meta ads.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'What makes it work',
      title: { main: 'Five things', accent: 'that bring the enquiry.' },
      items: [
        {
          tag: 'The promise',
          title: 'The headline repeats what the ad promised',
          text: 'Someone clicked on “Car service 249 lei”. The first thing they see on the page must be exactly that, not “Welcome”.',
        },
        {
          tag: 'The proof',
          title: 'Real photos, numbers and reviews',
          text: 'Photos of your place and your people, Google reviews, numbers you can stand behind. No stock images that show from a mile away.',
        },
        {
          tag: 'The step',
          title: 'A single button',
          text: 'The same call to action, repeated after every section: call, message on WhatsApp or fill in the form. No menu sending people elsewhere.',
        },
        {
          tag: 'Speed',
          title: 'It loads instantly, on mobile',
          text: 'Most visitors come from ads on their phones. The page is coded from scratch, with no theme and no plugins, so you don’t pay for clicks from people who leave before they see anything.',
        },
        {
          tag: 'Tracking',
          title: 'You know how many enquiries it brought',
          text: 'The form and taps on the phone number or WhatsApp can be tracked as conversions in Google Ads or Meta, so the ads learn who to show to.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Landing or website',
      title: { main: 'A landing page', accent: 'or a business website?' },
      text: 'The difference isn’t just the number of pages, but what the visitor has to do.',
      columns: ['Landing', 'Start'],
      highlight: 0,
      rows: [
        { label: 'Pages', values: ['1', '1–3'] },
        { label: 'The goal', values: ['a single action', 'presenting the business'] },
        { label: 'Form + WhatsApp', values: ['Yes', 'Yes'] },
        { label: 'SEO', values: ['basic', 'basic on-page'] },
        { label: 'Maintenance included', values: ['the first month', 'the first 2 months'] },
        { label: 'Payment in 3 installments', values: ['on request', 'Yes'] },
      ],
      note: 'If people search for you by name and want to find out who you are, you need a website. If you bring them yourself, with an ad, for a single thing, a landing page converts better.',
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'A landing page,', accent: 'at a public price.' },
      text: 'You send the copy and photos, and we tell you which sections the page has and what each one needs to say.',
      plans: plansOf('site-uri', ['Landing', 'Start'], 'en'),
      split: true,
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What people ask us', accent: 'about landing pages.' },
      items: [
        {
          q: 'Can I put the landing page on the domain I already have?',
          a: 'Yes, as a separate page or on a subdomain (for example offer.yourcompany.ro). If you need one, you buy a new domain in your own name, usually under €15 a year.',
        },
        {
          q: 'Who writes the copy?',
          a: 'You do, because you know your customers. We give you the structure: which sections the page has, in what order and what each one needs to answer. Then we lay it into the design.',
        },
        {
          q: 'Does it work with Google and Meta ads?',
          a: 'Yes, that’s what it’s made for. We connect the form and phone taps to the conversions in Google Ads or Meta. We can also run the campaigns for you, separately.',
        },
        {
          q: 'What happens after the first month of maintenance?',
          a: `You can continue with maintenance, from ${planByName('Esențial', 'en').price} a month, or just message us when you need a change.`,
        },
        {
          q: 'Can I turn the landing page into a website later?',
          a: 'Yes. The design and the code stay, and we add the pages you need next to the current one.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'The page is ready.', accent: 'Now bring people to it.' },
      services: ['google-ads', 'meta-ads', 'web-design'],
      niches: ['abonament', 'optimizare-seo'],
      guidesTitle: 'Guides before you start',
      guides: [
        {
          label: 'Landing page or business website?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        {
          label: 'Website or Google Ads: where to start',
          href: '/site-sau-google-ads-cu-ce-incepi/',
        },
        { label: '7 Google Ads mistakes', href: '/greseli-google-ads-buget/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
