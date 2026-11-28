/** /de/webdesign-rumaenien/: die deutsche Fassung von /creare-site-romania/. */
import { pageHref } from '../config';
import { linkIn } from '../servicii/shared';
import type { BlockPage } from '../types';
import { projectPlans, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich hätte gern eine Website für meine Firma. Ich komme aus';

export const romaniaDe: BlockPage = {
  meta: {
    title: 'Webdesign für Firmen in ganz Rumänien | Nova Visio Tech',
    description:
      'Website-Erstellung für Firmen in ganz Rumänien: Landingpage ab 260 €, Unternehmenswebsite ab 550 €, Shop ab 790 €, in 3 Raten. Wir arbeiten aus der Ferne, per WhatsApp.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website überall in Rumänien', href: pageHref('romania', 'de') },
  ],
  service: { name: 'Website-Erstellung für Firmen in Rumänien', type: 'Webdesign' },
  hero: {
    eyebrow: 'Webdesign · ganz Rumänien',
    title: 'Website-Erstellung',
    accent: 'für Firmen im ganzen Land.',
    lead: 'Wir sind eine Webdesign-Agentur aus Hermannstadt (Sibiu) und arbeiten aus der Ferne mit Firmen aus jeder Stadt. Wir sprechen per WhatsApp oder Telefon, der Preis ist öffentlich, und die Zahlungsraten stehen im Vertrag. Ob Sie in Bukarest, Klausenburg oder Konstanza sind, der Ablauf ist derselbe.',
    facts: [
      { value: '260 €', label: 'günstigster Preis: eine Landingpage' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
      { value: '≤ 2 Std.', label: 'bis Sie das Richtangebot haben' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: `${MESSAGE} …` },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Warum es funktioniert',
      title: { main: 'Warum eine Website', accent: 'aus der Ferne funktioniert.' },
      items: [
        {
          title: 'Sie verlieren keine Zeit mit Fahrten und Meetings',
          text: 'Das erste Gespräch dauert so lang wie ein Kaffee. Danach laufen Fragen und Änderungen über WhatsApp, und alles, was wir vereinbart haben, bleibt im Chat schriftlich.',
        },
        {
          title: 'Der Preis hängt nicht von der Stadt ab',
          text: 'Die Preise sind öffentlich und für eine Firma in Bukarest dieselben wie für eine in Hermannstadt. Sie sehen sie, bevor Sie uns schreiben.',
        },
        {
          title: 'Die Website ist für Ihre Stadt geschrieben',
          text: 'Kunden suchen mit der Stadt voran: „Zahnarzt Klausenburg“, „Autowerkstatt Jassy“. Die Leistungsseiten schreiben wir mit der Stadt und der Region, in der Sie arbeiten.',
        },
        {
          title: 'Entfernung spielt wirklich keine Rolle',
          text: 'Wir haben Kunden in Hermannstadt, in Mangalia und in Thailand. Für jeden war der Ablauf derselbe, vom ersten Gespräch bis zum Launch.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'So läuft es ab',
      title: { main: 'Vier Schritte,', accent: 'alle aus der Ferne.' },
      text: 'Sie kümmern sich um die Firma, wir um die Website.',
      steps: [
        {
          title: 'Sie sagen uns, was Sie brauchen',
          text: 'Was Sie verkaufen, an wen und welche Website Sie jetzt haben. Sie bekommen eine Empfehlung und ein Richtangebot, meist innerhalb von 2 Stunden.',
        },
        {
          title: 'Wir unterschreiben und Sie zahlen die Anzahlung',
          text: 'Preis und Raten stehen im Vertrag, und die Arbeit beginnt direkt nach der Anzahlung.',
        },
        {
          title: 'Wir bauen die Website',
          text: 'Sie schicken uns Texte und Fotos, wir setzen sie ins Design. Fragen klären wir per WhatsApp, sobald sie auftauchen.',
        },
        {
          title: 'Wir starten sie',
          text: 'Die Website geht online und Sie zahlen die zweite Rate; die dritte kommt nach 30 Tagen. Die ersten Monate Wartung sind inklusive.',
        },
      ],
    },
    projectPlans(
      'Öffentliche Preise, im ganzen Land dieselben. Auf einmal oder in 3 Raten, ohne Zinsen.',
      'de',
    ),
    {
      type: 'proof',
      eyebrow: 'Aus der Ferne umgesetzte Projekte',
      title: { main: 'Von Hermannstadt', accent: 'bis Thailand.' },
      text: 'Jedes Projekt von Grund auf gebaut, mit den Gesprächen per WhatsApp und Telefon.',
      clients: ['savoarea', 'arulash', 'maisonducil'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Zu einer Website', accent: 'aus der Ferne.' },
      items: [
        {
          q: 'Arbeiten Sie auch mit Firmen in Bukarest, Klausenburg oder Jassy?',
          a: 'Ja. Wir arbeiten aus der Ferne mit Firmen aus jeder Stadt in Rumänien, und die Preise sind dieselben wie für unsere Kunden in Hermannstadt.',
        },
        {
          q: 'Müssen wir uns sehen, um zu starten?',
          a: 'Nein. Alles läuft über WhatsApp, Telefon und E-Mail. Sie haben jemanden, der Ihnen direkt antwortet, kein Formular, das wartet.',
        },
        {
          q: 'Wie lange dauert eine Website?',
          a: 'Eine Landingpage ist in 5 Arbeitstagen fertig, wenn Sie Texte und Fotos bereit haben. Eine Unternehmenswebsite dauert meist 1–2 Wochen, ein Onlineshop 3–5 Wochen.',
        },
        {
          q: 'Wie wird bezahlt?',
          a: 'Auf einmal oder in 3 Raten, ohne Zinsen: Anzahlung bei Vertragsabschluss, die zweite zum Launch und die letzte nach 30 Tagen. Beim Paket Start (550 €) sind das zum Beispiel 250 € Anzahlung + 2 × 150 €.',
        },
        {
          q: 'Helfen Sie mir, bei Google in meiner Stadt zu erscheinen?',
          a: 'Jede Website startet mit Basis-SEO: Titel, Beschreibungen, Geschwindigkeit, Seiten pro Leistung. Für lokale Suchen zählt auch das Google-Profil stark, das wir mit Lokaler Sichtbarkeit einrichten können. Möchten Sie schneller Ergebnisse, machen wir auch Google-Ads-Kampagnen.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Was wir sonst noch', accent: 'für Sie tun können.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: [
        'judetul-sibiu',
        'avocati',
        'clinica',
        'imobiliare',
        'constructii',
        'brasov',
        'service-auto',
        'productie',
        'pensiune',
        'restaurant',
        'stomatologic',
        'beauty',
      ],
      guidesTitle: 'Bevor Sie eine Website bestellen',
      guides: [
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
        {
          label: 'Unternehmenswebsite oder Onlineshop?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'Die ersten 30 Tage nach dem Launch Ihrer Website',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
      ],
    },
  ],
  cta: quoteCta(`${MESSAGE} …`, 'Sagen Sie uns, woher Sie kommen.', 'de'),
};
