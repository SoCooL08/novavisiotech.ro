/**
 * /creare-site-restaurant/: pagină nouă (oct 2026), pe baza proiectului real Savoarea Transilvaniei
 * (comenzi online cu plată cu cardul, Sibiu). Pachetele sunt cele de magazin online.
 */
import { plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am un restaurant și aș vrea un site cu comenzi online.';

export const restaurant: BlockPage = {
  meta: {
    title: 'Site pentru restaurant, cu comenzi online | Nova Visio Tech',
    description:
      'Site pentru restaurant cu comenzi online: meniul zilei, plată cu cardul, ridicare sau livrare, alergeni și facturi pe firmă. Exemplu real: Savoarea Transilvaniei.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site pentru restaurant', href: '/creare-site-restaurant/' },
  ],
  service: { name: 'Creare site cu comenzi online pentru restaurante', type: 'Comenzi online' },
  hero: {
    eyebrow: 'Site pentru restaurante și catering',
    title: 'Site pentru restaurant,',
    accent: 'cu comenzi direct la tine.',
    lead: 'Aplicațiile de livrare aduc comenzi, dar iau comision din fiecare. Un site al tău, cu meniul zilei și plata cu cardul, îi lasă pe clienții care te știu deja să comande direct de la tine.',
    facts: [
      { value: '790 €', label: 'cel mai mic magazin: Shop Mini' },
      { value: 'Card', label: 'plată online sau la ridicare' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'shop',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi exemplul real', href: '/portofoliu/savoarea/' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce trebuie să aibă',
      title: { main: 'Ce trebuie să aibă', accent: 'un site de restaurant.' },
      items: [
        {
          title: 'Meniul, clar și la zi',
          text: 'Meniul zilei sau al săptămânii, cu poze și prețuri, ușor de citit pe telefon.',
        },
        {
          title: 'Comandă și plată online',
          text: 'Coș, plată cu cardul (Stripe sau Netopia) sau numerar la ridicare ori la livrare.',
        },
        {
          title: 'Ridicare sau livrare',
          text: 'Zonele de livrare, minimul de comandă și intervalul orar, afișate înainte de coș.',
        },
        {
          title: 'Alergeni la fiecare fel',
          text: 'Alergenii și valorile nutriționale lângă fiecare preparat, nu într-un PDF uitat.',
        },
        {
          title: 'Pentru firme',
          text: 'Prânz livrat la birou și facturi pe CUI, cu facturare automată la pachetul Shop Pro.',
        },
        {
          tag: 'Esențial',
          title: 'Program și telefon la vedere',
          text: 'Când gătești, când primești comenzi și unde te găsește lumea, pe fiecare pagină.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Exemplu real',
      title: { main: 'Savoarea Transilvaniei:', accent: 'comenzi online în Sibiu.' },
      text: 'Savoarea gătește zilnic prânz ardelenesc. Pe site, clienții aleg din meniul zilei, plătesc cu cardul și ridică mâncarea sau o primesc acasă; firmele primesc factură pe CUI.',
      clients: ['savoarea'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Comenzi online,', accent: 'pe platforme dovedite.' },
      text: 'Shopify sau WooCommerce: plățile, comenzile și facturile merg din prima, iar tu schimbi singur meniul și prețurile.',
      plans: plansOf('magazine'),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'restaurantele.' },
      items: [
        {
          q: 'Sunt deja pe aplicațiile de livrare. Mai am nevoie de site?',
          a: 'Aplicațiile te aduc în fața clienților noi. Site-ul e pentru cei care te știu deja și vor să comande direct, fără comisionul aplicației, plus pentru firmele care vor factură pe CUI.',
        },
        {
          q: 'Pot schimba singur meniul zilei?',
          a: 'Da. Primești instruire video și schimbi preparatele, prețurile și disponibilitatea fără să ne suni.',
        },
        {
          q: 'Cum plătesc clienții?',
          a: 'Cu cardul online, prin Stripe sau Netopia, ori numerar la ridicare sau la livrare, după cum alegi.',
        },
        {
          q: 'Pot da facturi pe firmă automat?',
          a: 'Da, la pachetul Shop Pro facturarea e automată (SmartBill sau Oblio). La pachetele mai mici, facturile se emit manual.',
        },
        {
          q: 'Cât durează?',
          a: '20–30 de zile lucrătoare pentru Shop Start, 30–40 pentru Shop Pro cu integrări. Termenul e fix și scris în contract.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe comenzi,', accent: 'din mai multe locuri.' },
      services: ['magazin', 'meta-ads', 'vizibil-local'],
      niches: ['cofetarie', 'hotel', 'pensiune', 'brasov', 'romania'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Cum deschizi un magazin online în România',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        {
          label: 'Reclame pe Facebook și Instagram pentru afaceri locale',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
