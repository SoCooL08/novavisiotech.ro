/** /de/website-fotograf/: die deutsche Version von /creare-site-fotograf/. */
import { articlePaths, pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich bin Fotograf und hätte gern eine Portfolio-Website.';
const GDPR = articlePaths('gdpr-site-mic-ce-esti-obligat-sa-ai').de;

export const fotografDe: BlockPage = {
  meta: {
    title: 'Website für Fotografen | Nova Visio Tech',
    description:
      'Eine Website für Hochzeits-, Event- oder Produktfotografen: große Galerien, die auf dem Handy schnell öffnen, Pakete mit Preisen und Anfrage mit Eventdatum.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Fotografen', href: pageHref('fotograf', 'de') },
  ],
  service: { name: 'Website-Erstellung für Fotografen', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Fotografen und Videografen',
    title: 'Eine Website für Fotografen,',
    accent: 'mit Ihren Fotos in der Qualität, die sie verdienen.',
    lead: 'Auf Instagram sind Ihre Fotos klein, beschnitten und zwischen Werbung gemischt. Auf Ihrer Website erscheint eine ganze Hochzeit auf großem Bildschirm, öffnet schnell auf dem Handy und endet mit einem Button: „Datum prüfen“. Wer dort ankommt, hat Ihren Stil schon gewählt.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Portfolio-Website, Paket Start' },
      { value: 'AVIF', label: 'Bilder automatisch komprimiert, ohne sichtbaren Verlust' },
      { value: '1 Tipp', label: 'von der Galerie zur Datumsabfrage' },
    ],
    visual: 'reels',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: { main: 'Was ein Kunde sucht,', accent: 'der seinen Fotografen wählt.' },
      items: [
        {
          tag: 'Galerien',
          title: 'Eine Geschichte pro Event',
          text: 'Die Hochzeit von Ioana und Andrei, nicht „Galerie 7“. 30–40 ausgewählte Bilder, in der Reihenfolge des Tages, mit Vollbildern.',
        },
        {
          tag: 'Tempo',
          title: 'Groß, aber schnell',
          text: 'Jedes Foto wird automatisch in AVIF und WebP komprimiert, in der Größe des Bildschirms. Über 4G öffnet die Galerie in wenigen Sekunden, nicht in einer halben Minute.',
        },
        {
          title: 'Die Pakete, mit Preisen',
          text: 'Stunden Begleitung, Anzahl der Fotos, Album, zweiter Fotograf. Ein „ab“-Preis bei jedem Paket filtert die Anfragen.',
        },
        {
          title: 'Datum prüfen',
          text: 'Das Formular beginnt mit Datum und Ort des Events. Sie können sofort antworten, ob Sie frei sind.',
        },
        {
          title: 'Galerien für Kunden',
          text: 'Wenn Sie schon einen Dienst für private Galerien zur Auslieferung nutzen, binden wir ihn an die Website an; wir erfinden nicht neu, was funktioniert.',
        },
        {
          title: 'Über Sie',
          text: 'Wie Sie am Tag des Events arbeiten, welche Ausrüstung Sie haben, wie die Auslieferung aussieht. Man wählt auch den Menschen, nicht nur die Fotos.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Rechte an den Fotos',
      title: { main: 'Fotos von Menschen,', accent: 'mit ihrer Zustimmung.' },
      paragraphs: [
        'Ein Foto, auf dem eine Person erkennbar ist, ist ein personenbezogenes Datum. Für Ihr Portfolio holen Sie sich im Vertrag die schriftliche Zustimmung Ihrer Kunden und bewahren sie auf; bei Kindern die Zustimmung der Eltern.',
        'Auf der Website gibt es eine Datenschutzseite, die beschreibt, was das Formular erhebt und wie Sie die Fotos verwenden, keinen kopierten Text.',
      ],
      link: GDPR
        ? { label: 'DSGVO für eine kleine Website: was Pflicht ist', href: GDPR }
        : undefined,
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Start für ein Portfolio mit einigen Galerien, Business für Galerien, die Sie selbst hinzufügen, einen Event-Blog und Analytics.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Fotografen', accent: 'uns fragen.' },
      items: [
        {
          q: 'Verlieren die Fotos beim Komprimieren an Qualität?',
          a: 'Nicht sichtbar. Sie laden die Datei in Ihrer Auflösung hoch, und der Build erzeugt Varianten für jeden Bildschirm; das Original bleibt unberührt.',
        },
        {
          q: 'Kann ich neue Galerien selbst hinzufügen?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS: Sie laden die Fotos hoch, schreiben den Titel, und die Galerie erscheint auf der Website.',
        },
        {
          q: 'Kann ich das Herunterladen der Fotos sperren?',
          a: 'Man kann es erschweren, aber nicht verhindern: Jedes angezeigte Bild lässt sich speichern. Wirksamer ist ein dezentes Wasserzeichen auf den wichtigsten Bildern.',
        },
        {
          q: 'Lohnt sich ein Blog?',
          a: 'Ja, für Suchen wie „Hochzeitsfotograf + Location“: ein Artikel pro Event, mit dem Namen des Ortes, bringt Suchanfragen von Paaren, die dort heiraten.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr gebuchte', accent: 'Termine.' },
      services: ['web-design', 'social-media', 'meta-ads'],
      niches: ['arhitect', 'beauty', 'landing-page'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        { label: 'Warum Ihre Website langsam ist', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Facebook- und Instagram-Werbung für lokale Unternehmen',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
