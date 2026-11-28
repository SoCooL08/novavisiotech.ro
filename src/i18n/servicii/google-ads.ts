/** /google-ads-sibiu/: administrare Google Ads. Textele pornesc de la pagina WordPress. */
import type { BlockPage } from '../types';
import { footnoteOf, plansOf, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Vreau să aflu dacă Google Ads are sens pentru afacerea mea.';

export const googleAds: BlockPage = {
  meta: {
    title: 'Google Ads Sibiu, fără buget irosit | Nova Visio Tech',
    description:
      'Google Ads în Sibiu: cuvinte alese pe intenție, negative întreținute săptămânal, conversii măsurate. Onorariu de la 290 €/lună, bugetul de reclamă separat.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Google Ads', href: '/google-ads-sibiu/' },
  ],
  service: { name: 'Administrare campanii Google Ads', type: 'Publicitate Google Ads' },
  hero: {
    eyebrow: 'Google Ads · Sibiu',
    title: 'Google Ads, fără să arunci bugetul',
    accent: 'pe click-uri curioase.',
    lead: 'Plătești de fiecare dată când cineva dă click, nu când cumpără. De aceea întrebarea corectă nu e „cât costă o campanie”, ci „câți dintre cei care dau click aveau de gând să cumpere”.',
    facts: [
      { value: '290 €', label: 'onorariu lunar, bugetul separat' },
      { value: '800 €', label: 'buget minim recomandat pe lună' },
      { value: '3 luni', label: 'minimum, ca să știm ce merge' },
    ],
    visual: 'search',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Unde se duc banii',
      title: { main: 'Unde se duc', accent: 'de fapt banii.' },
      text: 'Același tipar l-am văzut la firme mici care au încercat singure sau cu cineva ieftin.',
      items: [
        {
          tag: 'Greșeala 1',
          title: 'Cuvinte prea largi',
          text: 'Plătești pentru „service auto” și pentru studentul care caută cum să-și schimbe singur uleiul. Click-ul lui costă cât al celui care vrea o programare mâine.',
        },
        {
          tag: 'Greșeala 2',
          title: 'Zero cuvinte negative',
          text: '„Gratis”, „second hand”, „cum se face”, „preț manoperă”. Dacă nu le excluzi explicit, le plătești pe toate, în fiecare zi.',
        },
        {
          tag: 'Greșeala 3',
          title: 'Trafic trimis pe prima pagină',
          text: 'Cea mai scumpă greșeală. Omul caută un lucru anume, ajunge pe homepage, trebuie să caute din nou și pleacă. Ai plătit click-ul degeaba.',
        },
        {
          tag: 'Greșeala 4',
          title: 'Conversii neconfigurate',
          text: 'Dacă Google nu știe ce înseamnă o vânzare pentru tine, optimizează după click-uri. Adică îți aduce mai mulți curioși, nu mai mulți clienți.',
        },
        {
          tag: 'Greșeala 5',
          title: 'Campanii lăsate pe automat',
          text: 'Pornite în martie, neatinse până în septembrie. Între timp Google a mutat bugetul spre ce îi convine lui, nu spre ce îți aduce ție bani.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Diferența',
      title: { main: 'Diferența,', accent: 'pe scurt.' },
      bad: {
        title: 'Cum se pierd banii',
        items: [
          'Cuvinte generice, fără intenție de cumpărare',
          'Trafic trimis pe pagina principală',
          'Nicio listă de cuvinte negative',
          'Fără urmărirea conversiilor',
          'Raport lunar cu impresii și click-uri',
        ],
      },
      good: {
        title: 'Cum se transformă în clienți',
        items: [
          'Cuvinte alese pe intenție, nu pe volum',
          'Fiecare campanie duce pe pagina ei',
          'Negative adăugate săptămânal, din căutări reale',
          'Conversii configurate înainte de prima zi',
          'Raport cu cât ai plătit și câți clienți ai primit',
        ],
      },
    },
    {
      type: 'breakdown',
      eyebrow: 'Bugetul',
      title: { main: 'Cum se împarte', accent: 'bugetul.' },
      text: 'Sunt două sume diferite și e important să nu le confunzi: ce plătești la Google și ce ne plătești nouă.',
      caption: 'Exemplu · buget de reclamă 1.000 € pe lună',
      rows: [
        {
          label: 'Bugetul de reclamă',
          hint: 'îl plătești direct în Google, nu nouă',
          value: '1.000 €',
        },
        {
          label: 'Sau 15% din buget',
          hint: 'aici 150 €, mai puțin decât minimul',
          value: '150 €',
        },
        {
          label: 'Administrarea campaniilor',
          hint: 'onorariul nostru: se aplică valoarea mai mare',
          value: '290 €',
          accent: true,
        },
      ],
      note: 'Recomandăm minimum 800 €/lună buget de reclamă. Sub pragul ăsta nu se strâng destule date ca să optimizăm ceva: plătești ca să ghicești. Dacă acum nu ai bugetul ăsta, îți spunem sincer să aștepți, nu să începi mai mic.',
    },
    {
      type: 'callout',
      eyebrow: 'Sinceritate',
      title: { main: 'Când îți spunem', accent: 'să nu faci Google Ads.' },
      paragraphs: [
        'Dacă site-ul tău nu convertea înainte, reclamele nu-l repară: doar aduc mai mulți oameni care pleacă. Reclamele multiplică ce ai deja. Dacă ce ai e un site lent, fără telefon vizibil și fără o pagină pentru serviciul căutat, multiplici pierderea.',
        'În cazul ăsta îți propunem să începem cu site-ul și să pornim reclamele după. Pierdem o lună de onorariu, dar nu pierzi tu 1.000 € ca să afli același lucru.',
      ],
      link: { label: 'Vezi cum facem site-uri', href: '/servicii-web-design/' },
    },
    {
      type: 'steps',
      eyebrow: 'Cum lucrăm',
      title: { main: 'Patru pași,', accent: 'cu ochii pe date.' },
      steps: [
        {
          title: 'Audit și obiective',
          text: 'Buget, public, ce înseamnă o conversie pentru tine: un apel, o cerere, o comandă.',
        },
        {
          title: 'Configurare curată',
          text: 'Campanii, conversii și pagini de destinație verificate înainte de primul leu cheltuit.',
        },
        {
          title: 'Lansare controlată',
          text: 'Pornim cu buget gestionat și ne uităm zilnic pe date în primele săptămâni.',
        },
        {
          title: 'Optimizare',
          text: 'Mărim ce aduce clienți, tăiem ce consumă degeaba. Săptămânal, nu o dată pe trimestru.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Cât costă', accent: 'administrarea.' },
      text: 'Prețul e onorariul nostru: strategie, configurare, optimizare. Bugetul de reclamă îl plătești direct către Google și rămâne al tău. Minimum 3 luni.',
      plans: plansOf('reclame', ['Google Ads', 'Google + Meta', 'Meta Ads']),
      footnote: footnoteOf('reclame'),
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'înainte de prima campanie.' },
      items: [
        {
          q: 'În cât timp văd rezultate?',
          a: 'Primele click-uri vin în câteva ore. Primele concluzii utile, după 3–4 săptămâni: atât îi trebuie campaniei să adune date. De asta cerem minimum 3 luni, sub atât nu știm dacă a funcționat sau am avut noroc.',
        },
        {
          q: 'Contul de Google Ads e al meu?',
          a: 'Da. Se face pe firma ta, cu cardul tău, iar noi avem acces de administrare. Dacă ne despărțim, contul și istoricul rămân la tine, iar istoricul e partea valoroasă.',
        },
        {
          q: 'De ce nu-mi garantați un număr de clienți?',
          a: 'Pentru că nu putem, iar cine îți garantează nu spune adevărul. Garantăm ce controlăm: configurare corectă, negative întreținute, conversii măsurate și raport clar.',
        },
        {
          q: 'Merită și pentru o firmă mică din Sibiu?',
          a: 'Da, dacă oamenii caută activ ce vinzi și ai un buget de minimum 800 €/lună. Nu, dacă vinzi ceva ce nimeni nu caută în Google: acolo Meta funcționează mai bine.',
        },
        {
          q: 'Ce se întâmplă cu campaniile dacă ne oprim?',
          a: 'Le oprești când vrei. Nu ștergem nimic și nu-ți ținem contul ostatic.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Reclamele merg mai bine', accent: 'împreună.' },
      services: ['meta-ads', 'magazin', 'web-design'],
      niches: ['landing-page', 'optimizare-seo', 'meseriasi'],
      guidesTitle: 'Ghiduri despre Google Ads',
      guides: [
        { label: 'Cât costă Google Ads în Sibiu', href: '/cat-costa-google-ads-sibiu-buget-real/' },
        { label: 'Site sau Google Ads: cu ce începi', href: '/site-sau-google-ads-cu-ce-incepi/' },
        { label: 'Facebook Ads sau Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
      ],
    },
  ],
  cta: {
    eyebrow: '20 de minute, gratuit',
    title: 'Are sens pentru tine?',
    text: 'Ne spui ce vinzi și ce buget ai în minte. Îți spunem dacă Google Ads e alegerea potrivită acum, ce am face în prima lună și la ce să te aștepți realist. Dacă răspunsul e „nu încă”, îl primești tot gratuit.',
    label: 'Hai să vorbim',
    message: MESSAGE,
    secondary: PRICES_LINK,
  },
};
