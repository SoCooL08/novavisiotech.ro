/** /de/website-hotel/: die deutsche Version von /creare-site-hotel/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe ein Hotel und hätte gern eine Website mit Direktbuchungen.';

export const hotelDe: BlockPage = {
  meta: {
    title: 'Hotel-Website mit Direktbuchungen | Nova Visio Tech',
    description:
      'Eine Hotel-Website: Zimmer und Preise, die Buchungsmaschine Ihres Channel-Managers, Englisch und Deutsch, Seiten für Veranstaltungen und Restaurant.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Hotels', href: pageHref('hotel', 'de') },
  ],
  service: { name: 'Website-Erstellung für Hotels', type: 'Webdesign für Tourismus' },
  hero: {
    eyebrow: 'Website für Hotels',
    title: 'Eine Hotel-Website,',
    accent: 'die Direktbuchungen bringt.',
    lead: 'Gäste finden Sie oft auf einer Buchungsplattform und suchen dann Ihren Namen bei Google, um sich das Hotel genauer anzusehen. Wenn Ihre Website langsam lädt, auf dem Handy schlecht aussieht oder keinen Buchungsbutton hat, gehen sie zurück zur Plattform, und Sie zahlen die Provision. Eine gute Website hält sie bei Ihnen.',
    facts: [
      { value: planByName('Premium', 'de').price, label: 'mehrsprachige Website, Paket Premium' },
      { value: '3 Sprachen', label: 'Rumänisch, Englisch, Deutsch im Premium' },
      { value: '1 Tipp', label: 'vom Zimmer zur Buchung' },
    ],
    visual: 'local',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: { main: 'Was Gäste suchen,', accent: 'bevor sie buchen.' },
      items: [
        {
          tag: 'Zimmer',
          title: 'Jede Zimmerkategorie mit eigener Seite',
          text: 'Größe, Betten, Aussicht, Ausstattung, große Fotos und der Preis, ab dem es losgeht. Der Buchungsbutton öffnet genau dieses Zimmer.',
        },
        {
          tag: 'Buchungen',
          title: 'Die Buchungsmaschine, die Sie schon haben',
          text: 'Wir verbinden die Website mit der Buchungsmaschine Ihres Channel-Managers, damit die Verfügbarkeit überall gleich ist.',
        },
        {
          tag: 'Sprachen',
          title: 'Englisch und Deutsch',
          text: 'Mit einer Adresse pro Sprache und hreflang, damit ein Tourist aus Deutschland Sie auf Deutsch findet.',
        },
        {
          title: 'Veranstaltungen und Konferenzen',
          text: 'Säle, Kapazitäten, Menüs, ein Anfrageformular für Hochzeiten, Taufen oder Firmenevents.',
        },
        {
          title: 'Restaurant, Spa, Extras',
          text: 'Alles, was ein Gast zusätzlich buchen kann, mit Öffnungszeiten und Preisen.',
        },
        {
          title: 'Was es in der Nähe gibt',
          text: 'Die Sehenswürdigkeiten der Umgebung, mit Fahrzeit. Das beantwortet Suchen und hält Gäste auf der Website.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Direktbuchungen',
      title: { main: 'Was Gäste zurück', accent: 'auf die Plattform schickt.' },
      bad: {
        title: 'Eine Website, die Buchungen verliert',
        items: [
          'Ein „Buchen“-Button, der eine E-Mail öffnet',
          'Höhere Preise als auf der Plattform',
          'Fotos von vor 10 Jahren',
          'Nur auf Rumänisch, für ausländische Touristen',
          'Lädt 8 Sekunden auf dem Handy',
        ],
      },
      good: {
        title: 'Eine Website, die sie bei Ihnen hält',
        items: [
          'Verfügbarkeit und Preis sofort, aus dem Channel-Manager',
          'Ein Grund, direkt zu buchen: Frühstück, Parkplatz, späterer Check-out',
          'Aktuelle, große Fotos für jedes Zimmer',
          'Englisch und Deutsch, für die Leser dort geschrieben',
          'Von Grund auf programmiert, schnell über 4G',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Business für ein kleines Hotel nur auf Rumänisch, Premium für mehrere Sprachen, Veranstaltungen und die Anbindung der Buchungsmaschine.',
      plans: plansOf('site-uri', ['Business', 'Premium'], 'de'),
      split: true,
      footnote:
        'Die Anbindung der Buchungsmaschine hängt vom genutzten Channel-Manager ab; wir bestätigen sie im Angebot, nachdem wir gesehen haben, was Sie haben.',
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Hoteliers', accent: 'uns fragen.' },
      items: [
        {
          q: 'Ich habe keinen Channel-Manager. Was tun?',
          a: 'Für ein kleines Hotel kann am Anfang eine Buchungsanfrage per WhatsApp oder Formular reichen, die die Rezeption bestätigt. Wenn die Zimmerzahl wächst, verhindert ein Channel-Manager Überbuchungen.',
        },
        {
          q: 'Darf ich auf der Website niedrigere Preise haben als auf den Plattformen?',
          a: 'Das hängt vom Vertrag mit jeder Plattform ab. Was Sie fast immer anbieten können, ist ein Vorteil bei Direktbuchung: Frühstück, Parkplatz, Check-out-Zeit.',
        },
        {
          q: 'Wer übersetzt die Texte?',
          a: 'Das legen wir im Angebot fest: Sie können sie von einem Übersetzer mitbringen, oder wir kümmern uns darum. Für Deutsch empfehlen wir eine letzte Durchsicht durch einen Muttersprachler.',
        },
        {
          q: 'Machen Sie auch die Fotos?',
          a: 'Zimmerfotos macht am besten ein Interieur-Fotograf. Wir optimieren sie, damit sie scharf sind und schnell laden.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Buchungen,', accent: 'weniger Provision.' },
      services: ['web-design', 'google-ads', 'social-media'],
      niches: ['pensiune', 'restaurant', 'multilingv'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        { label: 'Warum Ihre Website langsam ist', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Google-Unternehmensprofil: 3 Einstellungen',
          href: '/google-business-profile-sibiu-3-setari/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
