/**
 * Proiectele din portofoliu. Fără cifre de rezultat: cele de pe vechiul WordPress (+38%, x2, +45%) n-aveau o
 * sursă pe care s-o putem arăta, deci le-am scos (27 nov 2026, Serban: „Le scoatem”). `result` e acum o
 * descriere a ce face site-ul. `collab` = proiect făcut împreună cu un alt dezvoltator (fără nume, la cererea lui).
 */
import type { ImageMetadata } from 'astro';
import fidelianaFull from '../assets/portfolio/fideliana-full.webp';
import fidelianaMFull from '../assets/portfolio/fideliana-mfull.webp';
import sonnenhausFull from '../assets/portfolio/sonnenhaus-full.webp';
import sonnenhausMFull from '../assets/portfolio/sonnenhaus-mfull.webp';
import maisonducilFull from '../assets/portfolio/maisonducil-full.webp';
import maisonducilMFull from '../assets/portfolio/maisonducil-mfull.webp';
import metasFull from '../assets/portfolio/metas-full.webp';
import metasMFull from '../assets/portfolio/metas-mfull.webp';
import arulashFull from '../assets/portfolio/arulash-full.webp';
import arulashMFull from '../assets/portfolio/arulash-mfull.webp';
import arulashDesktop from '../assets/portfolio/arulash-desktop.webp';
import arulashMobile from '../assets/portfolio/arulash-mobile.webp';
import drsavaDesktop from '../assets/portfolio/drsava-desktop.webp';
import drsavaMobile from '../assets/portfolio/drsava-mobile.webp';
import fidelianaDesktop from '../assets/portfolio/fideliana-desktop.webp';
import fidelianaMobile from '../assets/portfolio/fideliana-mobile.webp';
import maisonducilDesktop from '../assets/portfolio/maisonducil-desktop.webp';
import maisonducilMobile from '../assets/portfolio/maisonducil-mobile.webp';
import metasDesktop from '../assets/portfolio/metas-desktop.webp';
import metasMobile from '../assets/portfolio/metas-mobile.webp';
import otiDesktop from '../assets/portfolio/oti-desktop.webp';
import otiMobile from '../assets/portfolio/oti-mobile.webp';
import sofiamanDesktop from '../assets/portfolio/sofiaman-desktop.webp';
import sofiamanMobile from '../assets/portfolio/sofiaman-mobile.webp';
import savoareaDesktop from '../assets/portfolio/savoarea-desktop.webp';
import savoareaMobile from '../assets/portfolio/savoarea-mobile.webp';
import sonnenhausDesktop from '../assets/portfolio/sonnenhaus-desktop.webp';
import sonnenhausMobile from '../assets/portfolio/sonnenhaus-mobile.webp';

export type Client = {
  /** Cheia pentru traduceri (i18n/home.ts → portfolio.clients). */
  id: string;
  name: string;
  domain: string;
  url: string;
  type: string;
  /** Cifra rezultatului, doar cu o sursă pe care o putem arăta (azi niciun proiect nu are). */
  metric?: string;
  /** Făcut în colaborare cu un alt dezvoltator (pe pagina proiectului apare „în colaborare”). */
  collab?: boolean;
  result: string;
  tags: string[];
  desktop: ImageMetadata;
  mobile: ImageMetadata;
  /** Captura pe toată înălțimea (4 ecrane), pentru derularea automată; lipsește unde site-ul are pop-up-uri. */
  full?: ImageMetadata;
  mfull?: ImageMetadata;
  /** Culoarea brandului clientului, pentru glow-ul din spatele proiectului. */
  accent: string;
};

