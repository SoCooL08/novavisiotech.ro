/** /en/legal/: the English version of /legal/ (privacy, terms and cookies). */
import { SITE } from '../config/site';
import { pageHref } from './config';
import type { LEGAL, LegalSection } from './legal';

const { company, cui, regCom, address } = SITE.legal;

export const LEGAL_EN: typeof LEGAL = {
  meta: {
    title: 'Legal information: GDPR and terms | Nova Visio Tech',
    description:
      'The privacy policy, terms and conditions and cookie policy of Nova Visio Tech, a web design and digital marketing agency in Sibiu, Romania.',
  },
  crumb: { label: 'Legal information', href: pageHref('legal', 'en') },
  hero: {
    eyebrow: 'Legal information',
    title: 'Terms,',
    accent: 'privacy and cookies.',
    lead: 'In short: we only use your details to reply to you and to work together, we don’t sell them to anyone and we don’t track you on the website with analytics or advertising tools.',
  },
  updated: 'Last updated: 22 October 2026',
  navAria: 'Page sections',
  company: {
    title: 'Company details',
    rows: [
      { label: 'Company name', value: company },
      { label: 'Tax ID (CUI)', value: cui },
      { label: 'Trade Register no.', value: regCom },
      { label: 'Registered office', value: address },
      { label: 'Email', value: SITE.email },
      { label: 'Phone', value: SITE.phoneDisplay },
    ],
  },
  sections: [
    {
      id: 'confidentialitate',
      label: 'Privacy',
      title: 'Privacy policy',
      intro: `How ${company} (“Nova Visio Tech”, “we”) collects, uses and protects your personal data, in line with Regulation (EU) 2016/679 (GDPR).`,
      articles: [
        {
          title: '1. The data controller',
          paragraphs: [
            `${company}, Tax ID ${cui}, ${regCom}, registered office at ${address}, Romania. For any question about your data: ${SITE.email}.`,
          ],
        },
        {
          title: '2. What data we collect',
          list: [
            'Through the contact form: your name, email, phone (optional), the service you’re interested in and your message.',
            'When you write to us on WhatsApp or by email, or call us: the details you send us (name, phone number, message).',
            'Technical data: your IP address and browser type, used by Cloudflare for hosting and protecting the website, and, when you submit the form, by Cloudflare Turnstile for the spam check.',
            'Your language preference (Romanian, English or German), saved only in your browser, not on our servers.',
            'Through the speed test: only the address of the website being tested. We send it to Google PageSpeed Insights, which runs the test, and the result stays in Cloudflare’s memory for at most 30 minutes. We don’t save it in a database and we don’t ask for your contact details.',
            'Through subscribing to articles: your email address. We add it to the subscriber list (Resend) only after you confirm from the email you receive; every email has an unsubscribe link, and after you unsubscribe we stop writing to you.',
            'Through the domain check: only the name you search for. We send it to the domain registries (RoTLD for .ro, EURid for .eu, Verisign for .com), and the result stays in Cloudflare’s memory for at most 10 minutes. We don’t save it.',
            'Through the SEO audit: only the address of the website checked. We open its home page, robots.txt and sitemap once, like a visitor, and the result stays in Cloudflare’s memory for at most 10 minutes. We don’t save the address.',
            'Through booking a call: your name, phone or email and note, plus the chosen time. We keep them in Cloudflare (Durable Objects) and they are deleted automatically 30 days after the call; the confirmation is sent through Resend.',
            'Through the AI assistant on the website: the messages you write to it. They go to Anthropic (the Claude model), which writes the answer; we don’t save them, and Anthropic may keep them for at most 30 days under its policy. Don’t write sensitive personal data in the chat.',
            'Through the client portal (/en/client-portal/), for our clients only: the email address we work with, to send you the sign-in link (through Resend). The project, files and instalments shown there are the ones from our contract.',
            'Anonymous speed measurements: how fast the page appeared and how fast it responded to taps (the Google metrics LCP, INP, CLS), together with the page address, the device type (phone or computer), the connection type and the country. No cookies, no IP address and no identifier that sets you apart from other visitors; we only use them to keep the website fast. They are stored by Cloudflare (Workers Analytics Engine).',
            'Counting conversations: when you tap WhatsApp, our phone number or our email address, or send the form, we note that it happened, together with the page, where the button sits on the page, the start of the WhatsApp message we pre-filled (for example the package you chose) or the service chosen in the form, the device type and the country. We do not record what you write, your number, your IP address, cookies or any identifier; it helps us see which pages bring in enquiries. This is also stored by Cloudflare (Workers Analytics Engine).',
          ],
          after: [
            'We don’t use Google Analytics, Meta Pixel or any other tracking tools on this website, and we don’t do any profiling.',
          ],
        },
        {
          title: '3. Why we use it and on what legal basis',
          list: [
            'To reply to you and send you the quote you asked for: steps taken at your request before a contract (Art. 6(1)(b) GDPR) and the consent you give us in the form (point a).',
            'To work together, if you become a client: performance of the contract (point b).',
            'To protect the website and the form from spam and attacks: our legitimate interest (point f).',
            'To know how fast the website is and which pages bring in enquiries (the anonymous measurements above): our legitimate interest (point f).',
            'To meet our legal obligations, for example invoicing and accounting: legal obligation (point c).',
          ],
        },
        {
          title: '4. How long we keep it',
          paragraphs: [
            'Enquiries that don’t turn into projects are deleted 12 months after the last message. If you become a client, we keep the data for the duration of our work together and then for as long as the law requires for financial and accounting records.',
          ],
        },
        {
          title: '5. Who we share it with',
          paragraphs: [
            'We don’t sell or rent your data. Only the providers that help us operate can access it, on our behalf and in line with the GDPR:',
          ],
          list: [
            'Cloudflare: website hosting, protection and the spam check (Turnstile);',
            'the email provider through which we receive the notification about a new enquiry, and our internal enquiry management application (CRM);',
            'Google (PageSpeed Insights), only the address of the website you test with the speed test;',
            'RoTLD, EURid and Verisign (the .ro, .eu and .com registries), only the domain name you check;',
            'Anthropic (Claude), only the messages written in the AI assistant on the website;',
            'WhatsApp (Meta), only if you choose to write to us there.',
          ],
        },
        {
          title: '6. Transfers outside the EU',
          paragraphs: [
            'Some providers may also process data outside the European Union. In those cases, the transfer is based on the safeguards provided by the GDPR, for example the standard contractual clauses or the EU–US Data Privacy Framework.',
          ],
        },
        {
          title: '7. Your rights',
          paragraphs: [
            `You have the right of access, rectification, erasure, restriction, portability and objection, and you can withdraw your consent at any time, without affecting what was done before. Write to us at ${SITE.email}; we reply within one month at most. You can also lodge a complaint with the Romanian data protection authority (ANSPDCP).`,
          ],
          links: [{ label: 'ANSPDCP: dataprotection.ro', href: 'https://www.dataprotection.ro/' }],
        },
        {
          title: '8. Data security',
          paragraphs: [
            'The website only uses encrypted connections (HTTPS), and only the team members working on an enquiry have access to it.',
          ],
        },
      ],
    },
    {
      id: 'termeni',
      label: 'Terms',
      title: 'Terms and conditions',
      intro: `By using the website ${SITE.url.replace('https://', '')} and the services of ${company}, you agree to the terms below.`,
      articles: [
        {
          title: '1. Our services',
          paragraphs: [
            'We offer website and online store development, maintenance, Google Ads and Meta Ads campaign management, social media and Google profile optimization (Local Visibility). The details, price and deadlines of each project are set in a written quote accepted by both parties.',
          ],
        },
        {
          title: '2. Prices and payments',
          paragraphs: [
            'The prices on the website are indicative; the final quote is confirmed in writing. Nova Visio Tech is not registered for VAT, so no VAT is added to the prices shown.',
            'Project packages are paid in full or in 3 interest-free installments: a deposit when signing, the second installment at launch, the third after 30 days. Subscriptions (maintenance, ads, social media, the packages with a website included) are invoiced monthly.',
          ],
        },
        {
          title: '3. The advertising budget',
          paragraphs: [
            'For Google Ads and Meta Ads, our fee is separate from the ad budget. The budget is paid directly to Google or Meta and remains entirely the client’s.',
          ],
        },
        {
          title: '4. Ownership and rights',
          paragraphs: [
            'Once paid in full, the delivered website belongs to the client. With the monthly packages that include a website, the website belongs to the client at the end of the contract. The domain, hosting and ad accounts are registered in the client’s name.',
            'We may show the work in our portfolio, unless agreed otherwise in writing.',
          ],
        },
        {
          title: '5. Responsibilities',
          paragraphs: [
            'We commit to delivering professionally and on time. We are not liable for delays caused by missing materials or feedback from the client, or by third-party services (hosting, advertising platforms). We don’t guarantee positions on Google or a certain number of clients: results also depend on the market, the budget and the platforms.',
          ],
        },
        {
          title: '6. Disputes',
          paragraphs: [
            'We first try to settle any disagreement amicably. If we can’t, the courts of Romania have jurisdiction. Consumers can also use alternative dispute resolution (ADR) through ANPC, the Romanian consumer protection authority.',
          ],
          links: [
            {
              label: 'ANPC: alternative dispute resolution',
              href: 'https://anpc.ro/ce-este-sal/',
            },
          ],
        },
        {
          title: '7. Changes',
          paragraphs: [
            'We may update these terms. The version in force is always on this page, with the date of the last update.',
          ],
        },
      ],
    },
    {
      id: 'cookie-uri',
      label: 'Cookies',
      title: 'Cookie policy',
      intro:
        'Cookies are small files a website saves in your browser. Our website uses as few as possible.',
      articles: [
        {
          title: '1. What we use',
          list: [
            'We don’t use analytics or marketing cookies (Google Analytics, Meta Pixel, Google Ads).',
            'We keep your language preference in your browser’s local storage (localStorage, key “nvt-lang”), only so we don’t suggest another language on every visit.',
            'Cloudflare, which hosts the website, may use strictly necessary cookies for security and to tell people from bots, for example during the Turnstile check in the form.',
            'The client portal uses a single, strictly necessary cookie: “nvt_portal”, which keeps you signed in for 30 days after you use the link from the email. The “Sign out” button deletes it.',
          ],
        },
        {
          title: '2. Why you don’t see a cookie banner',
          paragraphs: [
            'Because we only use what is strictly necessary for the website to work and stay protected, we don’t need your consent through a banner. If we ever add analytics or marketing tools, we’ll ask for your consent first and update this page.',
          ],
        },
        {
          title: '3. How to delete them',
          paragraphs: [
            'You can delete cookies and local storage at any time in your browser settings (Chrome, Safari, Firefox, Edge). The website will keep working; only your language preference is lost.',
          ],
        },
        {
          title: '4. External websites',
          paragraphs: [
            'Links to WhatsApp, Facebook, Instagram or to our clients’ websites in the portfolio lead to websites with their own privacy and cookie policies.',
          ],
        },
      ],
    },
  ] as LegalSection[],
};
