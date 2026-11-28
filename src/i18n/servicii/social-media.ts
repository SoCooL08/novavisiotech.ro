/**
 * /social-media-sibiu/: pagină nouă (nu exista pe WordPress), pentru pachetele de social media
 * de pe /preturi/. Tot ce scrie aici vine din descrierea pachetelor (i18n/pricing.ts).
 */
import type { BlockPage } from '../types';
import { footnoteOf, plansOf, PRICES_LINK } from './shared';

const MESSAGE = 'Salut! Vreau să discutăm despre social media pentru afacerea mea.';

export const socialMedia: BlockPage = {
  meta: {
    title: 'Social media Sibiu: reel-uri și postări | Nova Visio Tech',
    description:
      'Administrare social media în Sibiu: plan de conținut, scripturi, filmare, montaj și publicare pe Instagram și Facebook. De la 320 €/lună, tu doar aprobi.',
  },
  crumbs: [
    { label: 'Servicii', href: '/servicii-web-design/' },
    { label: 'Social media', href: '/social-media-sibiu/' },
  ],
  service: { name: 'Administrare social media', type: 'Social media marketing' },
  hero: {
    eyebrow: 'Social media · Sibiu',
    title: 'Conținut care oprește scroll-ul',
    accent: 'și aduce mesaje.',
    lead: 'Plan de conținut, scripturi, filmare, montaj și publicare pe Instagram și Facebook, lună de lună. Tu aprobi, noi facem restul.',
    facts: [
      { value: '320 €', label: 'pe lună, pachetul Social Light' },
      { value: '4', label: 'reel-uri pe lună, cu montaj' },
      { value: '8', label: 'postări pe lună, pe brandul tău' },
    ],
    visual: 'reels',
    primary: { label: 'Vreau reel-uri', message: MESSAGE },
    secondary: { label: 'Vezi prețurile', href: '#preturi' },
  },
  blocks: [
    {
      type: 'steps',
      eyebrow: 'Cum lucrăm',
      title: { main: 'De la idee', accent: 'la postare.' },
      text: 'Același proces în fiecare lună, ca să nu mai depinzi de inspirația de moment.',
      steps: [
        {
          tag: 'Începutul lunii',
          title: 'Planul de conținut',
          text: 'Îți trimitem planul lunii spre aprobare: temele, reel-urile și postările.',
        },
        {
          tag: 'Scripturi',
          title: 'Ce se spune și ce se filmează',
          text: 'Scriem fiecare reel, ca primele secunde să oprească degetul din derulat.',
        },
        {
          tag: 'Filmare',
          title: 'Tu sau noi, la tine',
          text: 'La Social Light filmezi tu cu telefonul, după scripturi. La celelalte pachete venim noi, o dată pe lună.',
        },
        {
          tag: 'Publicare',
          title: 'Montaj și programare',
          text: 'Subtitrări, copertă, text și publicare programată pe Instagram și Facebook.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Ce primești',
      title: { main: 'Ce primești', accent: 'în fiecare lună.' },
      items: [
        {
          title: '4 reel-uri, gata de postat',
          text: 'Idee, script, montaj cu subtitrări, copertă și text. La pachetul Social le și filmăm noi.',
        },
        {
          title: 'Plan lunar aprobat de tine',
          text: 'Nimic nu se publică fără să știi. Vezi tot planul înainte să înceapă luna.',
        },
        {
          title: '8 postări în culorile firmei',
          text: 'Carusele și grafice pe identitatea ta, nu șabloane generice.',
        },
        {
          title: 'Publicare programată',
          text: 'Pe Instagram și Facebook, programată din timp, ca să nu te mai gândești tu la asta.',
        },
        {
          tag: 'Social + Comunitate',
          title: 'Răspunsuri la comentarii și mesaje',
          text: 'Răspundem luni–vineri, iar cererile de ofertă ajung direct la tine.',
        },
        {
          title: 'Raport lunar scurt',
          text: 'Vizualizări, urmăritori noi și mesaje primite: ce a mers și ce schimbăm.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Dovada',
      title: { main: 'Facem asta', accent: 'și pentru noi.' },
      paragraphs: [
        'Reel-urile de pe Instagramul Nova Visio Tech le facem cu același proces pe care îl folosim pentru clienți: idee, script, filmare, montaj, publicare.',
        'Le găsești pe prima pagină a site-ului, ca să vezi stilul înainte să vorbim.',
      ],
      link: { label: 'Vezi reel-urile noastre', href: '/#reels' },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Prețuri',
      title: { main: 'Cât costă', accent: 'social media.' },
      text: 'Plan de conținut, scripturi, filmare, montaj și publicare pe Instagram și Facebook. Tu aprobi, noi facem restul.',
      plans: plansOf('social-media'),
      footnote: footnoteOf('social-media'),
      link: PRICES_LINK,
    },
    {
      type: 'faq',
      eyebrow: 'Întrebări frecvente',
      title: { main: 'Ce ne întreabă', accent: 'despre social media.' },
      items: [
        {
          q: 'Cine filmează?',
          a: 'La Social Light filmezi tu cu telefonul, după scripturile noastre. La Social și Social + Comunitate venim noi la tine o dată pe lună (până la 1,5 ore), în Sibiu și împrejurimi.',
        },
        {
          q: 'Bugetul de reclame e inclus?',
          a: 'Nu. Pachetele acoperă conținutul. Dacă vrei să promovezi postările, bugetul îl plătești direct în Meta, iar administrarea reclamelor e un serviciu separat.',
        },
        {
          q: 'Ce se întâmplă dacă nu-mi place un material?',
          a: 'Planul lunar îl aprobi înainte să începem, iar la pachetele Social fiecare material are inclusă o rundă de modificări.',
        },
        {
          q: 'De ce minimum 3 luni?',
          a: 'Conținutul are nevoie de timp ca să crească, iar o singură lună spune prea puțin despre ce funcționează la publicul tău.',
        },
        {
          q: 'Răspundeți și la mesaje?',
          a: 'Da, la pachetul Social + Comunitate: comentarii și mesaje din DM, luni–vineri, iar cererile de ofertă ajung direct la tine. La Social Light se poate adăuga, cu +90 €/lună.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Vezi și',
      title: { main: 'Conținutul merge mai departe', accent: 'cu reclame.' },
      services: ['meta-ads', 'vizibil-local', 'web-design'],
      niches: ['fitness', 'cofetarie', 'fotograf'],
      guidesTitle: 'Ghiduri utile',
      guides: [
        {
          label: 'Reclame pe Facebook și Instagram pentru afaceri locale',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'Facebook Ads sau Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
        { label: 'Recenziile Google: cum le ceri', href: '/recenzii-google-cum-le-ceri-sibiu/' },
      ],
    },
  ],
  cta: {
    eyebrow: 'Răspuns rapid',
    title: 'Hai să filmăm.',
    text: 'Spune-ne pe scurt ce faci și pentru cine, iar noi îți spunem cu ce pachet are sens să începi. Fără obligații.',
    label: 'Scrie-ne pe WhatsApp',
    message: MESSAGE,
    secondary: PRICES_LINK,
  },
};
