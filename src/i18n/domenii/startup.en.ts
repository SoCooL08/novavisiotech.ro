/** /en/startup-website/: the English version of /creare-site-startup/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I’m working on a startup and I need a website / landing page for ';

export const startupEn: BlockPage = {
  meta: {
    title: 'Website for a startup or an app | Nova Visio Tech',
    description:
      'A website for a startup or a SaaS app: a validation landing page with a waiting list, an English version, pricing, documentation and technical SEO.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website for startups', href: pageHref('startup', 'en') },
  ],
  service: { name: 'Website design for startups and apps', type: 'Web design' },
  hero: {
    eyebrow: 'Website for startups, apps and SaaS',
    title: 'A startup website',
    accent: 'that grows with the product.',
    lead: 'At first you need a page that says clearly what you solve and collects email addresses. Six months later you need pricing, documentation, a blog and an English version. We build from the start on a foundation that can take all of them, without rebuilding the website at every funding round.',
    facts: [
      {
        value: planByName('Landing', 'en').price.replace(/^from\s+/, ''),
        label: 'validation landing page',
      },
      { value: '99', label: 'PageSpeed on mobile, on our own website, with the same stack' },
      { value: '5 days', label: 'working days for a landing page' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the landing page', href: pageHref('landing-page', 'en') },
  },
  blocks: [
    {
      type: 'steps',
      eyebrow: 'In stages',
      title: { main: 'The website,', accent: 'at the startup’s pace.' },
      steps: [
        {
          tag: 'Validation',
          title: 'A landing page with a waiting list',
          text: 'The problem, the solution, who it’s for, an email form. You see whether people really want the product before building all of it.',
        },
        {
          tag: 'Launch',
          title: 'A website with pricing and features',
          text: 'The pricing page, one page per important feature, FAQs, the link to the app.',
        },
        {
          tag: 'Growth',
          title: 'Blog, documentation, languages',
          text: 'Articles for your customers’ searches, documentation for users, the English version (or the other way round, Romanian for the local market).',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What matters',
      title: { main: 'What makes the difference', accent: 'for a new product.' },
      items: [
        {
          tag: 'Speed',
          title: 'Fast from day one',
          text: 'Astro, with no unnecessary JavaScript, hosted on Cloudflare. It’s the stack that gives our own website a 99 on mobile in PageSpeed.',
        },
        {
          tag: 'SEO',
          title: 'Technical SEO built in',
          text: 'Clean addresses, a sitemap, structured data, titles on every page. You don’t fix it after you already have traffic to lose.',
        },
        {
          tag: 'Tracking',
          title: 'The events that matter',
          text: 'Sign-ups, clicks on “Try for free”, visits to pricing. Analytics and pixels installed on the Business package.',
        },
        {
          title: 'The link to the app',
          text: 'The buttons lead to your app (app.yourdomain.com), with the campaign parameters kept.',
        },
        {
          title: 'English from the start',
          text: 'If the market is international, English is the main version, with correct hreflang for Romanian.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Start small,', accent: 'grow without rebuilding.' },
      text: 'Landing for validation, Business for the launch, Premium for several languages and custom features.',
      plans: plansOf('site-uri', ['Landing', 'Business', 'Premium'], 'en'),
      split: true,
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What founders', accent: 'ask us.' },
      items: [
        {
          q: 'Can’t I make a landing page myself with a builder?',
          a: 'You can, and for a one-week test it’s a good idea. The difference shows when you want speed on mobile, SEO and a website that grows without moving off the platform.',
        },
        {
          q: 'Do you build the app too?',
          a: 'The app itself isn’t part of our packages: it stays with your team, and the website points to it. Smaller features on the website (a calculator, an advanced form) come with Premium, as custom features.',
        },
        {
          q: 'Can I change the copy often, after every test?',
          a: 'Yes. Business includes the CMS, and you change headlines, copy and prices yourself.',
        },
        {
          q: 'Do you run launch ads too?',
          a: 'Yes, Google Ads and Meta Ads, with conversion tracking. The ad budget is paid separately, directly to Google or Meta.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'From validation', accent: 'to the first customers.' },
      services: ['web-design', 'google-ads', 'meta-ads'],
      niches: ['landing-page', 'multilingv', 'optimizare-seo'],
      guidesTitle: 'Useful guides',
      guides: [
        { label: 'SEO guide for startups: the first 90 days', href: '/ghid-seo-startup/' },
        {
          label: 'Landing page or business website?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        {
          label: 'Website or Google Ads: where to start',
          href: '/site-sau-google-ads-cu-ce-incepi/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
