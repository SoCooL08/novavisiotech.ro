/** /creare-site-brasov/: textele pornesc de la pagina WordPress (oct 2026), cu prețurile de acum. */
import type { BlockPage } from '../types';
import { projectPlans, quoteCta } from './shared';

const MESSAGE = 'Salut! Am o firmă în Brașov și aș vrea un site. Putem discuta?';

export const brasov: BlockPage = {
  meta: {
    title: 'Creare site Brașov, prezentare și magazin | Nova Visio Tech',
    description:
      'Creare site în Brașov: landing de la 260 €, site de prezentare de la 550 €, magazin online de la 790 €, plata în 3 tranșe fără dobândă. Discutăm pe WhatsApp.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site în Brașov', href: '/creare-site-brasov/' },
  ],
  service: { name: 'Creare site web pentru firme din Brașov', type: 'Web design' },
  hero: {
    eyebrow: 'Web design · Brașov',
    title: 'Creare site Brașov,',
    accent: 'cu preț public și termen fix.',
    lead: 'Suntem o agenție de web design din Sibiu, la două ore de Brașov. Facem site-uri de prezentare și magazine online pentru firme din Brașov, de la distanță: discutăm pe WhatsApp sau la telefon, iar prețul și tranșele de plată sunt scrise în contract.',
    facts: [
      { value: '260 €', label: 'cel mai mic preț: un landing page' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
      { value: '≤ 2 ore', label: 'până primești oferta orientativă' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce contează în Brașov',
      title: { main: 'Ce contează la un site', accent: 'pentru o firmă din Brașov.' },
      items: [
        {
          tag: 'Google',
          title: 'Căutările care au „Brașov” în ele',
          text: 'Clienții scriu „service auto Brașov” sau „cabinet stomatologic Brașov”. Ca să apari, site-ul are nevoie de o pagină clară pe fiecare serviciu, cu orașul în titlu și în text, și de un profil Google setat pe zona Brașov.',
        },
        {
          tag: 'Turiști',
          title: 'Centrul vechi și Poiana Brașov',
          text: 'Aduc turiști tot anul. Dacă ai pensiune, restaurant sau servicii pentru turiști, contează o versiune în engleză și un buton de rezervare sau de WhatsApp vizibil pe telefon. Varianta în mai multe limbi e inclusă la pachetul Premium.',
        },
        {
          tag: 'Telefon',
          title: 'Cei mai mulți intră de pe mobil',
          text: 'Site-ul trebuie să se încarce repede și să aibă telefonul și WhatsApp-ul la un click. Varianta pentru mobil și optimizarea de viteză sunt incluse, nu se plătesc separat.',
        },
        {
          tag: 'B2B',
          title: 'Firmele de producție',
          text: 'Brașovul are multe firme de producție și furnizori industriali. Pentru ei, site-ul e verificarea pe care o face cumpărătorul înainte să ceară o ofertă.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Cum lucrăm',
      title: { main: 'Fără drumuri,', accent: 'fără ședințe lungi.' },
      text: 'Tot proiectul merge pe WhatsApp, telefon și email.',
      steps: [
        {
          title: 'Discuția de început',
          text: 'Ne spui ce vinzi, cui și ce site ai acum. Primești o recomandare și o ofertă orientativă, de obicei în cel mult 2 ore.',
        },
        {
          title: 'Contractul și avansul',
          text: 'Prețul și tranșele sunt trecute în contract. Începem lucrul imediat după avans.',
        },
        {
          title: 'Construcția site-ului',
          text: 'Ne trimiți textele și pozele, iar noi le așezăm în design. Detaliile le stabilim pe WhatsApp, fără să vii la Sibiu.',
        },
        {
          title: 'Lansarea',
          text: 'Site-ul intră online și plătești a doua tranșă; a treia vine la 30 de zile. Primele luni de mentenanță sunt incluse.',
        },
      ],
    },
    projectPlans(
      'Aceleași prețuri ca pentru firmele din Sibiu, publice. Se pot plăti integral sau în 3 tranșe, fără dobândă.',
    ),
    {
      type: 'proof',
      eyebrow: 'Proiecte livrate de la distanță',
      title: { main: 'Un proiect din Brașov', accent: 'se face exact la fel.' },
      text: 'Lucrăm de la distanță cu firme din toată țara și din afară. Fiecare proiect a mers pe WhatsApp și la telefon.',
      clients: ['savoarea', 'arulash', 'maisonducil'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Despre un site', accent: 'în Brașov.' },
      items: [
        {
          q: 'Trebuie să ne întâlnim ca să pornim proiectul?',
          a: 'Nu. Tot proiectul se face pe WhatsApp, telefon și email, iar de partea cealaltă e un om care îți răspunde, nu un formular.',
        },
        {
          q: 'Cât durează un site?',
          a: 'Un landing page e gata în 5 zile lucrătoare, dacă ai textele și pozele pregătite. Un site de prezentare durează de obicei 1–2 săptămâni, iar un magazin online 3–5 săptămâni.',
        },
        {
          q: 'Se poate plăti în rate?',
          a: 'Da, în 3 tranșe, fără dobândă: avans la semnare, a doua la lansare și ultima la 30 de zile. De exemplu, site-ul Start de 550 € înseamnă 250 € avans + 2 × 150 €. După ultima tranșă, site-ul e integral al tău.',
        },
        {
          q: 'Mă ajutați să apar pe Google în Brașov?',
          a: 'Fiecare site pleacă cu SEO de bază: titluri, descrieri, viteză, pagini pe servicii. Pentru căutările „… Brașov” contează la fel de mult profilul de Google, pe care îl putem pune la punct cu Vizibil Local. Dacă vrei rezultate mai repede, facem și campanii Google Ads.',
        },
        {
          q: 'Am deja un site, făcut de altcineva.',
          a: 'Îl putem lua în mentenanță, de la 49 €/lună, după o verificare. Dacă e construit pe ceva ce nu se poate întreține rezonabil, îți spunem sincer înainte, nu după.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Ce mai putem face', accent: 'pentru tine.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: ['judetul-sibiu', 'hotel', 'romania', 'productie', 'pensiune', 'restaurant'],
      guidesTitle: 'Ghiduri înainte de un site nou',
      guides: [
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
        {
          label: 'Site de prezentare sau magazin online?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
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
