/** /en/local-visibility-google-chatgpt/: the English version of /vizibil-local-google-chatgpt/. */
import { pageHref } from '../config';
import { localizePrice } from '../format';
import type { BlockPage } from '../types';
import { linkIn } from './shared';

/** The free test starts when someone sends “AI” on WhatsApp. */
const TEST = 'AI';

export const vizibilLocalEn: BlockPage = {
  meta: {
    title: 'Local Visibility: Google + ChatGPT | Nova Visio Tech',
    description:
      'Your Google profile put in order, replies to reviews, a QR code for new reviews and the ChatGPT test before and after. €149, done in 3 working days.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Local Visibility', href: pageHref('vizibil-local', 'en') },
  ],
  service: {
    name: 'Local Visibility: Google profile optimization and visibility in ChatGPT',
    type: 'Local SEO',
  },
  hero: {
    eyebrow: 'Local Visibility · Sibiu',
    title: 'When someone asks where to go,',
    accent: 'make it you.',
    lead: 'More and more people choose a local business after searching Google Maps or asking ChatGPT. Both look at the same things: your Google profile, your reviews and how clearly you say what you do. We put them in order in 3 working days, at a fixed price.',
    facts: [
      { value: '€149', label: 'fixed price, paid once' },
      { value: '3 days', label: 'working days, after profile access' },
      { value: '20', label: 'reviews we reply to' },
    ],
    visual: 'local',
    primary: { label: 'I want the free test', message: TEST },
    secondary: { label: 'See what’s included', href: '#ce-facem' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Why it matters',
      title: { main: 'Your Google profile matters', accent: 'more than you think.' },
      text: 'When you search for “dentist Sibiu” or “car repair near me”, the first results aren’t websites, they’re Google profiles. And when ChatGPT is asked for a good local business, it also looks at reviews and clear public information.',
      items: [
        {
          tag: 'Google',
          title: 'Relevance, distance, prominence',
          text: 'That’s how Google says it picks businesses for local results. You can’t change the distance. Relevance (categories, services, description) and prominence (reviews, replies, photos), you can.',
        },
        {
          tag: 'Reviews',
          title: 'Eight in ten choose businesses that reply',
          text: 'Eight in ten people choose a business that replies to all its reviews, and almost half won’t choose a business with fewer than 20 reviews. (BrightLocal 2026, USA)',
        },
        {
          tag: 'AI',
          title: 'More and more people ask an AI',
          text: 'From 6% to 45% in one year: that’s how many people use an AI assistant to find a local business. (BrightLocal 2026, USA) In Romania the trend is catching up, so now is the time.',
        },
      ],
    },
    {
      type: 'story',
      id: 'ce-facem',
      eyebrow: 'In 3 days',
      title: { main: 'What we actually do,', accent: 'in 3 working days.' },
      items: [
        {
          tag: 'Day 1',
          title: 'Your Google profile, complete',
          text: 'Primary and secondary categories, services with descriptions, the business description, opening hours (holidays too), attributes, questions and answers. Plus 10 photos, from the ones you send us.',
        },
        {
          tag: 'Day 1–2',
          title: 'Replies to your last 20 reviews',
          text: 'Written by a person, not copied: thanks for the good ones, calm and concrete replies to the less good ones. You approve them before we publish.',
        },
        {
          tag: 'Day 2',
          title: 'A QR code and a message for new reviews',
          text: 'A QR code for your counter or receipt, and a ready-written WhatsApp message you send to happy clients. Real clients only, no bought reviews.',
        },
        {
          tag: 'Day 2',
          title: 'The same details everywhere',
          text: 'Name, address, phone and opening hours identical on Google, Facebook and your website. When the details contradict each other, both Google and ChatGPT trust them less.',
        },
        {
          tag: 'Day 3',
          title: 'The ChatGPT test, before and after',
          text: 'We ask the same 5 questions a client would ask (“who’s good at … in Sibiu?”) and note who comes up. We repeat them after the work, so you can see the difference.',
        },
        {
          tag: 'Day 3',
          title: 'A one-page report',
          text: 'What we found, what we changed, what to do from now on (5 minutes a week). No jargon.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'Fixed price,', accent: 'no subscription.' },
      plans: [
        {
          name: 'Local Visibility',
          key: 'Vizibil Local',
          price: localizePrice('149 €', 'en'),
          note: 'Done in 3 working days.',
          features: [
            'Complete Google profile, with 10 photos',
            'Replies to your last 20 reviews',
            'QR code + message for new reviews',
            'The same details on Google, Facebook and your website',
            'The ChatGPT test, before and after',
            'A one-page report',
          ],
          cta: 'Order on WhatsApp',
        },
        {
          name: 'Local Visibility + FAQ',
          key: 'Vizibil Local + FAQ',
          price: localizePrice('249 €', 'en'),
          note: 'For businesses that already have a website.',
          features: [
            'Everything in Local Visibility, plus:',
            'An FAQ page on your website',
            'Clearer texts on your home page',
            'So Google and ChatGPT understand exactly what you do and where',
          ],
          cta: 'Order on WhatsApp',
        },
      ],
      footnote:
        'Fixed price, paid in full when you order (with an invoice). The 3 working days start after payment and after we get manager access to the profile. No Google profile yet? We create it together; Google does the verification, and sometimes it takes a few extra days.',
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'What people ask us', accent: 'about Local Visibility.' },
      items: [
        {
          q: 'Do you guarantee I’ll be first on Google?',
          a: 'No, and please run from anyone who guarantees that. Google decides the order, and the distance from the person searching matters a lot. We guarantee a complete, correct and active profile, with the best chance of being chosen.',
        },
        {
          q: 'Does the profile stay mine?',
          a: 'Yes, you stay the owner. We get manager access, which you can remove at any time, in one click.',
        },
        {
          q: 'Do you write reviews for me?',
          a: 'No. Fake reviews are banned by Google and can get the profile suspended. We help you ask real clients for reviews, and we reply to the existing ones on your behalf.',
        },
        {
          q: 'Do I need a website?',
          a: 'It isn’t required, but it helps: both Google and ChatGPT get more information about you. If you don’t have one, we’ll honestly tell you whether a website is worth it now or later.',
        },
        {
          q: 'What is the free test?',
          a: 'You send us “AI” on WhatsApp, and we check your Google profile, your reviews and what ChatGPT says about your field in Sibiu. You get 3 concrete things to fix, which you can also fix yourself.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'The next step,', accent: 'when you’re ready.' },
      services: ['web-design', 'google-ads', 'social-media'],
      niches: ['optimizare-seo', 'meseriasi', 'judetul-sibiu'],
      guidesTitle: 'Guides on local visibility',
      guides: [
        {
          label: '3 Google Business Profile settings',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'How to ask for Google reviews', href: '/recenzii-google-cum-le-ceri-sibiu/' },
        {
          label: 'Why you’re not on Google’s first page',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Free test, within 24 hours',
    title: 'Send “AI”.',
    text: 'Send us “AI” on WhatsApp. Within 24 hours we’ll tell you what Google and ChatGPT see about your business and what we’d fix. If your profile is already good, we’ll tell you that too.',
    label: 'Send “AI” on WhatsApp',
    message: TEST,
    secondary: linkIn('prices', 'en'),
  },
};
