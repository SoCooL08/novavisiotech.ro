/**
 * /dezvoltare-aplicatii/: aplicații la comandă (iOS, Android, web), cu dovada aplicațiilor noastre
 * construite „în public” (Mai e loc?, Azi Pot). Fără preț afișat: Serban, 26 nov 2026, „ofertă
 * după apel”. Nicio cifră inventată (termene, utilizatori): doar ce e adevărat azi.
 */
import type { BlockPage } from '../types';

const MESSAGE = 'Salut! Am o idee de aplicație și aș vrea să vorbim 20 de minute.';

export const aplicatiiServiciu: BlockPage = {
  meta: {
    title: 'Dezvoltare aplicații mobile și web | Nova Visio Tech',
    description:
      'Aplicații la comandă pentru iOS, Android și web, construite ca Mai e loc? și Azi Pot. Prototip înainte de cod, preț fix în scris, codul rămâne al tău.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Aplicații la comandă', href: '/dezvoltare-aplicatii/' },
  ],
  service: {
    name: 'Dezvoltare aplicații mobile și web la comandă',
    type: 'Dezvoltare software',
  },
  hero: {
    eyebrow: 'Aplicații la comandă · Sibiu',
    title: 'Ai o idee de aplicație?',
    accent: 'O facem să meargă.',
    lead: 'Construim aplicații pentru iOS, Android și web, la fel cum le construim pe ale noastre: Mai e loc? și Azi Pot. Pornim de la problema pe care o rezolvi, îți arătăm un prototip pe care îl poți apăsa și abia apoi scriem cod.',
    facts: [
      { value: '2', label: 'aplicații proprii, construite în public' },
      { value: '3', label: 'platforme: iOS, Android și web' },
      { value: '1', label: 'singur cod pentru toate trei' },
    ],
    visual: 'apps',
    primary: { label: 'Spune-ne ideea pe WhatsApp', message: MESSAGE },
    secondary: { label: 'Vezi cum lucrăm', href: '#cum-lucram' },
  },
  blocks: [
    {
      type: 'proof',
      eyebrow: 'Dovada',
      title: { main: 'Nu îți arătăm o prezentare.', accent: 'Îți arătăm aplicațiile noastre.' },
      text: 'Le construim de la zero și arătăm pe Instagram fiecare pas, inclusiv ce nu iese din prima. Capturile sunt din aplicații, cu date demo.',
      clients: [],
      apps: ['mai-e-loc', 'azi-pot'],
      internal: true,
    },
    {
      type: 'bento',
      eyebrow: 'Ce poate face',
      title: { main: 'Ce poate face', accent: 'aplicația ta.' },
      text: 'Le folosim deja în aplicațiile noastre, deci nu le învățăm pe banii tăi.',
      items: [
        {
          tag: 'Conturi',
          title: 'Autentificare și roluri',
          text: 'Cont cu email sau telefon, iar fiecare om vede doar ce îl privește: clientul, angajatul, administratorul.',
        },
        {
          tag: 'Plăți',
          title: 'Plăți cu cardul în aplicație',
          text: 'Prin Stripe, inclusiv bani împărțiți între mai mulți (cum plătește fiecare jucător doar locul lui în Mai e loc?).',
        },
        {
          tag: 'Offline',
          title: 'Merge și fără semnal',
          text: 'Datele se salvează pe telefon și se sincronizează când revine internetul. Azi Pot e construită așa de la început.',
        },
        {
          tag: 'Date',
          title: 'Datele stau în Uniunea Europeană',
          text: 'Baza de date pe servere din Frankfurt, cu acces doar pentru cine are voie. Important când lucrezi cu date de sănătate sau de copii.',
        },
        {
          tag: 'Panou',
          title: 'Panou de administrare pe web',
          text: 'Tu sau echipa ta vedeți comenzile, programările sau utilizatorii dintr-un browser, fără să instalați nimic.',
        },
        {
          tag: 'Documente',
          title: 'Rapoarte și PDF-uri generate singure',
          text: 'Un raport lunar, o factură sau un dosar întreg, făcut din datele introduse deja. Ca dosarul CAS din Azi Pot.',
        },
      ],
    },
    {
      type: 'steps',
      id: 'cum-lucram',
      eyebrow: 'Cum lucrăm',
      title: { main: 'De la idee la App Store,', accent: 'pas cu pas.' },
      text: 'Știi la fiecare pas ce urmează, cât costă și ce primești.',
      steps: [
        {
          tag: 'Pasul 1',
          title: 'Apel de 20 de minute',
          text: 'Îmi spui ce problemă rezolvă aplicația și pentru cine. Dacă un site sau o unealtă existentă e de ajuns, îți spun sincer.',
        },
        {
          tag: 'Pasul 2',
          title: 'Prototip pe care îl poți apăsa',
          text: 'Ecranele principale, legate între ele, pe telefonul tău. Le arăți la 3–5 clienți înainte să plătești pentru cod.',
        },
        {
          tag: 'Pasul 3',
          title: 'Preț fix și termen, în scris',
          text: 'Știi exact ce intră în prima versiune, cât costă și când e gata. Ce nu e în ofertă nu apare pe factură.',
        },
        {
          tag: 'Pasul 4',
          title: 'Prima versiune, cu funcția principală',
          text: 'Construim doar ce trebuie ca oamenii să o folosească. Vezi progresul pe parcurs, pe telefon, nu doar la final.',
        },
        {
          tag: 'Pasul 5',
          title: 'Lansare și ce urmează',
          text: 'O publicăm în App Store și Google Play, pe contul firmei tale, apoi o îmbunătățim după ce spun utilizatorii.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Diferența',
      title: { main: 'Unde se pierd bani', accent: 'la o aplicație.' },
      bad: {
        title: 'Cum se întâmplă de obicei',
        items: [
          'Luni de muncă înainte să vadă vreun client aplicația',
          'Prețul crește pe parcurs, „pentru că a apărut ceva”',
          'Codul și conturile rămân la firma care a făcut-o',
          'Două aplicații separate pentru iPhone și Android, plătite de două ori',
        ],
      },
      good: {
        title: 'Cum lucrăm noi',
        items: [
          'Prototipul îl vezi și îl testezi cu clienții înainte de cod',
          'Preț fix pentru prima versiune, în scris',
          'Codul, contul de App Store și cel de Google Play sunt pe numele tău',
          'Un singur cod pentru iOS, Android și web',
        ],
      },
    },
    {
      type: 'callout',
      eyebrow: 'Sincer',
      title: { main: 'Când îți spunem', accent: 'să nu faci o aplicație.' },
      paragraphs: [
        'Dacă oamenii o deschid o dată pe an, un site bun face aceeași treabă, mai ieftin. Dacă problema se rezolvă cu un formular și un tabel, îți arătăm cum, fără să construim nimic.',
        'O aplicație merită când oamenii revin des la ea: se programează, plătesc, notează ceva în fiecare zi. Atunci face diferența.',
      ],
      link: { label: 'Vezi site-urile pe care le facem', href: '/servicii-web-design/' },
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre aplicații.' },
      items: [
        {
          q: 'Cât costă o aplicație?',
          a: 'Depinde de ce trebuie să facă: o aplicație cu programări nu costă cât una cu plăți împărțite între utilizatori. După apelul de 20 de minute și prototip primești un preț fix, în scris, pentru prima versiune.',
        },
        {
          q: 'Merge și pe iPhone, și pe Android?',
          a: 'Da. O construim cu Expo (React Native), un singur cod pentru iOS și Android, plus versiunea web când e nevoie. Nu plătești de două ori pentru aceeași aplicație.',
        },
        {
          q: 'Codul rămâne al meu?',
          a: 'Da. Codul, contul de App Store, contul de Google Play și baza de date sunt pe numele firmei tale. Dacă pleci la altă firmă, iei tot cu tine.',
        },
        {
          q: 'Cât durează?',
          a: 'Termenul îl scriem în ofertă, după prototip, când știm exact ce intră în prima versiune. Pornim mereu cu cea mai mică versiune care rezolvă problema, ca s-o vezi folosită cât mai repede.',
        },
        {
          q: 'Ideea mea rămâne secretă?',
          a: 'Da. Dacă vrei, semnăm un acord de confidențialitate înainte să intri în detalii.',
        },
        {
          q: 'Ce se întâmplă după lansare?',
          a: 'Aplicațiile au nevoie de actualizări: iOS și Android se schimbă în fiecare an. Îți propunem mentenanță lunară, cu prețul scris în ofertă, sau îți predăm tot ca s-o continue altcineva.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Ce mai facem,', accent: 'pe lângă aplicații.' },
      services: ['web-design', 'mentenanta', 'social-media'],
    },
  ],
  cta: {
    eyebrow: 'Primul pas, gratuit',
    title: 'Spune-ne ideea.',
    text: 'Scrie-ne pe WhatsApp ce vrei să rezolve aplicația. În 20 de minute îți spunem dacă merită o aplicație, ce ar intra în prima versiune și cum ar arăta pașii.',
    label: 'Scrie-ne pe WhatsApp',
    message: MESSAGE,
  },
};
