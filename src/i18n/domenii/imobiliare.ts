/**
 * /creare-site-imobiliare/: pagină nouă (oct 2026), cuvântul „site agenție imobiliară” (+ „site imobiliar”).
 * Regula citată: Legea 372/2005 privind performanța energetică a clădirilor (republicată, modificată prin
 * Legea 101/2020): anunțurile de vânzare și închiriere conțin indicatorii de performanță energetică
 * (transpune art. 12 alin. 4 din Directiva 2010/31/UE). Fără agenție imobiliară în portofoliu.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o agenție imobiliară și aș vrea un site cu anunțuri.';

export const imobiliare: BlockPage = {
  meta: {
    title: 'Creare site agenție imobiliară | Nova Visio Tech',
    description:
      'Site pentru agenție imobiliară: anunțuri cu filtre, fișa proprietății cu clasa energetică, vizionare pe WhatsApp și pagină pentru proprietari.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru imobiliare', href: '/creare-site-imobiliare/' },
  ],
  service: { name: 'Creare site pentru agenție imobiliară', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru agenții imobiliare și agenți',
    title: 'Site pentru agenție imobiliară,',
    accent: 'care aduce și proprietari, nu doar cumpărători.',
    lead: 'Pe portaluri, anunțul tău stă lângă alte zeci la fel. Pe site-ul tău, cumpărătorul vede doar ofertele tale, cu poze mari, clasa energetică și un buton de vizionare. Iar proprietarul care vrea să vândă găsește o pagină care îi spune de ce să lucreze cu tine.',
    facts: [
      { value: planByName('Business').price, label: 'site complet cu CMS, pachetul Business' },
      { value: '1 click', label: 'de la anunț la cererea de vizionare' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'search',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Un site imobiliar', accent: 'care se folosește ușor pe telefon.' },
      items: [
        {
          tag: 'Anunțuri',
          title: 'Lista, cu filtre care contează',
          text: 'Vânzare sau închiriere, tip, zonă, preț, număr de camere. Filtrele rămân în adresă, ca un link trimis pe WhatsApp să deschidă exact aceeași căutare.',
        },
        {
          tag: 'Fișa',
          title: 'Fiecare proprietate, cu pagina ei',
          text: 'Galerie mare, suprafețe, an, etaj, clasa energetică, harta pe zonă. O pagină proprie înseamnă că poate apărea și în Google.',
        },
        {
          title: 'Vizionare pe WhatsApp',
          text: 'Butonul deschide WhatsApp cu codul anunțului deja scris. Agentul știe imediat despre ce proprietate e vorba.',
        },
        {
          title: 'Pagina pentru proprietari',
          text: 'Cum evaluezi, cum promovezi, ce comision ai. Pentru o agenție, proprietarii care vor să vândă sunt la fel de importanți ca acei care cumpără.',
        },
        {
          title: 'Echipa de agenți',
          text: 'Fiecare agent cu zona lui, telefonul și anunțurile pe care le are.',
        },
        {
          tag: 'Zone',
          title: 'Pagini pe cartiere',
          text: 'Ce se vinde în fiecare cartier și la ce prețuri ai tranzacționat. Răspund la căutări ca „apartament de vânzare Turnișor”.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Ce cere legea',
      title: { main: 'Clasa energetică,', accent: 'în fiecare anunț.' },
      paragraphs: [
        'Legea 372/2005 privind performanța energetică a clădirilor, modificată prin Legea 101/2020, cere ca anunțurile de vânzare și de închiriere să conțină indicatorii din certificatul de performanță energetică: clasa energetică, consumul specific de energie primară, emisiile de CO2 și energia din surse regenerabile.',
        'Pe site, aceste câmpuri sunt în formularul fiecărui anunț: nu poți publica o proprietate fără ele. Așa nu depinzi de memoria fiecărui agent.',
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Anunțurile',
      title: { main: 'De unde vin', accent: 'anunțurile pe site.' },
      steps: [
        {
          title: 'Din CMS',
          text: 'Agentul adaugă anunțul din telefon sau calculator: poze, câmpuri, descriere. Apare pe site la câteva minute după publicare.',
        },
        {
          title: 'Din CRM-ul tău',
          text: 'Dacă CRM-ul imobiliar pe care îl folosești exportă anunțurile (de exemplu, un fișier XML), le putem prelua automat. Se cotează separat, după ce vedem exportul.',
        },
        {
          title: 'Vândut sau închiriat',
          text: 'Anunțul închis primește eticheta „vândut” sau trimite spre oferte asemănătoare, nu o pagină de eroare.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Business pentru un agent sau o agenție mică cu anunțuri adăugate din CMS, Premium pentru import automat din CRM, filtre avansate sau mai multe limbi.',
      plans: plansOf('site-uri', ['Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'agențiile imobiliare.' },
      items: [
        {
          q: 'Mai am nevoie de portaluri dacă am site?',
          a: 'Da. Portalurile aduc volumul de căutări, site-ul aduce încrederea și cererile directe. Cine vede anunțul pe portal intră adesea pe site să vadă cine ești și ce alte oferte ai.',
        },
        {
          q: 'Arătăm adresa exactă a proprietății?',
          a: 'Recomandăm harta pe zonă, nu adresa exactă: protejezi proprietarul și primești cererea de vizionare înainte să meargă cineva singur la bloc.',
        },
        {
          q: 'Pot face reclame pe anunțuri?',
          a: 'Da. Fiecare anunț are pagina lui, deci poate fi promovat în Meta sau Google, iar cererile se văd în raport pe fiecare proprietate.',
        },
        {
          q: 'Ce fac cu clasa energetică la un teren?',
          a: 'Certificatul energetic se cere pentru clădiri. La terenuri, câmpul nu apare în formular.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe cereri,', accent: 'mai puține telefoane pierdute.' },
      services: ['web-design', 'meta-ads', 'google-ads'],
      niches: ['constructii', 'arhitect', 'judetul-sibiu'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Reclame Facebook și Instagram pentru afaceri locale',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'GDPR pe un site mic', href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
