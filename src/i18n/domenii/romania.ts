/** /creare-site-romania/: textele pornesc de la pagina WordPress (oct 2026), cu prețurile de acum. */
import type { BlockPage } from '../types';
import { projectPlans, quoteCta } from './shared';

const MESSAGE = 'Salut! Aș vrea un site pentru firma mea. Sunt din';

export const romania: BlockPage = {
  meta: {
    title: 'Creare site web în toată România | Nova Visio Tech',
    description:
      'Creare site web pentru firme din toată România: landing de la 260 €, prezentare de la 550 €, magazin de la 790 €, plata în 3 tranșe. Lucrăm la distanță, pe WhatsApp.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site oriunde în România', href: '/creare-site-romania/' },
  ],
  service: { name: 'Creare site web pentru firme din România', type: 'Web design' },
  hero: {
    eyebrow: 'Web design · toată România',
    title: 'Creare site web',
    accent: 'pentru firme din toată țara.',
    lead: 'Suntem o agenție de web design din Sibiu și lucrăm de la distanță cu firme din orice oraș. Discutăm pe WhatsApp sau la telefon, prețul e public, iar tranșele de plată sunt scrise în contract. Fie că ești în București, Cluj sau Constanța, procesul e același.',
    facts: [
      { value: '260 €', label: 'cel mai mic preț: un landing page' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
      { value: '≤ 2 ore', label: 'până primești oferta orientativă' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: `${MESSAGE} …` },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'De ce merge',
      title: { main: 'De ce merge un site', accent: 'făcut la distanță.' },
      items: [
        {
          title: 'Nu pierzi timp cu drumuri și ședințe',
          text: 'Prima discuție durează cât o cafea. După aceea, întrebările și modificările merg pe WhatsApp, iar tot ce am stabilit rămâne scris în conversație.',
        },
        {
          title: 'Prețul nu depinde de oraș',
          text: 'Prețurile sunt publice și aceleași pentru o firmă din București sau din Sibiu. Le vezi înainte să ne scrii.',
        },
        {
          title: 'Site-ul e scris pentru orașul tău',
          text: 'Clienții caută cu orașul în față: „dentist Cluj”, „service auto Iași”. Paginile de servicii le scriem cu orașul și zona în care lucrezi.',
        },
        {
          title: 'Distanța chiar nu contează',
          text: 'Avem clienți în Sibiu, în Mangalia și în Thailanda. Pentru fiecare, procesul a fost același, de la prima discuție până la lansare.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Cum decurge',
      title: { main: 'Patru pași,', accent: 'toți de la distanță.' },
      text: 'Tu te ocupi de firmă, noi de site.',
      steps: [
        {
          title: 'Ne spui de ce ai nevoie',
          text: 'Ce vinzi, cui și ce site ai acum. Primești o recomandare și o ofertă orientativă, de obicei în cel mult 2 ore.',
        },
        {
          title: 'Semnăm și dai avansul',
          text: 'Prețul și tranșele sunt trecute în contract, iar lucrul începe imediat după avans.',
        },
        {
          title: 'Construim site-ul',
          text: 'Ne trimiți textele și pozele, iar noi le așezăm în design. Întrebările le rezolvăm pe WhatsApp, pe măsură ce apar.',
        },
        {
          title: 'Îl lansăm',
          text: 'Site-ul intră online și plătești a doua tranșă; a treia vine la 30 de zile. Primele luni de mentenanță sunt incluse.',
        },
      ],
    },
    projectPlans(
      'Prețuri publice, aceleași în toată țara. Integral sau în 3 tranșe, fără dobândă.',
    ),
    {
      type: 'proof',
      eyebrow: 'Proiecte livrate de la distanță',
      title: { main: 'Din Sibiu', accent: 'până în Thailanda.' },
      text: 'Fiecare proiect făcut de la zero, cu discuțiile pe WhatsApp și la telefon.',
      clients: ['savoarea', 'arulash', 'maisonducil'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Despre un site', accent: 'făcut la distanță.' },
      items: [
        {
          q: 'Lucrați și cu firme din București, Cluj sau Iași?',
          a: 'Da. Lucrăm de la distanță cu firme din orice oraș din România, iar prețurile sunt aceleași ca pentru clienții din Sibiu.',
        },
        {
          q: 'Trebuie să ne vedem ca să pornim?',
          a: 'Nu. Totul se face pe WhatsApp, telefon și email. Ai pe cineva care îți răspunde direct, nu un formular care așteaptă.',
        },
        {
          q: 'Cât durează un site?',
          a: 'Un landing page e gata în 5 zile lucrătoare, dacă ai textele și pozele pregătite. Un site de prezentare durează de obicei 1–2 săptămâni, iar un magazin online 3–5 săptămâni.',
        },
        {
          q: 'Cum se plătește?',
          a: 'Integral sau în 3 tranșe, fără dobândă: avans la semnare, a doua la lansare și ultima la 30 de zile. Site-ul Start de 550 €, de exemplu, înseamnă 250 € avans + 2 × 150 €.',
        },
        {
          q: 'Mă ajutați să apar pe Google în orașul meu?',
          a: 'Fiecare site pleacă cu SEO de bază: titluri, descrieri, viteză, pagini pe servicii. Pentru căutările locale contează mult și profilul de Google, pe care îl putem pune la punct cu Vizibil Local. Dacă vrei rezultate mai repede, facem și campanii Google Ads.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Ce mai putem face', accent: 'pentru tine.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: [
        'judetul-sibiu',
        'avocati',
        'clinica',
        'imobiliare',
        'constructii',
        'brasov',
        'service-auto',
        'productie',
        'pensiune',
        'restaurant',
        'stomatologic',
        'beauty',
      ],
      guidesTitle: 'Înainte să comanzi un site',
      guides: [
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
        {
          label: 'Site de prezentare sau magazin online?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'Primele 30 de zile după lansarea site-ului',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
      ],
    },
  ],
  cta: quoteCta(`${MESSAGE} …`, 'Spune-ne de unde ești.'),
};
