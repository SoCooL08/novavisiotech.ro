/** /en/web-design-sibiu-county/: the English version of /creare-site-judetul-sibiu/. */
import { pageHref } from '../config';
import { linkIn, planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { localPlanIn, pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hi! I have a business in Sibiu County, in ';

const local = localPlanIn('en');

export const judetulSibiuEn: BlockPage = {
  meta: {
    title: 'Websites in Mediaș, Cisnădie, Sibiu County | Nova Visio Tech',
    description:
      'Websites for businesses in Mediaș, Cisnădie, Avrig, Agnita, Săliște, Tălmaciu and the rest of Sibiu County: the same prices as in Sibiu, paid in 3 installments.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Sibiu County website', href: pageHref('judetul-sibiu', 'en') },
  ],
  service: { name: 'Website design for businesses in Sibiu County', type: 'Web design' },
  hero: {
    eyebrow: 'Web design · Sibiu County',
    title: 'Websites across Sibiu County,',
    accent: 'from Mediaș to Săliște.',
    lead: 'Sibiu County has 2 municipalities, 9 towns and 53 communes. Your customers in Mediaș, Avrig or Agnita search Google with the name of their own town, not just “Sibiu”. We build websites for businesses across the whole county, at the same prices as in the city, with the pages and the Google profile designed for the area you work in.',
    facts: [
      { value: planByName('Start', 'en').price, label: 'business website, the Start package' },
      { value: '3 installments', label: 'no interest and no bank' },
      { value: local.price, label: 'your Google profile, with Local Visibility' },
    ],
    visual: 'local',
    primary: { label: 'Get a free quote', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'The areas of the county',
      title: { main: 'Every area', accent: 'has different customers.' },
      text: 'We don’t make an identical page for every town. We build a website that says clearly where you work and what people there are looking for.',
      items: [
        {
          tag: 'Mediaș',
          title: 'Mediaș and the Târnava Valley',
          text: 'The county’s second municipality, with a lot of industry and B2B companies. For a supplier, the website is the check a buyer runs before asking for a quote. The same goes for Copșa Mică and Dumbrăveni.',
        },
        {
          tag: 'Near Sibiu',
          title: 'Cisnădie, Șelimbăr, Cristian',
          text: 'New neighborhoods and young families looking for services close to home: kindergarten, dentist, gym, car repair. The map, the opening hours and the phone one tap away are what matter.',
        },
        {
          tag: 'Tourism',
          title: 'Mărginimea Sibiului and Ocna Sibiului',
          text: 'Săliște, Rășinari, Gura Râului, the salt lakes at Ocna Sibiului: guesthouses, agritourism, local products. Here the photos, direct booking and an English or German version are what matter.',
        },
        {
          tag: 'Olt Valley',
          title: 'Avrig and Tălmaciu',
          text: 'On the roads to Făgăraș and the Olt Valley: craftspeople, construction, transport, services for people passing through.',
        },
        {
          tag: 'Hârtibaciu',
          title: 'Agnita and the Hârtibaciu Valley',
          text: 'Saxon villages, nature, quiet tourism. Sonnenhaus, the guesthouse in Marpod we built the website for, is right here.',
        },
        {
          tag: 'Miercurea',
          title: 'Miercurea Sibiului and towards Sebeș',
          text: 'Businesses on the road to Alba, which also work with customers from the neighboring county. A service page can name both areas.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Google in small towns',
      title: { main: 'How to show up for', accent: '“service + town”.' },
      items: [
        {
          tag: 'Profile',
          title: 'Your Google profile, for your area',
          text: 'Your address or service area, categories, opening hours and photos. For “near me” searches, the map shows above the websites.',
        },
        {
          tag: 'Pages',
          title: 'The towns, written on the website',
          text: 'A “where we work” section with the real towns, not a list of 50 villages copied into the footer. If you also travel, say how far and at what cost.',
        },
        {
          tag: 'Proof',
          title: 'Local projects and reviews',
          text: 'Photos of jobs in Mediaș or Avrig and reviews from customers there. For Google and for people, they’re the proof that you really work there.',
        },
        {
          tag: 'Competition',
          title: 'You compete with businesses in your own town',
          text: 'For “plumber Cisnădie”, you’re not up against every business in Sibiu, but against the ones that clearly say they work in Cisnădie.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'An example from the county',
      title: { main: 'Sonnenhaus,', accent: 'a guesthouse in Marpod.' },
      text: 'A website with rooms, rates, a gallery and a map of the Hârtibaciu Valley, with bookings straight to WhatsApp.',
      clients: ['sonnenhaus'],
      internal: true,
      link: linkIn('portfolio', 'en'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'The same prices', accent: 'as in Sibiu.' },
      text: 'The price doesn’t depend on the town: the whole project can run over WhatsApp, phone and email.',
      plans: [
        ...plansOf('site-uri', ['Landing', 'Start', 'Business'], 'en'),
        ...plansOf('magazine', ['Shop Mini'], 'en'),
      ],
      split: true,
      footnote:
        'For filming and photos (the social media packages), we come to Sibiu and the surrounding area. For bigger websites or monthly packages with a website included, see all prices.',
      link: pricesLink('en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What businesses', accent: 'in the county ask us.' },
      items: [
        {
          q: 'Do I have to come to Sibiu?',
          a: 'No. We talk on WhatsApp or by phone, and you send us the copy and photos on WhatsApp or by email, just like businesses in Brașov or the rest of the country.',
        },
        {
          q: 'Can I show up on Google in Sibiu too, not just in my town?',
          a: 'Yes, if you also work there. The website clearly states the areas you work in, and your Google profile can have a service area that covers them.',
        },
        {
          q: 'Do you make a page for every town?',
          a: 'Only if you have something different to say about each one: projects, travel prices, a team there. Identical pages with a different town name are treated as spam by Google and can drag the whole website down.',
        },
        {
          q: 'I only have a Facebook page. Do I need a website?',
          a: `To begin with, your Google profile matters more than a website for local searches. Local Visibility (${local.price}) is the first step; the website comes when you want to show up for service searches too.`,
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'More customers', accent: 'from your area.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['pensiune', 'productie', 'brasov'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'Google Business Profile: 3 settings',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        {
          label: 'Google reviews: how to ask for them',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        { label: 'How to choose a web design company', href: '/cum-alegi-firma-web-design-sibiu/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'en'),
};
