/** /de/website-pension/: die deutsche Fassung von /creare-site-pensiune/. */
import { pageHref } from '../config';
import { linkIn, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { caseHref, pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe eine Pension und hätte gern eine Website mit Direktbuchungen.';

export const pensiuneDe: BlockPage = {
  meta: {
    title: 'Website für Pensionen, mit Buchungen | Nova Visio Tech',
    description:
      'Website für Pension oder Ferienhaus: Zimmer und Preise, Galerie, Karte, Bewertungen und Direktbuchung per WhatsApp. Echtes Beispiel: Sonnenhaus bei Hermannstadt (Sibiu).',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Pensionen', href: pageHref('pensiune', 'de') },
  ],
  service: { name: 'Website-Erstellung für Pensionen', type: 'Webdesign für Tourismus' },
  hero: {
    eyebrow: 'Website für Pensionen und Ferienhäuser',
    title: 'Website für Pensionen,',
    accent: 'mit Direktbuchungen.',
    lead: 'Buchungsplattformen bringen Gäste, nehmen aber bei jeder Buchung eine Provision. Eine eigene Website mit Ihren Zimmern, Preisen und einem WhatsApp-Button lässt die Gäste, die Sie schon gefunden haben, direkt bei Ihnen buchen.',
    facts: [
      { value: 'WhatsApp', label: 'Buchungen direkt per WhatsApp bei Sonnenhaus' },
      { value: 'RO · EN · DE', label: 'mehrsprachige Website, bei Premium' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Echtes Beispiel ansehen', href: caseHref('sonnenhaus', 'de') },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was ein Gast sucht',
      title: { main: 'Was ein Gast sucht,', accent: 'bevor er bucht.' },
      text: 'Findet er die Antworten nicht schnell, geht er zurück auf die Plattform und bucht dort, mit Provision.',
      items: [
        {
          title: 'Die Zimmer, mit echten Fotos',
          text: 'Jedes Zimmer mit eigenen Fotos, Kapazität und dem, was dabei ist. Keine Katalogfotos.',
        },
        {
          title: 'Der Preis, ohne nachzufragen',
          text: 'Preise nach Saison, Frühstück, Kinder, Miete des ganzen Hauses. Wer den Preis sieht, bucht leichter.',
        },
        {
          title: 'Wo Sie sind und was in der Nähe ist',
          text: 'Karte, Anfahrt und Sehenswürdigkeiten der Umgebung, nach Fahrzeit mit dem Auto.',
        },
        {
          title: 'Die Bewertungen',
          text: 'Bewertungen von Google, Booking oder TripAdvisor, auf die Website geholt, damit der Gast sie nicht woanders suchen muss.',
        },
        {
          title: 'Die Hausregeln',
          text: 'Check-in, Stornierung, Haustiere, Anzahlung. Die häufigen Fragen einmal beantwortet, nicht bei jedem Anruf.',
        },
        {
          tag: 'Wesentlich',
          title: 'Buchen mit einem Klick',
          text: 'Ein WhatsApp- oder Telefon-Button, auf dem Handy sichtbar, auf jeder Seite.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Echtes Beispiel',
      title: { main: 'Sonnenhaus:', accent: 'Buchungen direkt per WhatsApp.' },
      text: 'Die Pension Sonnenhaus in Marpod zeigt auf ihrer Website Zimmer, Preise, Galerie, die Karte der Umgebung und die Buchung per WhatsApp, bestätigt mit 50 % Anzahlung.',
      clients: ['sonnenhaus'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Für eine Pension reicht meist Business. Premium bringt die Website in mehreren Sprachen (Rumänisch, Englisch, Deutsch) dazu, für ausländische Touristen.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Pensionsbetreiber', accent: 'uns fragen.' },
      items: [
        {
          q: 'Ich bin schon auf Booking. Brauche ich trotzdem eine Website?',
          a: 'Ja, wenn Sie Direktbuchungen wollen. Gäste, die Sie bei Google finden oder schon bei Ihnen waren, können direkt buchen, ohne Plattformprovision, und auf der Website stellen Sie die Pension so dar, wie Sie wollen.',
        },
        {
          q: 'Kann ich die Website auch auf Englisch oder Deutsch haben?',
          a: 'Ja. Das Paket Premium enthält die Website in mehreren Sprachen (Rumänisch, Englisch, Deutsch).',
        },
        {
          q: 'Kann ich Preise und Fotos selbst ändern?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS, in dem Sie Texte, Preise und Fotos ändern, dazu eine Video-Einweisung.',
        },
        {
          q: 'Wer macht die Fotos?',
          a: 'Wir verwenden Ihre Fotos. Haben Sie keine guten, sagen wir Ihnen, was und wie Sie fotografieren sollten, damit die Zimmer bestmöglich aussehen.',
        },
        {
          q: 'Wie lange dauert es?',
          a: 'Den Termin legen wir im Angebot fest, je nach Anzahl der Seiten und Sprachen, und schreiben ihn in den Vertrag. Ideal ist, dass sie vor der Saison fertig ist.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Buchungen,', accent: 'von mehr Orten.' },
      services: ['vizibil-local', 'meta-ads', 'mentenanta'],
      niches: ['hotel', 'judetul-sibiu', 'restaurant', 'brasov', 'romania'],
      guidesTitle: 'Nützliche Ratgeber',
      guides: [
        {
          label: 'Google-Bewertungen: wie Sie sie erbitten',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        {
          label: 'Google Business Profile: 3 Einstellungen, die zählen',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
