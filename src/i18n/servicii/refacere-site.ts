/**
 * /refacere-site/: pagină nouă (oct 2026), cuvântul „refacere site” (+ „redesign site”, „mutare de pe WordPress”).
 * Dovada e mutarea propriului site, pe 19 oct 2026 (docs/STADIU.md): 37 de adrese păstrate, redirecturi
 * pentru feed / categorii / autori, sitemap retrimis, PageSpeed pe telefon 83 → 99.
 */
import type { BlockPage } from '../types';
import { auditCta } from '../domenii/shared';
import { planByName, plansOf, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Vreau să-mi refac site-ul. Adresa lui e: ';

export const refacereSite: BlockPage = {
  meta: {
    title: 'Refacere site și mutare de pe WordPress | Nova Visio Tech',
    description: `Refacere site și mutare de pe WordPress pe cod, cu adresele vechi păstrate și redirecturi 301. Am mutat așa propriul site: PageSpeed 83 → 99. De la ${planByName('Start').price}.`,
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Refacere site', href: '/refacere-site/' },
  ],
  service: { name: 'Refacere și mutare site web', type: 'Redesign site web' },
  hero: {
    eyebrow: 'Refacere site · redesign',
    title: 'Refacere site și mutare de pe WordPress,',
    accent: 'fără să pierzi Google.',
    lead: 'Un site nou nu pornește de la zero în Google, dacă îl muți cum trebuie. Păstrăm adresele care aduc vizite, punem redirect 301 pe cele care se schimbă și verificăm în Search Console că Google a înțeles mutarea. Am făcut-o chiar pe site-ul nostru, pe 19 octombrie 2026.',
    facts: [
      { value: '37', label: 'adrese vechi păstrate la mutarea site-ului nostru' },
      { value: '83 → 99', label: 'PageSpeed pe telefon, înainte și după' },
      { value: planByName('Start').price, label: 'site nou de 1–3 pagini, pachetul Start' },
    ],
    visual: 'build',
    primary: { label: 'Cere o analiză gratuită', message: MESSAGE },
    secondary: { label: 'Testează site-ul actual', href: '/test-viteza-site/' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Ce se pierde',
      title: { main: 'Ce se pierde la o mutare', accent: 'făcută în grabă.' },
      text: 'Site-ul nou arată mai bine, dar după o lună telefonul sună mai rar. De obicei, din unul dintre motivele astea.',
      items: [
        {
          tag: 'Adresele',
          title: 'Paginile vechi dau eroare 404',
          text: 'Google le avea în rezultate, oamenii le aveau în favorite. Fără redirect, Google le scoate din căutare, iar vizitele lor se pierd.',
        },
        {
          tag: 'Titlurile',
          title: 'Titlurile și descrierile dispar',
          text: 'Textele scrise în Yoast sau în alt modul SEO nu trec singure în site-ul nou. Fără ele, Google își alege singur ce afișează.',
        },
        {
          tag: 'Linkurile',
          title: 'Linkurile din alte site-uri duc în gol',
          text: 'Un articol din presa locală sau un director de firme care te recomanda trimite acum spre o pagină care nu mai există.',
        },
        {
          tag: 'Formularele',
          title: 'Cererile nu mai ajung',
          text: 'Formularul nou e frumos, dar trimite emailuri într-o adresă greșită sau în spam. Afli după o lună de liniște.',
        },
        {
          tag: 'Măsurarea',
          title: 'Nu mai știi de unde vin clienții',
          text: 'Google Analytics, pixelul Meta și conversiile Google Ads rămân pe site-ul vechi. Reclamele optimizează pe orbește.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Cum mutăm',
      title: { main: 'Patru pași,', accent: 'cu site-ul vechi online până la final.' },
      steps: [
        {
          title: 'Inventarul',
          text: 'Toate adresele din sitemap și din Search Console, plus paginile cu linkuri din alte site-uri. Notăm titlul și descrierea fiecăreia.',
        },
        {
          title: 'Harta redirecturilor',
          text: 'Fiecare adresă veche rămâne la fel sau primește redirect 301 spre pagina nouă care o înlocuiește. Nimic nu duce în 404.',
        },
        {
          title: 'Construim pe o adresă de test',
          text: 'Site-ul nou stă pe o adresă separată, ascunsă de Google, până îl aprobi. Testăm formularul, WhatsApp-ul și măsurarea.',
        },
        {
          title: 'Mutarea și verificarea',
          text: 'Domeniul trece pe site-ul nou, sitemap-ul se retrimite în Search Console, iar în săptămânile următoare urmărim erorile și pozițiile.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Studiu de caz: noi',
      title: { main: 'novavisiotech.ro,', accent: 'de pe WordPress pe cod.' },
      paragraphs: [
        'Pe 19 octombrie 2026 am mutat site-ul agenției de pe WordPress și Elementor pe un site codat, găzduit pe Cloudflare. Toate cele 37 de adrese vechi răspund la fel, inclusiv cele 20 de articole; fluxul RSS, categoriile și paginile de autor vechi au redirect spre echivalentul lor.',
        'Sitemap-ul nou a ajuns în Search Console în aceeași seară. Scorul PageSpeed pe telefon a urcat de la 83 la 99, iar emailul firmei a mers neîntrerupt: la o mutare de site nu atingem înregistrările de email din DNS.',
      ],
      link: { label: 'Vezi cât de rapid e site-ul tău', href: '/test-viteza-site/' },
    },
    {
      type: 'compare',
      eyebrow: 'Reparat sau refăcut',
      title: { main: 'Când nu mai ajung', accent: 'reparațiile.' },
      text: 'Nu orice site lent trebuie refăcut. Uneori ajung imaginile comprimate și câteva pluginuri scoase. Semnele de mai jos spun că reparațiile au ajuns la limită.',
      bad: {
        title: 'Semne că e timpul',
        items: [
          'Scor PageSpeed sub 50 pe telefon (zona roșie la Google), după ce ai optimizat deja imaginile',
          'Zeci de pluginuri, iar fiecare actualizare strică altceva',
          'Nu poți schimba un preț fără să suni pe cineva',
          'Pe telefon textul e mic și butoanele se suprapun',
          'Tema nu mai primește actualizări de la autor',
        ],
      },
      good: {
        title: 'Ce primești după refacere',
        items: [
          'Site codat, fără temă și fără pluginuri de actualizat',
          'Adresele vechi păstrate sau redirecționate cu 301',
          'Titlurile și textele care aduceau vizite, păstrate și îmbunătățite',
          'Formular și WhatsApp testate înainte de mutare',
          'Analytics, pixeli și conversii mutate din prima zi',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Refacerea costă', accent: 'cât un site nou.' },
      text: 'Prețul e cel al unui site nou de aceeași mărime. Inventarul adreselor și redirecturile fac parte din lucrare.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      footnote:
        'Ai un magazin de mutat? Pentru magazine folosim Shopify sau WooCommerce; produsele, clienții și comenzile se mută cu exportul platformei.',
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'înainte de mutare.' },
      items: [
        {
          q: 'Pierd pozițiile din Google?',
          a: 'Google recomandă redirecturi permanente (301) la mutarea unui site, și asta facem. În primele săptămâni pozițiile pot oscila cât timp Google recitește paginile; de aceea urmărim Search Console după mutare.',
        },
        {
          q: 'Cât timp stă site-ul offline?',
          a: 'Deloc. Site-ul nou se construiește pe o adresă de test, iar la mutare se schimbă doar unde trimite domeniul. Vizitatorii văd site-ul vechi până în minutul în care îl vede pe cel nou.',
        },
        {
          q: 'Îmi păstrez domeniul și emailul?',
          a: 'Da. Domeniul rămâne al tău, iar emailul nu se atinge: mutăm doar site-ul, nu înregistrările de email.',
        },
        {
          q: 'Păstrați textele de acum?',
          a: 'Păstrăm ce aduce vizite (Search Console arată exact care pagini) și rescriem ce e învechit sau neclar. Tu aprobi textele noi înainte de lansare.',
        },
        {
          q: 'Pot edita singur site-ul nou?',
          a: 'Da, la pachetul Business primești un CMS în care schimbi texte și poze, plus instruire video. La pachetele mai mici, modificările intră în orele incluse în mentenanța Parteneriat sau Business+.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'După mutare,', accent: 'ce urmează.' },
      services: ['web-design', 'mentenanta', 'vizibil-local'],
      niches: ['optimizare-seo', 'multilingv', 'woocommerce', 'shopify'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Cum muți site-ul fără să pierzi pozițiile',
          href: '/cum-muti-un-site-fara-sa-pierzi-pozitiile/',
        },
        { label: 'WordPress sau site codat?', href: '/wordpress-sau-site-codat/' },
        { label: 'De ce site-ul tău e lent', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Primele 30 de zile după lansare',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
        { label: 'Mentenanța: de ce nu e opțională', href: '/mentenanta-site-de-ce-conteaza/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE),
};
