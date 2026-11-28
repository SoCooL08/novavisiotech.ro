/** /de/webdesign-kronstadt-brasov/: die deutsche Fassung von /creare-site-brasov/. */
import { pageHref } from '../config';
import { linkIn } from '../servicii/shared';
import type { BlockPage } from '../types';
import { projectPlans, quoteCta } from './shared';

const MESSAGE =
  'Hallo! Ich habe eine Firma in Kronstadt (Brașov) und hätte gern eine Website. Können wir sprechen?';

export const brasovDe: BlockPage = {
  meta: {
    title: 'Webdesign in Kronstadt (Brașov): Websites und Shops | Nova Visio Tech',
    description:
      'Website-Erstellung in Kronstadt (Brașov): Landingpage ab 260 €, Unternehmenswebsite ab 550 €, Onlineshop ab 790 €, 3 Raten ohne Zinsen. Wir sprechen per WhatsApp.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website in Kronstadt (Brașov)', href: pageHref('brasov', 'de') },
  ],
  service: { name: 'Website-Erstellung für Firmen in Kronstadt (Brașov)', type: 'Webdesign' },
  hero: {
    eyebrow: 'Webdesign · Kronstadt (Brașov)',
    title: 'Webdesign in Kronstadt (Brașov),',
    accent: 'mit öffentlichem Preis und festem Termin.',
    lead: 'Wir sind eine Webdesign-Agentur aus Hermannstadt (Sibiu), zwei Stunden von Kronstadt (Brașov) entfernt. Wir bauen Unternehmenswebsites und Onlineshops für Firmen in Kronstadt, aus der Ferne: Wir sprechen per WhatsApp oder Telefon, und Preis und Zahlungsraten stehen im Vertrag.',
    facts: [
      { value: '260 €', label: 'günstigster Preis: eine Landingpage' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
      { value: '≤ 2 Std.', label: 'bis Sie das Richtangebot haben' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was in Kronstadt zählt',
      title: { main: 'Was bei einer Website', accent: 'für eine Firma in Kronstadt zählt.' },
      items: [
        {
          tag: 'Google',
          title: 'Suchen mit „Brașov“ darin',
          text: 'Kunden tippen „Autowerkstatt Brașov“ oder „Zahnarztpraxis Brașov“. Damit Sie erscheinen, braucht die Website eine klare Seite pro Leistung, mit der Stadt im Titel und im Text, und ein Google-Profil für die Region Kronstadt.',
        },
        {
          tag: 'Touristen',
          title: 'Altstadt und Poiana Brașov',
          text: 'Sie bringen das ganze Jahr Touristen. Wenn Sie eine Pension, ein Restaurant oder Leistungen für Touristen anbieten, zählen eine englische Version und ein Buchungs- oder WhatsApp-Button, der auf dem Handy sichtbar ist. Die mehrsprachige Version ist im Paket Premium enthalten.',
        },
        {
          tag: 'Handy',
          title: 'Die meisten kommen mobil',
          text: 'Die Website muss schnell laden und Telefon und WhatsApp mit einem Klick bieten. Die mobile Version und die Geschwindigkeitsoptimierung sind enthalten und werden nicht extra berechnet.',
        },
        {
          tag: 'B2B',
          title: 'Produktionsbetriebe',
          text: 'Kronstadt hat viele Produktionsbetriebe und Industrielieferanten. Für sie ist die Website die Prüfung, die der Einkäufer macht, bevor er ein Angebot anfragt.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'So arbeiten wir',
      title: { main: 'Ohne Fahrten,', accent: 'ohne lange Meetings.' },
      text: 'Das ganze Projekt läuft über WhatsApp, Telefon und E-Mail.',
      steps: [
        {
          title: 'Das erste Gespräch',
          text: 'Sie sagen uns, was Sie verkaufen, an wen und welche Website Sie jetzt haben. Sie bekommen eine Empfehlung und ein Richtangebot, meist innerhalb von 2 Stunden.',
        },
        {
          title: 'Vertrag und Anzahlung',
          text: 'Preis und Raten stehen im Vertrag. Direkt nach der Anzahlung legen wir los.',
        },
        {
          title: 'Aufbau der Website',
          text: 'Sie schicken uns Texte und Fotos, wir setzen sie ins Design. Die Details klären wir per WhatsApp, ohne dass Sie nach Hermannstadt kommen müssen.',
        },
        {
          title: 'Der Launch',
          text: 'Die Website geht online und Sie zahlen die zweite Rate; die dritte kommt nach 30 Tagen. Die ersten Monate Wartung sind inklusive.',
        },
      ],
    },
    projectPlans(
      'Dieselben Preise wie für Firmen in Hermannstadt, öffentlich. Sie können auf einmal oder in 3 Raten zahlen, ohne Zinsen.',
      'de',
    ),
    {
      type: 'proof',
      eyebrow: 'Aus der Ferne umgesetzte Projekte',
      title: { main: 'Ein Projekt aus Kronstadt', accent: 'läuft genau gleich ab.' },
      text: 'Wir arbeiten aus der Ferne mit Firmen aus dem ganzen Land und dem Ausland. Jedes Projekt lief über WhatsApp und Telefon.',
      clients: ['savoarea', 'arulash', 'maisonducil'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Zu einer Website', accent: 'in Kronstadt (Brașov).' },
      items: [
        {
          q: 'Müssen wir uns treffen, um das Projekt zu starten?',
          a: 'Nein. Das ganze Projekt läuft über WhatsApp, Telefon und E-Mail, und am anderen Ende ist ein Mensch, der Ihnen antwortet, kein Formular.',
        },
        {
          q: 'Wie lange dauert eine Website?',
          a: 'Eine Landingpage ist in 5 Arbeitstagen fertig, wenn Sie Texte und Fotos bereit haben. Eine Unternehmenswebsite dauert meist 1–2 Wochen, ein Onlineshop 3–5 Wochen.',
        },
        {
          q: 'Kann ich in Raten zahlen?',
          a: 'Ja, in 3 Raten, ohne Zinsen: Anzahlung bei Vertragsabschluss, die zweite zum Launch und die letzte nach 30 Tagen. Beim Paket Start (550 €) sind das zum Beispiel 250 € Anzahlung + 2 × 150 €. Nach der letzten Rate gehört die Website vollständig Ihnen.',
        },
        {
          q: 'Helfen Sie mir, bei Google in Kronstadt zu erscheinen?',
          a: 'Jede Website startet mit Basis-SEO: Titel, Beschreibungen, Geschwindigkeit, Seiten pro Leistung. Für Suchen wie „… Brașov“ zählt das Google-Profil genauso viel, das wir mit Lokaler Sichtbarkeit einrichten können. Möchten Sie schneller Ergebnisse, machen wir auch Google-Ads-Kampagnen.',
        },
        {
          q: 'Ich habe schon eine Website, die jemand anderes gebaut hat.',
          a: 'Wir können sie nach einer Prüfung in die Wartung nehmen, ab 49 €/Monat. Ist sie auf etwas gebaut, das sich nicht vernünftig pflegen lässt, sagen wir es Ihnen ehrlich vorher, nicht hinterher.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Was wir sonst noch', accent: 'für Sie tun können.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: ['judetul-sibiu', 'hotel', 'romania', 'productie', 'pensiune', 'restaurant'],
      guidesTitle: 'Ratgeber vor einer neuen Website',
      guides: [
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
        {
          label: 'Unternehmenswebsite oder Onlineshop?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'Warum Sie nicht auf der ersten Google-Seite erscheinen',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
