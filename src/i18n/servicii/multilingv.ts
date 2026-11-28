/**
 * /creare-site-multilingv/: pagină nouă (oct 2026), cuvântul „site multilingv” (+ „site în engleză și
 * germană”, „site bilingv”). Multilingvul e inclus în Premium (pricing.ts); la pachetele mai mici se
 * cotează (întrebare deschisă pentru Serban, vezi docs/PREDARE-pagini-seo.md). Dovezi: propriul site
 * (RO / EN / DE, din oct 2026), Maison Ducil (thailandeză și engleză), Sofiaman (română și engleză).
 */
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { plansOf, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Vreau un site în mai multe limbi: ';

export const multilingv: BlockPage = {
  meta: {
    title: 'Site multilingv: română, engleză, germană | Nova Visio Tech',
    description:
      'Site în română, engleză și germană, cu o adresă pentru fiecare limbă și hreflang, ca Google să arate fiecăruia versiunea lui. Inclus în pachetul Premium.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Site multilingv', href: '/creare-site-multilingv/' },
  ],
  service: { name: 'Creare site web multilingv', type: 'Web design' },
  hero: {
    eyebrow: 'Site multilingv · RO / EN / DE',
    title: 'Site multilingv,',
    accent: 'pe care Google îl înțelege în fiecare limbă.',
    lead: 'Un buton de traducere automată nu aduce clienți din Germania. Un site multilingv are câte o adresă pentru fiecare limbă, texte adaptate pentru cititorul de acolo și semnalele care îi spun lui Google ce versiune să arate cui. Așa am făcut chiar site-ul nostru, în română, engleză și germană.',
    facts: [
      { value: '3 limbi', label: 'pe site-ul nostru: română, engleză, germană' },
      { value: '1 adresă', label: 'pentru fiecare pagină, în fiecare limbă' },
      { value: '0', label: 'redirecturi automate după țară' },
    ],
    visual: 'search',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi site-ul nostru în engleză', href: '/en/' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Cum se face corect',
      title: { main: 'Ce face un site', accent: 'cu adevărat multilingv.' },
      items: [
        {
          tag: 'Adrese',
          title: 'O adresă pentru fiecare limbă',
          text: 'novavisiotech.ro/en/ și /de/, nu aceeași adresă cu textul schimbat din JavaScript. Google indexează fiecare versiune separat și o poate arăta în țara potrivită.',
        },
        {
          tag: 'hreflang',
          title: 'Paginile se recunosc între ele',
          text: 'Fiecare pagină spune, prin hreflang, care sunt variantele ei în celelalte limbi. Un neamț care caută te vede în germană, nu în română.',
        },
        {
          tag: 'Fără redirect',
          title: 'Sugerezi limba, nu o impui',
          text: 'Google descurajează redirectul automat după IP: robotul lui vine mai ales din SUA și ar vedea doar engleza. Noi arătăm un banner discret cu limba potrivită, iar alegerea omului se ține minte.',
        },
        {
          tag: 'Texte',
          title: 'Adaptate, nu traduse cuvânt cu cuvânt',
          text: 'Un turist german caută „Hermannstadt”, nu „Sibiu”. Prețurile, unitățile și exemplele se scriu pentru cititorul de acolo.',
        },
        {
          tag: 'Detalii',
          title: 'Tot ce vede omul e în limba lui',
          text: 'Meniul, butoanele, mesajul de WhatsApp precompletat, erorile din formular, pagina 404. Nu doar textul principal.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Cine are nevoie',
      title: { main: 'Cine câștigă', accent: 'dintr-o a doua limbă.' },
      items: [
        {
          tag: 'Turism',
          title: 'Pensiuni, hoteluri, restaurante',
          text: 'Sibiul și Mărginimea primesc turiști din Germania, Austria și din toată Europa. O versiune în engleză sau germană aduce rezervări directe, fără comisionul platformelor.',
        },
        {
          title: 'Firme care exportă',
          text: 'Producători și furnizori cu clienți în Germania sau Austria: cumpărătorul verifică site-ul înainte să ceară o ofertă.',
        },
        {
          title: 'Clinici și cabinete',
          text: 'Pacienți din diaspora sau străini care locuiesc în oraș.',
        },
        {
          tag: 'IT',
          title: 'Startup-uri și firme IT',
          text: 'Clienții sunt de la început internaționali, deci engleza e versiunea principală.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Exemple reale',
      title: { main: 'Site-uri în mai multe limbi,', accent: 'deja online.' },
      text: 'Maison Ducil, școală de extensii de gene din Bangkok, are site-ul în thailandeză și engleză. Sofiaman vinde în română și engleză, cu alegerea țării și a monedei.',
      clients: ['maisonducil', 'sofiaman'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Multilingv,', accent: 'inclus în Premium.' },
      text: 'Premium include versiunile în română, engleză și germană. Pentru un site mai mic cu o a doua limbă, îți facem o ofertă separată.',
      plans: plansOf('site-uri', ['Business', 'Premium']),
      split: true,
      footnote:
        'Cine traduce textele (tu, un traducător sau noi) stabilim în ofertă. La magazinele Shopify, limbile și monedele se adaugă din platformă.',
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre limbi.' },
      items: [
        {
          q: 'Nu ajunge Google Translate pe site?',
          a: 'Pentru vizitator poate ajunge, pentru Google nu: textul tradus automat în browser nu e indexat, deci nu apari în căutările din altă limbă. Iar o traducere automată se simte, mai ales în germană.',
        },
        {
          q: 'Trebuie traduse toate paginile?',
          a: 'Nu. Poți începe cu paginile care contează pentru clienții străini (serviciile, prețurile, contactul) și adăuga restul pe parcurs. Pe site-ul nostru, homepage-ul a fost tradus primul.',
        },
        {
          q: 'Pot avea domeniu separat pentru fiecare țară?',
          a: 'Se poate (.de, .at), dar pentru o firmă mică recomandăm același domeniu cu /en/ și /de/: toată autoritatea în Google rămâne la un singur site.',
        },
        {
          q: 'Cum schimb textele în fiecare limbă?',
          a: 'Din CMS-ul site-ului, unde fiecare limbă are textele ei, separat. Schimbi textul în germană fără să atingi versiunea în română.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Clienți și', accent: 'din afara țării.' },
      services: ['web-design', 'google-ads', 'magazin'],
      niches: ['pensiune', 'productie', 'shopify'],
      guidesTitle: 'Ghiduri utile',
      guides: [{ label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' }],
    },
  ],
  cta: quoteCta(MESSAGE),
};
