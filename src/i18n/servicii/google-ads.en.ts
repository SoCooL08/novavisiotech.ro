/** /en/google-ads-management/: the English version of /google-ads-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { footnoteOf, linkIn, plansOf } from './shared';

const MESSAGE = 'Hi! I’d like to find out whether Google Ads makes sense for my business.';

export const googleAdsEn: BlockPage = {
  meta: {
    title: 'Google Ads management, no wasted budget | Nova Visio Tech',
    description:
      'Google Ads from Sibiu, Romania: keywords chosen by intent, negatives maintained weekly, measured conversions. Fee from €290/month, the ad budget is separate.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Google Ads', href: pageHref('google-ads', 'en') },
  ],
  service: { name: 'Google Ads campaign management', type: 'Google Ads advertising' },
  hero: {
    eyebrow: 'Google Ads · Sibiu',
    title: 'Google Ads, without throwing your budget',
    accent: 'at curious clicks.',
    lead: 'You pay every time someone clicks, not when they buy. That’s why the right question isn’t “how much does a campaign cost” but “how many of the people who click were planning to buy”.',
    facts: [
      { value: '€290', label: 'monthly fee, budget separate' },
      { value: '€800', label: 'minimum recommended monthly budget' },
      { value: '3 months', label: 'minimum, to learn what works' },
    ],
    visual: 'search',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Where the money goes',
      title: { main: 'Where the money', accent: 'actually goes.' },
      text: 'We’ve seen the same pattern with small businesses that tried on their own or with someone cheap.',
      items: [
        {
          tag: 'Mistake 1',
          title: 'Keywords that are too broad',
          text: 'You pay for “car repair” and for the student looking up how to change his own oil. His click costs as much as the one from someone who wants an appointment tomorrow.',
        },
        {
          tag: 'Mistake 2',
          title: 'Zero negative keywords',
          text: '“Free”, “second hand”, “how to”, “labour cost”. If you don’t exclude them explicitly, you pay for all of them, every day.',
        },
        {
          tag: 'Mistake 3',
          title: 'Traffic sent to the home page',
          text: 'The most expensive mistake. People search for something specific, land on the home page, have to search again and leave. You paid for the click for nothing.',
        },
        {
          tag: 'Mistake 4',
          title: 'Conversions not set up',
          text: 'If Google doesn’t know what a sale means for you, it optimizes for clicks. In other words, it brings you more curious people, not more clients.',
        },
        {
          tag: 'Mistake 5',
          title: 'Campaigns left on autopilot',
          text: 'Started in March, untouched until September. Meanwhile Google has moved the budget toward what suits Google, not toward what makes you money.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'The difference',
      title: { main: 'The difference,', accent: 'in short.' },
      bad: {
        title: 'How money gets lost',
        items: [
          'Generic keywords with no buying intent',
          'Traffic sent to the home page',
          'No negative keyword list',
          'No conversion tracking',
          'A monthly report with impressions and clicks',
        ],
      },
      good: {
        title: 'How it turns into clients',
        items: [
          'Keywords chosen by intent, not volume',
          'Every campaign leads to its own page',
          'Negatives added weekly, from real searches',
          'Conversions set up before day one',
          'A report on what you paid and how many clients you got',
        ],
      },
    },
    {
      type: 'breakdown',
      eyebrow: 'The budget',
      title: { main: 'How the budget', accent: 'splits.' },
      text: 'There are two different amounts and it’s important not to mix them up: what you pay Google and what you pay us.',
      caption: 'Example · ad budget of €1,000 per month',
      rows: [
        {
          label: 'Ad budget',
          hint: 'you pay it directly to Google, not to us',
          value: '€1,000',
        },
        {
          label: 'Or 15% of the budget',
          hint: 'here €150, less than the minimum',
          value: '€150',
        },
        {
          label: 'Campaign management',
          hint: 'our fee: the higher amount applies',
          value: '€290',
          accent: true,
        },
      ],
      note: 'We recommend an ad budget of at least €800/month. Below that, not enough data comes in to optimize anything: you pay to guess. If you don’t have that budget right now, we’ll honestly tell you to wait rather than start smaller.',
    },
    {
      type: 'callout',
      eyebrow: 'Honesty',
      title: { main: 'When we tell you', accent: 'not to run Google Ads.' },
      paragraphs: [
        'If your website wasn’t converting before, ads won’t fix it: they just bring more people who leave. Ads multiply what you already have. If what you have is a slow website, with no visible phone number and no page for the service people search for, you multiply the loss.',
        'In that case we suggest starting with the website and turning on ads afterwards. We lose a month of fees, but you don’t lose €1,000 to learn the same thing.',
      ],
      link: { label: 'See how we build websites', href: pageHref('web-design', 'en') },
    },
    {
      type: 'steps',
      eyebrow: 'How we work',
      title: { main: 'Four steps,', accent: 'with an eye on the data.' },
      steps: [
        {
          title: 'Audit and goals',
          text: 'Budget, audience, what a conversion means for you: a call, an enquiry, an order.',
        },
        {
          title: 'A clean setup',
          text: 'Campaigns, conversions and landing pages checked before the first euro is spent.',
        },
        {
          title: 'Controlled launch',
          text: 'We start with a managed budget and check the data daily in the first weeks.',
        },
        {
          title: 'Optimization',
          text: 'We scale what brings clients and cut what burns money. Weekly, not once a quarter.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'What management', accent: 'costs.' },
      text: 'The price is our fee: strategy, setup, optimization. You pay the ad budget directly to Google and it stays yours. Minimum 3 months.',
      plans: plansOf('reclame', ['Google Ads', 'Google + Meta', 'Meta Ads'], 'en'),
      footnote: footnoteOf('reclame', 'en'),
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'What people ask us', accent: 'before the first campaign.' },
      items: [
        {
          q: 'How soon will I see results?',
          a: 'The first clicks come within a few hours. The first useful conclusions come after 3–4 weeks: that’s how long a campaign needs to collect data. That’s why we ask for at least 3 months; with less, we can’t tell whether it worked or we got lucky.',
        },
        {
          q: 'Is the Google Ads account mine?',
          a: 'Yes. It’s set up in your company’s name, with your card, and we get admin access. If we part ways, the account and its history stay with you, and the history is the valuable part.',
        },
        {
          q: 'Why won’t you guarantee a number of clients?',
          a: 'Because we can’t, and anyone who guarantees it isn’t telling the truth. We guarantee what we control: a correct setup, maintained negatives, measured conversions and a clear report.',
        },
        {
          q: 'Is it worth it for a small business in Sibiu?',
          a: 'Yes, if people actively search for what you sell and you have a budget of at least €800/month. No, if you sell something nobody searches for on Google: there, Meta works better.',
        },
        {
          q: 'What happens to the campaigns if we stop?',
          a: 'You stop them whenever you want. We don’t delete anything and we don’t hold your account hostage.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'Ads work better', accent: 'together.' },
      services: ['meta-ads', 'magazin', 'web-design'],
      niches: ['landing-page', 'optimizare-seo', 'meseriasi'],
      guidesTitle: 'Guides on Google Ads',
      guides: [
        {
          label: 'What Google Ads costs in Sibiu',
          href: '/cat-costa-google-ads-sibiu-buget-real/',
        },
        {
          label: 'Website or Google Ads: where to start',
          href: '/site-sau-google-ads-cu-ce-incepi/',
        },
        { label: 'Facebook Ads or Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
      ],
    },
  ],
  cta: {
    eyebrow: '20 minutes, free',
    title: 'Does it make sense for you?',
    text: 'Tell us what you sell and what budget you have in mind. We’ll tell you whether Google Ads is the right choice right now, what we’d do in the first month and what to realistically expect. If the answer is “not yet”, you still get it for free.',
    label: 'Let’s talk',
    message: MESSAGE,
    secondary: linkIn('prices', 'en'),
  },
};
