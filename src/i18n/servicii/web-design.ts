/**
 * /servicii-web-design/: site-urile de prezentare, plus intrarea spre toate celelalte servicii.
 * Textele pornesc de la pagina „Servicii” de pe WordPress (oct 2026), rescrise pentru site-urile codate.
 */
import type { BlockPage } from '../types';
import { CALC_LINK, plansOf, PORTFOLIO_LINK, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Vreau un site nou. Putem discuta?';

export const webDesign: BlockPage = {
  meta: {
    title: 'Servicii web design și site-uri codate | Nova Visio Tech',
    description:
      'Site-uri de prezentare codate de la zero, rapide pe telefon și gândite să aducă cereri. Agenție web design din Sibiu, de la 260 €, plata și în 3 tranșe.',
  },
  crumbs: [{ label: 'Servicii', href: '/servicii-web-design/' }],
  service: { name: 'Creare site de prezentare', type: 'Web design' },
  hero: {
    eyebrow: 'Servicii web design · Sibiu',
    title: 'Tot ce ai nevoie ca să fii',
    accent: 'găsit, ales și cumpărat.',
    lead: 'Un site frumos nu plătește facturi. Construim site-uri de prezentare codate de la zero, care transformă vizitatorii în cereri, și campaniile care îi aduc acolo: de la prima impresie până la mesajul pe WhatsApp.',
    facts: [
      { value: '260 €', label: 'cel mai mic preț: un landing page' },
      { value: '5 zile', label: 'lucrătoare, pentru un landing page' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'build',
    primary: { label: 'Discută proiectul tău', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'De ce codat',
      title: { main: 'Un site care muncește pentru tine,', accent: 'nu doar există.' },
      text: 'Majoritatea site-urilor sunt broșuri scumpe: arată bine, dar nu aduc nimic. Noi construim altfel.',
      items: [
        {
          tag: 'Viteză',
          title: 'Se încarcă înainte ca omul să plece',
          text: 'Un vizitator care așteaptă e un client pierdut. Site-urile noastre sunt scrise direct în cod, fără teme și fără pluginuri, deci pornesc repede și pe date mobile.',
        },
        {
          tag: 'Scop',
          title: 'Fiecare pagină duce spre un mesaj',
          text: 'Structura ghidează vizitatorul spre contact sau comandă: telefon la un click, WhatsApp integrat, formular care chiar ajunge la tine.',
        },
        {
          tag: 'Google',
          title: 'SEO tehnic din prima zi',
          text: 'Titluri, descrieri, date structurate și Core Web Vitals optimizate, ca Google să înțeleagă ce faci și unde.',
        },
        {
          tag: 'Siguranță',
          title: 'Mai puține uși prin care poate intra cineva',
          text: 'Fără WordPress și fără pluginuri de actualizat, un site codat are mult mai puține puncte prin care poate fi atacat. Găzduirea e pe Cloudflare.',
        },
        {
          tag: 'Al tău',
          title: 'Îl poți edita singur',
          text: 'La pachetul Business primești un CMS în care schimbi texte și poze, plus instruire video, ca să nu depinzi de noi pentru fiecare virgulă.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce primești',
      title: { main: 'Ce primești,', accent: 'la orice pachet.' },
      items: [
        {
          title: 'Design pe identitatea ta',
          text: 'Gândit întâi pentru telefon, pe culorile și tonul firmei tale, nu pe un șablon cumpărat.',
        },
        {
          title: 'Structură care vinde',
          text: 'Arhitectura paginilor pornește de la ce caută clienții tăi și ce te diferențiază de concurență.',
        },
        {
          title: 'Viteză măsurată',
          text: 'Verificăm site-ul cu Google PageSpeed înainte de predare. Promisiunea e o cifră, nu un adjectiv.',
        },
        {
          title: 'SEO tehnic',
          text: 'Ca Google să te înțeleagă și să te arate: titluri, descrieri, sitemap, date structurate.',
        },
        {
          title: 'Formular + WhatsApp',
          text: 'Cererile ajung direct la tine, iar clientul te sună sau îți scrie cu un singur click.',
        },
        {
          tag: 'Inclus',
          title: 'Mentenanță la început',
          text: 'Primele 1–3 luni de mentenanță sunt incluse, în funcție de pachet. Nu livrăm și dispărem.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Cum lucrăm',
      title: { main: 'De la prima discuție', accent: 'la site-ul online.' },
      steps: [
        {
          title: 'Înțelegem afacerea',
          text: 'Cine cumpără, ce caută, ce te diferențiază. Fără asta, orice design e o ghicitoare.',
        },
        {
          title: 'Structurăm și desenăm',
          text: 'Arhitectura paginilor și designul pe brandul tău. Aprobi cum arată înainte de prima linie de cod.',
        },
        {
          title: 'Construim și testăm',
          text: 'Dezvoltare, conținut, integrări și verificare pe toate ecranele, de la telefon la monitor.',
        },
        {
          title: 'Lansăm și predăm',
          text: 'Punem site-ul online și îți arătăm cum îl administrezi. Apoi rămânem alături.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Fără WordPress, fără teme și fără pluginuri de actualizat. Plătești integral sau în 3 tranșe, fără dobândă.',
      plans: plansOf('site-uri'),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'proof',
      eyebrow: 'Portofoliu',
      title: { main: 'Site-uri livrate,', accent: 'pentru firme reale.' },
      text: 'Câteva dintre proiectele noastre.',
      clients: ['fideliana', 'sonnenhaus', 'arulash'],
      link: PORTFOLIO_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'toată lumea.' },
      items: [
        {
          q: 'Cât durează un site?',
          a: 'Un landing page e gata în 5 zile lucrătoare. Pentru site-urile mai mari stabilim termenul la ofertă, în funcție de câte pagini are și de cât de repede primim textele și pozele, și îl scriem în contract.',
        },
        {
          q: 'De ce codat și nu pe WordPress?',
          a: 'Pentru viteză și siguranță: fără teme și pluginuri care trebuie actualizate mereu, site-ul se încarcă mai repede și are mult mai puține puncte prin care poate fi atacat. Pentru magazine folosim Shopify sau WooCommerce, platforme dovedite pentru plăți și stocuri.',
        },
        {
          q: 'Pot modifica singur textele?',
          a: 'Da. La pachetul Business primești un CMS în care schimbi texte și poze, plus instruire video. La pachetele mai mici, modificările intră în orele de mentenanță.',
        },
        {
          q: 'Pot plăti în rate?',
          a: 'Da, în 3 tranșe fără dobândă: avans la semnare, a doua tranșă la lansare, a treia după 30 de zile. Fără bancă și fără acte în plus.',
        },
        {
          q: 'Lucrați și cu firme din afara Sibiului?',
          a: 'Da. Vorbim pe WhatsApp, la telefon sau pe apel video, deci nu e nevoie să ne vedem ca să începem. În portofoliu avem și un client din Thailanda.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Mai departe',
      title: { main: 'Un site e doar începutul.', accent: 'Restul serviciilor.' },
      services: [
        'magazin',
        'google-ads',
        'meta-ads',
        'social-media',
        'mentenanta',
        'vizibil-local',
      ],
      niches: [
        'landing-page',
        'refacere-site',
        'multilingv',
        'abonament',
        'optimizare-seo',
        'judetul-sibiu',
        'service-auto',
        'productie',
        'pensiune',
        'restaurant',
        'stomatologic',
        'beauty',
        'brasov',
        'romania',
      ],
      guidesTitle: 'Ghiduri înainte să-ți faci site',
      guides: [
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
        {
          label: 'Landing page sau site de prezentare?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        {
          label: 'Cum alegi firma de web design din Sibiu',
          href: '/cum-alegi-firma-web-design-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Prima discuție e gratuită',
    title: 'Hai să vorbim.',
    text: 'Spune-ne ce vrei să obții și îți propunem soluția potrivită: site, reclame sau ambele. Fără jargon și fără obligații.',
    label: 'Scrie-ne pe WhatsApp',
    message: MESSAGE,
    secondary: CALC_LINK,
  },
};
