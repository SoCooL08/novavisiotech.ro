/** /en/contact/: the English version of /contact-agentie-web-design/. */
import { SITE, waLink } from '../../config/site';
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { servicesIn } from './catalog-limbi';

const MESSAGE = 'Hi! I’d like a quote for a project.';

export const contactEn: BlockPage = {
  meta: {
    title: 'Contact our web design agency in Sibiu | Nova Visio Tech',
    description:
      'Message us on WhatsApp, call us or leave us a message: website, online store, ads or maintenance. You get an indicative quote in about two hours.',
  },
  crumbs: [{ label: 'Contact', href: pageHref('contact', 'en') }],
  hero: {
    eyebrow: 'Web design agency contact · Sibiu',
    title: 'Let’s build',
    accent: 'something that matters.',
    lead: 'Tell us what you need (website, online store, ads or maintenance) and you’ll get an indicative quote within a few hours. The first conversation is free and comes with no strings attached.',
    facts: [
      { value: 'Sibiu', label: 'our base; we work across Romania' },
      { value: '< 1 hour', label: 'usually, on WhatsApp' },
      { value: '~2 hours', label: 'until you get your quote' },
    ],
    primary: { label: 'Message us on WhatsApp', message: MESSAGE },
    secondary: { label: 'Book a call', href: '/en/book-a-call/' },
  },
  blocks: [
    {
      type: 'contact',
      id: 'formular',
      eyebrow: 'Write to us',
      title: { main: 'Choose whatever', accent: 'is easiest for you.' },
      text: 'WhatsApp is the fastest. If you’d rather write in detail, the form takes less than a minute.',
      channels: [
        {
          label: 'WhatsApp',
          value: SITE.phoneDisplay,
          href: waLink(MESSAGE),
          note: 'The fastest: usually in less than an hour.',
          primary: true,
        },
        {
          label: 'Phone',
          value: SITE.phoneDisplay,
          href: `tel:${SITE.phone}`,
          note: 'Monday–Friday, 09:00–17:00 (Romanian time).',
        },
        {
          label: 'Email',
          value: SITE.email,
          href: `mailto:${SITE.email}`,
          note: 'For long details or files.',
        },
      ],
      address: {
        label: 'Our office',
        value: SITE.legal.address,
        href: 'https://www.google.com/maps/search/?api=1&query=Str.+Gutuilor+23+Sibiu',
        hours: 'Monday–Friday, 09:00–17:00',
      },
      form: {
        title: 'Send us a few details',
        text: 'Fill in what you can; we’ll work out the rest together.',
        fields: {
          name: 'Name',
          email: 'Email',
          phone: 'Phone',
          service: 'Service you’re interested in',
          servicePlaceholder: 'Choose…',
          message: 'Message',
          messagePlaceholder: 'What you do, what you need and, if you know, by when.',
        },
        optional: 'optional',
        services: [...servicesIn('en').map((s) => s.name), 'Something else / not sure'],
        consent: {
          before: 'I agree that my details may be used to contact me, in line with the',
          link: { label: 'privacy policy', href: pageHref('legal', 'en', '#confidentialitate') },
          after: '.',
        },
        submit: 'Send the message',
        sending: 'Sending…',
        success: {
          title: 'Message sent!',
          text: 'Thank you. We’ll reply as soon as we can, usually within about two hours during office hours.',
        },
        errors: {
          required: 'Please fill in this field.',
          email: 'That email address doesn’t look right.',
          tooLong: 'The text is too long.',
          consent: 'Please tick the consent box, so we can reply to you.',
          captcha: 'The spam check didn’t work. Try again or message us on WhatsApp.',
          rate: 'You’ve sent several messages in the last few minutes. Please try again a bit later.',
          config: 'The form isn’t active yet. Message us on WhatsApp, we reply quickly.',
          server: 'The message couldn’t be sent. Try again or message us on WhatsApp.',
        },
        fallback: {
          text: 'Prefer something faster?',
          label: 'Message us on WhatsApp',
          message: MESSAGE,
        },
      },
    },
    {
      type: 'steps',
      eyebrow: 'What happens next',
      title: { main: 'After you write to us,', accent: 'four simple steps.' },
      steps: [
        {
          title: 'We reply',
          text: 'On WhatsApp usually within an hour, by email in about two hours, during office hours.',
        },
        {
          title: 'We talk for 20 minutes',
          text: 'What you sell, to whom and what you want to achieve. We tell you honestly what makes sense and what doesn’t.',
        },
        {
          title: 'You get a written quote',
          text: 'A clear price, a deadline and exactly what the project includes. No hidden costs.',
        },
        {
          title: 'We start',
          text: 'With a deposit or in 3 interest-free installments. You see the progress along the way.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'Before', accent: 'you write to us.' },
      items: [
        {
          q: 'Does the first conversation cost anything?',
          a: 'No. The conversation and the indicative quote are free and come with no strings attached.',
        },
        {
          q: 'Do we need to meet in person?',
          a: 'No need. We work with businesses across Romania on WhatsApp, by phone and on video calls. If you’re in Sibiu and prefer to meet, we’ll set up a meeting.',
        },
        {
          q: 'What should I prepare?',
          a: 'It helps to know what you want to achieve (more enquiries, online sales, bookings) and, if you have one, a website you like as an example. We’ll clarify the rest together.',
        },
        {
          q: 'What happens to the details in the form?',
          a: 'We only use them to reply to you and we don’t give them to anyone. The details are in the privacy policy.',
        },
      ],
    },
  ],
};
