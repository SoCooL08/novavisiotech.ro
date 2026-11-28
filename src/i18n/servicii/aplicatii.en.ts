/** /en/app-development/: the English version of /dezvoltare-aplicatii/ (same blocks, same figures). */
import type { BlockPage } from '../types';
import { pageHref } from '../config';

const MESSAGE = 'Hi! I have an app idea and would like a 20-minute call.';

export const aplicatiiServiciuEn: BlockPage = {
  meta: {
    title: 'Mobile and web app development | Nova Visio Tech',
    description:
      'Custom apps for iOS, Android and the web, built the way we build Mai e loc? and Azi Pot. Prototype before code, fixed price in writing, the code stays yours.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Custom apps', href: pageHref('aplicatii', 'en') },
  ],
  service: {
    name: 'Custom mobile and web app development',
    type: 'Software development',
  },
  hero: {
    eyebrow: 'Custom apps · Sibiu, Romania',
    title: 'Got an app idea?',
    accent: 'We make it work.',
    lead: 'We build apps for iOS, Android and the web, the same way we build our own: Mai e loc? and Azi Pot. We start from the problem you solve, show you a prototype you can tap through, and only then write code.',
    facts: [
      { value: '2', label: 'apps of our own, built in public' },
      { value: '3', label: 'platforms: iOS, Android and web' },
      { value: '1', label: 'single codebase for all three' },
    ],
    visual: 'apps',
    primary: { label: 'Tell us your idea on WhatsApp', message: MESSAGE },
    secondary: { label: 'See how we work', href: '#cum-lucram' },
  },
  blocks: [
    {
      type: 'proof',
      eyebrow: 'The proof',
      title: { main: 'We won’t show you a pitch deck.', accent: 'We’ll show you our apps.' },
      text: 'We build them from scratch and share every step on Instagram, including what doesn’t work the first time. The screenshots come from the apps, with demo data.',
      clients: [],
      apps: ['mai-e-loc', 'azi-pot'],
      internal: true,
    },
    {
      type: 'bento',
      eyebrow: 'What it can do',
      title: { main: 'What your app', accent: 'can do.' },
      text: 'We already use all of this in our own apps, so we don’t learn it on your budget.',
      items: [
        {
          tag: 'Accounts',
          title: 'Sign-in and roles',
          text: 'An account with email or phone, and everyone sees only what concerns them: the customer, the employee, the admin.',
        },
        {
          tag: 'Payments',
          title: 'Card payments in the app',
          text: 'Through Stripe, including money split between several people (like each player paying only for their own spot in Mai e loc?).',
        },
        {
          tag: 'Offline',
          title: 'Works without signal',
          text: 'Data is saved on the phone and syncs when the connection returns. Azi Pot was built this way from day one.',
        },
        {
          tag: 'Data',
          title: 'Data stays in the European Union',
          text: 'The database runs on servers in Frankfurt, with access only for those allowed. It matters when you handle health data or data about children.',
        },
        {
          tag: 'Dashboard',
          title: 'A web admin dashboard',
          text: 'You or your team see orders, bookings or users from a browser, with nothing to install.',
        },
        {
          tag: 'Documents',
          title: 'Reports and PDFs that write themselves',
          text: 'A monthly report, an invoice or a whole file, built from data already entered. Like the health insurance file in Azi Pot.',
        },
      ],
    },
    {
      type: 'steps',
      id: 'cum-lucram',
      eyebrow: 'How we work',
      title: { main: 'From idea to the App Store,', accent: 'step by step.' },
      text: 'At every step you know what comes next, what it costs and what you get.',
      steps: [
        {
          tag: 'Step 1',
          title: 'A 20-minute call',
          text: 'You tell me what problem the app solves and for whom. If a website or an existing tool is enough, I’ll tell you honestly.',
        },
        {
          tag: 'Step 2',
          title: 'A prototype you can tap',
          text: 'The main screens, linked together, on your phone. Show it to 3–5 customers before you pay for code.',
        },
        {
          tag: 'Step 3',
          title: 'Fixed price and deadline, in writing',
          text: 'You know exactly what goes into the first version, what it costs and when it’s ready. What isn’t in the quote doesn’t show up on the invoice.',
        },
        {
          tag: 'Step 4',
          title: 'The first version, with the core feature',
          text: 'We build only what people need to start using it. You follow the progress on your phone, not just at the end.',
        },
        {
          tag: 'Step 5',
          title: 'Launch and what comes next',
          text: 'We publish it on the App Store and Google Play, under your company’s account, then improve it based on what users say.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'The difference',
      title: { main: 'Where money gets lost', accent: 'on an app.' },
      bad: {
        title: 'How it usually goes',
        items: [
          'Months of work before any customer sees the app',
          'The price grows along the way, “because something came up”',
          'The code and the accounts stay with the company that built it',
          'Two separate apps for iPhone and Android, paid for twice',
        ],
      },
      good: {
        title: 'How we work',
        items: [
          'You see the prototype and test it with customers before any code',
          'A fixed price for the first version, in writing',
          'The code, the App Store account and the Google Play account are in your name',
          'One codebase for iOS, Android and the web',
        ],
      },
    },
    {
      type: 'callout',
      eyebrow: 'Honestly',
      title: { main: 'When we tell you', accent: 'not to build an app.' },
      paragraphs: [
        'If people open it once a year, a good website does the same job for less. If the problem can be solved with a form and a spreadsheet, we’ll show you how, without building anything.',
        'An app is worth it when people come back to it often: they book, pay, or log something every day. That’s when it makes the difference.',
      ],
      link: { label: 'See the websites we build', href: pageHref('web-design', 'en') },
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'What people ask us', accent: 'about apps.' },
      items: [
        {
          q: 'How much does an app cost?',
          a: 'It depends on what it has to do: a booking app doesn’t cost as much as one with payments split between users. After the 20-minute call and the prototype you get a fixed price, in writing, for the first version.',
        },
        {
          q: 'Does it work on both iPhone and Android?',
          a: 'Yes. We build it with Expo (React Native): one codebase for iOS and Android, plus a web version when needed. You don’t pay twice for the same app.',
        },
        {
          q: 'Do I own the code?',
          a: 'Yes. The code, the App Store account, the Google Play account and the database are in your company’s name. If you move to another company, you take everything with you.',
        },
        {
          q: 'How long does it take?',
          a: 'We put the deadline in the quote, after the prototype, once we know exactly what goes into the first version. We always start with the smallest version that solves the problem, so you see it in use as soon as possible.',
        },
        {
          q: 'Does my idea stay confidential?',
          a: 'Yes. If you want, we sign a non-disclosure agreement before you go into details.',
        },
        {
          q: 'What happens after launch?',
          a: 'Apps need updates: iOS and Android change every year. We offer monthly maintenance, with the price written in the quote, or we hand everything over so someone else can continue.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'What else we do,', accent: 'besides apps.' },
      services: ['web-design', 'mentenanta', 'social-media'],
    },
  ],
  cta: {
    eyebrow: 'The first step, free',
    title: 'Tell us your idea.',
    text: 'Message us on WhatsApp with what you want the app to solve. In 20 minutes we’ll tell you whether an app is worth it, what would go into the first version and what the steps would look like.',
    label: 'Message us on WhatsApp',
    message: MESSAGE,
  },
};
