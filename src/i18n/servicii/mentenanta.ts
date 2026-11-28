/** /mentenanta-site/: mentenanță lunară. Textele pornesc de la pagina WordPress. */
import type { BlockPage } from '../types';
import { footnoteOf, plansOf, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Îmi puteți verifica site-ul gratuit?';

export const mentenanta: BlockPage = {
  meta: {
    title: 'Mentenanță site web, de la 49 €/lună | Nova Visio Tech',
    description:
      'Mentenanță site de la 49 €/lună: backup zilnic, actualizări de securitate, monitorizare 24/7, SSL și ore de modificări. Cere verificarea gratuită a site-ului.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Mentenanță site', href: '/mentenanta-site/' },
  ],
  service: { name: 'Mentenanță site web', type: 'Mentenanță și securitate website' },
  hero: {
    eyebrow: 'Mentenanță site web · Sibiu',
    title: 'Nu-ți lași mașina trei ani fără ulei.',
    accent: 'Site-ul, da.',
    lead: 'Mentenanța nu înseamnă un click pe „update” o dată pe lună. Înseamnă că cineva se uită zilnic, ca să nu fie nevoie să te uiți tu. Problemele reale nu apar cu ecran roșu: apar încet, și le afli de obicei de la un client.',
    facts: [
      { value: '49 €', label: 'pe lună, pachetul Esențial' },
      { value: 'zilnic', label: 'backup complet, păstrat separat' },
      { value: '24/7', label: 'monitorizare a site-ului' },
    ],
    visual: 'uptime',
    primary: { label: 'Verifică-mi site-ul gratuit', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Ce se strică încet',
      title: { main: 'Ce se strică încet,', accent: 'fără să observi.' },
      text: 'Niciunul dintre lucrurile de mai jos nu produce o eroare vizibilă. Toate te costă clienți.',
      items: [
        {
          tag: 'Luna 1',
          title: 'Un plugin se actualizează și intră în conflict',
          text: 'Formularul de contact nu mai trimite emailuri. Site-ul arată perfect, dar cererile nu mai ajung la tine, iar tu crezi că e doar o lună mai slabă.',
        },
        {
          tag: 'Luna 3',
          title: 'Google își schimbă criteriile',
          text: 'Site-ul rămâne la fel, dar cerințele cresc. Cobori câteva poziții. Nu se vede nicăieri, dar traficul scade lună de lună.',
        },
        {
          tag: 'Luna 6',
          title: 'Viteza scade cu fiecare poză adăugată',
          text: 'Ai pus imagini direct din telefon, de câțiva MB fiecare. Pe desktop nu se simte. Pe telefon, pe date mobile, oamenii închid înainte să se încarce.',
        },
        {
          tag: 'Luna 9',
          title: 'Certificatul expiră într-o duminică',
          text: 'Browserul afișează „Nu este sigur”. Cine intră pleacă imediat. Afli luni dimineață, dacă afli.',
        },
        {
          tag: 'Luna 12',
          title: 'Cineva îți injectează cod',
          text: 'Un plugin vechi, o vulnerabilitate cunoscută. Site-ul trimite vizitatorii în altă parte sau ajunge pe lista neagră a Google. Recuperarea costă de obicei mult mai mult decât mentenanța.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce facem',
      title: { main: 'Ce facem concret,', accent: 'în fiecare lună.' },
      items: [
        {
          tag: 'Zilnic',
          title: 'Backup complet',
          text: 'Fișiere și bază de date, păstrate separat de server. Dacă se întâmplă ceva, revenim la ieri, nu la luna trecută.',
        },
        {
          tag: 'Zilnic',
          title: 'Monitorizare uptime',
          text: 'Dacă site-ul cade, aflăm noi primii, nu tu de la un client.',
        },
        {
          tag: 'Săptămânal',
          title: 'Actualizări cu backup înainte',
          text: 'Nu apăsăm „update all” orbește. Înainte există mereu backup-ul din ziua respectivă, iar după verificăm că site-ul și formularul merg.',
        },
        {
          tag: 'Săptămânal',
          title: 'Scanare de securitate',
          text: 'Cod modificat, fișiere străine, tentative de acces. Verificat, nu presupus.',
        },
        {
          tag: 'Lunar',
          title: 'Ore de modificări incluse',
          text: 'Schimbi un preț, un text, o poză, un program de lucru. Ne scrii pe WhatsApp și se face, fără ofertă pentru fiecare fleac.',
        },
        {
          tag: 'Lunar',
          title: 'Raport în română',
          text: 'Ce am făcut, ce am găsit, ce recomandăm. Nu un export de plugin pe care nu-l citește nimeni.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Pachete',
      title: { main: 'Ce include', accent: 'fiecare pachet.' },
      columns: ['Esențial', 'Parteneriat', 'Business+'],
      highlight: 1,
      rows: [
        { label: 'Preț lunar', values: ['49 €', '129 €', '249 €'] },
        { label: 'Backup și actualizări', values: ['Da', 'Da', 'Da'] },
        { label: 'Monitorizare uptime', values: ['Da', 'Da', 'Da'] },
        { label: 'Scanare de securitate', values: ['Da', 'Da', 'Da'] },
        { label: 'Ore de modificări pe lună', values: ['—', 'până la 2', 'până la 5'] },
        { label: 'Raport lunar', values: ['—', 'Da', 'Da'] },
        { label: 'Suport prioritar pe WhatsApp', values: ['—', 'Da', 'Da'] },
        { label: 'Monitorizare avansată de securitate', values: ['—', '—', 'Da'] },
        { label: 'Optimizare SEO continuă', values: ['—', '—', 'Da'] },
      ],
      note: footnoteOf('mentenanta')?.replace(/^\*\s*/, ''),
    },
    {
      type: 'callout',
      eyebrow: 'Site făcut de noi',
      title: { main: 'Dacă îți facem noi site-ul,', accent: 'mentenanța e deja inclusă.' },
      paragraphs: [
        'La pachetele lunare (Lansare, Creștere, Scalare) mentenanța e în preț, iar la site-urile plătite integral primele 1–3 luni sunt incluse. Nu livrăm un site și dispărem: un site lăsat baltă un an nu mai e o recomandare pentru noi, e o problemă pentru amândoi.',
        'Pachetele de pe pagina asta sunt pentru situația în care ai deja un site, făcut de altcineva, și vrei să aibă cineva grijă de el.',
      ],
      link: { label: 'Vezi pachetele cu site inclus', href: '/preturi/#pachet-complet' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Cât costă', accent: 'mentenanța.' },
      text: 'Backup, securitate și monitorizare în fundal, plus ore de modificări la pachetele mari. Renunți când vrei.',
      plans: plansOf('mentenanta'),
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre mentenanță.' },
      items: [
        {
          q: 'Site-ul meu merge bine. De ce aș plăti lunar?',
          a: 'Din același motiv pentru care schimbi uleiul când mașina merge bine. Mentenanța nu repară ce e stricat, împiedică să se strice. Dacă aștepți să se strice, plătești recuperarea, care e mereu mai scumpă.',
        },
        {
          q: 'Pot plăti doar când am nevoie?',
          a: 'Poți, dar te costă mai mult. O intervenție de urgență pe un site infectat sau căzut înseamnă multe ore și, de obicei, zile în care nu primești cereri.',
        },
        {
          q: 'Site-ul meu nu e făcut de voi. Îl luați în mentenanță?',
          a: 'Da, după o verificare. Dacă e construit pe ceva ce nu se poate întreține rezonabil, îți spunem sincer înainte să iei abonamentul, nu după.',
        },
        {
          q: 'Ce se întâmplă dacă renunț?',
          a: 'Renunți când vrei. Primești backup-urile și acces complet. Nu-ți ținem site-ul ostatic și nu există taxe de ieșire.',
        },
        {
          q: 'Orele nefolosite se pierd?',
          a: 'Se cumulează pe maximum 3 luni, apoi expiră. Altfel am ajunge să datorăm 20 de ore într-o lună și n-am putea livra corect nimănui.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Când e timpul', accent: 'pentru mai mult.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: ['refacere-site', 'woocommerce', 'optimizare-seo'],
      guidesTitle: 'Ghiduri despre mentenanța site-ului',
      guides: [
        { label: 'De ce contează mentenanța site-ului', href: '/mentenanta-site-de-ce-conteaza/' },
        { label: 'De ce se încarcă greu site-ul tău', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Primele 30 de zile după lansarea site-ului',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Verificare gratuită',
    title: 'Îți verificăm site-ul.',
    text: 'Îți spunem ce e la zi, ce e vechi și ce te-ar putea costa în următoarele luni. Dacă nu e nimic de reparat, îți spunem și asta, fără să-ți vindem nimic.',
    label: 'Cere verificarea gratuită',
    message: MESSAGE,
    secondary: { label: 'Testează-i singur viteza', href: '/test-viteza-site/' },
  },
};
