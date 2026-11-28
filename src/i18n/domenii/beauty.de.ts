/** /de/website-kosmetikstudio/: die deutsche Fassung von /creare-site-salon-beauty/. */
import { pageHref } from '../config';
import { linkIn, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe ein Beauty-Studio und hätte gern eine Website.';

export const beautyDe: BlockPage = {
  meta: {
    title: 'Website für Kosmetikstudio und Academy | Nova Visio Tech',
    description:
      'Website für Kosmetikstudio oder Beauty-Academy: Ihre Arbeiten in der Galerie, Kurse, Bewertungen und Terminbuchung mit einem Klick. Beispiele: AruLash, Maison Ducil.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Kosmetikstudios', href: pageHref('beauty', 'de') },
  ],
  service: { name: 'Website-Erstellung für Kosmetikstudios', type: 'Beauty-Webdesign' },
  hero: {
    eyebrow: 'Website für Studios und Academies im Beauty-Bereich',
    title: 'Website für Kosmetikstudios,',
    accent: 'mit Ihren Arbeiten ganz vorn.',
    lead: 'Im Beauty-Bereich wählen Kundinnen mit den Augen: Sie wollen die Arbeiten, die Stile und die Person dahinter sehen. Eine gute Website zeigt genau das und führt sie mit einem Klick zur Terminbuchung, per WhatsApp oder Instagram.',
    facts: [
      { value: 'Instagram', label: 'Termine bei AruLash direkt per Nachricht' },
      { value: 'TH · EN', label: 'zweisprachige Website für Maison Ducil' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'reels',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Echte Beispiele ansehen', href: '#exemple' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was eine Kundin sehen will',
      title: { main: 'Was eine neue Kundin', accent: 'sehen will.' },
      items: [
        {
          title: 'Die Arbeiten, in der Galerie',
          text: 'Vorher und nachher, nach Stil, mit Fotos von Ihnen. Das ist das Argument, das am besten verkauft.',
        },
        {
          title: 'Leistungen und Stile',
          text: 'Was Sie machen, wie jeder Stil heißt und wie lange er dauert, erklärt für alle, die die Fachbegriffe nicht kennen.',
        },
        {
          title: 'Die Kurse, ausführlich',
          text: 'Für Academies: was man lernt, wie viele Tage, wie viele Teilnehmerinnen pro Gruppe, die Betreuung nach dem Kurs.',
        },
        {
          title: 'Die Bewertungen',
          text: 'Was Kundinnen und Kursteilnehmerinnen sagen, von Google oder Instagram auf die Website geholt.',
        },
        {
          tag: 'Wesentlich',
          title: 'Termin mit einem Klick',
          text: 'Die Buttons führen direkt zu WhatsApp oder zu den Instagram-Nachrichten, dorthin, wo Sie am leichtesten antworten.',
        },
        {
          title: 'Instagram, mit der Website verknüpft',
          text: 'Die Website bringt Sie bei Google auf „Wimpernverlängerung + Stadt“, Instagram zeigt die neuesten Arbeiten. Das eine ergänzt das andere.',
        },
      ],
    },
    {
      type: 'proof',
      id: 'exemple',
      eyebrow: 'Echte Beispiele',
      title: { main: 'Zwei Academies,', accent: 'zwei Länder.' },
      text: 'AruLash Academy in Mangalia (Kurse, Portfolio, Terminbuchung über Instagram) und Maison Ducil in Bangkok (Website auf Thai und Englisch, Online-Kurse und Produkte).',
      clients: ['arulash', 'maisonducil'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Eine Landingpage reicht für ein Studio am Anfang. Eine Academy mit mehreren Kursen braucht Start oder Business.',
      plans: plansOf('site-uri', ['Landing', 'Start', 'Business'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Studios', accent: 'uns fragen.' },
      items: [
        {
          q: 'Ich habe schon Instagram. Wozu brauche ich eine Website?',
          a: 'Instagram zeigt die Arbeiten denen, die Ihnen schon folgen. Die Website bringt Sie bei Google nach vorn, wenn jemand Ihre Leistung in Ihrer Stadt sucht, und bündelt Preise, Kurse und Terminbuchung an einem Ort.',
        },
        {
          q: 'Können die Termine auf Instagram bleiben?',
          a: 'Ja. Bei AruLash führen die Buttons direkt zu den Instagram-Nachrichten, wo die Termine gemacht werden. Mit WhatsApp geht es genauso.',
        },
        {
          q: 'Kann ich auch Produkte verkaufen?',
          a: 'Ja, mit einem Onlineshop. Oder, wie bei Maison Ducil, die Website verweist auf den Shop, den Sie schon nutzen.',
        },
        {
          q: 'Kann ich die Website auch auf Englisch haben?',
          a: 'Ja. Das Paket Premium enthält die Website in mehreren Sprachen.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Kundinnen,', accent: 'von mehr Orten.' },
      services: ['social-media', 'meta-ads', 'vizibil-local'],
      niches: ['fitness', 'fotograf', 'stomatologic', 'brasov', 'romania'],
      guidesTitle: 'Nützliche Ratgeber',
      guides: [
        {
          label: 'Facebook- und Instagram-Werbung für lokale Unternehmen',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        {
          label: 'Google-Bewertungen: wie Sie sie erbitten',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        {
          label: 'Landingpage oder Unternehmenswebsite?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
