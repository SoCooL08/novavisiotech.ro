/** /de/website-spedition-logistik/: die deutsche Version von /creare-site-firma-transport/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe ein Transportunternehmen und hätte gern eine Website.';

export const transportDe: BlockPage = {
  meta: {
    title: 'Website für Spedition und Logistik | Nova Visio Tech',
    description:
      'Eine Website für ein Transportunternehmen: Frachtanfrage mit Be- und Entladeort und Tonnage, Flotte, Routen, Fahrerjobs und eine englische Version.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Transport', href: pageHref('transport', 'de') },
  ],
  service: { name: 'Website-Erstellung für Transportunternehmen', type: 'B2B-Webdesign' },
  hero: {
    eyebrow: 'Website für Gütertransport und Logistik',
    title: 'Eine Website für Transportunternehmen,',
    accent: 'die Anfragen und Fahrer bringt.',
    lead: 'Ein Transportunternehmen braucht eine Website für zwei verschiedene Menschen: den Kunden, der schnell ein Angebot will, und den Fahrer, der einen Job sucht. Für den ersten ein Formular mit genau den Angaben, die Sie für einen Preis brauchen. Für den zweiten eine Karriereseite, die die Fragen beantwortet, die er Ihnen sonst am Telefon stellt.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Unternehmenswebsite, Paket Start' },
      { value: '1 Formular', label: 'mit allem, was ein Angebot braucht' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: { main: 'Was ein Kunde prüft,', accent: 'bevor er Ihnen die Ware gibt.' },
      items: [
        {
          tag: 'Angebot',
          title: 'Die Frachtanfrage, vollständig',
          text: 'Be- und Entladeort, Warenart, Gewicht oder Palettenzahl, Datum. Sie antworten mit einem Preis, nicht mit fünf Fragen.',
        },
        {
          tag: 'Flotte',
          title: 'Die Flotte, nach Typen',
          text: 'Plane, Kühler, Schwertransport, Transporter: Kapazitäten und echte Fotos Ihrer Lkw.',
        },
        {
          title: 'Routen und Gebiete',
          text: 'National, international, die Länder, in die Sie oft fahren. Der Kunde in Deutschland sieht sofort, dass Sie zu ihm kommen.',
        },
        {
          title: 'Lizenzen und Versicherungen',
          text: 'Die Transportlizenz und die Warenversicherung (CMR, international), mit ihren Nummern. Für einen neuen Kunden das Erste, was er prüft.',
        },
        {
          tag: 'Jobs',
          title: 'Die Seite für Fahrer',
          text: 'Welche Routen, welche Lkw, wie die Arbeitszeiten sind, welche Führerscheinklasse Sie verlangen. Kurzes Formular oder WhatsApp direkt mit der Disposition.',
        },
        {
          title: 'Englisch oder Deutsch',
          text: 'Für Speditionen und Kunden im Ausland eine Version in ihrer Sprache.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Die Anfragen',
      title: { main: 'Weniger Zeit', accent: 'für unvollständige Anfragen.' },
      bad: {
        title: 'Ohne Formular',
        items: [
          '„Was kostet ein Transport nach Arad?“, ohne Tonnage und ohne Datum',
          'Der Kunde ruft an, während Sie fahren',
          'Die Anfrage per E-Mail geht zwischen den Rechnungen verloren',
        ],
      },
      good: {
        title: 'Mit Formular',
        items: [
          'Alle Angaben für den Preis, gleich beim ersten Mal',
          'Die Anfrage kommt per WhatsApp oder E-Mail bei der Disposition an',
          'Sie antworten, wenn Sie Zeit haben, mit einem korrekten Angebot',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Start für eine Firma mit einer Transportart, Business für mehr Leistungen und die Karriereseite, Premium für die englische und deutsche Version.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Transportunternehmer', accent: 'uns fragen.' },
      items: [
        {
          q: 'Meine Kunden kommen aus Frachtbörsen. Brauche ich trotzdem eine Website?',
          a: 'Die Börse bringt Ihnen Fahrten, die Website bringt Ihnen direkte Kunden, die wiederkommen. Und jeder neue Kunde aus der Börse sucht Ihren Namen bei Google, bevor er mit Ihnen arbeitet.',
        },
        {
          q: 'Kann ich über die Website Fahrer anwerben?',
          a: 'Ja. Eine gute Karriereseite plus eine Facebook-Kampagne, die darauf verweist, bringt Bewerber, die die Bedingungen schon kennen.',
        },
        {
          q: 'Kann man die Ware auf der Website verfolgen?',
          a: 'Wenn Ihr GPS- oder Verwaltungssystem eine Tracking-Seite hat, binden wir sie an die Website an. Eine eigene Tracking-Plattform wird separat angeboten.',
        },
        {
          q: 'Kann ich Routen und Flotte selbst ändern?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS mit Video-Einweisung.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr direkte Kunden,', accent: 'weniger Fahrten aus der Börse.' },
      services: ['web-design', 'meta-ads', 'google-ads'],
      niches: ['productie', 'multilingv', 'judetul-sibiu'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Produktions-Websites: was B2B-Kunden suchen',
          href: '/site-firma-productie-client-b2b/',
        },
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
