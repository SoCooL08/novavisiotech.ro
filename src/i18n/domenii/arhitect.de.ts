/** /de/website-architekt-innenarchitektur/: die deutsche Version von /creare-site-arhitect-design-interior/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich bin Architekt / Innenarchitekt und hätte gern eine Portfolio-Website.';

export const arhitectDe: BlockPage = {
  meta: {
    title: 'Website für Architekten & Innenarchitekten | Nova Visio Tech',
    description:
      'Portfolio-Website für Architekten oder Innenarchitekten: Projekte mit großen Bildern, die schnell laden, der Ablauf in Phasen und eine Anfrage mit Briefing.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Architekten', href: pageHref('arhitect', 'de') },
  ],
  service: {
    name: 'Website-Erstellung für Architekten und Innenarchitekten',
    type: 'Webdesign',
  },
  hero: {
    eyebrow: 'Website für Architekten und Innenarchitekten',
    title: 'Eine Website für Architekten,',
    accent: 'in der die Projekte zuerst sprechen.',
    lead: 'Für Architekten und Innenarchitekten ist die Website das Portfolio. Die Bilder müssen groß und scharf sein, aber auch auf dem Handy schnell öffnen; die Projekte müssen eine Geschichte erzählen, nicht nur schön aussehen; und der Kunde muss verstehen, wie Sie arbeiten, bevor er anruft.',
    facts: [
      {
        value: planByName('Business', 'de').price,
        label: 'Portfolio-Website mit CMS, Paket Business',
      },
      { value: 'AVIF', label: 'Bilder automatisch komprimiert, beim Build' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Die Projekte',
      title: { main: 'Ein Projekt,', accent: 'als Geschichte erzählt.' },
      text: 'So ist die Seite jedes Projekts aufgebaut.',
      items: [
        {
          tag: 'Briefing',
          title: 'Was der Kunde wollte',
          text: 'Ein Haus für eine Familie mit drei Kindern auf einem Hanggrundstück; eine 52-m²-Wohnung für jemanden, der von zu Hause arbeitet.',
        },
        {
          tag: 'Rahmen',
          title: 'Was schwierig war',
          text: 'Das Budget, die Ausrichtung, der Bebauungsplan, die bestehende Struktur. Hier sieht man, wie Sie denken.',
        },
        {
          tag: 'Die Lösung',
          title: 'Was Sie vorgeschlagen haben',
          text: 'Pläne, Renderings, Materialien. Mit großen Bildern, die sich auf Vollbild vergrößern.',
        },
        {
          tag: 'Das Ergebnis',
          title: 'Wie es jetzt aussieht',
          text: 'Die Fotos vom Ergebnis und, wenn Sie wollen, die Worte des Kunden.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Was sie noch enthält',
      title: { main: 'Was ein neuer Kunde', accent: 'wissen will.' },
      items: [
        {
          tag: 'Ablauf',
          title: 'Wie Sie arbeiten, in Phasen',
          text: 'Für Architekten: Aufgabenstellung, Machbarkeitsstudie, DTAC-Unterlagen für die Baugenehmigung, Ausführungsplanung, Bauüberwachung. Für Innenarchitekten: Beratung, 3D-Entwurf, Einkaufsliste, Umsetzung.',
        },
        {
          tag: 'Bilder',
          title: 'Schnell auf dem Handy',
          text: 'Jedes Bild wird automatisch in AVIF und WebP komprimiert, in der Größe des Bildschirms. Das Portfolio braucht nicht mehr 10 Sekunden über 4G.',
        },
        {
          title: 'Anfrage mit Briefing',
          text: 'Ein kurzes Formular: Projektart, Fläche, Ort, ungefähres Budget und Zeitrahmen. Das erste Telefonat beginnt mit etwas Konkretem.',
        },
        {
          title: 'Büro und Team',
          text: 'Wer die Projekte unterschreibt, welche Ausbildung er hat, wo das Büro ist.',
        },
        {
          title: 'Filter nach Projektart',
          text: 'Häuser, Wohnungen, Ladenflächen, Büros. Der Kunde sieht direkt Projekte wie seins.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Business für ein Büro, das neue Projekte selbst hinzufügt, Premium für Animationen, erweiterte Filter oder eine englische Version.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Architekten und Designer', accent: 'uns fragen.' },
      items: [
        {
          q: 'Mein Portfolio ist schon auf Instagram oder Behance. Wozu eine Website?',
          a: 'Dort sind Sie ein Profil unter Tausenden, und die Fotos sind klein und beschnitten. Auf der Website hat jedes Projekt seine eigene Seite, erscheint bei Google für „Architekt + Stadt“ und endet mit einem Kontaktformular.',
        },
        {
          q: 'Kann ich Renderings zeigen, nicht nur Fotos?',
          a: 'Ja, als Renderings gekennzeichnet. Der Kunde muss wissen, was gebaut ist und was ein Entwurf.',
        },
        {
          q: 'Wie groß dürfen die Bilder sein?',
          a: 'Sie laden die Datei in Ihrer Auflösung hoch. Der Build erzeugt selbst die kleinen Varianten fürs Handy und die großen für breite Bildschirme.',
        },
        {
          q: 'Kann ich selbst Projekte hinzufügen?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS mit Video-Einweisung: Sie fügen Text, Bilder und Filter des Projekts hinzu.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Ihr Portfolio,', accent: 'von den Richtigen gesehen.' },
      services: ['web-design', 'social-media', 'meta-ads'],
      niches: ['constructii', 'imobiliare', 'multilingv'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        { label: 'Warum Ihre Website langsam ist', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Landingpage oder Unternehmenswebsite?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
