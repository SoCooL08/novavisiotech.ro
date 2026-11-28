/** /creare-site-service-auto/: textele pornesc de la pagina WordPress (oct 2026). */
import type { BlockPage } from '../types';
import { auditCta, monthlyPlans } from './shared';

const MESSAGE = 'Salut! Am un service auto și aș vrea o analiză gratuită a site-ului.';

export const serviceAuto: BlockPage = {
  meta: {
    title: 'Creare site service auto Sibiu, Brașov | Nova Visio Tech',
    description:
      'Site pentru service auto, construit ca să aducă programări: pagini pe fiecare serviciu, telefon la un click, sub 3 secunde pe mobil. Sibiu, Brașov și toată țara.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site pentru service auto', href: '/creare-site-service-auto/' },
  ],
  service: { name: 'Creare site pentru service auto', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru service auto · Sibiu și Brașov',
    title: 'Site pentru service auto,',
    accent: 'construit ca să sune telefonul.',
    lead: 'Nu începe de la design. Începe de la momentul în care omul te caută de fapt: duminică seara, când i s-a aprins un martor în bord și are nevoie de mașină luni la 7. Dacă atunci găsește doar o fișă pe Google Maps, sună pe altcineva.',
    facts: [
      { value: '10 zile', label: 'lucrătoare, varianta de bază' },
      { value: '< 3 s', label: 'încărcare pe date mobile' },
      { value: '30 zile', label: 'garanție: îți returnăm setup-ul' },
    ],
    visual: 'local',
    primary: { label: 'Cere analiza gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Problema',
      title: { main: 'Nu că n-ai site.', accent: 'Că nu te găsește nimeni când contează.' },
      text: 'Am deschis zeci de site-uri de service-uri auto din Sibiu și Brașov. Tiparul se repetă:',
      items: [
        {
          tag: 'Tiparul 1',
          title: 'Doar Google Maps',
          text: 'Ai recenzii bune și clienți mulțumiți, dar cine caută „service auto” vede doar un pin pe hartă. Concurenții cu site apar deasupra ta.',
        },
        {
          tag: 'Tiparul 2',
          title: 'Site din 2016, lăsat baltă',
          text: 'Se deschide greu pe telefon, textul e mic, numărul nu e clicabil. Omul închide în câteva secunde și nu știi că a existat.',
        },
        {
          tag: 'Tiparul 3',
          title: 'Nu se vede ce faci exact',
          text: 'Scrie „reparații auto”, dar omul caută „schimb distribuție”, „diagnoză computerizată”, „ITP”. Dacă nu scrie pe site, nu apari în căutare.',
        },
        {
          tag: 'Tiparul 4',
          title: 'Niciun mod de a programa',
          text: 'Fără formular, fără WhatsApp. Cine te găsește la 23:40 nu are cum să-ți lase un mesaj, iar până dimineață a uitat.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce primești',
      title: { main: 'Ce face un site de service', accent: 'care chiar aduce programări.' },
      text: 'Nu un design premiat. Câteva lucruri, făcute corect:',
      items: [
        {
          title: 'Sub 3 secunde pe date mobile',
          text: 'Nu pe Wi-Fi la birou, ci pe 4G, în parcare, cum te caută oamenii de fapt. Site scris de la zero, fără teme umflate.',
        },
        {
          title: 'O pagină pe fiecare serviciu',
          text: 'Distribuție, frâne, diagnoză, climatizare, ITP. Așa apari în Google pe ce caută omul, nu pe un termen generic.',
        },
        {
          title: 'Telefon și WhatsApp la un click',
          text: 'Pe tot site-ul, nu ascunse în footer sau într-un formular cu nouă câmpuri.',
        },
        {
          title: 'Recenziile Google, pe site',
          text: 'Ai deja dovada. Doar că stă pe Maps, unde n-o vede cine intră pe site.',
        },
        {
          title: 'Profilul de Google, setat corect',
          text: 'Program, servicii, poze, categorii. E gratuit și aproape nimeni nu-l completează cum trebuie.',
        },
        {
          tag: 'Inclus',
          title: 'Mentenanță lunară',
          text: 'Actualizări, backup, securitate și ore de modificări. Nu dispărem după lansare.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Am mai lucrat în domeniu',
      title: { main: 'Știm cum caută', accent: 'un client auto.' },
      text: 'Am livrat site-ul pentru Metas Automobile, un parc auto din Sibiu: stocul de mașini, credit auto, cerere de preț și test drive. Știm ce îl face pe un client să sune.',
      clients: ['metas'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    monthlyPlans(
      'Pachetul Creștere include și reclamele Google și Meta, pentru service-urile care vor programări, nu doar prezență online.',
    ),
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'service-urile.' },
      items: [
        {
          q: 'Cât durează până e gata?',
          a: '10 zile lucrătoare pentru varianta de bază, 15–20 pentru un site complet. Termenul e fix și scris în contract.',
        },
        {
          q: 'Am deja un site. Merită reparat sau refăcut?',
          a: 'Depinde de ce e sub el. Îți spunem sincer după ce ne uităm, inclusiv când răspunsul e „nu-l atinge, e în regulă”.',
        },
        {
          q: 'Trebuie să scriu eu textele?',
          a: 'Nu. Le scriem noi, pe baza a ce ne spui la telefon despre servicii și clienți. Tu doar confirmi.',
        },
        {
          q: 'Ce se întâmplă dacă se strică ceva?',
          a: 'Mentenanța e inclusă în abonament. Nu plătești separat și nu cauți pe cineva în weekend.',
        },
        {
          q: 'Reclamele sunt obligatorii?',
          a: 'Nu. Pachetul Lansare e doar site și mentenanță. Bugetul de reclamă e separat și îl plătești direct în Google sau Meta.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'După site,', accent: 'pasul următor.' },
      services: ['google-ads', 'vizibil-local', 'mentenanta'],
      niches: ['meseriasi', 'transport', 'productie', 'brasov', 'romania'],
      guidesTitle: 'Ghiduri pentru un site de service auto',
      guides: [
        {
          label: 'Ce trebuie să conțină site-ul unui service auto',
          href: '/site-service-auto-ce-trebuie-sa-contina/',
        },
        {
          label: 'Google Business Profile: 3 setări care contează',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE),
};
