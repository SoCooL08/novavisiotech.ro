/**
 * /magazin-online-shopify/: pagină nouă (oct 2026), cuvântul „magazin online Shopify” (+ „creare magazin
 * Shopify”). /magazin-online-sibiu/ rămâne pagina generală a magazinelor; aici e alegerea platformei.
 * Dovezi: Sofiaman și OTI sunt pe Shopify (verificat pe site-urile lor, 19 oct 2026). Aplicațiile românești
 * pentru facturi și AWB (Fluxsales, Facturier, Expedly) sunt din descrierile lor din Shopify App Store.
 */
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { footnoteOf, planByName, plansOf, PRICES_LINK } from './shared';

const mini = planByName('Shop Mini');

const MESSAGE = 'Salut! Vreau un magazin online pe Shopify. Vând: ';

export const shopify: BlockPage = {
  meta: {
    title: 'Magazin online Shopify pentru România | Nova Visio Tech',
    description: `Magazin pe Shopify, adaptat pentru România: plăți, AWB Sameday sau FAN Courier, facturi SmartBill sau Oblio, pagini legale. De la ${mini.price}, în 3 tranșe.`,
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Magazine online', href: '/magazin-online-sibiu/' },
    { label: 'Shopify', href: '/magazin-online-shopify/' },
  ],
  service: { name: 'Creare magazin online pe Shopify', type: 'eCommerce' },
  hero: {
    eyebrow: 'Magazin online · Shopify',
    title: 'Magazin online pe Shopify,',
    accent: 'pus la punct pentru România.',
    lead: 'Shopify ține serverele, securitatea și actualizările. Partea românească o legăm noi: facturile în SmartBill sau Oblio, AWB-urile la curierul tău, plata cu cardul și paginile cerute de ANPC. Tu adaugi produse și vezi comenzile din telefon.',
    facts: [
      { value: mini.price, label: 'Shop Mini, până la 30 de produse' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
      { value: 'RO · EN', label: 'Sofiaman: magazin Shopify în două limbi' },
    ],
    visual: 'shop',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce legăm',
      title: { main: 'Shopify știe să vândă.', accent: 'Noi îl facem să vândă în România.' },
      text: 'Shopify e făcut pentru piața americană. Fără bucățile de mai jos, primele comenzi se rezolvă de mână.',
      items: [
        {
          tag: 'Facturi',
          title: 'Factura pleacă singură',
          text: 'Prin aplicații din Shopify App Store (ex. Fluxsales, Facturier, Expedly), comanda plătită emite factura în SmartBill, Oblio sau FGO, cu seria ta.',
        },
        {
          tag: 'Curieri',
          title: 'AWB din comandă',
          text: 'Sameday, FAN Courier, Cargus, GLS sau DPD, pe contractul tău cu curierul. Clientul primește numărul de urmărire pe email.',
        },
        {
          tag: 'Plăți',
          title: 'Card, ramburs, plată rapidă',
          text: 'Plata cu cardul, rambursul la curier și, unde e disponibil, Apple Pay și Google Pay. Le testăm cu comenzi reale înainte de lansare.',
        },
        {
          tag: 'Legal',
          title: 'Paginile cerute de lege',
          text: 'Termeni, retur în 14 zile, GDPR, cookie-uri și informațiile ANPC despre soluționarea litigiilor, în română, nu traduse automat.',
        },
        {
          tag: 'Limbă',
          title: 'Checkout în română',
          text: 'Coșul, emailurile de confirmare și mesajele de eroare, traduse și verificate. Clientul nu dă de „Shipping address” la plată.',
        },
        {
          tag: 'Google',
          title: 'Produse în Google Shopping',
          text: 'Feed de produse pentru Google Merchant Center și catalog pentru Meta, ca reclamele să arate produsul și prețul.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Shopify sau WooCommerce',
      title: { main: 'Pe care platformă', accent: 'să construiești?' },
      text: 'Lucrăm cu amândouă, la același preț. Alegem după cum vrei să lucrezi, nu după ce ne e mai comod.',
      columns: ['Shopify', 'WooCommerce'],
      rows: [
        {
          label: 'Găzduire și securitate',
          values: ['Incluse în abonament', 'Le plătești separat'],
        },
        { label: 'Abonament lunar la platformă', values: ['Da', '—'] },
        { label: 'Actualizări de pluginuri', values: ['—', 'Da, lunar'] },
        { label: 'Control total asupra codului', values: ['—', 'Da'] },
        { label: 'Administrare din aplicația de telefon', values: ['Da', 'Da'] },
        { label: 'Bun pentru primul magazin', values: ['Da', 'Da'] },
      ],
      note: 'Abonamentul Shopify și aplicațiile cu plată se plătesc direct către Shopify și furnizori, nu prin noi. Prețurile lor sunt pe site-urile lor.',
    },
    {
      type: 'proof',
      eyebrow: 'Magazine pe Shopify',
      title: { main: 'Două magazine Shopify', accent: 'deja online.' },
      text: 'Sofiaman vinde pijamale și textile de casă, în română și engleză, cu plată rapidă. OTI vinde consumabile HoReCa la volum, cu prețuri cu și fără TVA.',
      clients: ['sofiaman', 'oti'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Același preț,', accent: 'pe Shopify sau WooCommerce.' },
      text: 'Pachetul crește cu numărul de produse și cu automatizările.',
      plans: plansOf('magazine'),
      split: true,
      footnote: footnoteOf('magazine'),
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre Shopify.' },
      items: [
        {
          q: 'Cât mă costă Shopify pe lună?',
          a: 'Abonamentul îl plătești direct la Shopify, după planul ales; prețurile la zi sunt pe shopify.com. La el se adaugă aplicațiile de facturare și AWB, cele mai multe cu abonament lunar mic. Îți facem calculul complet în ofertă, înainte să semnezi.',
        },
        {
          q: 'Al cui e magazinul?',
          a: 'Al tău. Contul Shopify e pe numele firmei tale, cu cardul tău, iar noi lucrăm ca colaboratori. Dacă nu mai lucrăm împreună, ne scoți accesul și magazinul merge mai departe.',
        },
        {
          q: 'Pot muta magazinul de pe altă platformă?',
          a: 'Da. Produsele, clienții și comenzile se pot importa, iar adresele vechi primesc redirect 301, ca să nu pierzi pozițiile din Google.',
        },
        {
          q: 'Pot vinde și în altă țară?',
          a: 'Da. Shopify are mai multe limbi și monede în același magazin. Sofiaman e în română și engleză, cu alegerea țării și a monedei.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Un magazin are nevoie', accent: 'și de trafic.' },
      services: ['magazin', 'google-ads', 'meta-ads'],
      niches: ['woocommerce', 'multilingv', 'refacere-site'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Shopify sau WooCommerce pentru România',
          href: '/shopify-sau-woocommerce-romania/',
        },
        {
          label: 'Cum deschizi un magazin online în România',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        {
          label: 'Site de prezentare sau magazin online?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, 'Hai să-ți deschidem magazinul.'),
};
