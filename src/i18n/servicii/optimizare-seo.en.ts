/** /en/seo-services/: the English version of /optimizare-seo-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { auditCta, localPlanIn } from '../domenii/shared';
import { linkIn, pageLink, planByName, plansOf } from './shared';

const MESSAGE = 'Hi! I’d like an SEO review of my website: ';

const local = localPlanIn('en');
const care = planByName('Business+', 'en');

export const optimizareSeoEn: BlockPage = {
  meta: {
    title: 'SEO optimization in Sibiu, free review | Nova Visio Tech',
    description: `SEO in Sibiu: speed, structure, copy and your Google profile, measured in Search Console. No guaranteed #1. Local Visibility from ${local.price}.`,
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'SEO optimization', href: pageHref('optimizare-seo', 'en') },
  ],
  service: { name: 'SEO optimization', type: 'SEO' },
  hero: {
    eyebrow: 'SEO optimization · Sibiu',
    title: 'SEO in Sibiu,',
    accent: 'built into the website, not stuck on later.',
    lead: 'Most SEO problems we see aren’t about keywords but about the foundation: a website that’s slow on mobile, pages without their own title, one page for ten services. We fix them in the code, then work on what your customers in Sibiu and across the country search for.',
    facts: [
      { value: '100', label: 'the Lighthouse SEO score of our own website' },
      { value: local.price, label: 'your Google profile put in order' },
      { value: `${care.price}`, label: `a month, ongoing SEO in ${care.name}` },
    ],
    visual: 'search',
    primary: { label: 'Get the free review', message: MESSAGE },
    secondary: { label: 'Test your website’s speed', href: pageHref('viteza', 'en') },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'What we actually do',
      title: { main: 'SEO in layers,', accent: 'from the bottom up.' },
      text: 'The order matters: good copy on a page that takes 8 seconds to load doesn’t rank.',
      items: [
        {
          tag: 'Foundation',
          title: 'Google can read the whole website',
          text: 'Speed on mobile (Core Web Vitals), indexable pages, a sitemap, clean addresses, a single H1 heading per page, structured data (schema.org) for the business, services and questions.',
        },
        {
          tag: 'Structure',
          title: 'One page for every thing you sell',
          text: 'One service, one page, with its own title and description. That way Google can show you for “parquet fitting Sibiu”, not just for your business name.',
        },
        {
          tag: 'Copy',
          title: 'Answers to what people search for',
          text: 'Prices, lead times, the area you cover, the questions customers ask you on the phone. Written for people, without crammed keywords.',
        },
        {
          tag: 'Local',
          title: 'Your Google profile, complete',
          text: 'For “near me” searches, the map shows above the websites. We sort out the categories, services, photos and review replies with Local Visibility.',
        },
        {
          tag: 'Measurement',
          title: 'Search Console, month by month',
          text: 'Impressions, clicks and average position for every search. We see what rises, what stalls and where a new page is worth it.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'What we don’t do',
      title: { main: 'The promises that cost you', accent: 'and what we do instead.' },
      bad: {
        title: 'What is often sold',
        items: [
          'Guaranteed #1 in 30 days',
          'Packages of hundreds of bought links',
          '40-page reports without a single enquiry in them',
          'Keywords repeated until the text is unreadable',
          'A subscription without knowing what was done',
        ],
      },
      good: {
        title: 'What we do',
        items: [
          'No ranking guarantees: “no one can guarantee a #1 ranking on Google” (Google Search Central)',
          'We don’t buy links: Google’s policies treat them as spam',
          'We report impressions, clicks and enquiries, not just positions',
          'Copy written for people, answering what they search for',
          'A plain list of the work done each month',
        ],
      },
    },
    {
      type: 'callout',
      eyebrow: 'We started with ourselves',
      title: { main: 'Our own website,', accent: 'moved without losing Google.' },
      paragraphs: [
        'On 19 October 2026 we moved novavisiotech.ro from WordPress to a coded website. All 37 old addresses stayed the same, the sitemap went to Search Console the same evening, and the PageSpeed score on mobile went from 83 to 99.',
        'Every service page and every industry now has its own address, title and structured data. It’s the same recipe we apply to our clients’ websites.',
      ],
      link: pageLink('refacere-site', 'en', 'See how we move a website'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Three ways', accent: 'to pay for SEO.' },
      text: 'Once, for your Google profile; monthly, as part of maintenance; or included in a new website, where technical SEO is written from day one.',
      plans: [local, care, ...plansOf('site-uri', ['Business'], 'en')],
      footnote:
        'With new websites, SEO grows with the package: basic on Landing and Start, advanced on-page on Business, full technical SEO on Premium. For stores, Shop Pro has product SEO and a product feed.',
      link: linkIn('prices', 'en'),
    },
    {
      type: 'steps',
      eyebrow: 'How we start',
      title: { main: 'From the review', accent: 'to the first fixes.' },
      steps: [
        {
          title: 'The free review',
          text: 'Speed on mobile, which pages Google sees, titles and descriptions, your Google profile. You get the short conclusion, free.',
        },
        {
          title: 'The list, by impact',
          text: 'What to fix first so it matters most. Sometimes it’s a 10-minute setting, sometimes it’s a rebuilt website.',
        },
        {
          title: 'Foundation, then copy',
          text: 'Speed, indexing and structure first, then the new pages and the copy for the searches that bring customers.',
        },
        {
          title: 'We measure',
          text: 'In Search Console, on real searches. Whatever brings no impressions after a few months gets rewritten or dropped.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What people ask us', accent: 'about SEO.' },
      items: [
        {
          q: 'Do you guarantee the first page of Google?',
          a: 'No. Google itself says no one can guarantee the #1 spot. What we can guarantee is our work: a fast website Google can read, with one page per service and progress measured month by month.',
        },
        {
          q: 'How long until I see something?',
          a: 'Technical fixes show in Search Console within a few weeks, once Google re-reads the pages. Positions on competitive searches move in months, not days. If you need customers this month, Google Ads brings traffic from day one.',
        },
        {
          q: 'Do you also do SEO on an existing WordPress website?',
          a: 'Yes, through Business+ maintenance or after the review. If the problem is the foundation itself (a heavy theme, dozens of plugins, a poor mobile score), we’ll tell you honestly whether it’s worth fixing or rebuilding.',
        },
        {
          q: 'What is local SEO?',
          a: 'The part that puts you on the map for “electrician Sibiu” or “near me”. There, your Google profile and reviews matter more than the website. That’s why Local Visibility is the cheapest first step.',
        },
        {
          q: 'Does it help with ChatGPT too?',
          a: 'AI assistants look at the same things: clear information that’s the same everywhere, reviews, pages that say exactly what you do and where. In Local Visibility we run the ChatGPT test before and after.',
        },
        {
          q: 'Do I have to write blog articles?',
          a: 'It’s not mandatory. Articles help with “how much does it cost” or “how do I choose” searches, where people are still researching. For “service + city” searches, the service pages matter more.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More customers', accent: 'from search.' },
      services: ['vizibil-local', 'google-ads', 'mentenanta'],
      niches: ['refacere-site', 'landing-page', 'judetul-sibiu'],
      guidesTitle: 'Useful guides',
      guides: [
        { label: 'Local SEO: how to show up on Google Maps', href: '/seo-local-google-maps/' },
        {
          label: 'Why you don’t show up on the first page of Google',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
        {
          label: 'Google Business Profile: 3 settings',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'Why your website is slow', href: '/de-ce-site-ul-tau-este-lent/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE, 'en'),
};
