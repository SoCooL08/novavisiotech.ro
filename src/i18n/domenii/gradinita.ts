/**
 * /creare-site-gradinita/: pagină nouă (oct 2026), cuvântul „site grădiniță particulară” (+ „site after
 * school”, „site creșă”). Fără grădiniță în portofoliu. Pozele cu copii: doar cu acordul scris al părinților
 * (GDPR); autorizarea grădinițelor particulare e la ARACIP.
 */
import { planByName, plansOf, PRICES_LINK } from '../servicii/shared';
import type { BlockPage } from '../types';
import { quoteCta } from './shared';

const MESSAGE = 'Salut! Am o grădiniță / un after-school și aș vrea un site.';

export const gradinita: BlockPage = {
  meta: {
    title: 'Site grădiniță particulară, after-school | Nova Visio Tech',
    description:
      'Site pentru grădiniță particulară sau after-school: programul zilei, meniul cu alergeni, echipa, taxele și înscrierile, cu pozele copiilor protejate.',
  },
  crumbs: [
    { label: 'Site-uri pe domenii', href: '/site-uri-pe-domenii/' },
    { label: 'Site pentru grădinițe', href: '/creare-site-gradinita/' },
  ],
  service: { name: 'Creare site pentru grădiniță sau after-school', type: 'Web design' },
  hero: {
    eyebrow: 'Site pentru grădinițe, creșe și after-school',
    title: 'Site pentru grădiniță,',
    accent: 'pe care părinții îl citesc până la capăt.',
    lead: 'Un părinte care alege o grădiniță citește tot: cum arată o zi, ce mănâncă copilul, cine are grijă de el, cât costă și când se fac înscrierile. Site-ul îi răspunde liniștit la fiecare întrebare și îl invită la o vizită, fără să arate fețele copiilor fără acordul părinților lor.',
    facts: [
      { value: planByName('Start').price, label: 'site de prezentare, pachetul Start' },
      { value: '0', label: 'poze cu copii fără acordul scris al părinților' },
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
      title: { main: 'Ce vrea să știe', accent: 'un părinte.' },
      items: [
        {
          tag: 'Ziua',
          title: 'Programul unei zile',
          text: 'De la primire la plecare: activități, masă, somn, ieșiri afară. Pe ore, ca părintele să-și imagineze ziua copilului.',
        },
        {
          tag: 'Meniu',
          title: 'Meniul săptămânii, cu alergeni',
          text: 'Ce se gătește, unde (bucătărie proprie sau catering) și ce alergeni are fiecare fel. Se schimbă din CMS în fiecare săptămână.',
        },
        {
          title: 'Echipa',
          text: 'Educatoarele și îngrijitoarele, cu pregătirea și limbile vorbite. Părinții vor să știe cine e cu copilul lor.',
        },
        {
          title: 'Taxe și înscrieri',
          text: 'Taxa lunară, ce include, perioada de înscriere și un formular de precontact. Fără „sunați pentru detalii”.',
        },
        {
          title: 'Autorizații',
          text: 'Autorizațiile pe care le ai, de exemplu de la ARACIP pentru grădinițe. Sunt printre primele lucruri pe care le verifică un părinte.',
        },
        {
          tag: 'Vizită',
          title: 'Ziua porților deschise',
          text: 'Data următoarei vizite și un buton de programare. Cele mai multe înscrieri pornesc de aici.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Pozele cu copii',
      title: { main: 'Atmosferă,', accent: 'fără să expui copiii.' },
      text: 'Pozele cu copii sunt date personale. Le folosim doar cu acordul scris al părinților și, chiar și atunci, cu grijă.',
      bad: {
        title: 'Ce evităm',
        items: [
          'Fețe de copii fără acord scris',
          'Numele copiilor în descrierea pozelor',
          'Galerii publice cu sute de poze din fiecare zi',
        ],
      },
      good: {
        title: 'Ce facem',
        items: [
          'Poze cu mâini, jucării, spații, din spate sau de departe',
          'Fețe doar cu acord scris, păstrat de grădiniță',
          'Pozele zilnice rămân în grupul privat al părinților, nu pe site',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Site-uri', accent: 'codate de la zero.' },
      text: 'Start pentru o grădiniță sau un after-school cu o singură locație, Business pentru meniu și noutăți schimbate din CMS, mai multe grupe sau mai multe locații.',
      plans: plansOf('site-uri', ['Start', 'Business']),
      split: true,
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'grădinițele.' },
      items: [
        {
          q: 'Pot face înscrierile online?',
          a: 'Precontactul, da: datele părintelui, vârsta copilului, de când vrea să înceapă. Contractul și actele rămân la vizită, nu prin formular.',
        },
        {
          q: 'Pot pune taxa pe site?',
          a: 'Da, și o recomandăm: părintele care află taxa la vizită și pleacă te-a costat o oră. Cu taxa pe site, vin la vizită doar cei pentru care se potrivește.',
        },
        {
          q: 'Pot schimba singur meniul în fiecare săptămână?',
          a: 'Da. La pachetul Business primești un CMS: schimbi felurile și alergenii în câteva minute.',
        },
        {
          q: 'Ne ajută site-ul să apărem la „grădiniță lângă mine”?',
          a: 'La căutările pe hartă contează cel mai mult profilul de Google, cu poze, program și recenzii. Îl punem la punct cu Vizibil Local, iar site-ul îi dă greutate.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Mai multe înscrieri,', accent: 'din cartier.' },
      services: ['web-design', 'vizibil-local', 'social-media'],
      niches: ['fitness', 'judetul-sibiu', 'landing-page'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'GDPR pe un site mic: ce ești obligat să ai',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'Google Business Profile: 3 setări',
          href: '/google-business-profile-sibiu-3-setari/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE),
};
