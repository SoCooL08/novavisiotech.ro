/**
 * /creare-site-firma-constructii/: pagină nouă (oct 2026), cuvântul „site firmă construcții” (+ „site
 * renovări”, „site amenajări interioare”). Arhitecții și designerii au pagina lor
 * (/creare-site-arhitect-design-interior/). Fără firmă de construcții în portofoliu.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o firmă de construcții și aș vrea un site. Lucrăm la: ';

export const constructii: BlockPage = {
  meta: {
    title: 'Creare site firmă construcții, renovări | Nova Visio Tech',
    description:
      'Site pentru firmă de construcții sau renovări: lucrări cu poze înainte și după, zona în care lucrezi și cereri de ofertă cu poze pe WhatsApp.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru construcții', href: '/creare-site-firma-constructii/' },
  ],
  service: { name: 'Creare site pentru firmă de construcții', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru construcții, renovări și amenajări',
    title: 'Site pentru firmă de construcții,',
    accent: 'cu lucrările tale ca dovadă.',
    lead: 'Cine renovează o casă sau construiește o hală se teme de un singur lucru: că firma dispare la jumătatea lucrării. Site-ul îi arată lucrările tale terminate, zona în care lucrezi, cum se face oferta și cine răspunde la telefon. Restul îl rezolvi tu la vizită.',
    facts: [
      { value: planByName('Start').price, label: 'site de prezentare, pachetul Start' },
      { value: '1 click', label: 'până la WhatsApp, cu pozele lucrării' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Ce verifică un client', accent: 'înainte să te cheme.' },
      items: [
        {
          tag: 'Lucrări',
          title: 'Lucrări reale, înainte și după',
          text: 'Câte o pagină pe lucrare: ce s-a cerut, ce ați făcut, cât a durat, poze din șantier și de la final. Fotografiile de stoc se recunosc de la o poștă.',
        },
        {
          tag: 'Servicii',
          title: 'Ce faci, pe bucăți',
          text: 'Case la roșu, renovări de apartamente, acoperișuri, fațade, hale. O pagină pe fiecare, ca să apari la „renovare apartament” și nu doar la numele firmei.',
        },
        {
          title: 'Zona în care lucrezi',
          text: 'Orașele și localitățile reale, până unde te deplasezi și din ce valoare de lucrare.',
        },
        {
          title: 'Cum se face oferta',
          text: 'Vizită, măsurători, deviz, termen. Clientul știe de la început câți pași sunt și cât durează.',
        },
        {
          title: 'Echipa și utilajele',
          text: 'Cine lucrează efectiv, cu ce echipamente, de câți ani. Fapte, nu „profesionalism și seriozitate”.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Cererile de ofertă',
      title: { main: 'Mai puține drumuri', accent: 'la clienți care nu cumpără.' },
      bad: {
        title: 'Fără site',
        items: [
          'Telefoane cu „cât costă o renovare?”, fără nicio informație',
          'Vizite la lucrări prea mici sau prea departe',
          'Clientul compară doar prețul, nu și lucrările',
          'Recomandările nu au unde să te verifice',
        ],
      },
      good: {
        title: 'Cu site',
        items: [
          'Cererea vine pe WhatsApp cu poze și dimensiuni',
          'Zona și valoarea minimă sunt scrise pe site',
          'Clientul a văzut deja lucrări ca a lui',
          'Cine primește recomandarea vede firma în 30 de secunde',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Start pentru o echipă cu 2–3 tipuri de lucrări, Business pentru o firmă cu mai multe servicii, galerie de lucrări pe care o completezi singur și blog.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'constructorii.' },
      items: [
        {
          q: 'Pun prețuri pe site?',
          a: 'Un preț orientativ pe metru pătrat sau o valoare minimă de lucrare filtrează cererile care nu se potrivesc. Prețul final rămâne după vizită și deviz.',
        },
        {
          q: 'Pot pune poze din casele clienților?',
          a: 'Cu acordul lor, da. Fără oameni în cadru și fără adresa exactă: „renovare apartament, 3 camere, Sibiu” ajunge.',
        },
        {
          q: 'Pot adăuga singur lucrări noi?',
          a: 'Da. La pachetul Business primești un CMS: urci pozele de pe telefon, scrii două rânduri și lucrarea apare pe site.',
        },
        {
          q: 'Merită Google Ads pentru construcții?',
          a: 'La căutări ca „renovare apartament Sibiu” omul are deja nevoia, deci da, dacă site-ul are pagina potrivită pentru reclamă. Bugetul minim recomandat e în pagina de Google Ads.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe cereri', accent: 'potrivite.' },
      services: ['web-design', 'google-ads', 'vizibil-local'],
      niches: ['productie', 'imobiliare', 'judetul-sibiu'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'Cât costă Google Ads în Sibiu', href: '/cat-costa-google-ads-sibiu-buget-real/' },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
