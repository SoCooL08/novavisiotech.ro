/** /en/portfolio/ and the case studies (/en/portfolio/<client>/): the English version of portofoliu.ts. */
import { pageHref } from './config';
import type { CASE_UI, CaseStudy } from './portofoliu';
import { linkIn } from './servicii/shared';
import type { BlockPage } from './types';

export const TAG_LABELS_EN: Record<string, string> = {
  'Dezvoltare web': 'Web development',
  SEO: 'SEO',
  eCommerce: 'Store and online ordering',
  'UX/UI': 'UX/UI',
};

export const CASE_UI_EN: typeof CASE_UI = {
  crumb: { label: 'Portfolio', href: pageHref('portfolio', 'en') },
  facts: {
    industry: 'Industry',
    location: 'Where',
    work: 'What we did',
    result: 'The result',
    highlight: 'In short',
    collab: 'in collaboration',
  },
  live: 'See the live website',
  newTab: '(opens in a new tab)',
  similar: 'I want a website like this',
  similarMessage: (name: string) =>
    `Hi! I saw the ${name} project in your portfolio and I’d like something similar.`,
  features: {
    eyebrow: 'On the website',
    title: { main: 'What the website', accent: 'does.' },
  },
  story: { eyebrow: 'The story', title: { main: 'How the project', accent: 'started.' } },
  result: {
    eyebrow: 'The result',
    note: 'Result reported by the client.',
  },
  nav: { aria: 'Other projects', prev: 'Previous project', next: 'Next project' },
  cta: {
    eyebrow: 'Your project',
    title: 'You’re next.',
    text: 'Tell us what you have in mind and you’ll get an indicative quote within a few hours, free and with no strings attached.',
    label: 'Message us on WhatsApp',
  },
};

