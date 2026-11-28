/** /magazin-online-sibiu/: magazine online pe Shopify sau WooCommerce. Textele pornesc de la pagina WordPress. */
import type { BlockPage } from '../types';
import { CALC_LINK, plansOf, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Vreau un magazin online. Putem discuta?';

export const magazin: BlockPage = {
  meta: {
    title: 'Magazin online Sibiu, cu plăți și curier | Nova Visio Tech',
    description:
      'Magazin online pe Shopify sau WooCommerce: plăți, curieri, facturare automată și feed Google. De la 790 €, livrat în 20–30 de zile, plata și în 3 tranșe.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Magazin online', href: '/magazin-online-sibiu/' },
  ],
  service: { name: 'Creare magazin online', type: 'Dezvoltare magazin online' },
  hero: {
    eyebrow: 'Magazin online · Sibiu',
    title: 'Magazin online, lansat la timp',
    accent: 'cât să prindă sezonul.',
    lead: 'Un magazin nu începe să vândă în ziua lansării. Google are nevoie de săptămâni ca să-l indexeze, iar reclamele au nevoie de date ca să învețe cui să se adreseze. De aceea îl construim cu calendarul în minte.',
    facts: [
      { value: '790 €', label: 'cel mai mic magazin: Shop Mini' },
      { value: '20–30', label: 'de zile lucrătoare, Shop Start' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'shop',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Calendarul real',
      title: { main: 'Calendarul real', accent: 'al unui magazin nou.' },
      text: 'Nu e o presiune inventată ca să semnezi azi. Astea sunt termenele tehnice, dacă vrei să vinzi în vârful de sezon (de exemplu, de Black Friday).',
      items: [
        {
          tag: 'Luna 1',
          title: 'Construcție și lansare',
          text: 'Structură, produse, plăți, curieri, facturare: 20–30 de zile lucrătoare, în funcție de câte produse ai.',
        },
        {
          tag: 'Luna 2',
          title: 'Indexare în Google',
          text: 'Paginile de produs intră în căutare. Durează săptămâni, nu zile, și nu se poate grăbi cu bani.',
        },
        {
          tag: 'Luna 3',
          title: 'Reclame pe date reale',
          text: 'Campaniile învață din primele vânzări. Fără istoric, în vârf de sezon plătești mai scump același client.',
        },
        {
          tag: 'Vârful',
          title: 'Aici doar culegi',
          text: 'Dacă pornești chiar în luna de vârf, concurența a strâns deja datele pe care tu abia le aduni. De aceea nu-ți recomandăm să lansezi atunci: ai plăti un magazin care nu apucă să lucreze pentru tine anul ăsta.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce include',
      title: { main: 'Ce include', accent: 'magazinul.' },
      items: [
        {
          title: 'Plăți online care funcționează',
          text: 'Netopia sau Stripe, card și ramburs. Testate cu tranzacții reale înainte de lansare, nu „ar trebui să meargă”.',
        },
        {
          title: 'Curieri și facturare automată',
          text: 'Fan, Cargus sau Sameday legate direct, plus SmartBill sau Oblio. Comanda intră, factura pleacă, AWB-ul se generează singur.',
        },
        {
          title: 'Categorii făcute pentru căutare',
          text: 'Nu cum îți vine să le grupezi, ci cum caută oamenii. Aici se decide dacă apari în Google.',
        },
        {
          title: 'Feed Google Merchant și Meta',
          text: 'Produsele ajung automat în Google Shopping și în catalogul Facebook. Fără feed, nu poți face reclame de produs.',
        },
        {
          title: 'Emailuri automate',
          text: 'Coș abandonat și mesaj de bun venit. Coșul abandonat e cea mai ieftină vânzare pe care o poți recupera.',
        },
        {
          tag: 'Inclus',
          title: 'Instruire, ca să nu depinzi de noi',
          text: 'Îți arătăm pe video cum adaugi produse, modifici prețuri și procesezi comenzi.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Shop Start sau Shop Pro',
      title: { main: 'Shop simplu', accent: 'sau shop complet?' },
      text: 'Diferența nu e numărul de produse. E cât automatizezi și cât muncești tu manual după fiecare comandă.',
      columns: ['Shop Start', 'Shop Pro'],
      highlight: 1,
      rows: [
        { label: 'Număr de produse', values: ['până la 50', 'nelimitat, import în masă'] },
        { label: 'Plăți online + curieri', values: ['Da', 'Da'] },
        { label: 'Facturare', values: ['manuală', 'automată'] },
        { label: 'Feed Merchant și Meta', values: ['—', 'Da'] },
        { label: 'Filtre și căutare pe atribute', values: ['—', 'Da'] },
        { label: 'Cont de client și istoric comenzi', values: ['—', 'Da'] },
        { label: 'Emailuri automate', values: ['de bază', 'complete + segmentare'] },
        { label: 'Integrare cu gestiunea existentă', values: ['—', 'Da'] },
      ],
      note: 'Dacă ai sub 50 de produse și procesezi câteva comenzi pe zi, Start e suficient. Dacă stocul se schimbă des sau vinzi în volum, Pro se plătește singur din orele pe care nu le mai pierzi.',
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Cât costă', accent: 'un magazin online.' },
      text: 'Pentru magazine folosim platforme dovedite: plățile, curierii, facturile și stocurile merg din prima, iar tu adaugi singur produse.',
      plans: plansOf('magazine'),
      split: true,
      footnote:
        'Bugetul de reclamă e separat și îl plătești direct în Google sau Meta: recomandăm minimum 800 €/lună, ca să existe date pe care se poate lucra. Vrei magazinul într-un abonament lunar, cu reclame și mentenanță incluse? Vezi pachetul Scalare pe pagina de prețuri.',
      link: PRICES_LINK,
    },
    {
      type: 'proof',
      eyebrow: 'Magazine livrate',
      title: { main: 'Magazine', accent: 'deja online.' },
      text: 'Magazine construite de noi, de la consumabile HoReCa la îmbrăcăminte.',
      clients: ['sofiaman', 'oti'],
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'cine vrea un magazin.' },
      items: [
        {
          q: 'Am magazin fizic. Merită și online?',
          a: 'Depinde de ce vinzi. Dacă produsele tale se caută pe nume în Google, da. Dacă vinzi ceva ce oamenii cumpără doar văzând în magazin, îți spunem sincer că nu.',
        },
        {
          q: 'Am deja magazin pe o platformă cu abonament. Merită mutat?',
          a: 'Nu automat. Dacă vinzi și funcționează, lăsăm în pace. Merită discutat când platforma te limitează la SEO sau te costă mai mult decât un magazin propriu.',
        },
        {
          q: 'Câte produse pot pune singur după lansare?',
          a: 'Câte vrei. Primești instruire video și adaugi produse fără să ne suni.',
        },
        {
          q: 'Cât durează construcția?',
          a: '20–30 de zile lucrătoare pentru Shop Start, 30–40 pentru Shop Pro cu import în masă și integrări. Termenul e fix și scris în contract.',
        },
        {
          q: 'Cine se ocupă de TVA și GDPR?',
          a: 'Configurarea tehnică o facem noi: cote, facturi, politici, banner de cookie-uri. Partea contabilă rămâne la contabilul tău.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Un magazin are nevoie', accent: 'și de trafic.' },
      services: ['google-ads', 'meta-ads', 'mentenanta'],
      niches: ['shopify', 'woocommerce', 'cofetarie'],
      guidesTitle: 'Ghiduri înainte să-ți faci magazin online',
      guides: [
        {
          label: 'Site de prezentare sau magazin online?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'GDPR pe un site mic: ce ești obligat să ai',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'Cum deschizi un magazin online în România',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'O discuție de 20 de minute',
    title: 'Are sens pentru tine?',
    text: 'Ne spui ce vinzi, îți spunem dacă un magazin online merită în cazul tău și cât ar dura. Dacă nu merită, îți spunem și asta.',
    label: 'Hai să vorbim',
    message: MESSAGE,
    secondary: CALC_LINK,
  },
};
