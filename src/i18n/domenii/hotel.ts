/**
 * /creare-site-hotel/: pagină nouă (oct 2026), cuvântul „site hotel” (+ „rezervări directe hotel”).
 * /creare-site-pensiune/ rămâne pe pensiuni și agroturism; aici: hoteluri, cu motor de rezervări de la
 * channel manager, mai multe limbi, evenimente și restaurant. Fără hotel în portofoliu (Sonnenhaus e pensiune).
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am un hotel și aș vrea un site cu rezervări directe.';

export const hotel: BlockPage = {
  meta: {
    title: 'Creare site hotel cu rezervări directe | Nova Visio Tech',
    description:
      'Site pentru hotel: camere și tarife, motorul de rezervări al channel managerului tău, engleză și germană, pagini pentru evenimente și restaurant.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru hoteluri', href: '/creare-site-hotel/' },
  ],
  service: { name: 'Creare site pentru hotel', type: 'Web design pentru turism' },
  hero: {
    eyebrow: 'Site pentru hoteluri',
    title: 'Site pentru hotel,',
    accent: 'care aduce rezervări directe.',
    lead: 'Oaspetele te găsește adesea pe o platformă de rezervări, apoi îți caută numele pe Google ca să vadă hotelul de aproape. Dacă site-ul tău se deschide greu, arată prost pe telefon sau nu are buton de rezervare, se întoarce pe platformă și plătești comisionul. Un site bun îl ține la tine.',
    facts: [
      { value: planByName('Premium').price, label: 'site multilingv, pachetul Premium' },
      { value: '3 limbi', label: 'română, engleză, germană în Premium' },
      { value: '1 click', label: 'de la cameră la rezervare' },
    ],
    visual: 'local',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Ce caută oaspetele', accent: 'înainte să rezerve.' },
      items: [
        {
          tag: 'Camere',
          title: 'Fiecare tip de cameră, cu pagina lui',
          text: 'Suprafață, paturi, vedere, dotări, poze mari și prețul de la care pornește. Butonul de rezervare deschide direct camera respectivă.',
        },
        {
          tag: 'Rezervări',
          title: 'Motorul de rezervări pe care îl ai',
          text: 'Legăm site-ul de motorul de rezervări al channel managerului pe care îl folosești deja, ca disponibilitatea să fie aceeași peste tot.',
        },
        {
          tag: 'Limbi',
          title: 'Engleză și germană',
          text: 'Cu o adresă pentru fiecare limbă și hreflang, ca un turist din Germania să te găsească în germană.',
        },
        {
          title: 'Evenimente și conferințe',
          text: 'Săli, capacități, meniuri, formular de cerere pentru nunți, botezuri sau evenimente corporate.',
        },
        {
          title: 'Restaurant, spa, extra',
          text: 'Tot ce poate cumpăra oaspetele în plus, cu program și prețuri.',
        },
        {
          title: 'Ce vezi în zonă',
          text: 'Atracțiile din jur, cu timpul de mers. Răspunde la căutări și ține oaspetele pe site.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Rezervările directe',
      title: { main: 'Ce te trimite înapoi', accent: 'pe platformă.' },
      bad: {
        title: 'Site care pierde rezervări',
        items: [
          'Buton „Rezervă” care deschide un email',
          'Prețuri mai mari decât pe platformă',
          'Pozele de acum 10 ani',
          'Doar în română, pentru turiști străini',
          'Se încarcă în 8 secunde pe telefon',
        ],
      },
      good: {
        title: 'Site care le ține la tine',
        items: [
          'Disponibilitate și preț pe loc, din channel manager',
          'Un motiv să rezervi direct: mic dejun, parcare, check-out mai târziu',
          'Poze recente, mari, pe fiecare cameră',
          'Engleză și germană, scrise pentru cititorul de acolo',
          'Codat de la zero, rapid pe 4G',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Business pentru un hotel mic doar în română, Premium pentru mai multe limbi, evenimente și integrarea motorului de rezervări.',
      plans: plansOf('site-uri', ['Business', 'Premium']),
      split: true,
      footnote:
        'Integrarea motorului de rezervări depinde de channel managerul folosit; o confirmăm în ofertă, după ce vedem ce ai.',
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'hotelierii.' },
      items: [
        {
          q: 'Nu am channel manager. Ce fac?',
          a: 'Pentru un hotel mic, cererea de rezervare pe WhatsApp sau prin formular, confirmată de recepție, poate ajunge la început. Când crește numărul de camere, un channel manager evită suprarezervările.',
        },
        {
          q: 'Pot avea prețuri mai mici pe site decât pe platforme?',
          a: 'Depinde de contractul cu fiecare platformă. Ce poți oferi aproape mereu e un avantaj în plus la rezervarea directă: mic dejun, parcare, ora de check-out.',
        },
        {
          q: 'Cine traduce textele?',
          a: 'Stabilim în ofertă: le poți aduce de la un traducător sau ne putem ocupa noi. Pentru germană, recomandăm o ultimă citire făcută de un vorbitor nativ.',
        },
        {
          q: 'Faceți și pozele?',
          a: 'Pozele de cameră se fac cel mai bine de un fotograf de interioare. Noi le optimizăm, ca să fie clare și să se deschidă repede.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe rezervări,', accent: 'mai puțin comision.' },
      services: ['web-design', 'google-ads', 'social-media'],
      niches: ['pensiune', 'restaurant', 'multilingv'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'De ce site-ul tău e lent', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Google Business Profile: 3 setări',
          href: '/google-business-profile-sibiu-3-setari/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
