/** /en/social-media-management/: the English version of /social-media-sibiu/. */
import { pageHref, ROUTES } from '../config';
import type { BlockPage } from '../types';
import { footnoteOf, linkIn, plansOf } from './shared';

const MESSAGE = 'Hi! I’d like to talk about social media for my business.';

export const socialMediaEn: BlockPage = {
  meta: {
    title: 'Social media management: reels and posts | Nova Visio Tech',
    description:
      'Social media management from Sibiu, Romania: content plan, scripts, filming, editing and publishing on Instagram and Facebook. From €320/month, you just approve.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Social media', href: pageHref('social-media', 'en') },
  ],
  service: { name: 'Social media management', type: 'Social media marketing' },
  hero: {
    eyebrow: 'Social media · Sibiu',
    title: 'Content that stops the scroll',
    accent: 'and brings in messages.',
    lead: 'Content plan, scripts, filming, editing and publishing on Instagram and Facebook, month after month. You approve, we do the rest.',
    facts: [
      { value: '€320', label: 'per month, the Social Light package' },
      { value: '4', label: 'reels per month, edited' },
      { value: '8', label: 'posts per month, on your brand' },
    ],
    visual: 'reels',
    primary: { label: 'I want reels', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'steps',
      eyebrow: 'How we work',
      title: { main: 'From idea', accent: 'to post.' },
      text: 'The same process every month, so you no longer depend on a moment of inspiration.',
      steps: [
        {
          tag: 'Start of the month',
          title: 'The content plan',
          text: 'We send you the month’s plan for approval: the topics, the reels and the posts.',
        },
        {
          tag: 'Scripts',
          title: 'What gets said and what gets filmed',
          text: 'We write every reel so the first seconds stop the thumb mid-scroll.',
        },
        {
          tag: 'Filming',
          title: 'You, or us at your place',
          text: 'With Social Light you film on your phone, following the scripts. On the other packages we come to you, once a month.',
        },
        {
          tag: 'Publishing',
          title: 'Editing and scheduling',
          text: 'Subtitles, cover, caption and scheduled publishing on Instagram and Facebook.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What you get',
      title: { main: 'What you get', accent: 'every month.' },
      items: [
        {
          title: '4 reels, ready to post',
          text: 'Idea, script, editing with subtitles, cover and caption. With the Social package we film them too.',
        },
        {
          title: 'A monthly plan you approve',
          text: 'Nothing gets published without you knowing. You see the whole plan before the month starts.',
        },
        {
          title: '8 posts in your brand colors',
          text: 'Carousels and graphics built on your identity, not generic templates.',
        },
        {
          title: 'Scheduled publishing',
          text: 'On Instagram and Facebook, scheduled in advance, so you no longer have to think about it.',
        },
        {
          tag: 'Social + Community',
          title: 'Replies to comments and messages',
          text: 'We reply Monday to Friday, and quote requests come straight to you.',
        },
        {
          title: 'A short monthly report',
          text: 'Views, new followers and messages received: what worked and what we change.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'The proof',
      title: { main: 'We do this', accent: 'for ourselves too.' },
      paragraphs: [
        'We make the reels on the Nova Visio Tech Instagram with the same process we use for clients: idea, script, filming, editing, publishing.',
        'You’ll find them on our home page, so you can see the style before we talk. They’re in Romanian.',
      ],
      link: { label: 'See our reels', href: `${ROUTES.home.en}#reels` },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'What social media', accent: 'costs.' },
      text: 'Content plan, scripts, filming, editing and publishing on Instagram and Facebook. You approve, we do the rest.',
      plans: plansOf('social-media', undefined, 'en'),
      footnote: footnoteOf('social-media', 'en'),
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'What people ask us', accent: 'about social media.' },
      items: [
        {
          q: 'Who does the filming?',
          a: 'With Social Light you film on your phone, following our scripts. With Social and Social + Community we come to you once a month (up to 1.5 hours), in Sibiu and the surrounding area.',
        },
        {
          q: 'Is the ad budget included?',
          a: 'No. The packages cover the content. If you want to promote the posts, you pay the budget directly to Meta, and ad management is a separate service.',
        },
        {
          q: 'What if I don’t like a piece of content?',
          a: 'You approve the monthly plan before we start, and on the Social packages every piece includes one round of changes.',
        },
        {
          q: 'Why a minimum of 3 months?',
          a: 'Content needs time to grow, and a single month says too little about what works with your audience.',
        },
        {
          q: 'Do you reply to messages as well?',
          a: 'Yes, with the Social + Community package: comments and DMs, Monday to Friday, and quote requests come straight to you. It can be added to Social Light for +€90/month.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'Content goes further', accent: 'with ads.' },
      services: ['meta-ads', 'vizibil-local', 'web-design'],
      niches: ['fitness', 'cofetarie', 'fotograf'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Facebook and Instagram ads for local businesses',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'Facebook Ads or Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
        {
          label: 'Google reviews: how to ask for them',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Quick reply',
    title: 'Let’s film.',
    text: 'Tell us briefly what you do and for whom, and we’ll tell you which package makes sense to start with. No strings attached.',
    label: 'Message us on WhatsApp',
    message: MESSAGE,
    secondary: linkIn('prices', 'en'),
  },
};
