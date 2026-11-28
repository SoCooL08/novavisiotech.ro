/**
 * /creare-landing-page/: pagină nouă (oct 2026), cuvântul „creare landing page” (+ „landing page preț”).
 * Comparația informațională „landing sau site de prezentare” rămâne în articolul de pe blog; aici e
 * serviciul: pachetul Landing din pricing.ts, pentru ce e bun și ce îl face să aducă cereri.
 */
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { planByName, plansOf, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Am nevoie de un landing page pentru ';
const landing = planByName('Landing');

export const landingPage: BlockPage = {
  meta: {
    title: `Creare landing page ${landing.price} | Nova Visio Tech`,
    description: `Landing page pentru o campanie de reclame, un produs nou sau un eveniment: o pagină, un scop, formular și WhatsApp. ${landing.price}, gata în 5 zile.`,
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Landing page', href: '/creare-landing-page/' },
  ],
  service: { name: 'Creare landing page', type: 'Web design' },
  hero: {
    eyebrow: 'Landing page · Sibiu',
    title: 'Creare landing page',
    accent: 'care duce la un singur pas.',
    lead: 'Un landing page e o singură pagină cu un singur scop: o cerere de ofertă, o programare sau o înscriere. Îl folosești pentru o campanie de reclame, un produs nou sau un eveniment. E codat de la zero, ca restul site-urilor noastre, și e gata în 5 zile lucrătoare după ce primim textele și pozele.',
    facts: [
      { value: landing.price.replace('de la ', ''), label: 'pachetul Landing, prețul de pornire' },
      { value: '5 zile', label: 'lucrătoare, după ce primim textele' },
      { value: '1 scop', label: 'un singur buton, repetat pe toată pagina' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețul', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Când ai nevoie',
      title: { main: 'Când ai nevoie', accent: 'de un landing page.' },
      items: [
        {
          tag: 'Reclame',
          title: 'O campanie Google Ads sau Meta',
          text: 'Reclama promite ceva precis, iar pagina continuă exact de acolo. Nu-l trimiți pe om pe prima pagină a site-ului, unde trebuie să caute singur oferta.',
        },
        {
          title: 'Un produs sau un serviciu nou',
          text: 'Îl prezinți separat de restul firmei, cu prețul, dovezile și întrebările lui.',
        },
        {
          title: 'Un eveniment sau o înscriere',
          text: 'Curs, atelier, deschidere, ofertă de sezon: data, locul, ce primești și formularul.',
        },
        {
          title: 'O idee de testat',
          text: 'Vrei să vezi dacă oamenii chiar cer serviciul înainte să investești într-un site întreg.',
        },
        {
          title: 'Prima prezență online',
          text: 'Nu ai încă site și ai nevoie de ceva corect, rapid, cu telefonul și WhatsApp-ul la un click.',
        },
        {
          tag: 'Recrutare',
          title: 'Angajări',
          text: 'Postul, programul, salariul (dacă îl spui) și un formular scurt. Funcționează bine cu reclamele Meta.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Ce îl face să meargă',
      title: { main: 'Cinci lucruri', accent: 'care aduc cererea.' },
      items: [
        {
          tag: 'Promisiunea',
          title: 'Titlul repetă ce a promis reclama',
          text: 'Omul a dat click pe „Revizie auto 249 lei”. Primul lucru pe care îl vede pe pagină trebuie să fie exact asta, nu „Bine ați venit”.',
        },
        {
          tag: 'Dovada',
          title: 'Poze, cifre și recenzii reale',
          text: 'Poze cu locul și oamenii tăi, recenzii de pe Google, cifre pe care le poți susține. Fără imagini de stoc care se văd de la o poștă.',
        },
        {
          tag: 'Pasul',
          title: 'Un singur buton',
          text: 'Același îndemn, repetat după fiecare secțiune: sună, scrie pe WhatsApp sau completează formularul. Fără meniu care trimite omul în altă parte.',
        },
        {
          tag: 'Viteza',
          title: 'Se încarcă pe loc, pe telefon',
          text: 'Cei mai mulți vin din reclame de pe telefon. Pagina e codată de la zero, fără temă și fără pluginuri, ca să nu plătești click-uri pentru oameni care pleacă înainte să vadă ceva.',
        },
        {
          tag: 'Măsurarea',
          title: 'Știi câte cereri a adus',
          text: 'Formularul și click-urile pe telefon sau WhatsApp se pot urmări ca și conversii în Google Ads sau Meta, ca reclamele să învețe cui să se arate.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Landing sau site',
      title: { main: 'Landing page', accent: 'sau site de prezentare?' },
      text: 'Diferența nu e doar numărul de pagini, ci ce trebuie să facă vizitatorul.',
      columns: ['Landing', 'Start'],
      highlight: 0,
      rows: [
        { label: 'Pagini', values: ['1', '1–3'] },
        { label: 'Scopul', values: ['o singură acțiune', 'prezentarea firmei'] },
        { label: 'Formular + WhatsApp', values: ['Da', 'Da'] },
        { label: 'SEO', values: ['de bază', 'on-page de bază'] },
        { label: 'Mentenanță inclusă', values: ['prima lună', 'primele 2 luni'] },
        { label: 'Plata în 3 tranșe', values: ['la cerere', 'Da'] },
      ],
      note: 'Dacă oamenii te caută după nume și vor să afle cine ești, ai nevoie de un site. Dacă îi aduci tu, cu o reclamă, pentru un singur lucru, un landing page convertește mai bine.',
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Un landing page,', accent: 'la preț public.' },
      text: 'Textele și pozele le trimiți tu, iar noi îți spunem ce secțiuni are pagina și ce trebuie să scrie în fiecare.',
      plans: plansOf('site-uri', ['Landing', 'Start']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre landing page-uri.' },
      items: [
        {
          q: 'Pot pune landing page-ul pe domeniul pe care îl am deja?',
          a: 'Da, ca pagină separată sau pe un subdomeniu (de exemplu oferta.firmata.ro). Dacă ai nevoie, îți cumperi un domeniu nou, pe numele tău, de obicei sub 15 € pe an.',
        },
        {
          q: 'Cine scrie textele?',
          a: 'Tu, pentru că tu îți cunoști clienții. Noi îți dăm structura: ce secțiuni are pagina, în ce ordine și ce trebuie să răspundă fiecare. Apoi le așezăm în design.',
        },
        {
          q: 'Merge cu reclamele Google și Meta?',
          a: 'Da, pentru asta e făcut. Legăm formularul și click-urile pe telefon de conversiile din Google Ads sau Meta. Campaniile le putem administra tot noi, separat.',
        },
        {
          q: 'Ce se întâmplă după prima lună de mentenanță?',
          a: `Poți continua cu mentenanța, de la ${planByName('Esențial').price} pe lună, sau ne scrii doar când ai nevoie de o modificare.`,
        },
        {
          q: 'Pot transforma landing page-ul într-un site mai târziu?',
          a: 'Da. Designul și codul rămân, iar pe lângă pagina de acum adăugăm paginile de care ai nevoie.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Pagina e gata.', accent: 'Acum adu oameni pe ea.' },
      services: ['google-ads', 'meta-ads', 'web-design'],
      niches: ['abonament', 'optimizare-seo'],
      guidesTitle: 'Ghiduri înainte să începi',
      guides: [
        {
          label: 'Landing page sau site de prezentare?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        { label: 'Site sau Google Ads: cu ce începi', href: '/site-sau-google-ads-cu-ce-incepi/' },
        { label: '7 greșeli în Google Ads', href: '/greseli-google-ads-buget/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
