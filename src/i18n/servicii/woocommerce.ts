/**
 * /magazin-online-woocommerce/: pagină nouă (oct 2026), cuvântul „magazin online WooCommerce” (+ „creare
 * magazin WooCommerce”). Comparația cu Shopify stă doar pe /magazin-online-shopify/ (fără text dublat).
 * Dovezi: Savoarea Transilvaniei și Fideliana sunt pe WooCommerce (verificat pe site-urile lor, 19 oct 2026).
 */
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { planByName, plansOf, PRICES_LINK } from './shared';

const mini = planByName('Shop Mini');

const MESSAGE = 'Salut! Vreau un magazin online pe WooCommerce. Vând: ';

export const woocommerce: BlockPage = {
  meta: {
    title: 'Magazin online WooCommerce, cu mentenanță | Nova Visio Tech',
    description: `Magazin pe WooCommerce: control total, plăți Netopia sau Stripe, AWB și facturi automate, actualizări și backup făcute de noi. De la ${mini.price}, în 3 tranșe.`,
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Magazine online', href: '/magazin-online-sibiu/' },
    { label: 'WooCommerce', href: '/magazin-online-woocommerce/' },
  ],
  service: { name: 'Creare magazin online pe WooCommerce', type: 'eCommerce' },
  hero: {
    eyebrow: 'Magazin online · WooCommerce',
    title: 'Magazin online pe WooCommerce,',
    accent: 'al tău până la ultimul fișier.',
    lead: 'WooCommerce rulează pe WordPress, pe găzduirea ta: fără abonament la platformă și fără limite la ce se poate construi. Prețul libertății e întreținerea: pluginurile se actualizează, backup-urile se verifică. Le facem noi, lună de lună.',
    facts: [
      { value: mini.price, label: 'Shop Mini, până la 30 de produse' },
      { value: '3', label: 'moduri de plată la Fideliana: transfer, card, ramburs' },
      { value: planByName('Esențial').price, label: 'pe lună, mentenanța de bază' },
    ],
    visual: 'shop',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Shopify sau WooCommerce?', href: '/magazin-online-shopify/' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Când are sens',
      title: { main: 'Când alegem WooCommerce', accent: 'în locul Shopify.' },
      text: 'Nu e platforma „mai bună”, e cea potrivită pentru anumite magazine.',
      items: [
        {
          tag: 'Comenzi speciale',
          title: 'Vinzi altfel decât un magazin obișnuit',
          text: 'Meniul zilei cu ore de comandă, prețuri cu și fără TVA, cerere de ofertă lângă coș, produse configurabile. Pe WordPress se pot construi fără limitele unei platforme închise.',
        },
        {
          tag: 'Conținut',
          title: 'Ai mult de explicat',
          text: 'Blog, ghiduri, pagini de categorie lungi: WordPress e făcut pentru conținut. Fideliana are ghiduri despre cupe și dinți de excavator lângă produse.',
        },
        {
          tag: 'Costuri',
          title: 'Nu vrei abonament la platformă',
          text: 'Plătești găzduirea și mentenanța, nu un abonament lunar către platformă și aplicațiile ei. La un magazin mare, diferența se vede pe an.',
        },
        {
          tag: 'Ai deja WordPress',
          title: 'Site-ul tău e deja pe WordPress',
          text: 'Adăugăm magazinul pe site-ul existent, după ce verificăm că tema și pluginurile vechi nu-l încetinesc.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce legăm',
      title: { main: 'Partea românească,', accent: 'legată din prima.' },
      items: [
        {
          tag: 'Plăți',
          title: 'Netopia sau Stripe',
          text: 'Card online, ramburs, transfer bancar pentru firme. Fiecare metodă e testată cu o comandă reală înainte de lansare.',
        },
        {
          title: 'Facturi SmartBill sau Oblio',
          text: 'Comanda plătită emite factura cu seria ta și o trimite clientului pe email.',
        },
        {
          title: 'AWB la curierul tău',
          text: 'Fan Courier, Sameday sau Cargus, pe contractul tău, cu AWB generat din comandă.',
        },
        {
          title: 'Pagini legale și ANPC',
          text: 'Termeni, retur, GDPR, cookie-uri și informațiile ANPC, incluse în Shop Mini.',
        },
        {
          tag: 'Mentenanță',
          title: 'Actualizări fără surprize',
          text: 'Întâi backup, apoi actualizările de WordPress, WooCommerce și pluginuri, apoi o comandă de test. Nu în ziua cu cele mai multe comenzi.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Magazine pe WooCommerce',
      title: { main: 'Două magazine WooCommerce', accent: 'din Sibiu.' },
      text: 'Savoarea Transilvaniei primește comenzi pentru meniul zilei, cu plata cu cardul și alergenii la fiecare fel. Fideliana vinde echipamente pentru utilaje, cu plata prin transfer, card sau ramburs.',
      clients: ['savoarea', 'fideliana'],
      internal: true,
      link: { label: 'Vezi tot portofoliul', href: '/portofoliu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Construcția', accent: 'și întreținerea.' },
      text: 'Magazinul se plătește o dată, în 3 tranșe dacă vrei. Mentenanța e lunară și pornește după lunile incluse în pachet.',
      plans: [
        ...plansOf('magazine', ['Shop Mini', 'Shop Start']),
        ...plansOf('mentenanta', ['Parteneriat']),
      ],
      footnote:
        'Găzduirea WordPress se plătește separat, la furnizorul ales. Shop Pro (de la 2.290 €), pentru produse nelimitate și facturare automată, e pe pagina de prețuri.',
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre WooCommerce.' },
      items: [
        {
          q: 'WooCommerce e gratuit?',
          a: 'Pluginul e gratuit. Plătești găzduirea, domeniul, eventualele extensii cu licență și mentenanța. Toate sunt trecute în oferta noastră, ca să vezi costul pe un an întreg.',
        },
        {
          q: 'Pot să nu iau mentenanță?',
          a: 'Poți, dar un magazin WordPress neactualizat e ținta preferată a atacurilor automate. Primele luni de mentenanță sunt incluse în pachet, apoi decizi tu.',
        },
        {
          q: 'De ce site-urile voastre de prezentare nu sunt pe WordPress?',
          a: 'Un site de prezentare nu are nevoie de bază de date și pluginuri, așa că îl scriem în cod: e mai rapid și are mai puține puncte de atac. Un magazin are nevoie de coș, stocuri și comenzi, iar acolo o platformă dovedită e alegerea corectă.',
        },
        {
          q: 'Pot muta magazinul pe Shopify mai târziu?',
          a: 'Da. Produsele și clienții se exportă, iar adresele vechi primesc redirect 301. E o mutare de câteva zile, nu un magazin nou de la zero.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Magazinul, apoi', accent: 'clienții.' },
      services: ['magazin', 'mentenanta', 'google-ads'],
      niches: ['shopify', 'refacere-site', 'restaurant'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Shopify sau WooCommerce pentru România',
          href: '/shopify-sau-woocommerce-romania/',
        },
        { label: 'WordPress sau site codat?', href: '/wordpress-sau-site-codat/' },
        {
          label: 'Cum deschizi un magazin online în România',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        { label: 'Mentenanța site-ului: de ce contează', href: '/mentenanta-site-de-ce-conteaza/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, 'Hai să-ți deschidem magazinul.'),
};
