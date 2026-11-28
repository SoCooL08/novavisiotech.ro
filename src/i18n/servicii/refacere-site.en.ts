/** /en/website-redesign/: the English version of /refacere-site/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { auditCta } from '../domenii/shared';
import { linkIn, planByName, plansOf } from './shared';

const MESSAGE = 'Hi! I’d like to rebuild my website. Its address is: ';

const start = planByName('Start', 'en');

export const refacereSiteEn: BlockPage = {
  meta: {
    title: 'Website redesign and moving off WordPress | Nova Visio Tech',
    description: `A website redesign and a move from WordPress to code, with the old addresses kept and 301 redirects. We moved our own site: PageSpeed 83 → 99. From ${start.price}.`,
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website redesign', href: pageHref('refacere-site', 'en') },
  ],
  service: { name: 'Website redesign and migration', type: 'Website redesign' },
  hero: {
    eyebrow: 'Website rebuild · redesign',
    title: 'A website redesign and a move off WordPress,',
    accent: 'without losing Google.',
    lead: 'A new website doesn’t start from zero in Google if you move it properly. We keep the addresses that bring visits, put a 301 redirect on the ones that change and check in Search Console that Google understood the move. We did it on our own website, on 19 October 2026.',
    facts: [
      { value: '37', label: 'old addresses kept when we moved our own website' },
      { value: '83 → 99', label: 'PageSpeed on mobile, before and after' },
      { value: start.price, label: 'a new 1–3 page website, the Start package' },
    ],
    visual: 'build',
    primary: { label: 'Get a free review', message: MESSAGE },
    secondary: { label: 'Test your current website', href: pageHref('viteza', 'en') },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'What gets lost',
      title: { main: 'What gets lost in a move', accent: 'done in a hurry.' },
      text: 'The new website looks better, but a month later the phone rings less often. Usually for one of these reasons.',
      items: [
        {
          tag: 'Addresses',
          title: 'Old pages return a 404 error',
          text: 'Google had them in its results, people had them in their bookmarks. Without a redirect, Google drops them from search and their visits are lost.',
        },
        {
          tag: 'Titles',
          title: 'Titles and descriptions disappear',
          text: 'The texts written in Yoast or another SEO plugin don’t carry over to the new website by themselves. Without them, Google picks what to show on its own.',
        },
        {
          tag: 'Links',
          title: 'Links from other websites lead nowhere',
          text: 'A local news article or a business directory that recommended you now points to a page that no longer exists.',
        },
        {
          tag: 'Forms',
          title: 'Enquiries stop arriving',
          text: 'The new form looks great, but it sends emails to the wrong address or to spam. You find out after a month of silence.',
        },
        {
          tag: 'Tracking',
          title: 'You no longer know where customers come from',
          text: 'Google Analytics, the Meta pixel and Google Ads conversions stay on the old website. The ads optimize blindly.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'How we move it',
      title: { main: 'Four steps,', accent: 'with the old website online until the end.' },
      steps: [
        {
          title: 'The inventory',
          text: 'Every address from the sitemap and Search Console, plus the pages with links from other websites. We note each one’s title and description.',
        },
        {
          title: 'The redirect map',
          text: 'Every old address stays the same or gets a 301 redirect to the new page that replaces it. Nothing ends in a 404.',
        },
        {
          title: 'We build on a test address',
          text: 'The new website lives on a separate address, hidden from Google, until you approve it. We test the form, WhatsApp and tracking.',
        },
        {
          title: 'The move and the checks',
          text: 'The domain switches to the new website, the sitemap is resubmitted to Search Console, and over the following weeks we watch errors and positions.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Case study: us',
      title: { main: 'novavisiotech.ro,', accent: 'from WordPress to code.' },
      paragraphs: [
        'On 19 October 2026 we moved the agency’s website from WordPress and Elementor to a coded website hosted on Cloudflare. All 37 old addresses respond the same, including the 20 articles; the RSS feed, categories and old author pages redirect to their equivalents.',
        'The new sitemap reached Search Console the same evening. The PageSpeed score on mobile went from 83 to 99, and the company email ran without interruption: when we move a website, we don’t touch the email records in DNS.',
      ],
      link: { label: 'See how fast your website is', href: pageHref('viteza', 'en') },
    },
    {
      type: 'compare',
      eyebrow: 'Repair or rebuild',
      title: { main: 'When repairs', accent: 'are no longer enough.' },
      text: 'Not every slow website needs rebuilding. Sometimes compressed images and a few removed plugins are enough. The signs below say the repairs have reached their limit.',
      bad: {
        title: 'Signs it’s time',
        items: [
          'A PageSpeed score under 50 on mobile (Google’s red zone), after you’ve already optimized the images',
          'Dozens of plugins, and every update breaks something else',
          'You can’t change a price without calling someone',
          'On mobile the text is small and the buttons overlap',
          'The theme no longer gets updates from its author',
        ],
      },
      good: {
        title: 'What you get after the rebuild',
        items: [
          'A coded website, with no theme and no plugins to update',
          'Old addresses kept or redirected with a 301',
          'The titles and copy that brought visits, kept and improved',
          'Form and WhatsApp tested before the move',
          'Analytics, pixels and conversions moved from day one',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'A rebuild costs', accent: 'the same as a new website.' },
      text: 'The price is that of a new website of the same size. The address inventory and the redirects are part of the job.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'en'),
      split: true,
      footnote:
        'Got a store to move? For stores we use Shopify or WooCommerce; products, customers and orders move with the platform’s export.',
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'Frequently asked questions',
      title: { main: 'What people ask us', accent: 'before the move.' },
      items: [
        {
          q: 'Will I lose my Google rankings?',
          a: 'Google recommends permanent (301) redirects when you move a website, and that’s what we do. In the first weeks positions may fluctuate while Google re-reads the pages; that’s why we watch Search Console after the move.',
        },
        {
          q: 'How long is the website offline?',
          a: 'Not at all. The new website is built on a test address, and the move only changes where the domain points. Visitors see the old website until the minute they see the new one.',
        },
        {
          q: 'Do I keep my domain and email?',
          a: 'Yes. The domain stays yours, and the email isn’t touched: we only move the website, not the email records.',
        },
        {
          q: 'Do you keep the current copy?',
          a: 'We keep what brings visits (Search Console shows exactly which pages) and rewrite what’s outdated or unclear. You approve the new copy before launch.',
        },
        {
          q: 'Can I edit the new website myself?',
          a: 'Yes, the Business package includes a CMS where you change text and photos, plus video training. On the smaller packages, changes go into the hours included in Partnership or Business+ maintenance.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'After the move,', accent: 'what comes next.' },
      services: ['web-design', 'mentenanta', 'vizibil-local'],
      niches: ['optimizare-seo', 'multilingv', 'woocommerce', 'shopify'],
      guidesTitle: 'Useful guides',
      guides: [
        {
          label: 'How to move a website without losing rankings',
          href: '/cum-muti-un-site-fara-sa-pierzi-pozitiile/',
        },
        { label: 'WordPress or a coded website?', href: '/wordpress-sau-site-codat/' },
        { label: 'Why your website is slow', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'The first 30 days after launch',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
        { label: 'Maintenance: why it isn’t optional', href: '/mentenanta-site-de-ce-conteaza/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE, 'en'),
};
