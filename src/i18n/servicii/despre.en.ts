/** /en/about-us/: the English version of /agentie-marketing-digital-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { linkIn, pageLink } from './shared';

const MESSAGE = 'Hi! I’d like to talk about a project.';

export const despreEn: BlockPage = {
  meta: {
    title: 'About Nova Visio Tech, digital agency in Sibiu',
    description:
      'About Nova Visio Tech, a digital marketing and web design agency in Sibiu, Romania: websites coded from scratch, campaigns that bring clients and long-term care.',
  },
  crumbs: [{ label: 'About us', href: pageHref('about', 'en') }],
  hero: {
    eyebrow: 'About us · digital marketing agency in Sibiu',
    title: 'We build for the web with care,',
    accent: 'not on an assembly line.',
    lead: 'We don’t make “box-ticking websites”. We build fast websites and campaigns that bring in clients, then we stay around. And you talk directly to the person building your website, not to a call center.',
    facts: [
      { value: 'Sibiu', label: 'our base; we work across Romania' },
      { value: '9', label: 'delivered projects in our portfolio' },
      { value: '< 1 hour', label: 'our usual response time' },
    ],
    primary: { label: 'Message us on WhatsApp', message: MESSAGE },
    secondary: pageLink('portfolio', 'en', 'See our work'),
  },
  blocks: [
    {
      type: 'founder',
      eyebrow: 'Our story',
      title: { main: 'Why Nova Visio Tech', accent: 'exists.' },
      text: 'Too many businesses end up with a website made “on fast-forward”: slow, abandoned after launch, with nobody to maintain it. We started out to change exactly that.',
      paragraphs: [
        'Nova Visio Tech was born out of a simple frustration: every day we saw websites that looked great at launch and were then left to fend for themselves, never updated, never secured, with nobody to call when something broke.',
        'So we built a studio that doesn’t just create websites, but also takes care of them. A long-term partner, not a supplier who delivers and disappears.',
        'We work with a few clients at a time, on purpose. Every project gets the attention it deserves: code written from scratch, optimized, no bloated templates.',
        'We’re at the start of our journey, and that’s exactly why we put our heart into every project.',
      ],
      name: 'Hila Șerban Mihai',
      role: 'Founder and web developer',
      values: [
        {
          title: 'Precision, not complication',
          text: 'Clean code and a solid structure. Simple things done flawlessly beat complicated solutions.',
        },
        {
          title: 'Communication without jargon',
          text: 'We explain things in plain words, and you talk directly to whoever does the work.',
        },
        {
          title: 'Long-term care',
          text: 'We don’t deliver and disappear. We stay with you through maintenance, updates and support.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Our method',
      title: { main: 'The process,', accent: 'in 4 stages.' },
      text: 'We don’t guess. We work with a clear system, from the first conversation to launch.',
      steps: [
        {
          title: 'Analysis and strategy',
          text: 'Before any pixel, we understand the business: the market, the competition and what your clients look for.',
        },
        {
          title: 'Design and structure',
          text: 'The page structure and the visitor’s path. You approve the look before we write a line of code.',
        },
        {
          title: 'Development',
          text: 'Websites written from scratch, for speed and security. For online stores, Shopify or WooCommerce.',
        },
        {
          title: 'Launch and care',
          text: 'Final checks, SEO and launch. Then we stay with you through maintenance.',
        },
      ],
    },
    {
      type: 'stack',
      eyebrow: 'Technology',
      title: { main: 'We build on', accent: 'a solid foundation.' },
      text: 'Tools chosen for speed, security and easy management.',
      groups: [
        { title: 'Coded websites', items: ['Astro', 'TypeScript', 'Tailwind CSS', 'Cloudflare'] },
        { title: 'Online stores', items: ['Shopify', 'WooCommerce', 'Stripe', 'Netopia'] },
        { title: 'Design', items: ['Figma', 'UI / UX', 'Web animation'] },
        { title: 'Marketing and analytics', items: ['Google Ads', 'Meta Ads', 'Analytics', 'SEO'] },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Portfolio',
      title: { main: 'What we’ve built', accent: 'so far.' },
      text: 'A few of our projects.',
      clients: ['fideliana', 'sonnenhaus', 'maisonducil'],
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'related',
      eyebrow: 'Services',
      title: { main: 'What we can do', accent: 'for you.' },
      services: ['web-design', 'magazin', 'google-ads', 'meta-ads', 'social-media', 'mentenanta'],
    },
  ],
  cta: {
    eyebrow: 'Let’s get started',
    title: 'Let’s talk.',
    text: 'Now that you know us, tell us briefly what you need and you’ll get an indicative quote within a few hours. No long forms, no strings attached.',
    label: 'Message us on WhatsApp',
    message: MESSAGE,
    secondary: pageLink('portfolio', 'en', 'See our work'),
  },
};
