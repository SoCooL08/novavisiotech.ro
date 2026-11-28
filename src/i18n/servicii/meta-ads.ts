/** /facebook-ads-sibiu/: Facebook și Instagram Ads. Textele pornesc de la pagina WordPress. */
import type { BlockPage } from '../types';
import { footnoteOf, plansOf, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Vreau să aflu dacă reclamele pe Facebook și Instagram au sens pentru mine.';

export const metaAds: BlockPage = {
  meta: {
    title: 'Facebook Ads Sibiu, campanii Meta | Nova Visio Tech',
    description:
      'Facebook și Instagram Ads în Sibiu: creative care opresc scroll-ul, pixel configurat corect și retargeting. Onorariu de la 250 €/lună, bugetul de reclamă separat.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Facebook și Instagram Ads', href: '/facebook-ads-sibiu/' },
  ],
  service: {
    name: 'Administrare campanii Facebook și Instagram Ads',
    type: 'Publicitate Meta Ads',
  },
  hero: {
    eyebrow: 'Facebook și Instagram Ads · Sibiu',
    title: 'Pe Facebook nimeni nu te caută.',
    accent: 'Aici cererea se construiește.',
    lead: 'În Google prinzi omul care caută deja. Pe Facebook și Instagram el derulează relaxat și nu caută nimic. Ai o secundă să-l oprești și câteva să-l faci să-și dorească ceva ce nu știa că-i lipsește.',
    facts: [
      { value: '250 €', label: 'onorariu lunar, bugetul separat' },
      { value: '3 etape', label: 'rece, cald, retargeting' },
      { value: '3 luni', label: 'învățare, optimizare, rezultat' },
    ],
    visual: 'reels',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Pâlnia',
      title: { main: 'Cum se construiește cererea,', accent: 'în trei etape.' },
      text: 'Nimeni nu cumpără de la prima reclamă. Cine îți promite altceva îți cheltuie bugetul pe o singură campanie prost pusă.',
      items: [
        {
          tag: 'Etapa 1 · Rece',
          title: 'Oameni care nu te-au văzut niciodată',
          text: 'Aici nu vinzi. Arăți ceva care merită oprit din derulat: un rezultat, o problemă pe care o recunosc, un lucru pe care nu-l știau. Scopul e să rămâi în minte și să intre în audiența ta.',
        },
        {
          tag: 'Etapa 2 · Cald',
          title: 'Cine a interacționat sau a intrat pe site',
          text: 'Acum are sens să vorbești despre ce oferi. Le arătăm dovada: lucrări, recenzii, cum funcționează. Costul pe rezultat scade, pentru că nu mai vorbești cu străini.',
        },
        {
          tag: 'Etapa 3 · Retargeting',
          title: 'Cine a fost aproape și s-a oprit',
          text: 'A intrat pe pagină, a pus în coș, a deschis formularul și n-a trimis. E cea mai ieftină vânzare din tot sistemul și, la majoritatea firmelor mici, e complet neatinsă.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce contează',
      title: { main: 'Ce contează', accent: 'de fapt pe Meta.' },
      items: [
        {
          title: 'Creative-ul, nu targetarea',
          text: 'Algoritmul e deja bun la găsit oameni. Ce nu poate face în locul tău e un vizual și un mesaj care opresc degetul. Aici se câștigă sau se pierde.',
        },
        {
          title: 'Primele două secunde',
          text: 'Dacă în două secunde nu se înțelege despre ce e vorba, restul reclamei nu mai contează.',
        },
        {
          title: 'Pixel și evenimente corecte',
          text: 'Fără ele, Meta optimizează după click-uri, nu după clienți. E diferența dintre trafic și venit.',
        },
        {
          title: 'Mai multe variante, testate',
          text: 'Nu una „perfectă”. Trei-patru mesaje diferite și lăsăm datele să aleagă. De obicei câștigă alta decât cea care ne plăcea nouă.',
        },
        {
          title: 'Pagina pe care aterizează',
          text: 'Aceeași regulă ca la Google: dacă îi trimiți pe prima pagină și trebuie să caute din nou, ai plătit degeaba.',
        },
        {
          title: 'Răspuns rapid la mesaje',
          text: 'Pe Meta lumea scrie, nu sună. Dacă răspunzi peste două zile, ai plătit ca să întrebe, iar el a cumpărat de la altcineva.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Google sau Meta?',
      title: { main: 'Google sau Meta?', accent: 'Depinde ce vinzi.' },
      paragraphs: [
        'Dacă oamenii caută activ ce vinzi (service auto, instalații, o piesă anume), începe cu Google. Dacă vinzi ceva ce oamenii nu știu că le trebuie sau care se cumpără din impuls (produse, servicii de imagine, cursuri, HoReCa), Meta bate Google detașat.',
        'La discuția de 20 de minute îți spunem sincer în care caz ești. Dacă ești clar pe Google, nu-ți vindem Meta doar pentru că e în ofertă.',
      ],
      link: { label: 'Vezi Google Ads', href: '/google-ads-sibiu/' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Cât costă', accent: 'administrarea.' },
      text: 'Prețul e onorariul nostru: strategie, creative, optimizare. Bugetul de reclamă îl plătești direct în Meta și rămâne al tău. Minimum 3 luni.',
      plans: plansOf('reclame', ['Meta Ads', 'Google + Meta', 'Google Ads']),
      footnote: footnoteOf('reclame'),
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre Meta.' },
      items: [
        {
          q: 'Am apăsat „Promovează postarea” și n-a ieșit nimic. De ce ar fi altfel?',
          a: 'Butonul acela e cea mai scumpă opțiune din Meta. Nu te lasă să alegi obiectivul, nu construiește audiențe și nu face retargeting. Practic plătești pentru vizibilitate, nu pentru clienți.',
        },
        {
          q: 'Cine face pozele și clipurile?',
          a: 'Ideea și textele le concepem noi. Filmarea la sediu e inclusă în pachetele mai mari. Dacă ai deja materiale, le folosim pe ale tale: de multe ori merg mai bine decât ceva produs perfect.',
        },
        {
          q: 'În cât timp văd rezultate?',
          a: 'Primele date apar în câteva zile, concluziile reale după 3–4 săptămâni. De asta cerem minimum 3 luni: prima lună e învățare, a doua optimizare, a treia arată adevărul.',
        },
        {
          q: 'Contul de reclame rămâne al meu?',
          a: 'Da. Se face pe pagina și pe firma ta, iar noi avem acces de administrare. Dacă ne oprim, contul, audiențele și pixelul rămân la tine.',
        },
        {
          q: 'Merită dacă am puțini urmăritori?',
          a: 'Da. Reclamele nu depind de câți urmăritori ai: ajung la cine plătești să ajungă. Urmăritorii contează pentru credibilitate când omul intră pe pagină, nu pentru livrare.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Cererea construită', accent: 'are nevoie de unde să aterizeze.' },
      services: ['google-ads', 'social-media', 'magazin'],
      niches: ['landing-page', 'fitness', 'imobiliare'],
      guidesTitle: 'Ghiduri despre reclamele pe Facebook',
      guides: [
        { label: 'Facebook Ads sau Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
        {
          label: 'Reclame pe Facebook și Instagram pentru afaceri locale',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
      ],
    },
  ],
  cta: {
    eyebrow: '20 de minute, gratuit',
    title: 'Meta e pentru tine?',
    text: 'Ne spui ce vinzi și cui. Îți spunem dacă are sens pe Facebook și Instagram, cu ce mesaj am porni și la ce să te aștepți realist în primele trei luni. Dacă răspunsul e „mai bine Google”, îl primești tot gratuit.',
    label: 'Hai să vorbim',
    message: MESSAGE,
    secondary: PRICES_LINK,
  },
};
