/** /creare-site-firma-productie/: textele pornesc de la pagina WordPress (oct 2026). */
import type { BlockPage } from '../types';
import { auditCta, monthlyPlans } from './shared';

const MESSAGE = 'Salut! Am o firmă de producție și aș vrea o analiză gratuită a site-ului.';

export const productie: BlockPage = {
  meta: {
    title: 'Creare site firmă producție Sibiu, Brașov | Nova Visio Tech',
    description:
      'Site pentru firme de producție: pagină pe fiecare operație, lucrări executate cu poze reale, fișă de capacitate. Treci de verificarea clientului B2B.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site pentru firmă de producție', href: '/creare-site-firma-productie/' },
  ],
  service: { name: 'Creare site pentru firmă de producție', type: 'Web design B2B' },
  hero: {
    eyebrow: 'Producție industrială · Sibiu și Brașov',
    title: 'Site pentru firma de producție,',
    accent: 'care trece de filtrul clientului B2B.',
    lead: 'În industrie nu pierzi contracte la preț, ci înainte să ajungi la preț. Cumpărătorul primește trei furnizori, îi caută pe rând și îl elimină pe cel care nu se verifică repede. Dacă despre tine găsește doar un CUI pe un site de liste de firme, ai ieșit din discuție fără să știi.',
    facts: [
      { value: '1 pagină', label: 'pe fiecare operație' },
      { value: '10 zile', label: 'lucrătoare, varianta de bază' },
      { value: '30 zile', label: 'garanție: îți returnăm setup-ul' },
    ],
    visual: 'build',
    primary: { label: 'Cere analiza gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'table',
      eyebrow: 'Verificarea',
      title: { main: 'Ce verifică un cumpărător', accent: 'înainte să ceară ofertă.' },
      columns: ['Cât contează'],
      highlight: 0,
      rows: [
        { label: 'Are un site propriu', values: ['Da / Nu'] },
        { label: 'Se vede ce produci exact', values: ['Critic'] },
        { label: 'Lucrări executate, cu poze', values: ['Critic'] },
        { label: 'Dotări și capacitate', values: ['Important'] },
        { label: 'Certificări, dacă le ai', values: ['Important'] },
        { label: 'Pe cine sună pentru ofertă', values: ['Critic'] },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Cum decide',
      title: { main: 'Cum decide', accent: 'un client industrial.' },
      text: 'Nu ca un consumator. Nu cumpără impulsiv și nu-l impresionezi cu animații. Trece printr-un proces:',
      items: [
        {
          tag: 'Pasul 1',
          title: 'Primește o nevoie și caută furnizori',
          text: 'Pe Google, cu termeni tehnici: „confecții metalice sudate”, „debitare laser tablă”, „hale metalice Sibiu”. Dacă site-ul tău nu conține acele cuvinte, nu exiști la pasul ăsta.',
        },
        {
          tag: 'Pasul 2',
          title: 'Deschide câteva site-uri și taie repede',
          text: 'Caută dovada că poți executa ce îi trebuie. Un site vechi sau gol înseamnă risc, iar el nu-și asumă risc pe banii firmei.',
        },
        {
          tag: 'Pasul 3',
          title: 'Caută lucrări ca a lui',
          text: 'Nu vrea „experiență vastă”. Vrea să vadă că ai mai făcut fix piesa aia, structura aia. Pozele din hala ta bat orice text.',
        },
        {
          tag: 'Pasul 4',
          title: 'Cere ofertă de la cine a rămas',
          text: 'De obicei de la doi furnizori. Aici începe negocierea de preț, dar doar dacă ai trecut de primii trei pași.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Ce primești',
      title: { main: 'Ce găsește de obicei', accent: 'și ce găsește la tine.' },
      bad: {
        title: 'Pe majoritatea site-urilor',
        items: [
          '„Prelucrări metalice”, fără detalii',
          'Poze de stock',
          'Nimic despre utilaje sau dimensiuni',
          'Certificările nu apar nicăieri',
          'Un formular anonim',
        ],
      },
      good: {
        title: 'Pe site-ul tău',
        items: [
          'O pagină pe fiecare operație: debitare laser, îndoire, sudură MIG/TIG, sablare, vopsire',
          'Lucrări executate, pe tipuri de proiect, cu poze din hală',
          'Fișă de capacitate: dotări, dimensiuni maxime, materiale',
          'Certificările (EN 1090, ISO 9001), dacă le ai',
          'Persoana de contact, cu nume și telefon, plus cerere de ofertă cu desenul atașat',
        ],
      },
    },
    {
      type: 'proof',
      eyebrow: 'Am mai lucrat cu un producător',
      title: { main: 'Știm ce caută', accent: 'un client tehnic.' },
      text: 'Am livrat site-ul pentru Fideliana, care face echipamente pentru utilaje grele, cu produsele pe tipuri de utilaj și comandă din coș. Știm diferența dintre „confecții metalice” și ce caută un client care are nevoie de o piesă anume.',
      clients: ['fideliana'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    monthlyPlans(
      'Pachetul Creștere are 5–8 pagini, destul cât să ai o pagină pe fiecare operație, plus reclame Google și Meta.',
    ),
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'producătorii.' },
      items: [
        {
          q: 'Clienții mei vin din recomandări. Am nevoie de site?',
          a: 'Recomandarea te aduce în discuție, site-ul te ține în ea. Chiar și când te recomandă cineva, cumpărătorul te caută înainte să sune, iar ce găsește atunci decide dacă mai sună.',
        },
        {
          q: 'N-am poze bune din hală.',
          a: 'Le facem. Fotografia la sediu e inclusă în pachetele mai mari, iar în industrie e partea care contează cel mai mult.',
        },
        {
          q: 'Cât durează?',
          a: '10 zile lucrătoare pentru varianta de bază, 15–20 pentru un site complet, cu portofoliu și pagini pe operații. Termenul e fix.',
        },
        {
          q: 'Cine scrie textele tehnice?',
          a: 'Le scriem noi, după o discuție cu tine sau cu omul tău din producție. Tu corectezi ce nu e exact.',
        },
        {
          q: 'Faceți și reclame pentru industrie?',
          a: 'Da, dar sincer: în B2B industrial, o poziție bună în Google pe termeni tehnici bate de obicei reclamele. Începem cu site-ul făcut corect și vedem după.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'După site,', accent: 'pasul următor.' },
      services: ['google-ads', 'mentenanta', 'web-design'],
      niches: ['transport', 'constructii', 'service-auto', 'brasov', 'romania'],
      guidesTitle: 'Ghiduri pentru site-ul unei firme de producție',
      guides: [
        {
          label: 'Ce caută un client B2B pe site-ul firmei tale',
          href: '/site-firma-productie-client-b2b/',
        },
        { label: 'De ce se încarcă greu site-ul tău', href: '/de-ce-site-ul-tau-este-lent/' },
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE),
};