export const CASES_EN: Record<string, CaseStudy> = {
  savoarea: {
    meta: {
      title: 'Savoarea Transilvaniei: online ordering | Nova Visio Tech',
      description:
        'Case study: a website with online ordering and card payment for Savoarea Transilvaniei, a Sibiu restaurant cooking Transylvanian lunch every day.',
    },
    industry: 'Restaurant, lunch cooked daily',
    location: 'Sibiu',
    summary:
      'Savoarea Transilvaniei cooks Transylvanian lunch every day in Sibiu. On the website, customers choose from the menu of the day, pay by card and pick up the food or have it delivered.',
    features: [
      {
        title: 'Menu of the day and of the week',
        text: 'Soups, traditional dishes and full meals, with allergens and nutritional values for every dish.',
      },
      {
        title: 'Online ordering',
        text: 'Orders between 12:00 and 18:00, paid online by card or in cash on pickup or delivery.',
      },
      {
        title: 'Pickup or delivery',
        text: 'Pickup from 16 Egalității Street or delivery in Sibiu, free from 5 meals.',
      },
      {
        title: 'For companies',
        text: 'Lunch delivered to the office, company invoices sent by email and email alerts with the menu of the day.',
      },
    ],
  },
  fideliana: {
    meta: {
      title: 'Fideliana: website with product orders | Nova Visio Tech',
      description:
        'Case study: a website for Fideliana in Sibiu, equipment for heavy machinery, with products by category and ordering from the cart.',
    },
    industry: 'Equipment for heavy machinery',
    location: 'Sibiu',
    summary:
      'Fideliana makes and delivers equipment and parts for construction, agricultural, snow-clearing and logistics machinery. The website shows them by machine type and brings in orders straight from the page.',
    features: [
      {
        title: 'Products by machine type',
        text: 'Excavators, front loaders, tractors, trucks, jeeps and forklifts, each with its own equipment: buckets, snow blades, quick couplers.',
      },
      {
        title: 'Ordering from the cart',
        text: 'A shopping cart, with payment by bank transfer, card or cash on delivery, and delivery across Romania.',
      },
      {
        title: 'Quote requests and WhatsApp',
        text: 'A quote form, WhatsApp, phone and email, for customers who want to talk first.',
      },
      {
        title: 'Partners, offers, blog',
        text: 'Pages for partner brands, special offers, news and guides on buckets and tooth systems.',
      },
    ],
  },
  oti: {
    meta: {
      title: 'OTI: online store for hospitality supplies | Nova Visio Tech',
      description:
        'Case study: the OTI online store for hospitality and household supplies, built for bulk orders, with prices with and without VAT and tiered discounts.',
    },
    industry: 'Hospitality and household supplies',
    location: 'Romania',
    summary:
      'OTI sells hospitality and household supplies online: paper, disposable packaging, bags and cleaning products. The store is built for bulk orders.',
    features: [
      {
        title: 'Prices with and without VAT',
        text: 'Every product shows the price with and without VAT, the stock and the quantity, and you add it to the cart straight from the list.',
      },
      {
        title: 'Volume discounts',
        text: '3%, 5% and 10% off at thresholds of RON 500, 1,000 and 2,000 excluding VAT, plus loyalty points.',
      },
      {
        title: 'Account, favorites, history',
        text: 'Customer account, favorites list, recently viewed products and a newsletter.',
      },
      {
        title: 'Delivery and legal pages',
        text: 'A clearly shown minimum order, delivery in 1–2 working days and all the legal pages: returns, warranty, terms.',
      },
    ],
  },
  sonnenhaus: {
    meta: {
      title: 'Sonnenhaus: guesthouse website near Sibiu | Nova Visio Tech',
      description:
        'Case study: a website for the Sonnenhaus guesthouse in Marpod, near Sibiu, with rooms, gallery, map and bookings on WhatsApp.',
    },
    industry: 'Guesthouse with a pool',
    location: 'Marpod, Sibiu County',
    summary:
      'Sonnenhaus is a guesthouse with a heated pool in Marpod, about 30 km from Sibiu. The website presents the rooms, facilities and surroundings and sends booking requests straight to WhatsApp.',
    features: [
      {
        title: 'Rooms and rates',
        text: 'Superior double room, twin room and renting the whole house for 10–14 people, with rates, breakfast and house rules.',
      },
      {
        title: 'Booking on WhatsApp',
        text: 'The booking buttons open WhatsApp, and a booking is confirmed with a 50% deposit.',
      },
      {
        title: 'Gallery and facilities',
        text: 'A gallery by category: rooms, living room with fireplace, kitchen, pool, yard and gazebo.',
      },
      {
        title: 'Map and what to see nearby',
        text: 'An interactive map of the Hârtibaciu Valley and the nearby attractions by travel time: Sibiu’s old town, ASTRA, Bâlea Lake.',
      },
      {
        title: 'Reviews and questions',
        text: 'Reviews from Google, Booking.com and TripAdvisor, plus answers about pets, the road and the pool in winter.',
      },
    ],
  },
  sofiaman: {
    meta: {
      title: 'Sofiaman: online store for pajamas | Nova Visio Tech',
      description:
        'Case study: the Sofiaman online store for pajamas and loungewear, with a size guide, reviews and fast checkout.',
    },
    industry: 'Pajamas and loungewear',
    location: 'Târgu Neamț, Neamț County',
    summary:
      'Sofiaman sells pajamas, loungewear and home textiles online and also has physical shops. The online store takes visitors quickly from product to order.',
    features: [
      {
        title: 'Collections and categories',
        text: 'Pajamas, nightgowns, robes, slippers, bedding, blankets and candles, plus seasonal collections and new arrivals.',
      },
      {
        title: 'Size guide and reviews',
        text: 'Size guide, plus sizes, ratings and product reviews, best sellers and quick add to cart.',
      },
      {
        title: 'Payment and delivery',
        text: 'Card, Apple Pay, Google Pay and Shop Pay; delivery through several couriers and to lockers, free above a certain amount.',
      },
      {
        title: 'Returns and physical shops',
        text: 'Returns within 30 days, free in the shops, and a page listing the physical shops.',
      },
      {
        title: 'Romanian and English',
        text: 'The website is in Romanian and English, with a choice of country and currency.',
      },
    ],
  },
  maisonducil: {
    meta: {
      title: 'Maison Ducil Thailand: bilingual website | Nova Visio Tech',
      description:
        'Case study: a website in Thai and English for Maison Ducil in Bangkok, a lash extension school, with online courses, products and contact on LINE.',
    },
    industry: 'Courses and products for lash extensions',
    location: 'Bangkok, Thailand',
    summary:
      'Maison Ducil is a lash extension school in Bangkok that also sells products imported from France. The website is in Thai and English and collects sign-ups for the online courses.',
    features: [
      {
        title: 'Thai and English',
        text: 'Two language versions, for customers in Thailand and for international ones.',
      },
      {
        title: 'Online courses and a waiting list',
        text: 'Three online courses (extensions, lash lifting, adhesive chemistry), with a waiting list form.',
      },
      {
        title: 'Products, with a comparison',
        text: 'Adhesives, tweezers, lashes and accessories, with a comparison of three adhesives by setting speed; purchases go through the official Shopee store.',
      },
      {
        title: 'Contact on LINE',
        text: 'LINE (the messaging app used in Thailand), phone and email, plus social media and a newsletter.',
      },
    ],
  },
  metas: {
    meta: {
      title: 'Metas Automobile: website for a car dealer | Nova Visio Tech',
      description:
        'Case study: a website for Metas Automobile, a used car dealer in Sibiu, with car stock, car financing, buy-back and requests for a price or a test drive.',
    },
    industry: 'Used car dealer',
    location: 'Sibiu',
    summary:
      'Metas Automobile sells used cars in Sibiu and brings them in to order from Germany and the rest of Europe. The website puts the stock up front and leads visitors to a price request or a test drive.',
    features: [
      {
        title: 'The car stock',
        text: 'Every car has its own page: price in euros, year, fuel, power, mileage and engine.',
      },
      {
        title: 'Car financing',
        text: 'Financing through partners (TBI Bank, Mogo), for up to 60 months.',
      },
      {
        title: 'Buy-back and import to order',
        text: 'Your old car can be valued and used as a down payment, and cars can be brought in to order from Europe.',
      },
      {
        title: 'Price requests and test drives',
        text: 'Forms to request a price and book a test drive, plus WhatsApp and prices in EUR or RON.',
      },
    ],
  },
  drsava: {
    meta: {
      title: 'Dr. Sava Lidia: dental clinic website | Nova Visio Tech',
      description:
        'Case study: a business website for the Dr. Sava Lidia dental clinic in Sibiu, with information on state health insurance coverage, a gallery and a blog.',
    },
    industry: 'Dental clinic',
    location: 'Sibiu',
    summary:
      'Dr. Lidia Sava’s clinic in Sibiu focuses on prevention and on children and young patients. The website presents the clinic and explains which services the national health insurance (CAS) covers.',
    features: [
      {
        title: 'About the clinic',
        text: 'About the doctor, the clinic and the care for young patients, with a focus on prevention and oral hygiene.',
      },
      {
        title: 'Coverage through CAS',
        text: 'Which dental services can be covered by the Sibiu Health Insurance House (CAS).',
      },
      {
        title: 'Photo gallery',
        text: 'Photos of the clinic, the sterilization room and the equipment.',
      },
      {
        title: 'A blog for patients',
        text: 'Articles written for patients, linked from the main pages.',
      },
    ],
  },
  arulash: {
    meta: {
      title: 'Arulash Academy: lash academy website | Nova Visio Tech',
      description:
        'Case study: a website for AruLash Academy in Mangalia, lash extension courses, with a portfolio, reviews and bookings.',
    },
    industry: 'Lash extension academy',
    location: 'Mangalia',
    summary:
      'AruLash Academy is Andreea Ruican’s lash extension academy in Mangalia, with online and in-person courses. The website presents the courses and the work and leads students to a booking.',
    features: [
      {
        title: 'The courses, in detail',
        text: 'The Basic 1–4D course (5 days, groups of at most 3) and the individual advanced course, with everything you learn.',
      },
      {
        title: 'Portfolio of work',
        text: 'A gallery of work and awards, plus the lash styles: natural, soft and creative effects.',
      },
      {
        title: 'Reviews and questions',
        text: 'Students’ reviews and answers about beginners, duration, models and support after the course.',
      },
      {
        title: 'Booking in one click',
        text: 'The “Book a session” and “Message me” buttons go straight to Instagram messages, where bookings are made.',
      },
    ],
  },
};

