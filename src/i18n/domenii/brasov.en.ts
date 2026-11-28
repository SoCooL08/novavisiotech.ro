/** /en/web-design-brasov/: the English version of /creare-site-brasov/. */
import { pageHref } from '../config';
import { linkIn } from '../servicii/shared';
import type { BlockPage } from '../types';
import { projectPlans, quoteCta } from './shared';

const MESSAGE = 'Hi! I have a business in Brașov and I’d like a website. Can we talk?';

export const brasovEn: BlockPage = {
  meta: {
    title: 'Web design in Brașov: websites and stores | Nova Visio Tech',
    description:
      'Website creation in Brașov: landing page from €260, business website from €550, online store from €790, 3 interest-free installments. We talk on WhatsApp.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website in Brașov', href: pageHref('brasov', 'en') },
  ],
  service: { name: 'Website design for businesses in Brașov', type: 'Web design' },
  hero: {
    eyebrow: 'Web design · Brașov',
    title: 'Web design in Brașov,',
    accent: 'with public prices and a fixed deadline.',
    lead: 'We’re a web design agency from Sibiu, two hours from Brașov. We build business websites and online stores for companies in Brașov, remotely: we talk on WhatsApp or by phone, and the price and payment installments are written in the contract.',
    facts: [
      { value: '€260', label: 'lowest price: a landing page' },
      { value: '3 installments', label: 'no interest and no bank' },
      { value: '≤ 2 hours', label: 'until you get the indicative quote' },
    ],
    visual: 'build',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'What matters in Brașov',
      title: { main: 'What matters in a website', accent: 'for a business in Brașov.' },
      items: [
        {
          tag: 'Google',
          title: 'Searches with “Brașov” in them',
          text: 'Clients type “car repair shop Brașov” or “dental clinic Brașov”. To show up, the website needs a clear page for every service, with the city in the title and in the text, and a Google profile set for the Brașov area.',
        },
        {
          tag: 'Tourists',
          title: 'The old town and Poiana Brașov',
          text: 'They bring tourists all year round. If you run a guesthouse, a restaurant or services for tourists, an English version and a booking or WhatsApp button visible on a phone matter. The multilingual version is included in the Premium package.',
        },
        {
          tag: 'Phone',
          title: 'Most people visit from mobile',
          text: 'The website has to load fast and have the phone and WhatsApp one tap away. The mobile version and the speed optimization are included, not paid separately.',
        },
        {
          tag: 'B2B',
          title: 'Manufacturing companies',
          text: 'Brașov has many manufacturing companies and industrial suppliers. For them, the website is the check a buyer makes before asking for a quote.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'How we work',
      title: { main: 'No trips,', accent: 'no long meetings.' },
      text: 'The whole project runs on WhatsApp, phone and email.',
      steps: [
        {
          title: 'The first conversation',
          text: 'You tell us what you sell, to whom and what website you have now. You get a recommendation and an indicative quote, usually within 2 hours.',
        },
        {
          title: 'The contract and the deposit',
          text: 'The price and installments are written in the contract. We start work right after the deposit.',
        },
        {
          title: 'Building the website',
          text: 'You send us the texts and photos, and we place them in the design. We settle the details on WhatsApp, without you coming to Sibiu.',
        },
        {
          title: 'The launch',
          text: 'The website goes online and you pay the second installment; the third comes at 30 days. The first months of maintenance are included.',
        },
      ],
    },
    projectPlans(
      'The same prices as for businesses in Sibiu, public. You can pay in full or in 3 installments, with no interest.',
      'en',
    ),
    {
      type: 'proof',
      eyebrow: 'Projects delivered remotely',
      title: { main: 'A project from Brașov', accent: 'is done exactly the same way.' },
      text: 'We work remotely with businesses from all over the country and abroad. Every project ran on WhatsApp and by phone.',
      clients: ['savoarea', 'arulash', 'maisonducil'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'About a website', accent: 'in Brașov.' },
      items: [
        {
          q: 'Do we need to meet to start the project?',
          a: 'No. The whole project runs on WhatsApp, phone and email, and on the other end is a person who answers you, not a form.',
        },
        {
          q: 'How long does a website take?',
          a: 'A landing page is ready in 5 working days, if you have the texts and photos prepared. A business website usually takes 1–2 weeks, and an online store 3–5 weeks.',
        },
        {
          q: 'Can I pay in installments?',
          a: 'Yes, in 3 installments, with no interest: a deposit at signing, the second at launch and the last at 30 days. For example, the €550 Start website means €250 deposit + 2 × €150. After the last installment, the website is fully yours.',
        },
        {
          q: 'Will you help me show up on Google in Brașov?',
          a: 'Every website ships with basic SEO: titles, descriptions, speed, pages for services. For searches like “… Brașov” the Google profile matters just as much, and we can set it up with Local Visibility. If you want results faster, we also run Google Ads campaigns.',
        },
        {
          q: 'I already have a website, built by someone else.',
          a: 'We can take it on for maintenance, from €49/month, after a check. If it’s built on something that can’t reasonably be maintained, we tell you honestly beforehand, not afterwards.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'What else we can do', accent: 'for you.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: ['judetul-sibiu', 'hotel', 'romania', 'productie', 'pensiune', 'restaurant'],
      guidesTitle: 'Guides before a new website',
      guides: [
        { label: 'What a website costs in Romania', href: '/cat-costa-un-site-in-romania/' },
        {
          label: 'Business website or online store?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'Why you don’t show up on the first page of Google',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
