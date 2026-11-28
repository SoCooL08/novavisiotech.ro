/** /en/website-maintenance/: the English version of /mentenanta-site/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { footnoteOf, linkIn, pageLink, plansOf } from './shared';

const MESSAGE = 'Hi! Could you check my website for free?';

export const mentenantaEn: BlockPage = {
  meta: {
    title: 'Website maintenance, from €49/month | Nova Visio Tech',
    description:
      'Website maintenance from €49/month: daily backups, security updates, 24/7 monitoring, SSL and hours for changes. Ask for a free check of your website.',
  },
  crumbs: [
    { label: 'Services', href: pageHref('web-design', 'en') },
    { label: 'Website maintenance', href: pageHref('mentenanta', 'en') },
  ],
  service: { name: 'Website maintenance', type: 'Website maintenance and security' },
  hero: {
    eyebrow: 'Website maintenance · Sibiu',
    title: 'You wouldn’t leave your car three years without an oil change.',
    accent: 'Your website, though…',
    lead: 'Maintenance doesn’t mean clicking “update” once a month. It means someone checks every day, so you don’t have to. Real problems don’t show up as a red screen: they creep in, and you usually hear about them from a client.',
    facts: [
      { value: '€49', label: 'per month, the Essential package' },
      { value: 'daily', label: 'full backup, stored separately' },
      { value: '24/7', label: 'website monitoring' },
    ],
    visual: 'uptime',
    primary: { label: 'Check my website for free', message: MESSAGE },
    secondary: { label: 'See the prices', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'What breaks slowly',
      title: { main: 'What breaks slowly,', accent: 'without you noticing.' },
      text: 'None of the things below produces a visible error. All of them cost you clients.',
      items: [
        {
          tag: 'Month 1',
          title: 'A plugin updates and causes a conflict',
          text: 'The contact form stops sending emails. The website looks perfect, but enquiries no longer reach you, and you think it’s just a slower month.',
        },
        {
          tag: 'Month 3',
          title: 'Google changes its criteria',
          text: 'The website stays the same, but the requirements go up. You drop a few positions. It doesn’t show anywhere, but traffic falls month after month.',
        },
        {
          tag: 'Month 6',
          title: 'Speed drops with every photo you add',
          text: 'You uploaded images straight from your phone, several MB each. On desktop you don’t feel it. On a phone, on mobile data, people leave before it loads.',
        },
        {
          tag: 'Month 9',
          title: 'The certificate expires on a Sunday',
          text: 'The browser shows “Not secure”. Anyone who visits leaves immediately. You find out on Monday morning, if you find out at all.',
        },
        {
          tag: 'Month 12',
          title: 'Someone injects code into your site',
          text: 'An old plugin, a known vulnerability. The website sends visitors elsewhere or ends up on Google’s blacklist. Recovery usually costs far more than maintenance.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'What we do',
      title: { main: 'What we actually do,', accent: 'every month.' },
      items: [
        {
          tag: 'Daily',
          title: 'Full backup',
          text: 'Files and database, stored separately from the server. If something happens, we go back to yesterday, not last month.',
        },
        {
          tag: 'Daily',
          title: 'Uptime monitoring',
          text: 'If the website goes down, we’re the first to know, not you, from a client.',
        },
        {
          tag: 'Weekly',
          title: 'Updates with a backup first',
          text: 'We don’t blindly press “update all”. There’s always that day’s backup first, and afterwards we check that the website and the form work.',
        },
        {
          tag: 'Weekly',
          title: 'Security scan',
          text: 'Modified code, foreign files, login attempts. Checked, not assumed.',
        },
        {
          tag: 'Monthly',
          title: 'Hours for changes included',
          text: 'You change a price, a text, a photo, your opening hours. You message us on WhatsApp and it gets done, with no quote for every little thing.',
        },
        {
          tag: 'Monthly',
          title: 'A report you can actually read',
          text: 'What we did, what we found, what we recommend. Not a plugin export nobody reads.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Packages',
      title: { main: 'What each package', accent: 'includes.' },
      columns: ['Essential', 'Partnership', 'Business+'],
      highlight: 1,
      rows: [
        { label: 'Monthly price', values: ['€49', '€129', '€249'] },
        { label: 'Backups and updates', values: ['Yes', 'Yes', 'Yes'] },
        { label: 'Uptime monitoring', values: ['Yes', 'Yes', 'Yes'] },
        { label: 'Security scan', values: ['Yes', 'Yes', 'Yes'] },
        { label: 'Hours of changes per month', values: ['—', 'up to 2', 'up to 5'] },
        { label: 'Monthly report', values: ['—', 'Yes', 'Yes'] },
        { label: 'Priority support on WhatsApp', values: ['—', 'Yes', 'Yes'] },
        { label: 'Advanced security monitoring', values: ['—', '—', 'Yes'] },
        { label: 'Ongoing SEO optimization', values: ['—', '—', 'Yes'] },
      ],
      note: footnoteOf('mentenanta', 'en')?.replace(/^\*\s*/, ''),
    },
    {
      type: 'callout',
      eyebrow: 'A website built by us',
      title: { main: 'If we build your website,', accent: 'maintenance is already included.' },
      paragraphs: [
        'On the monthly packages (Launch, Growth, Scale) maintenance is in the price, and websites paid in full include the first 1–3 months. We don’t deliver a website and disappear: a website left to rot for a year is no longer a reference for us, it’s a problem for both of us.',
        'The packages on this page are for when you already have a website, built by someone else, and want someone to take care of it.',
      ],
      link: {
        label: 'See the packages with a website included',
        href: pageHref('pricing', 'en', '#pachet-complet'),
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Pricing',
      title: { main: 'What maintenance', accent: 'costs.' },
      text: 'Backups, security and monitoring in the background, plus hours for changes on the bigger plans. Cancel whenever you want.',
      plans: plansOf('mentenanta', undefined, 'en'),
      link: linkIn('prices', 'en'),
    },
    {
      type: 'faq',
      eyebrow: 'FAQ',
      title: { main: 'What people ask us', accent: 'about maintenance.' },
      items: [
        {
          q: 'My website works fine. Why would I pay monthly?',
          a: 'For the same reason you change the oil while the car runs fine. Maintenance doesn’t repair what’s broken, it stops things from breaking. If you wait for something to break, you pay for the recovery, which is always more expensive.',
        },
        {
          q: 'Can I just pay when I need something?',
          a: 'You can, but it costs you more. An emergency fix on an infected or crashed website means many hours and, usually, days without any enquiries.',
        },
        {
          q: 'My website wasn’t built by you. Will you maintain it?',
          a: 'Yes, after a check. If it’s built on something that can’t reasonably be maintained, we’ll tell you honestly before you subscribe, not after.',
        },
        {
          q: 'What happens if I cancel?',
          a: 'You cancel whenever you want. You get the backups and full access. We don’t hold your website hostage and there are no exit fees.',
        },
        {
          q: 'Do unused hours expire?',
          a: 'They roll over for up to 3 months, then expire. Otherwise we’d end up owing 20 hours in a single month and couldn’t deliver properly to anyone.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'See also',
      title: { main: 'When it’s time', accent: 'for more.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: ['refacere-site', 'woocommerce', 'optimizare-seo'],
      guidesTitle: 'Guides on website maintenance',
      guides: [
        { label: 'Why website maintenance matters', href: '/mentenanta-site-de-ce-conteaza/' },
        { label: 'Why your website is slow', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'The first 30 days after your website launches',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Free check',
    title: 'We’ll check your website.',
    text: 'We’ll tell you what’s up to date, what’s outdated and what could cost you in the coming months. If there’s nothing to fix, we’ll tell you that too, without selling you anything.',
    label: 'Ask for a free check',
    message: MESSAGE,
    secondary: pageLink('viteza', 'en', 'Test its speed yourself'),
  },
};
