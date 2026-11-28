/** /de/facebook-instagram-werbung/: die deutsche Fassung von /facebook-ads-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { footnoteOf, linkIn, plansOf } from './shared';

const MESSAGE =
  'Hallo! Ich möchte wissen, ob Werbung auf Facebook und Instagram für mich Sinn ergibt.';

export const metaAdsDe: BlockPage = {
  meta: {
    title: 'Facebook- und Instagram-Werbung | Nova Visio Tech',
    description:
      'Facebook- und Instagram-Werbung aus Hermannstadt (Sibiu): Creatives, die auffallen, sauber eingerichtetes Pixel, Retargeting. Ab 250 €/Monat, Budget separat.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Facebook- und Instagram-Werbung', href: pageHref('meta-ads', 'de') },
  ],
  service: {
    name: 'Betreuung von Facebook- und Instagram-Kampagnen',
    type: 'Meta-Ads-Werbung',
  },
  hero: {
    eyebrow: 'Facebook- und Instagram-Werbung · Hermannstadt (Sibiu)',
    title: 'Auf Facebook sucht Sie niemand.',
    accent: 'Hier entsteht Nachfrage.',
    lead: 'Bei Google erreichen Sie Leute, die schon suchen. Auf Facebook und Instagram scrollen sie entspannt und suchen nichts. Sie haben eine Sekunde, um sie zu stoppen, und ein paar weitere, damit sie etwas wollen, von dem sie nicht wussten, dass es ihnen fehlt.',
    facts: [
      { value: '250 €', label: 'Monatshonorar, Budget separat' },
      { value: '3 Stufen', label: 'kalt, warm, Retargeting' },
      { value: '3 Monate', label: 'Lernen, Optimierung, Ergebnis' },
    ],
    visual: 'reels',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Der Funnel',
      title: { main: 'Wie Nachfrage entsteht,', accent: 'in drei Stufen.' },
      text: 'Niemand kauft bei der ersten Anzeige. Wer Ihnen etwas anderes verspricht, verbrennt Ihr Budget in einer einzigen schlecht aufgesetzten Kampagne.',
      items: [
        {
          tag: 'Stufe 1 · Kalt',
          title: 'Leute, die Sie noch nie gesehen haben',
          text: 'Hier verkaufen Sie nicht. Sie zeigen etwas, wofür sich das Anhalten lohnt: ein Ergebnis, ein Problem, das sie kennen, etwas, das sie nicht wussten. Ziel ist, im Kopf zu bleiben und in Ihre Zielgruppe zu kommen.',
        },
        {
          tag: 'Stufe 2 · Warm',
          title: 'Wer interagiert hat oder auf der Website war',
          text: 'Jetzt lohnt es sich, über Ihr Angebot zu sprechen. Wir zeigen den Beweis: Arbeiten, Bewertungen, wie es funktioniert. Die Kosten pro Ergebnis sinken, weil Sie nicht mehr mit Fremden sprechen.',
        },
        {
          tag: 'Stufe 3 · Retargeting',
          title: 'Wer kurz davor war und aufgehört hat',
          text: 'Seite besucht, in den Warenkorb gelegt, Formular geöffnet und nicht abgeschickt. Das ist der günstigste Verkauf im ganzen System, und bei den meisten kleinen Firmen bleibt er völlig ungenutzt.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Was zählt',
      title: { main: 'Was auf Meta', accent: 'wirklich zählt.' },
      items: [
        {
          title: 'Das Creative, nicht das Targeting',
          text: 'Der Algorithmus findet Leute bereits gut. Was er Ihnen nicht abnehmen kann, ist ein Bild und eine Botschaft, die den Daumen stoppen. Hier gewinnt oder verliert man.',
        },
        {
          title: 'Die ersten zwei Sekunden',
          text: 'Wenn in zwei Sekunden nicht klar ist, worum es geht, zählt der Rest der Anzeige nicht mehr.',
        },
        {
          title: 'Pixel und Events korrekt',
          text: 'Ohne sie optimiert Meta auf Klicks, nicht auf Kunden. Das ist der Unterschied zwischen Traffic und Umsatz.',
        },
        {
          title: 'Mehrere Varianten, getestet',
          text: 'Nicht eine „perfekte“. Drei, vier verschiedene Botschaften, und die Daten entscheiden. Meist gewinnt eine andere als die, die uns gefallen hat.',
        },
        {
          title: 'Die Seite, auf der sie landen',
          text: 'Dieselbe Regel wie bei Google: Schicken Sie sie auf die Startseite und sie müssen wieder suchen, haben Sie umsonst bezahlt.',
        },
        {
          title: 'Schnelle Antworten auf Nachrichten',
          text: 'Auf Meta schreiben die Leute, sie rufen nicht an. Antworten Sie zwei Tage später, haben Sie für die Frage bezahlt, und gekauft wurde woanders.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Google oder Meta?',
      title: { main: 'Google oder Meta?', accent: 'Kommt darauf an, was Sie verkaufen.' },
      paragraphs: [
        'Suchen Leute aktiv nach dem, was Sie verkaufen (Autowerkstatt, Installateur, ein bestimmtes Ersatzteil), fangen Sie mit Google an. Verkaufen Sie etwas, von dem die Leute nicht wissen, dass sie es brauchen, oder das spontan gekauft wird (Produkte, Kosmetik, Kurse, Gastronomie), schlägt Meta Google deutlich.',
        'Im 20-Minuten-Gespräch sagen wir Ihnen ehrlich, welcher Fall Sie sind. Sind Sie klar ein Google-Fall, verkaufen wir Ihnen Meta nicht nur, weil es im Angebot steht.',
      ],
      link: { label: 'Google Ads ansehen', href: pageHref('google-ads', 'de') },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Was die Betreuung', accent: 'kostet.' },
      text: 'Der Preis ist unser Honorar: Strategie, Creatives, Optimierung. Das Werbebudget zahlen Sie direkt an Meta, es gehört Ihnen. Mindestens 3 Monate.',
      plans: plansOf('reclame', ['Meta Ads', 'Google + Meta', 'Google Ads'], 'de'),
      footnote: footnoteOf('reclame', 'de'),
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'über Meta fragt.' },
      items: [
        {
          q: 'Ich habe auf „Beitrag bewerben“ geklickt und nichts ist passiert. Warum sollte es jetzt anders sein?',
          a: 'Dieser Button ist die teuerste Option bei Meta. Sie können kein Ziel wählen, es werden keine Zielgruppen aufgebaut und es gibt kein Retargeting. Sie bezahlen praktisch für Sichtbarkeit, nicht für Kunden.',
        },
        {
          q: 'Wer macht die Fotos und Videos?',
          a: 'Idee und Texte entwickeln wir. Der Dreh bei Ihnen vor Ort ist in den größeren Paketen enthalten. Haben Sie schon Material, nutzen wir Ihres: Es funktioniert oft besser als etwas perfekt Produziertes.',
        },
        {
          q: 'Wann sehe ich Ergebnisse?',
          a: 'Die ersten Daten kommen nach ein paar Tagen, echte Erkenntnisse nach 3–4 Wochen. Deshalb verlangen wir mindestens 3 Monate: Der erste Monat ist Lernen, der zweite Optimierung, der dritte zeigt die Wahrheit.',
        },
        {
          q: 'Bleibt das Werbekonto meins?',
          a: 'Ja. Es läuft auf Ihre Seite und Ihre Firma, wir haben Verwaltungszugriff. Hören wir auf, bleiben Konto, Zielgruppen und Pixel bei Ihnen.',
        },
        {
          q: 'Lohnt es sich, wenn ich wenige Follower habe?',
          a: 'Ja. Werbung hängt nicht von Ihrer Followerzahl ab: Sie erreicht, wen Sie bezahlen. Follower zählen für die Glaubwürdigkeit, wenn jemand Ihre Seite besucht, nicht für die Auslieferung.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Geschaffene Nachfrage', accent: 'braucht einen Ort zum Landen.' },
      services: ['google-ads', 'social-media', 'magazin'],
      niches: ['landing-page', 'fitness', 'imobiliare'],
      guidesTitle: 'Ratgeber zu Facebook-Werbung',
      guides: [
        { label: 'Facebook Ads oder Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
        {
          label: 'Facebook- und Instagram-Werbung für lokale Firmen',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        {
          label: 'Google-Bewertungen: wie Sie danach fragen',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: '20 Minuten, kostenlos',
    title: 'Ist Meta etwas für Sie?',
    text: 'Sie sagen uns, was Sie an wen verkaufen. Wir sagen Ihnen, ob es auf Facebook und Instagram Sinn ergibt, mit welcher Botschaft wir starten würden und was Sie in den ersten drei Monaten realistisch erwarten können. Ist die Antwort „lieber Google“, bekommen Sie sie trotzdem kostenlos.',
    label: 'Lassen Sie uns reden',
    message: MESSAGE,
    secondary: linkIn('prices', 'de'),
  },
};
