/**
 * /creare-site-avocat/: pagină nouă (oct 2026), cuvântul „site avocat” (+ „creare site cabinet avocatură”).
 * Regulile citate (verificate pe textul primar, 19 oct 2026): Legea 51/1995 art. 47, Statutul profesiei de
 * avocat art. 243¹ alin. (2) și Decizia interpretativă UNBR nr. 125/2024 (Anexa XXXIV pct. 8.2 și 8.3).
 * Fără proiect de avocatură în portofoliu, deci fără bloc de dovezi.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Sunt avocat și aș vrea un site pentru cabinet.';
const UNBR =
  'https://www.unbr.ro/wp-content/uploads/2025/05/01_08_Anexa-08_Decizie-interpretativa-125-2024_publicitate.pdf';

export const avocati: BlockPage = {
  meta: {
    title: 'Creare site avocat, după regulile UNBR | Nova Visio Tech',
    description:
      'Site pentru cabinet de avocatură: domeniile de practică, contact discret, domeniu și reclame conforme cu Statutul profesiei și Decizia UNBR 125/2024.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru avocați', href: '/creare-site-avocat/' },
  ],
  service: { name: 'Creare site pentru cabinet de avocatură', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru avocați și societăți de avocați',
    title: 'Site pentru avocat,',
    accent: 'sobru, clar și în regulile profesiei.',
    lead: 'Un client care caută un avocat vrea să afle repede trei lucruri: dacă te ocupi de problema lui, cine ești și cum ajunge la o discuție. Site-ul răspunde la toate trei, fără superlative și fără promisiuni, pentru că publicitatea avocaților are reguli scrise în lege și în Statutul profesiei.',
    facts: [
      { value: planByName('Start').price, label: 'site de prezentare, pachetul Start' },
      { value: '0', label: 'comparații cu alți avocați sau promisiuni de rezultat' },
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
      title: { main: 'Ce caută un client', accent: 'înainte să te sune.' },
      items: [
        {
          tag: 'Practică',
          title: 'Domeniile de practică, pe înțeles',
          text: 'Câte o pagină pentru dreptul familiei, succesiuni, dreptul muncii sau litigii comerciale: ce situații acoperi și cum decurge colaborarea. Așa te găsește cine caută exact problema lui.',
        },
        {
          title: 'Cine ești',
          text: 'Formația profesională, baroul, limbile în care lucrezi. Fapte verificabile, nu adjective.',
        },
        {
          title: 'Contact discret',
          text: 'Formularul cere doar nume, telefon și domeniul, nu detaliile cazului. Restul se discută la consultație.',
        },
        {
          title: 'Unde și când',
          text: 'Adresa sediului, programul, harta și cum se face o programare pentru consultație.',
        },
        {
          tag: 'Articole',
          title: 'Articole care explică pașii',
          text: 'Ce acte trebuie la o succesiune, cum decurge un divorț la notar sau în instanță. Răspund la căutările în care oamenii încă se informează.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Regulile profesiei',
      title: { main: 'Ce nu scriem', accent: 'pe site-ul unui avocat.' },
      paragraphs: [
        'Statutul profesiei de avocat (art. 243¹) cere ca tot ce publici, inclusiv online, să fie transparent, veridic și corect și să nu fie comparativ cu alți profesioniști, echivoc sau înșelător. Așa că pe site nu apar „cel mai bun avocat din Sibiu”, procente de procese câștigate sau promisiuni de rezultat.',
        'Decizia interpretativă UNBR nr. 125/2024 adaugă două reguli care țin direct de site: domeniul de internet poate folosi termeni generici doar împreună cu numele cabinetului sau inițialele lui (deci nu „avocatdivort.ro”), iar promovarea în motoarele de căutare și pe rețelele sociale nu se poate face doar pe termeni generici, fără numele cabinetului.',
      ],
      link: { label: 'Citește Decizia UNBR 125/2024 (PDF)', href: UNBR },
    },
    {
      type: 'steps',
      eyebrow: 'Google',
      title: { main: 'Cum apari în Google', accent: 'în limitele regulilor.' },
      steps: [
        {
          title: 'Domeniu cu numele tău',
          text: 'Ex. „popescu-avocat.ro”. Îți alegem din prima un domeniu pe care nu va trebui să-l schimbi.',
        },
        {
          title: 'Pagini pe domenii de practică',
          text: 'Google arată pagina despre succesiuni celui care caută „avocat succesiune Sibiu”, fără să folosești termenul în nume.',
        },
        {
          title: 'Profilul de Google',
          text: 'Categoria corectă, programul, adresa. Recenziile clienților rămân ale lor: nu le scriem și nu le cumpărăm.',
        },
        {
          title: 'Reclame cu numele cabinetului',
          text: 'Dacă vrei Google Ads, anunțurile poartă numele cabinetului, nu doar „avocat divorț”. Le verificăm cu tine înainte de pornire.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Start pentru un avocat cu 2–3 domenii de practică, Business pentru o societate cu mai mulți avocați, o pagină pe fiecare domeniu și articole.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'avocații.' },
      items: [
        {
          q: 'Pot face reclame pe Google ca avocat?',
          a: 'Legea permite publicitatea, cu condiția să fie obiectivă și să corespundă adevărului (Legea 51/1995, art. 47). Potrivit Deciziei UNBR 125/2024, promovarea în motoarele de căutare nu se poate face doar pe termeni generici, fără numele cabinetului. Înainte de o campanie, verifică și cu baroul tău.',
        },
        {
          q: 'Am deja un domeniu de tipul „avocat-oras.ro”. Ce fac?',
          a: 'Decizia UNBR 125/2024 îl consideră echivoc. Mutăm site-ul pe un domeniu cu numele cabinetului și punem redirect 301 de pe cel vechi, ca să nu pierzi linkurile existente.',
        },
        {
          q: 'Pot publica numele clienților sau cazurile câștigate?',
          a: 'Secretul profesional și regulile de publicitate fac din asta un teren riscant. Pe site-urile pe care le facem nu punem nume de clienți, procente de procese câștigate sau recenzii inventate.',
        },
        {
          q: 'Pot schimba singur articolele?',
          a: 'Da. La pachetul Business primești un CMS în care scrii și publici articole, plus instruire video.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai mulți clienți,', accent: 'din căutări.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['refacere-site', 'multilingv', 'judetul-sibiu'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'GDPR pe un site mic: ce ești obligat să ai',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'De ce nu apari pe prima pagină Google',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
