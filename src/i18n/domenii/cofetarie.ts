/**
 * /creare-site-cofetarie-cafenea/: pagină nouă (oct 2026), cuvintele „site cofetărie” și „site cafenea”.
 * /creare-site-restaurant/ rămâne pe restaurante. Regula citată: Regulamentul (UE) 1169/2011, art. 14
 * (vânzarea la distanță: informațiile obligatorii, inclusiv alergenii, înainte de finalizarea comenzii),
 * cu pagina Comisiei Europene ca sursă. Dovada: Savoarea Transilvaniei (alergenii la fiecare fel, WooCommerce).
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o cofetărie / cafenea și aș vrea un site.';
const EU =
  'https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation/distance-selling_en';

export const cofetarie: BlockPage = {
  meta: {
    title: 'Creare site cofetărie sau cafenea | Nova Visio Tech',
    description:
      'Site pentru cofetărie sau cafenea: comenzi de torturi cu data și mesajul pe tort, prăjituri cu alergenii afișați, meniu pe telefon, program și hartă.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru cofetării și cafenele', href: '/creare-site-cofetarie-cafenea/' },
  ],
  service: { name: 'Creare site pentru cofetărie sau cafenea', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru cofetării, patiserii și cafenele',
    title: 'Site pentru cofetărie,',
    accent: 'cu torturile comandate fără zece telefoane.',
    lead: 'O comandă de tort are nevoie de cinci informații: data, numărul de persoane, aroma, mesajul și o poză de referință. Pe telefon se pierde jumătate din ele. Pe site, clientul le completează pe toate, iar comanda îți vine pe WhatsApp, gata de confirmat.',
    facts: [
      { value: planByName('Start').price, label: 'site de prezentare, pachetul Start' },
      { value: planByName('Shop Mini').price, label: 'cu comenzi și plată online, Shop Mini' },
      { value: '14', label: 'alergeni de afișat, din Regulamentul UE 1169/2011' },
    ],
    visual: 'shop',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Ce caută clienții', accent: 'unei cofetării.' },
      items: [
        {
          tag: 'Torturi',
          title: 'Comanda de tort, pas cu pas',
          text: 'Data și ora ridicării, numărul de persoane, aroma, mesajul și poza de referință pe WhatsApp. Cu termenul minim de comandă afișat clar.',
        },
        {
          tag: 'Vitrina',
          title: 'Prăjiturile, cu alergenii',
          text: 'Fiecare produs cu poza, prețul, gramajul și alergenii. Clientul cu alergie la nuci nu mai sună să întrebe.',
        },
        {
          tag: 'Cafenea',
          title: 'Meniul, pe telefon',
          text: 'Cafea, băuturi, mic dejun, cu prețuri. Se deschide din codul QR de pe masă și se schimbă din CMS, fără tipografie.',
        },
        {
          title: 'Evenimente',
          text: 'Candy bar, torturi de nuntă și botez, platouri pentru birou: o pagină cu ce oferi și un formular de cerere.',
        },
        {
          title: 'Program și hartă',
          text: 'Programul pe zile, adresa, parcarea. La „cafenea lângă mine”, profilul de Google și site-ul spun același lucru.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Ce cere legea',
      title: { main: 'Alergenii,', accent: 'înainte de comandă.' },
      paragraphs: [
        'Regulamentul (UE) nr. 1169/2011 (art. 14) cere ca, la vânzarea de alimente la distanță, informațiile obligatorii, inclusiv alergenii, să fie disponibile înainte ca clientul să finalizeze comanda, nu doar pe eticheta de la livrare.',
        'De aceea, pe site, alergenii stau pe fiecare produs, lângă preț, iar un produs nu se poate publica fără alergenii completați.',
      ],
      link: { label: 'Vânzarea la distanță, pe site-ul Comisiei Europene', href: EU },
    },
    {
      type: 'proof',
      eyebrow: 'Exemplu real',
      title: { main: 'Savoarea Transilvaniei,', accent: 'comenzi online în Sibiu.' },
      text: 'Meniul zilei cu alergenii și valorile nutriționale la fiecare fel, comandă online cu plata cu cardul, ridicare sau livrare.',
      clients: ['savoarea'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Cu sau fără', accent: 'comenzi online.' },
      text: 'Start dacă vrei prezentarea și comenzile de torturi pe WhatsApp, Shop Mini dacă vrei coș și plată online.',
      plans: [...plansOf('site-uri', ['Start', 'Business']), ...plansOf('magazine', ['Shop Mini'])],
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'cofetăriile.' },
      items: [
        {
          q: 'Pot lua avans la comanda de tort?',
          a: 'Da, cu plata cu cardul la pachetul Shop Mini sau cu un link de plată trimis după confirmare. Regula de avans o scrii tu în pagină.',
        },
        {
          q: 'Pot schimba singur produsele din vitrină?',
          a: 'Da. Adaugi produsul, poza, prețul și alergenii din CMS; la Shop Mini primești instruire video.',
        },
        {
          q: 'Am nevoie de livrare?',
          a: 'Nu neapărat. Multe cofetării pornesc doar cu ridicare, apoi adaugă livrarea în oraș. Site-ul suportă ambele variante.',
        },
        {
          q: 'Pot pune meniul cafenelei pe codul QR?',
          a: 'Da. Meniul e o pagină a site-ului, deci codul QR nu se schimbă când schimbi prețurile.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe comenzi,', accent: 'mai puține telefoane.' },
      services: ['magazin', 'social-media', 'vizibil-local'],
      niches: ['restaurant', 'woocommerce', 'hotel'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Site de prezentare sau magazin online?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'Reclame Facebook și Instagram pentru afaceri locale',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
