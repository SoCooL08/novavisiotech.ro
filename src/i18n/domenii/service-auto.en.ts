/** /en/car-repair-shop-website/: the English version of /creare-site-service-auto/. */
import { pageHref } from '../config';
import { linkIn } from '../servicii/shared';
import type { BlockPage } from '../types';
import { auditCta, monthlyPlans } from './shared';

const MESSAGE = 'Hi! I run a car repair shop and I’d like a free analysis of my website.';

export const serviceAutoEn: BlockPage = {
  meta: {
    title: 'Website for a car repair shop in Sibiu | Nova Visio Tech',
    description:
      'A website for a car repair shop, built to bring in bookings: a page for every service, phone one tap away, under 3 seconds on mobile. Sibiu, Brașov and all of Romania.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Car repair shop website', href: pageHref('service-auto', 'en') },
  ],
  service: { name: 'Website design for car repair shops', type: 'Web design' },
  hero: {
    eyebrow: 'Car repair shop website · Sibiu and Brașov',
    title: 'A car repair shop website,',
    accent: 'built to make the phone ring.',
    lead: 'It doesn’t start with design. It starts with the moment a person actually looks for you: Sunday evening, when a warning light came on and they need the car on Monday at 7. If all they find then is a listing on Google Maps, they call someone else.',
    facts: [
      { value: '10 days', label: 'working days, for the basic version' },
      { value: '< 3 s', label: 'load time on mobile data' },
      { value: '30 days', label: 'guarantee: we refund the setup' },
    ],
    visual: 'local',
    primary: { label: 'Get the free analysis', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'The problem',
      title: {
        main: 'It’s not that you have no website.',
        accent: 'It’s that nobody finds you when it counts.',
      },
      text: 'We’ve opened dozens of car repair shop websites in Sibiu and Brașov. The pattern repeats:',
      items: [
        {
          tag: 'Pattern 1',
          title: 'Only Google Maps',
          text: 'You have good reviews and happy clients, but whoever searches “car repair shop” sees only a pin on a map. Competitors with a website show up above you.',
        },
        {
          tag: 'Pattern 2',
          title: 'A 2016 website, left behind',
          text: 'It opens slowly on a phone, the text is tiny, the number isn’t clickable. People close it within seconds and you never know they were there.',
        },
        {
          tag: 'Pattern 3',
          title: 'What you do isn’t clear',
          text: 'It says “car repairs”, but people search for “timing belt replacement”, “computer diagnostics”, “technical inspection”. If it’s not on the website, you don’t show up in search.',
        },
        {
          tag: 'Pattern 4',
          title: 'No way to book',
          text: 'No form, no WhatsApp. Whoever finds you at 23:40 has no way to leave a message, and by morning they’ve forgotten.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What you get',
      title: {
        main: 'What a car repair shop website does',
        accent: 'that actually brings bookings.',
      },
      text: 'Not an award-winning design. A few things, done right:',
      items: [
        {
          title: 'Under 3 seconds on mobile data',
          text: 'Not on office Wi-Fi, but on 4G, in a parking lot, the way people actually search for you. Written from scratch, no bloated themes.',
        },
        {
          title: 'A page for every service',
          text: 'Timing belts, brakes, diagnostics, air conditioning, technical inspection. That’s how you show up in Google for what people search, not for a generic term.',
        },
        {
          title: 'Phone and WhatsApp one tap away',
          text: 'On the whole website, not hidden in the footer or in a form with nine fields.',
        },
        {
          title: 'Google reviews, on the website',
          text: 'You already have the proof. It just sits on Maps, where nobody who visits the website sees it.',
        },
        {
          title: 'Your Google profile, set up properly',
          text: 'Hours, services, photos, categories. It’s free and almost nobody fills it in properly.',
        },
        {
          tag: 'Included',
          title: 'Monthly maintenance',
          text: 'Updates, backups, security and hours of changes. We don’t disappear after launch.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'We’ve worked in this field',
      title: { main: 'We know how a car customer', accent: 'searches.' },
      text: 'We delivered the website for Metas Automobile, a car dealership in Sibiu: the car stock, auto loans, price requests and test drives. We know what makes a customer call.',
      clients: ['metas'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    monthlyPlans(
      'The Growth package also includes Google and Meta ads, for car repair shops that want bookings, not just an online presence.',
      'en',
    ),
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What car repair shops', accent: 'ask us.' },
      items: [
        {
          q: 'How long until it’s ready?',
          a: '10 working days for the basic version, 15–20 for a full website. The deadline is fixed and written in the contract.',
        },
        {
          q: 'I already have a website. Is it worth fixing or rebuilding?',
          a: 'It depends on what’s underneath. We tell you honestly after we take a look, including when the answer is “don’t touch it, it’s fine”.',
        },
        {
          q: 'Do I have to write the texts?',
          a: 'No. We write them, based on what you tell us over the phone about your services and clients. You just confirm.',
        },
        {
          q: 'What happens if something breaks?',
          a: 'Maintenance is included in the subscription. You don’t pay separately and you don’t go looking for someone on the weekend.',
        },
        {
          q: 'Are ads mandatory?',
          a: 'No. The Launch package is just the website and maintenance. The ad budget is separate and you pay it directly to Google or Meta.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'After the website,', accent: 'the next step.' },
      services: ['google-ads', 'vizibil-local', 'mentenanta'],
      niches: ['meseriasi', 'transport', 'productie', 'brasov', 'romania'],
      guidesTitle: 'Guides for a car repair shop website',
      guides: [
        {
          label: 'What a car repair shop website should contain',
          href: '/site-service-auto-ce-trebuie-sa-contina/',
        },
        {
          label: 'Google Business Profile: 3 settings that matter',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'What a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE, 'en'),
};
