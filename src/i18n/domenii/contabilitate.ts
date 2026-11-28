/**
 * /creare-site-contabilitate/: pagină nouă (oct 2026), cuvântul „site firmă contabilitate” (+ „site expert
 * contabil”, „site contabil autorizat”). Fără firmă de contabilitate în portofoliu. Termenele și obligațiile
 * pomenite (25 ale lunii, e-Factura, SAF-T / D406) sunt doar exemple de subiecte pentru articole.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o firmă de contabilitate și aș vrea un site.';

export const contabilitate: BlockPage = {
  meta: {
    title: 'Creare site firmă de contabilitate | Nova Visio Tech',
    description:
      'Site pentru firmă de contabilitate sau expert contabil: servicii pe pachete, ofertă după numărul de documente, articole despre termenele fiscale.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru contabilitate', href: '/creare-site-contabilitate/' },
  ],
  service: { name: 'Creare site pentru firmă de contabilitate', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru contabili și firme de contabilitate',
    title: 'Site pentru firmă de contabilitate,',
    accent: 'care aduce clienții potriviți.',
    lead: 'Un antreprenor își caută contabilul în două momente: când deschide firma și când nu mai e mulțumit de cel vechi. În ambele cazuri vrea să afle repede dacă lucrezi cu firme ca a lui, cât costă aproximativ și cum se face predarea actelor. Site-ul răspunde la toate, înainte de prima discuție.',
    facts: [
      { value: planByName('Start').price, label: 'site de prezentare, pachetul Start' },
      { value: '1 formular', label: 'cu tipul firmei și numărul de documente' },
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
      title: { main: 'Ce vrea să știe', accent: 'un antreprenor.' },
      items: [
        {
          tag: 'Servicii',
          title: 'Ce faci, pe pachete',
          text: 'Contabilitate pentru SRL și PFA, salarizare, înființări de firme, consultanță fiscală. Câte o pagină pe fiecare, ca să apari la „contabilitate PFA” sau „salarizare”.',
        },
        {
          tag: 'Prețuri',
          title: 'Un preț de pornire',
          text: '„De la X lei pe lună, până la Y documente.” Clientul care caută cel mai ieftin contabil se filtrează singur.',
        },
        {
          title: 'Cerere de ofertă care te ajută',
          text: 'Formularul întreabă ce trebuie pentru o ofertă: forma juridică, plătitor de TVA sau nu, angajați, documente pe lună.',
        },
        {
          title: 'Cine semnează',
          text: 'Expertul contabil, cu numărul din Tabloul CECCAR, pe care clientul îl poate verifica public.',
        },
        {
          tag: 'Articole',
          title: 'Termenele, explicate',
          text: 'Ce se depune până pe 25, ce s-a schimbat la e-Factura sau la SAF-T. Articolele aduc căutări și arată că ești la zi.',
        },
        {
          title: 'Cum predai actele',
          text: 'Pe email, într-un dosar comun sau la birou: clientul știe de la început cum va lucra cu tine.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Clienți de oriunde',
      title: { main: 'Contabilitate', accent: 'și pentru firme din alte orașe.' },
      text: 'Actele circulă electronic, deci clientul nu trebuie să fie în orașul tău. Site-ul e cel care te face găsit acolo.',
      steps: [
        {
          title: 'Pagini pe servicii',
          text: 'Google arată pagina despre salarizare celui care caută „firmă salarizare”, din orice oraș.',
        },
        {
          title: 'Articole utile',
          text: 'Un articol bun despre termenele lunii aduce căutări an de an.',
        },
        {
          title: 'Profilul de Google',
          text: 'Pentru clienții din oraș, care caută „contabil” pe hartă.',
        },
        {
          title: 'Discuția online',
          text: 'Telefon, WhatsApp sau video, direct din site.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Start pentru un contabil care lucrează singur, Business pentru o firmă cu mai multe servicii și articole publicate din CMS.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'contabilii.' },
      items: [
        {
          q: 'E bine să pun prețuri pe site?',
          a: 'Un preț de pornire, da: elimină discuțiile cu cine caută doar cel mai mic preț. Oferta exactă rămâne după ce vezi volumul de documente.',
        },
        {
          q: 'Cine scrie articolele?',
          a: 'Tu, pentru că tu știi subiectele și termenele. În CMS-ul de la Business le publici singur, oricând, iar instruirea video îți arată cum.',
        },
        {
          q: 'Pot avea un portal unde clienții încarcă documentele?',
          a: 'Se poate construi, ca funcție la comandă. De multe ori ajunge un dosar comun pe care îl folosești deja; îți spunem cinstit ce are sens.',
        },
        {
          q: 'Ce date personale colectează formularul?',
          a: 'Doar ce trebuie pentru ofertă: nume, telefon, email și câteva date despre firmă. Fără CNP, fără acte încărcate prin formular.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai mulți clienți,', accent: 'din tot orașul și din țară.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['avocati', 'startup', 'romania'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'GDPR pe un site mic: ce ești obligat să ai',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
