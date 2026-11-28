/** /en/facebook-instagram-ads/: the English version of /facebook-ads-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { footnoteOf, linkIn, plansOf } from './shared';

const MESSAGE = 'Hi! I’d like to find out whether Facebook and Instagram ads make sense for me.';

export const metaAdsEn: BlockPage = {
  meta: {
    title: 'Facebook and Instagram Ads management | Nova Visio Tech',
    description:
      'Facebook and Instagram Ads from Sibiu, Romania: creatives that stop the scroll, a correctly set-up pixel and retargeting. Fee from €250/month, ad budget separate.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Facebook and Instagram Ads', href: pageHref('meta-ads', 'en') },
  ],
  service: {
    name: 'Facebook and Instagram Ads campaign management',
    type: 'Meta Ads advertising',
  },
  hero: {
    eyebrow: 'Facebook and Instagram Ads · Sibiu',
    title: 'Nobody searches for you on Facebook.',
    accent: 'Here, demand is built.',
    lead: 'On Google you catch people who are already searching. On Facebook and Instagram they scroll relaxed, looking for nothing. You have one second to stop them and a few more to make them want something they didn’t know they were missing.',
    facts: [
      { value: '€250', label: 'monthly fee, budget separate' },
      { value: '3 stages', label: 'cold, warm, retargeting' },
      { value: '3 months', label: 'learning, optimization, results' },
    ],
    visual: 'reels',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'The funnel',
      title: { main: 'How demand is built,', accent: 'in three stages.' },
      text: 'Nobody buys from the first ad. Anyone who promises otherwise spends your budget on one badly set-up campaign.',
      items: [
        {
          tag: 'Stage 1 · Cold',
          title: 'People who have never seen you',
          text: 'You don’t sell here. You show something worth stopping the scroll for: a result, a problem they recognize, something they didn’t know. The goal is to stick in their mind and get them into your audience.',
        },
        {
          tag: 'Stage 2 · Warm',
          title: 'People who interacted or visited the website',
          text: 'Now it makes sense to talk about what you offer. We show them the proof: work, reviews, how it works. The cost per result drops, because you’re no longer talking to strangers.',
        },
        {
          tag: 'Stage 3 · Retargeting',
          title: 'People who got close and stopped',
          text: 'They visited the page, added to cart, opened the form and didn’t send it. It’s the cheapest sale in the whole system and, for most small businesses, it’s completely untouched.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What matters',
      title: { main: 'What actually matters', accent: 'on Meta.' },
      items: [
        {
          title: 'The creative, not the targeting',
          text: 'The algorithm is already good at finding people. What it can’t do for you is a visual and a message that stop the thumb. This is where you win or lose.',
        },
        {
          title: 'The first two seconds',
          text: 'If it isn’t clear within two seconds what it’s about, the rest of the ad no longer matters.',
        },
        {
          title: 'Correct pixel and events',
          text: 'Without them, Meta optimizes for clicks, not clients. That’s the difference between traffic and revenue.',
        },
        {
          title: 'Several variants, tested',
          text: 'Not one “perfect” ad. Three or four different messages, and we let the data choose. Usually a different one wins than the one we liked.',
        },
        {
          title: 'The page they land on',
          text: 'Same rule as on Google: if you send them to the home page and they have to search again, you paid for nothing.',
        },
        {
          title: 'Fast replies to messages',
          text: 'On Meta people write, they don’t call. If you reply two days later, you paid for them to ask, and they bought from someone else.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Google or Meta?',
      title: { main: 'Google or Meta?', accent: 'It depends on what you sell.' },
      paragraphs: [
        'If people actively search for what you sell (car repairs, plumbing, a specific part), start with Google. If you sell something people don’t know they need or buy on impulse (products, beauty services, courses, hospitality), Meta clearly beats Google.',
        'In the 20-minute conversation we’ll honestly tell you which case you’re in. If you’re clearly a Google case, we won’t sell you Meta just because it’s on the menu.',
      ],
      link: { label: 'See Google Ads', href: pageHref('google-ads', 'en') },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'What management', accent: 'costs.' },
      text: 'The price is our fee: strategy, creatives, optimization. You pay the ad budget directly to Meta and it stays yours. Minimum 3 months.',
      plans: plansOf('reclame', ['Meta Ads', 'Google + Meta', 'Google Ads'], 'en'),
      footnote: footnoteOf('reclame', 'en'),
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'What people ask us', accent: 'about Meta.' },
      items: [
        {
          q: 'I pressed “Boost post” and nothing came of it. Why would this be different?',
          a: 'That button is the most expensive option in Meta. It doesn’t let you choose the objective, doesn’t build audiences and doesn’t do retargeting. You’re basically paying for visibility, not for clients.',
        },
        {
          q: 'Who makes the photos and videos?',
          a: 'We come up with the idea and the copy. Filming at your premises is included in the bigger packages. If you already have material, we use yours: it often works better than something perfectly produced.',
        },
        {
          q: 'How soon will I see results?',
          a: 'The first data comes in within a few days, real conclusions after 3–4 weeks. That’s why we ask for at least 3 months: the first month is learning, the second optimization, the third shows the truth.',
        },
        {
          q: 'Does the ad account stay mine?',
          a: 'Yes. It runs on your page and your company, and we get admin access. If we stop, the account, the audiences and the pixel stay with you.',
        },
        {
          q: 'Is it worth it if I have few followers?',
          a: 'Yes. Ads don’t depend on how many followers you have: they reach whoever you pay them to reach. Followers matter for credibility when people visit your page, not for delivery.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'Demand you’ve built', accent: 'needs somewhere to land.' },
      services: ['google-ads', 'social-media', 'magazin'],
      niches: ['landing-page', 'fitness', 'imobiliare'],
      guidesTitle: 'Guides on Facebook ads',
      guides: [
        { label: 'Facebook Ads or Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
        {
          label: 'Facebook and Instagram ads for local businesses',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        {
          label: 'Google reviews: how to ask for them',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: '20 minutes, free',
    title: 'Is Meta right for you?',
    text: 'Tell us what you sell and to whom. We’ll tell you whether it makes sense on Facebook and Instagram, which message we’d start with and what to realistically expect in the first three months. If the answer is “better go with Google”, you still get it for free.',
    label: 'Let’s talk',
    message: MESSAGE,
    secondary: linkIn('prices', 'en'),
  },
};
