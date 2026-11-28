/** /en/website-speed-test/: the English version of viteza.ts (same fields). */
import { pageHref } from './config';
import { planByName } from './servicii/shared';
import type { VitezaContent } from './viteza';

const landing = planByName('Landing', 'en').price.replace(/^from /, '');
const care = planByName('Esențial', 'en').price;

export const vitezaEn: VitezaContent = {
  meta: {
    title: 'Free website speed test: your Google PageSpeed score',
    description:
      'Find out in under a minute how fast your website loads on a phone: Google PageSpeed score, LCP, CLS and what slows it down. Free, no account needed.',
  },
  crumb: { label: 'Website speed test', href: pageHref('viteza', 'en') },
  hero: {
    eyebrow: 'Website speed test · free',
    title: 'How fast does',
    accent: 'your website load?',
    lead: 'Type in the address and you get the official Google PageSpeed score, how long a person waits on a phone before seeing the page, and what exactly slows it down. No account, no email.',
  },
  form: {
    label: 'Website address',
    placeholder: 'your-company.com',
    device: 'Test on',
    mobile: 'Phone',
    desktop: 'Computer',
    submit: 'Test',
    note: 'The test is run by Google (PageSpeed Insights), just like on pagespeed.web.dev. It takes 20–40 seconds.',
    noscript: 'The test needs JavaScript. You can run it directly on',
  },
  run: {
    eyebrow: 'The test is running',
    title: 'Google is opening your website now',
    progress: 'Test progress',
    elapsed: 'seconds',
  },
  result: {
    eyebrow: 'Result',
    titlePrefix: 'Result for',
    again: 'Test another website',
    copy: 'Copy the link',
    copied: 'Link copied',
    report: 'Full report on PageSpeed',
    scoresTitle: 'Google scores',
    compare: {
      title: 'Next to our score',
      yours: 'Your website',
      ours: 'This website',
      oursScore: 99,
      note: 'The same Lighthouse test on a phone, run automatically on every change to our website.',
    },
    metricsTitle: 'How long a person waits',
    metricsLead: 'The lab test: a mid-range phone on slow 4G, as Google simulates it.',
    metricsLeadDesktop: 'The lab test: a computer on a wired connection, as Google simulates it.',
    filmTitle: 'How it loads, frame by frame',
    filmLcp: 'the main content appears',
    race: {
      title: 'The race: your website next to ours',
      lead: 'The real frames from the Google test, side by side, in real time.',
      again: 'Run it again',
    },
    issuesTitle: 'What slows it down the most',
    issuesLead: 'From the Google report, sorted by how much time the page would gain.',
    fieldTitle: 'What real visitors feel',
    fieldLead: 'Chrome data (CrUX) from the last 28 days, for 75% of visits.',
    money: {
      text: 'A Deloitte study for Google across 37 brands: 0.1 s faster on a phone brought +8.4% conversions in retail and +10.1% in travel.',
      source: 'Source: Milliseconds Make Millions (2020)',
      href: 'https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html',
    },
    cta: {
      title: 'Want us to fix it?',
      whatsapp: 'I want to make it faster',
      prices: 'See the prices',
    },
  },
  explain: {
    eyebrow: 'What the test measures',
    title: { main: 'Four numbers', accent: 'that matter.' },
    lead: 'Google measures what a person feels, not how “pretty” the code is. The thresholds below are the ones Google publishes for Core Web Vitals.',
    items: [
      {
        abbr: 'Score',
        name: 'Performance (0–100)',
        text: 'The Lighthouse grade on a phone, calculated from the numbers below. 90–100 is green, 50–89 orange, under 50 red.',
        target: 'Our target: above 95',
      },
      {
        abbr: 'LCP',
        name: 'Main content',
        text: 'When the biggest element shows up on screen: the top image or the headline. It’s the moment a person feels the page has “opened”.',
        target: 'Good: under 2.5 s',
      },
      {
        abbr: 'INP / TBT',
        name: 'Response to taps',
        text: 'How long until the page responds to a tap. In the test it shows up as TBT: how long the phone is blocked by scripts.',
        target: 'Good: INP under 200 ms',
      },
      {
        abbr: 'CLS',
        name: 'Stability',
        text: 'How much the page “jumps” while loading: buttons running away from under your finger, text pushed down by an image that appears late.',
        target: 'Good: under 0.1',
      },
    ],
  },
  proof: {
    eyebrow: 'How we work',
    title: { main: 'Our websites', accent: 'pass this test on every change.' },
    lead: 'Any change to a website we coded goes through an automatic Lighthouse test first. If performance drops below 95 or the LCP goes over 2 seconds, the change doesn’t go online.',
    points: [
      { value: '99', label: 'performance on a phone, on this website' },
      { value: '< 2 s', label: 'until the main content appears' },
      { value: '0', label: 'plugins to update' },
    ],
    links: [
      { label: 'Websites coded from scratch', href: pageHref('web-design', 'en') },
      { label: 'Maintenance that keeps them fast', href: pageHref('mentenanta', 'en') },
      { label: 'Delivered projects', href: pageHref('portfolio', 'en') },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: { main: 'About the', accent: 'speed test.' },
    items: [
      {
        q: 'Why do I get a different score from one test to the next?',
        a: 'The test runs on a Google server every time, and your website responds a little differently: the server is busier, an ad or an external script loads more slowly. Differences of a few points are normal. Run the test 2–3 times and look at the middle value.',
      },
      {
        q: 'What’s a good score?',
        a: 'Google colors 90–100 green, 50–89 orange and under 50 red. On a phone, above 90 is very good for a business website or a store. More important than the score are the real numbers: main content under 2.5 s and a page that doesn’t jump.',
      },
      {
        q: 'Why is it worse on a phone than on a computer?',
        a: 'On a phone, Google simulates a mid-range phone on a slow 4G connection, in other words a real customer in a car or a parking lot. It’s the hard test, but it’s the one that counts: most visits to local business websites come from a phone.',
      },
      {
        q: 'Does speed matter for my Google ranking?',
        a: 'Yes, but not on its own. Core Web Vitals (LCP, INP, CLS) are part of the “page experience” signals Google uses, alongside content and relevance. A fast website doesn’t rank higher from speed alone, but a slow one loses people before they see your offer.',
      },
      {
        q: 'How much does it cost to make my website faster?',
        a: `It depends on what the report shows. Sometimes a few optimizations are enough (images, cache, scripts), other times the website sits on a heavy theme and is worth rebuilding. We tell you for free what can be done, once we’ve looked at the result. A new website coded by us starts at ${landing} (landing page), and the maintenance that keeps it fast starts at ${care} a month.`,
      },
      {
        q: 'Do you save the address I test?',
        a: 'We don’t put it in a database and we don’t ask for your email. The address goes to Google, which runs the test, and the result stays in Cloudflare’s memory for 30 minutes, so a repeated test comes back instantly. Then it disappears.',
      },
    ],
  },
  cta: {
    eyebrow: 'Want a website that passes the test?',
    title: 'Let’s talk',
    text: 'Send us the result on WhatsApp and we’ll honestly tell you whether it’s worth fixing or rebuilding.',
    message: 'Hi! I ran the speed test on your website and I’d like your opinion on my website.',
  },
  client: {
    stages: {
      mobile: [
        'We open the website on a test phone, on slow 4G',
        'We wait for the first text on screen',
        'We measure when the main content appears',
        'We check whether the page jumps while loading',
        'We count the scripts that block the phone',
        'We check accessibility and basic SEO',
        'We calculate the final score',
      ],
      desktop: [
        'We open the website on a test computer',
        'We wait for the first text on screen',
        'We measure when the main content appears',
        'We check whether the page jumps while loading',
        'We count the scripts that block the page',
        'We check accessibility and basic SEO',
        'We calculate the final score',
      ],
    },
    device: { mobile: 'on a phone', desktop: 'on a computer' },
    verdict: { good: 'Fast', average: 'Could be better', poor: 'Slow' },
    chip: { good: 'Good', average: 'Average', poor: 'Poor' },
    scores: {
      performance: 'Performance',
      accessibility: 'Accessibility',
      bestPractices: 'Best practices',
      seo: 'SEO',
    },
    outOf: 'out of 100',
    metrics: {
      lcp: {
        name: 'Main content',
        hint: 'when the top image or headline appears',
        target: 'good: under 2.5 s',
      },
      fcp: {
        name: 'First text',
        hint: 'when a person sees the first thing on screen',
        target: 'good: under 1.8 s',
      },
      tbt: {
        name: 'Blocking',
        hint: 'how long the page doesn’t respond to taps',
        target: 'good: under 200 ms',
      },
      cls: {
        name: 'Stability',
        hint: 'how much the page jumps while loading',
        target: 'good: under 0.1',
      },
      si: {
        name: 'Visual speed',
        hint: 'how fast the screen fills up',
        target: 'good: under 3.4 s',
      },
    },
    field: {
      lcp: 'Main content (LCP)',
      inp: 'Response to taps (INP)',
      cls: 'Stability (CLS)',
      pass: 'Passes the Core Web Vitals assessment',
      fail: 'Fails the Core Web Vitals assessment',
      origin: 'Data for the whole domain (this page doesn’t get enough visits on its own).',
      none: 'Google doesn’t have enough real Chrome visits for this website yet to show them. The lab test above remains.',
    },
    race: {
      done: 'done in {s}',
      win: 'This website was ready {x} times faster.',
      close: 'Your website is about as fast as ours. Well done!',
      note: 'Same Google test, same conditions: your website now, ours on {date}.',
    },
    issues: {
      none: 'Nothing serious to fix. The website is already in the green zone.',
      savings: '~{s} faster',
    },
    cta: {
      poor: 'A slow website loses people before they see the offer. Send us the result and we’ll tell you for free what can be fixed and what it costs.',
      average:
        'There are still a few seconds to gain. Send us the result and we’ll tell you for free what to fix first.',
      good: 'Your website is fast. If you want it to stay that way after every update, look at maintenance.',
      message:
        'Hi! I ran the speed test on your website for {url}: {score}/100 {device}, the main content appears in {lcp}. Can you help me make it faster?',
    },
    errors: {
      invalid: 'The address doesn’t look right. Type it like this: your-company.com',
      limit: 'You’ve run a lot of tests in the last few minutes. Try again in a few minutes.',
      unreachable:
        'Google couldn’t open the website: it may be down, the address may be wrong or it blocks robots. Check the address and try again.',
      quota:
        'The test isn’t working right now (Google’s limit). You can run it directly on PageSpeed, with the address already filled in.',
      timeout: 'The test took too long. Try again or run it directly on PageSpeed.',
      failed: 'Something went wrong at Google. Try again or run it directly on PageSpeed.',
      network: 'We couldn’t connect. Check your internet and try again.',
      retry: 'Try again',
      direct: 'Open in PageSpeed',
    },
  },
  schema: {
    name: 'Website speed test',
    description:
      'Free website speed test, with the Google PageSpeed Insights score on phone and computer, Core Web Vitals and recommendations.',
  },
};