export const portofoliuEn: BlockPage = {
  meta: {
    title: 'Portfolio: websites, stores and apps | Nova Visio Tech',
    description:
      'Real Nova Visio Tech projects: websites and online stores for businesses in Sibiu, across Romania and in Thailand, plus our own apps Mai e loc? and Azi Pot.',
  },
  crumbs: [{ label: 'Portfolio', href: pageHref('portfolio', 'en') }],
  hero: {
    eyebrow: 'Web design portfolio · Sibiu',
    title: 'Our work,',
    accent: 'your results.',
    lead: 'We don’t collect pretty websites for their own sake. Whether it’s an online store that sells or a business website that brings in enquiries, every project starts from one simple question: how do we bring in more clients?',
    facts: [
      { value: '9', label: 'projects delivered' },
      { value: '2', label: 'apps of our own, built in public' },
      { value: 'RO · TH', label: 'clients in Romania and Thailand' },
    ],
    primary: {
      label: 'Get a quote',
      message: 'Hi! I saw your portfolio and I want a website like these.',
    },
    secondary: { label: 'See the prices', href: pageHref('pricing', 'en') },
  },
  blocks: [
    {
      type: 'proof',
      id: 'proiecte',
      eyebrow: 'Projects',
      title: { main: 'Every project,', accent: 'with its own story.' },
      text: 'Tap a project to see what it does. The first two are our own apps, in development.',
      clients: [
        'savoarea',
        'fideliana',
        'oti',
        'sonnenhaus',
        'maisonducil',
        'sofiaman',
        'metas',
        'drsava',
        'arulash',
      ],
      apps: ['mai-e-loc', 'azi-pot'],
      internal: true,
      filters: {
        all: 'All',
        aria: 'Filter projects',
        options: [
          { label: 'Apps', kind: 'app' },
          { label: 'Business websites', kind: 'site' },
          { label: 'Stores and online ordering', kind: 'shop' },
        ],
      },
    },
    {
      type: 'steps',
      eyebrow: 'How we work',
      title: { main: 'Every project,', accent: 'the same standard.' },
      steps: [
        {
          title: 'We understand the business',
          text: 'Goals, audience, competition. We define what “success” means before we build anything.',
        },
        {
          title: 'We build with a plan',
          text: 'Design and development built on your identity, made for speed and for enquiries from day one.',
        },
        {
          title: 'We launch and measure',
          text: 'We put the website online, set up tracking and see what works, with data.',
        },
        {
          title: 'We keep adjusting',
          text: 'We strengthen what brings clients and cut what burns money. Growth is a process.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Why us',
      title: { main: 'What our clients', accent: 'get.' },
      items: [
        {
          title: 'Direct communication',
          text: 'You talk directly to the person building your project. No middlemen, no broken telephone.',
        },
        {
          title: 'Speed and technical quality',
          text: 'Fast websites, optimized for Google and for mobile. The technical side is taken seriously, not left “for later”.',
        },
        {
          title: 'Support after launch',
          text: 'We don’t disappear after handover. We stay close, with maintenance and adjustments when needed.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Services',
      title: { main: 'What we can do', accent: 'for you.' },
      services: ['web-design', 'magazin', 'google-ads'],
    },
  ],
  cta: {
    eyebrow: 'Your project',
    title: 'You’re next.',
    text: 'Tell us what you have in mind and you’ll get a free quote, with no strings attached.',
    label: 'Get a quote',
    message: 'Hi! I saw your portfolio and I want a website like these.',
    secondary: linkIn('prices', 'en'),
  },
};