export const CLIENTS: Client[] = [
  {
    id: 'fideliana',
    name: 'Fideliana',
    domain: 'fideliana.ro',
    url: 'https://fideliana.ro/',
    type: 'Site de prezentare · echipamente profesionale',
    result: 'Comandă din coș, livrare în toată țara',
    tags: ['Dezvoltare web', 'SEO'],
    desktop: fidelianaDesktop,
    mobile: fidelianaMobile,
    full: fidelianaFull,
    mfull: fidelianaMFull,
    accent: '#ff6b1a',
  },
  {
    id: 'oti',
    name: 'OTI',
    domain: 'oti.ro',
    url: 'https://oti.ro/',
    type: 'Magazin online · consumabile HoReCa',
    result: 'Optimizat pentru comenzi de volum',
    collab: true,
    tags: ['eCommerce', 'UX/UI'],
    desktop: otiDesktop,
    mobile: otiMobile,
    accent: '#ffcc00',
  },
  {
    id: 'sonnenhaus',
    name: 'Sonnenhaus',
    domain: 'sonnenhaus122.ro',
    url: 'https://sonnenhaus122.ro/',
    type: 'Site de prezentare · pensiune lângă Sibiu',
    result: 'Rezervări direct pe WhatsApp',
    tags: ['Dezvoltare web', 'SEO'],
    desktop: sonnenhausDesktop,
    mobile: sonnenhausMobile,
    full: sonnenhausFull,
    mfull: sonnenhausMFull,
    accent: '#c08a4a',
  },
  {
    id: 'sofiaman',
    name: 'Sofiaman',
    domain: 'sofiaman.ro',
    url: 'https://www.sofiaman.ro/',
    type: 'Magazin online premium · îmbrăcăminte',
    result: 'Magazin în română și engleză',
    collab: true,
    tags: ['eCommerce', 'UX/UI'],
    desktop: sofiamanDesktop,
    mobile: sofiamanMobile,
    accent: '#a13d54',
  },
  {
    id: 'maisonducil',
    name: 'Maison Ducil',
    domain: 'maisonducilthailand.com',
    url: 'https://maisonducilthailand.com/',
    type: 'Site de prezentare · Thailanda',
    result: 'Performanță excelentă',
    tags: ['Dezvoltare web'],
    desktop: maisonducilDesktop,
    mobile: maisonducilMobile,
    full: maisonducilFull,
    mfull: maisonducilMFull,
    accent: '#d4a94e',
  },
  {
    id: 'metas',
    name: 'Metas Automobile',
    domain: 'metasautomobile.ro',
    url: 'https://metasautomobile.ro/',
    type: 'Site de vânzare mașini · Sibiu',
    result: 'Design personalizat',
    tags: ['Dezvoltare web'],
    desktop: metasDesktop,
    mobile: metasMobile,
    full: metasFull,
    mfull: metasMFull,
    accent: '#f2b705',
  },
  {
    id: 'drsava',
    name: 'Dr. Sava Lidia',
    domain: 'drsavalidia.ro',
    url: 'https://drsavalidia.ro/',
    type: 'Site de prezentare · cabinet stomatologic',
    result: 'Vizibilitate locală crescută',
    tags: ['Dezvoltare web'],
    desktop: drsavaDesktop,
    mobile: drsavaMobile,
    accent: '#3fb6a8',
  },
  {
    id: 'arulash',
    name: 'Arulash Academy',
    domain: 'arulashacademy.ro',
    url: 'https://arulashacademy.ro/',
    type: 'Site de prezentare și programări · beauty',
    result: 'Programări direct în mesaje',
    tags: ['Dezvoltare web', 'UX/UI'],
    desktop: arulashDesktop,
    mobile: arulashMobile,
    full: arulashFull,
    mfull: arulashMFull,
    accent: '#e58fa8',
  },
];

/**
 * Toate proiectele, pentru /portofoliu/ și studiile de caz. Savoarea Transilvaniei e pe portofoliul de
 * pe WordPress, dar nu și pe homepage (secțiunea de acolo rămâne cu cele 8 de mai sus).
 */
export const ALL_CLIENTS: Client[] = [
  {
    id: 'savoarea',
    name: 'Savoarea Transilvaniei',
    domain: 'savoareatransilvaniei.ro',
    url: 'https://savoareatransilvaniei.ro/',
    type: 'Restaurant cu comenzi online · Sibiu',
    result: 'Comenzi online cu plată cu cardul',
    tags: ['eCommerce', 'Dezvoltare web'],
    desktop: savoareaDesktop,
    mobile: savoareaMobile,
    accent: '#c9a34a',
  },
  ...CLIENTS,
];
