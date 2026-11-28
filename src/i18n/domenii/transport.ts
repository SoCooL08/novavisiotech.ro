/**
 * /creare-site-firma-transport/: pagină nouă (oct 2026), cuvântul „site firmă transport” (+ „site transport
 * marfă”, „site logistică”). Fără firmă de transport în portofoliu.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o firmă de transport și aș vrea un site.';

export const transport: BlockPage = {
  meta: {
    title: 'Creare site firmă transport și logistică | Nova Visio Tech',
    description:
      'Site pentru firmă de transport marfă: cerere de cotație cu încărcare, descărcare și tonaj, flota, rutele, angajări pentru șoferi și versiune în engleză.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru transport', href: '/creare-site-firma-transport/' },
  ],
  service: { name: 'Creare site pentru firmă de transport', type: 'Web design B2B' },
  hero: {
    eyebrow: 'Site pentru transport marfă și logistică',
    title: 'Site pentru firmă de transport,',
    accent: 'care aduce cotații și șoferi.',
    lead: 'O firmă de transport are nevoie de site pentru doi oameni diferiți: clientul care vrea o cotație rapidă și șoferul care își caută un loc de muncă. Pentru primul, un formular cu exact datele de care ai nevoie ca să dai un preț. Pentru al doilea, o pagină de angajări care răspunde la întrebările pe care ți le pune la telefon.',
    facts: [
      { value: planByName('Start').price, label: 'site de prezentare, pachetul Start' },
      { value: '1 formular', label: 'cu tot ce trebuie pentru o cotație' },
      { value: '3 tranșe', label: 'fără dobândă și fără bancă' },
    ],
    visual: 'build',
    primary: { label: 'Cere o ofertă gratuită', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Ce conține',
      title: { main: 'Ce verifică un client', accent: 'înainte să-ți dea marfa.' },
      items: [
        {
          tag: 'Cotație',
          title: 'Cererea de cotație, completă',
          text: 'Locul de încărcare și de descărcare, tipul mărfii, greutatea sau numărul de paleți, data. Răspunzi cu un preț, nu cu cinci întrebări.',
        },
        {
          tag: 'Flotă',
          title: 'Flota, pe tipuri',
          text: 'Prelată, frigorific, agabaritic, utilitare: capacități și poze reale cu camioanele tale.',
        },
        {
          title: 'Rutele și zonele',
          text: 'Național, internațional, țările în care mergi des. Clientul din Germania vede din prima că ajungi la el.',
        },
        {
          title: 'Licențe și asigurări',
          text: 'Licența de transport și asigurarea de marfă (CMR, la internațional), cu numerele lor. Pentru un client nou, sunt primele lucruri de verificat.',
        },
        {
          tag: 'Angajări',
          title: 'Pagina pentru șoferi',
          text: 'Ce rute, ce camioane, cum e programul, ce categorie de permis ceri. Formular scurt sau WhatsApp direct cu dispeceratul.',
        },
        {
          title: 'Engleză sau germană',
          text: 'Pentru casele de expediții și clienții din străinătate, o versiune în limba lor.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Cotațiile',
      title: { main: 'Mai puțin timp', accent: 'pe cereri incomplete.' },
      bad: {
        title: 'Fără formular',
        items: [
          '„Cât costă un transport la Arad?”, fără tonaj și fără dată',
          'Clientul sună în timp ce conduci',
          'Cererea pe email se pierde printre facturi',
        ],
      },
      good: {
        title: 'Cu formular',
        items: [
          'Toate datele pentru preț, din prima',
          'Cererea ajunge la dispecerat pe WhatsApp sau email',
          'Răspunzi când ai timp, cu o cotație corectă',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Start pentru o firmă cu un tip de transport, Business pentru mai multe servicii și pagina de angajări, Premium pentru versiunile în engleză și germană.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'transportatorii.' },
      items: [
        {
          q: 'Am clienții din burse de transport. Mai am nevoie de site?',
          a: 'Bursa îți aduce curse, site-ul îți aduce clienți direcți, care revin. Și orice client nou din bursă îți caută numele pe Google înainte să lucreze cu tine.',
        },
        {
          q: 'Pot recruta șoferi prin site?',
          a: 'Da. O pagină de angajări bună, plus o campanie pe Facebook care trimite spre ea, aduce candidați care știu deja condițiile.',
        },
        {
          q: 'Se poate urmări marfa pe site?',
          a: 'Dacă sistemul tău de GPS sau de gestiune are o pagină de urmărire, o legăm de site. O platformă proprie de urmărire se cotează separat.',
        },
        {
          q: 'Pot schimba singur rutele și flota?',
          a: 'Da. La pachetul Business primești un CMS cu instruire video.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai mulți clienți direcți,', accent: 'mai puține curse din bursă.' },
      services: ['web-design', 'meta-ads', 'google-ads'],
      niches: ['productie', 'multilingv', 'judetul-sibiu'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        { label: 'Site pentru producție: clientul B2B', href: '/site-firma-productie-client-b2b/' },
        { label: 'Cât costă un site în România', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
