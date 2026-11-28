/**
 * /creare-site-fotograf/: pagină nouă (oct 2026), cuvântul „site fotograf” (+ „site fotograf nunți”,
 * „portofoliu fotograf”). Arhitecții au pagina lor (tot portofoliu, dar alt client și alt proces).
 * Fără fotograf în portofoliu.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Sunt fotograf și aș vrea un site-portofoliu.';

export const fotograf: BlockPage = {
  meta: {
    title: 'Creare site fotograf, portofoliu rapid | Nova Visio Tech',
    description:
      'Site pentru fotograf de nunți, evenimente sau produs: galerii mari care se deschid repede pe telefon, pachete cu prețuri și cerere cu data evenimentului.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru fotografi', href: '/creare-site-fotograf/' },
  ],
  service: { name: 'Creare site pentru fotografi', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru fotografi și videografi',
    title: 'Site pentru fotograf,',
    accent: 'cu pozele la calitatea pe care o meriți.',
    lead: 'Pe Instagram, pozele tale sunt mici, decupate și amestecate cu reclame. Pe site, o nuntă întreagă se vede pe ecran mare, se deschide repede pe telefon și se termină cu un buton: „Verifică data”. Clientul care ajunge acolo a ales deja stilul tău.',
    facts: [
      { value: planByName('Start').price, label: 'site-portofoliu, pachetul Start' },
      { value: 'AVIF', label: 'imagini comprimate automat, fără pierderi vizibile' },
      { value: '1 click', label: 'de la galerie la verificarea datei' },
    ],
    visual: 'reels',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Ce caută un client', accent: 'care își alege fotograful.' },
      items: [
        {
          tag: 'Galerii',
          title: 'O poveste pe eveniment',
          text: 'Nunta Ioanei și a lui Andrei, nu „Galerie 7”. 30–40 de cadre alese, în ordinea zilei, cu imagini pe tot ecranul.',
        },
        {
          tag: 'Viteză',
          title: 'Mari, dar rapide',
          text: 'Fiecare poză e comprimată automat în AVIF și WebP, la mărimea ecranului. Pe 4G, galeria se deschide în câteva secunde, nu în jumătate de minut.',
        },
        {
          title: 'Pachetele, cu prețuri',
          text: 'Ore de acoperire, numărul de fotografii, album, al doilea fotograf. Un „de la” pe fiecare pachet filtrează cererile.',
        },
        {
          title: 'Verifică data',
          text: 'Formularul pornește cu data și locul evenimentului. Răspunzi din prima dacă ești liber.',
        },
        {
          title: 'Galerii pentru clienți',
          text: 'Dacă folosești deja un serviciu de galerii private pentru livrare, îl legăm de site; nu reinventăm ce merge.',
        },
        {
          title: 'Despre tine',
          text: 'Cum lucrezi în ziua evenimentului, ce echipament ai, cum arată livrarea. Oamenii aleg și omul, nu doar pozele.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Drepturile din poze',
      title: { main: 'Pozele cu oameni,', accent: 'cu acordul lor.' },
      paragraphs: [
        'O fotografie în care se recunoaște o persoană e dată personală. Pentru portofoliu, cere acordul scris al clienților în contract și ține-l la tine; pentru copii, acordul părinților.',
        'Pe site punem o pagină de confidențialitate scrisă pe ce colectează formularul și pe cum folosești pozele, nu un text copiat.',
      ],
      link: {
        label: 'GDPR pe un site mic: ce ești obligat să ai',
        href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Start pentru un portofoliu cu câteva galerii, Business pentru galerii pe care le adaugi singur, blog cu evenimente și analytics.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'fotografii.' },
      items: [
        {
          q: 'Pozele își pierd calitatea la comprimare?',
          a: 'Nu vizibil. Urci fișierul la rezoluția ta, iar build-ul face variante pentru fiecare ecran; originalul rămâne neatins.',
        },
        {
          q: 'Pot adăuga singur galerii noi?',
          a: 'Da. La pachetul Business primești un CMS: urci pozele, scrii titlul și galeria apare pe site.',
        },
        {
          q: 'Pot bloca descărcarea pozelor?',
          a: 'Se poate îngreuna, dar nu împiedica: orice imagine afișată poate fi salvată. Mai eficient e un watermark discret pe cadrele cele mai importante.',
        },
        {
          q: 'Merită un blog?',
          a: 'Da, pentru căutări ca „fotograf nuntă + locația”: un articol pe fiecare eveniment, cu numele locului, aduce căutări de la cei care se căsătoresc acolo.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe date', accent: 'rezervate.' },
      services: ['web-design', 'social-media', 'meta-ads'],
      niches: ['arhitect', 'beauty', 'landing-page'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'De ce site-ul tău e lent', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Reclame Facebook și Instagram pentru afaceri locale',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
