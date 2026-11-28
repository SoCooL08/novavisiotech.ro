/**
 * /creare-site-cabinet-stomatologic/: pagină nouă (oct 2026), pe baza proiectului real Dr. Sava Lidia
 * (Sibiu). Fără promisiuni medicale și fără cifre inventate.
 */
import { plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am un cabinet stomatologic și aș vrea un site.';

export const stomatologic: BlockPage = {
  meta: {
    title: 'Creare site cabinet stomatologic | Nova Visio Tech',
    description:
      'Site pentru cabinet stomatologic sau medical: medicul, cabinetul, tratamentele explicate clar, decontare CAS și programare la un click. Exemplu real: Dr. Sava Lidia.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site pentru cabinet stomatologic', href: '/creare-site-cabinet-stomatologic/' },
  ],
  service: { name: 'Creare site pentru cabinet stomatologic', type: 'Web design medical' },
  hero: {
    eyebrow: 'Site pentru cabinete stomatologice și medicale',
    title: 'Site pentru cabinet stomatologic,',
    accent: 'care inspiră încredere.',
    lead: 'Înainte să sune, pacientul vrea să știe trei lucruri: cine e medicul, cum arată cabinetul și dacă tratamentul de care are nevoie se face acolo. Un site clar răspunde la toate trei și îi pune telefonul la un click.',
    facts: [
      { value: '550 €', label: 'site de prezentare, pachetul Start' },
      { value: '1 click', label: 'până la telefon sau WhatsApp' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi exemplul real', href: '/portofoliu/drsava/' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce caută un pacient',
      title: { main: 'Ce caută un pacient', accent: 'înainte să sune.' },
      items: [
        {
          title: 'Medicul și echipa',
          text: 'Cine te tratează, ce experiență are și pe ce se concentrează: copii, prevenție, implanturi.',
        },
        {
          title: 'Cabinetul, cu poze reale',
          text: 'Sala de tratament, aparatura, sterilizarea. Pozele reale liniștesc un pacient care se teme de dentist.',
        },
        {
          title: 'Tratamentele, explicate',
          text: 'Fiecare tratament pe înțelesul pacientului: ce presupune, cât durează, ce urmează.',
        },
        {
          title: 'Decontare prin CAS',
          text: 'Ce se poate deconta prin Casa de Asigurări, spus clar, fără să sune ca să întrebe.',
        },
        {
          title: 'Programare simplă',
          text: 'Telefon și WhatsApp la un click, cu programul afișat pe fiecare pagină.',
        },
        {
          title: 'Unde ești',
          text: 'Adresa, harta și cum ajungi, inclusiv unde parchezi.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Cum scriem',
      title: { main: 'Încredere prin claritate,', accent: 'nu prin superlative.' },
      paragraphs: [
        'Pe un site medical nu scriem promisiuni de rezultat și nici „cel mai bun din oraș”. Scriem ce face cabinetul, cine lucrează acolo și cum se face o programare, pe înțelesul pacientului.',
        'Recenziile reale de pe Google le aducem pe site, ca pacienții noi să vadă ce spun cei care au fost deja la tine.',
      ],
      link: {
        label: 'Vezi Vizibil Local (profilul de Google)',
        href: '/vizibil-local-google-chatgpt/',
      },
    },
    {
      type: 'proof',
      eyebrow: 'Exemplu real',
      title: { main: 'Dr. Sava Lidia,', accent: 'cabinet stomatologic în Sibiu.' },
      text: 'Site de prezentare pentru un cabinet cu accent pe prevenție și pe pacienții tineri: medicul, cabinetul, decontarea CAS, galeria și blogul pentru pacienți.',
      clients: ['drsava'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Start pentru un cabinet cu puține tratamente, Business dacă vrei o pagină pe fiecare tratament și un blog.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'medicii.' },
      items: [
        {
          q: 'Pot pune prețurile tratamentelor?',
          a: 'Da, dacă vrei. Multe cabinete pun prețuri orientative pentru tratamentele de bază, iar pentru cele complexe scriu „după consultație”.',
        },
        {
          q: 'Pot face programări online?',
          a: 'Telefonul și WhatsApp-ul la un click sunt incluse. Un sistem de programări cu calendar se cotează separat, în funcție de ce folosești deja în cabinet.',
        },
        {
          q: 'Pot schimba singur programul sau textele?',
          a: 'Da. La pachetul Business primești un CMS în care schimbi texte și poze, plus instruire video.',
        },
        {
          q: 'Mă ajutați să apar pe Google în orașul meu?',
          a: 'Site-ul pleacă cu SEO de bază și o pagină pe fiecare tratament. Pentru „dentist + oraș” contează mult și profilul de Google, pe care îl punem la punct cu Vizibil Local.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai mulți pacienți,', accent: 'din căutările locale.' },
      services: ['vizibil-local', 'google-ads', 'mentenanta'],
      niches: ['clinica', 'beauty', 'brasov', 'romania'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'De ce nu apari pe prima pagină Google',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
        {
          label: 'GDPR pe un site mic: ce ești obligat să ai',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
