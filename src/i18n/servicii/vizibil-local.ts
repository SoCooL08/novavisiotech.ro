/**
 * /vizibil-local-google-chatgpt/: profilul de Google + ce răspunde ChatGPT, preț fix.
 * Textele și cifrele (BrightLocal 2026, cu sursa citată) vin de pe pagina WordPress.
 * Pachetele nu sunt pe /preturi/ ca grilă, de aceea stau aici.
 */
import type { BlockPage } from '../types';
import { PRICES_LINK } from './shared';

/** Testul gratuit pornește când omul scrie „AI” pe WhatsApp. */
const TEST = 'AI';

export const vizibilLocal: BlockPage = {
  meta: {
    title: 'Vizibil Local Sibiu: Google + ChatGPT | Nova Visio Tech',
    description:
      'Profilul tău de Google pus la punct, răspunsuri la recenzii, QR pentru recenzii noi și testul ChatGPT înainte și după. 149 €, gata în 3 zile lucrătoare.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Vizibil Local', href: '/vizibil-local-google-chatgpt/' },
  ],
  service: {
    name: 'Vizibil Local: optimizare profil Google și vizibilitate în ChatGPT',
    type: 'SEO local',
  },
  hero: {
    eyebrow: 'Vizibil Local · Sibiu',
    title: 'Când cineva întreabă unde să meargă,',
    accent: 'să apari tu.',
    lead: 'Tot mai mulți oameni aleg o firmă din oraș după ce caută pe Google Maps sau întreabă ChatGPT. Amândouă se uită la aceleași lucruri: profilul tău de Google, recenziile și cât de clar spui ce faci. Le punem la punct în 3 zile lucrătoare, la preț fix.',
    facts: [
      { value: '149 €', label: 'preț fix, plătit o singură dată' },
      { value: '3 zile', label: 'lucrătoare, după acces la profil' },
      { value: '20', label: 'recenzii la care răspundem' },
    ],
    visual: 'local',
    primary: { label: 'Vreau testul gratuit', message: TEST },
    secondary: { label: 'Vezi ce include', href: '#ce-facem' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'De ce contează',
      title: { main: 'Profilul de Google contează', accent: 'mai mult decât crezi.' },
      text: 'Când cauți „dentist Sibiu” sau „service auto lângă mine”, primele rezultate nu sunt site-uri, ci profiluri de Google. Iar ChatGPT, când e întrebat de o firmă bună din oraș, se uită tot la recenzii și la informații publice clare.',
      items: [
        {
          tag: 'Google',
          title: 'Relevanță, distanță, notorietate',
          text: 'Așa spune Google că alege firmele din rezultatele locale. Distanța n-o poți schimba. Relevanța (categorii, servicii, descriere) și notorietatea (recenzii, răspunsuri, poze), da.',
        },
        {
          tag: 'Recenzii',
          title: 'Opt din zece aleg firmele care răspund',
          text: 'Opt din zece oameni aleg o firmă care răspunde la toate recenziile, iar aproape jumătate nu aleg o firmă cu sub 20 de recenzii. (BrightLocal 2026, SUA)',
        },
        {
          tag: 'AI',
          title: 'Tot mai mulți întreabă un AI',
          text: 'De la 6% la 45% într-un an: atâția oameni folosesc un asistent AI ca să găsească o firmă locală. (BrightLocal 2026, SUA) În România trendul vine din urmă, deci acum e momentul.',
        },
      ],
    },
    {
      type: 'story',
      id: 'ce-facem',
      eyebrow: 'În 3 zile',
      title: { main: 'Ce facem concret,', accent: 'în 3 zile lucrătoare.' },
      items: [
        {
          tag: 'Ziua 1',
          title: 'Profilul de Google, complet',
          text: 'Categoria principală și cele secundare, serviciile cu descrieri, descrierea firmei, programul (și de sărbători), atributele, întrebări și răspunsuri. Plus 10 poze, din cele pe care ni le trimiți.',
        },
        {
          tag: 'Ziua 1–2',
          title: 'Răspunsuri la ultimele 20 de recenzii',
          text: 'Scrise de om, nu copiate: mulțumiri la cele bune, răspunsuri calme și concrete la cele mai puțin bune. Le aprobi înainte să le publicăm.',
        },
        {
          tag: 'Ziua 2',
          title: 'QR și mesaj pentru recenzii noi',
          text: 'Un cod QR de pus pe tejghea sau pe bon și un mesaj de WhatsApp gata scris, pe care îl trimiți clienților mulțumiți. Doar clienți reali, fără recenzii cumpărate.',
        },
        {
          tag: 'Ziua 2',
          title: 'Aceleași date peste tot',
          text: 'Numele, adresa, telefonul și programul identice pe Google, Facebook și site. Când datele se bat cap în cap, și Google, și ChatGPT au mai puțină încredere în ele.',
        },
        {
          tag: 'Ziua 3',
          title: 'Testul ChatGPT, înainte și după',
          text: 'Punem aceleași 5 întrebări pe care le-ar pune un client („cine e bun la … în Sibiu?”) și notăm cine apare. Le refacem după lucru, ca să vezi diferența.',
        },
        {
          tag: 'Ziua 3',
          title: 'Raport de o pagină',
          text: 'Ce am găsit, ce am schimbat, ce să faci de acum încolo (5 minute pe săptămână). Fără jargon.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Preț fix,', accent: 'fără abonament.' },
      plans: [
        {
          name: 'Vizibil Local',
          price: '149 €',
          note: 'Gata în 3 zile lucrătoare.',
          features: [
            'Profilul de Google complet, cu 10 poze',
            'Răspunsuri la ultimele 20 de recenzii',
            'QR + mesaj pentru recenzii noi',
            'Aceleași date pe Google, Facebook și site',
            'Testul ChatGPT, înainte și după',
            'Raport de o pagină',
          ],
          cta: 'Comandă pe WhatsApp',
        },
        {
          name: 'Vizibil Local + FAQ',
          price: '249 €',
          note: 'Pentru cine are deja un site.',
          features: [
            'Tot din Vizibil Local, plus:',
            'Pagina „Întrebări frecvente” pe site-ul tău',
            'Textele de pe prima pagină clarificate',
            'Ca Google și ChatGPT să înțeleagă exact ce faci și unde',
          ],
          cta: 'Comandă pe WhatsApp',
        },
      ],
      footnote:
        'Preț fix, plătit integral la comandă (cu factură). Cele 3 zile lucrătoare încep după plată și după ce primim acces de manager la profil. Nu ai încă profil de Google? Îl creăm împreună; verificarea o face Google și uneori durează câteva zile în plus.',
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre Vizibil Local.' },
      items: [
        {
          q: 'Garantați că apar primul pe Google?',
          a: 'Nu, și te rugăm să fugi de oricine îți garantează asta. Google decide ordinea, iar distanța față de cel care caută contează mult. Garantăm un profil complet, corect și activ, care are cele mai bune șanse să fie ales.',
        },
        {
          q: 'Profilul rămâne al meu?',
          a: 'Da, tu rămâi proprietar. Noi primim acces de manager, pe care îl poți scoate oricând, cu un click.',
        },
        {
          q: 'Scrieți recenzii pentru mine?',
          a: 'Nu. Recenziile false sunt interzise de Google și pot duce la suspendarea profilului. Te ajutăm să ceri recenzii de la clienți reali și răspundem noi, în numele tău, la cele existente.',
        },
        {
          q: 'Trebuie să am site?',
          a: 'Nu e obligatoriu, dar ajută: și Google, și ChatGPT au mai multe informații despre tine. Dacă nu ai, îți spunem sincer dacă merită un site acum sau mai târziu.',
        },
        {
          q: 'Ce e testul gratuit?',
          a: 'Ne scrii „AI” pe WhatsApp, iar noi îți verificăm profilul de Google, recenziile și ce răspunde ChatGPT despre domeniul tău în Sibiu. Primești 3 lucruri concrete de reparat, pe care le poți repara și singur.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Pasul următor,', accent: 'când ești gata.' },
      services: ['web-design', 'google-ads', 'social-media'],
      niches: ['optimizare-seo', 'meseriasi', 'judetul-sibiu'],
      guidesTitle: 'Ghiduri despre vizibilitatea locală',
      guides: [
        {
          label: '3 setări din Google Business Profile',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'Cum ceri recenzii pe Google', href: '/recenzii-google-cum-le-ceri-sibiu/' },
        {
          label: 'De ce nu apari pe prima pagină Google',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Test gratuit, în 24 de ore',
    title: 'Scrie „AI”.',
    text: 'Scrie-ne „AI” pe WhatsApp. În 24 de ore îți spunem ce văd Google și ChatGPT despre firma ta și ce am repara. Dacă profilul e deja bun, îți spunem și asta.',
    label: 'Scrie „AI” pe WhatsApp',
    message: TEST,
    secondary: PRICES_LINK,
  },
};
