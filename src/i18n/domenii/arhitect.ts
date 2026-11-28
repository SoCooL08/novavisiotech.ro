/**
 * /creare-site-arhitect-design-interior/: pagină nouă (oct 2026), cuvintele „site arhitect” și „site design
 * interior” (același tip de site: portofoliu de proiecte). Constructorii au pagina lor. Fazele de proiectare
 * (studiu de fezabilitate, DTAC pentru autorizația de construire, proiect tehnic) sunt cele uzuale.
 * Fără birou de arhitectură în portofoliu.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Sunt arhitect / designer de interior și aș vrea un site-portofoliu.';

export const arhitect: BlockPage = {
  meta: {
    title: 'Site pentru arhitect sau design interior | Nova Visio Tech',
    description:
      'Site-portofoliu pentru arhitect sau design interior: proiecte cu imagini mari care se încarcă repede, procesul pe faze și cerere cu brief.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru arhitecți', href: '/creare-site-arhitect-design-interior/' },
  ],
  service: {
    name: 'Creare site pentru arhitecți și designeri de interior',
    type: 'Web design',
  },
  hero: {
    eyebrow: 'Site pentru arhitecți și designeri de interior',
    title: 'Site pentru arhitect,',
    accent: 'în care proiectele vorbesc primele.',
    lead: 'Pentru un arhitect sau un designer de interior, site-ul e portofoliul. Imaginile trebuie să fie mari și clare, dar să se deschidă repede și pe telefon; proiectele trebuie să spună povestea, nu doar să arate frumos; iar clientul trebuie să înțeleagă cum lucrezi înainte să te sune.',
    facts: [
      { value: planByName('Business').price, label: 'site-portofoliu cu CMS, pachetul Business' },
      { value: 'AVIF', label: 'imagini comprimate automat, la build' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Proiectele',
      title: { main: 'Un proiect,', accent: 'spus ca o poveste.' },
      text: 'Așa e construită pagina fiecărui proiect.',
      items: [
        {
          tag: 'Brief',
          title: 'Ce a cerut clientul',
          text: 'O casă pentru o familie cu trei copii pe un teren în pantă; un apartament de 52 mp pentru cineva care lucrează de acasă.',
        },
        {
          tag: 'Constrângeri',
          title: 'Ce a fost greu',
          text: 'Bugetul, orientarea, regulamentul de urbanism, structura existentă. Aici se vede cum gândești.',
        },
        {
          tag: 'Soluția',
          title: 'Ce ai propus',
          text: 'Planuri, randări, materiale. Cu imagini mari, care se măresc pe ecran întreg.',
        },
        {
          tag: 'Rezultatul',
          title: 'Cum arată acum',
          text: 'Fotografiile de la final și, dacă vrei, cuvintele clientului.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce mai conține',
      title: { main: 'Ce vrea să afle', accent: 'un client nou.' },
      items: [
        {
          tag: 'Proces',
          title: 'Cum lucrezi, pe faze',
          text: 'Pentru arhitecți: tema, studiul de fezabilitate, DTAC pentru autorizație, proiectul tehnic, asistența pe șantier. Pentru designeri: consultanță, proiect 3D, lista de achiziții, execuție.',
        },
        {
          tag: 'Imagini',
          title: 'Rapide pe telefon',
          text: 'Fiecare imagine e comprimată automat în AVIF și WebP, la mărimea ecranului. Portofoliul nu mai durează 10 secunde pe 4G.',
        },
        {
          title: 'Cerere cu brief',
          text: 'Un formular scurt: tipul proiectului, suprafața, localitatea, bugetul orientativ și termenul. Primul telefon pornește de la ceva concret.',
        },
        {
          title: 'Biroul și echipa',
          text: 'Cine semnează proiectele, ce pregătire are, unde e biroul.',
        },
        {
          title: 'Filtre pe tipuri de proiect',
          text: 'Case, apartamente, spații comerciale, birouri. Clientul vede direct proiecte ca al lui.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Business pentru un birou care adaugă singur proiecte noi, Premium pentru animații, filtre avansate sau o versiune în engleză.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'arhitecții și designerii.' },
      items: [
        {
          q: 'Am deja portofoliul pe Instagram sau Behance. De ce site?',
          a: 'Acolo ești un profil printre mii, iar pozele sunt mici și decupate. Pe site, proiectul are pagina lui, apare în Google la „arhitect + oraș” și se termină cu un formular de contact.',
        },
        {
          q: 'Pot pune randări, nu doar fotografii?',
          a: 'Da, marcate ca randări. Clientul trebuie să știe ce e construit și ce e propunere.',
        },
        {
          q: 'Cât de mari pot fi imaginile?',
          a: 'Urci fișierul la rezoluția ta. Build-ul face singur variantele mici pentru telefon și pe cele mari pentru ecranele late.',
        },
        {
          q: 'Pot adăuga singur proiecte?',
          a: 'Da. La pachetul Business primești un CMS cu instruire video: adaugi textul, imaginile și filtrele proiectului.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Portofoliul,', accent: 'văzut de cine trebuie.' },
      services: ['web-design', 'social-media', 'meta-ads'],
      niches: ['constructii', 'imobiliare', 'multilingv'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'De ce site-ul tău e lent', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Landing page sau site de prezentare?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
