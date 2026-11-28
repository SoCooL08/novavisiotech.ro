/**
 * /creare-site-startup/: pagină nouă (oct 2026), cuvântul „site startup” (+ „landing page startup”, „site
 * pentru aplicație / SaaS”). Ghidul de SEO pentru startup-uri e un articol separat (sesiunea de articole).
 * Dovada tehnică e propriul site (Astro, Cloudflare, PageSpeed 99 pe telefon, RO / EN / DE).
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Lucrez la un startup și am nevoie de un site / landing page pentru ';

export const startup: BlockPage = {
  meta: {
    title: 'Creare site pentru startup sau aplicație | Nova Visio Tech',
    description:
      'Site pentru startup sau aplicație SaaS: landing de validare cu listă de așteptare, versiune în engleză, prețuri, documentație și SEO tehnic.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru startup-uri', href: '/creare-site-startup/' },
  ],
  service: { name: 'Creare site pentru startup-uri și aplicații', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru startup-uri, aplicații și SaaS',
    title: 'Site pentru startup,',
    accent: 'care crește odată cu produsul.',
    lead: 'La început ai nevoie de o pagină care spune clar ce rezolvi și adună adrese de email. Peste șase luni ai nevoie de prețuri, documentație, blog și o versiune în engleză. Construim de la început pe o bază care le poate primi pe toate, fără să refaci site-ul la fiecare rundă.',
    facts: [
      {
        value: planByName('Landing').price.replace('de la ', ''),
        label: 'landing page de validare',
      },
      { value: '99', label: 'PageSpeed pe telefon, pe site-ul nostru, cu același stack' },
      { value: '5 zile', label: 'lucrătoare pentru un landing page' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi landing page-ul', href: '/creare-landing-page/' },
  },
  blocks: [
    {
      type: 'steps',
      eyebrow: 'Pe etape',
      title: { main: 'Site-ul,', accent: 'în ritmul startup-ului.' },
      steps: [
        {
          tag: 'Validare',
          title: 'Landing page cu listă de așteptare',
          text: 'Problema, soluția, pentru cine e, un formular de email. Vezi dacă oamenii chiar vor produsul înainte să-l construiești tot.',
        },
        {
          tag: 'Lansare',
          title: 'Site cu prețuri și funcții',
          text: 'Pagina de prețuri, câte o pagină pe funcție importantă, întrebări frecvente, legătura spre aplicație.',
        },
        {
          tag: 'Creștere',
          title: 'Blog, documentație, limbi',
          text: 'Articole pentru căutările clienților, documentație pentru utilizatori, versiunea în engleză (sau invers, română pentru piața locală).',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce contează',
      title: { main: 'Ce face diferența', accent: 'pentru un produs nou.' },
      items: [
        {
          tag: 'Viteză',
          title: 'Rapid din prima zi',
          text: 'Astro, fără JavaScript inutil, găzduit pe Cloudflare. E stack-ul cu care site-ul nostru are 99 pe telefon în PageSpeed.',
        },
        {
          tag: 'SEO',
          title: 'SEO tehnic din construcție',
          text: 'Adrese curate, sitemap, date structurate, titluri pe fiecare pagină. Nu-l repari după ce ai deja trafic de pierdut.',
        },
        {
          tag: 'Măsurare',
          title: 'Evenimentele care contează',
          text: 'Înscrieri, click pe „Încearcă gratuit”, vizite pe prețuri. Analytics și pixeli instalați la pachetul Business.',
        },
        {
          title: 'Legătura cu aplicația',
          text: 'Butoanele duc spre aplicația ta (app.domeniu.ro), cu parametrii de campanie păstrați.',
        },
        {
          title: 'Engleză din start',
          text: 'Dacă piața e internațională, engleza e versiunea principală, cu hreflang corect pentru română.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Pornești mic,', accent: 'crești fără să refaci.' },
      text: 'Landing pentru validare, Business pentru lansare, Premium pentru mai multe limbi și funcții la comandă.',
      plans: plansOf('site-uri', ['Landing', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'fondatorii.' },
      items: [
        {
          q: 'Nu pot face singur un landing page cu un builder?',
          a: 'Poți, și pentru o săptămână de test e o idee bună. Diferența apare când vrei viteză pe telefon, SEO și un site care crește fără să-l muți de pe platformă.',
        },
        {
          q: 'Construiți și aplicația?',
          a: 'Aplicația propriu-zisă nu e în pachetele noastre: rămâne la echipa ta, iar site-ul trimite spre ea. Funcțiile mai mici de pe site (un calculator, un formular avansat) intră la Premium, ca funcții la comandă.',
        },
        {
          q: 'Pot schimba textele des, după fiecare test?',
          a: 'Da. La Business primești CMS-ul și schimbi singur titluri, texte și prețuri.',
        },
        {
          q: 'Faceți și reclame pentru lansare?',
          a: 'Da, Google Ads și Meta Ads, cu urmărirea conversiilor. Bugetul de reclamă se plătește separat, direct la Google sau Meta.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'De la validare', accent: 'la primii clienți.' },
      services: ['web-design', 'google-ads', 'meta-ads'],
      niches: ['landing-page', 'multilingv', 'optimizare-seo'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'Ghid SEO pentru startup-uri: primele 90 de zile', href: '/ghid-seo-startup/' },
        {
          label: 'Landing page sau site de prezentare?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        { label: 'Site sau Google Ads: cu ce începi', href: '/site-sau-google-ads-cu-ce-incepi/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
