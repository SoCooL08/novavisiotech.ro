/** /de/landingpage-erstellen/: die deutsche Version von /creare-landing-page/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { linkIn, planByName, plansOf } from './shared';

const MESSAGE = 'Hallo! Ich brauche eine Landingpage für ';
const landing = planByName('Landing', 'de');

export const landingPageDe: BlockPage = {
  meta: {
    title: `Landingpage erstellen, ${landing.price} | Nova Visio Tech`,
    description: `Eine Landingpage für eine Werbekampagne, ein neues Produkt oder ein Event: eine Seite, ein Ziel, Formular und WhatsApp. ${landing.price}, fertig in 5 Tagen.`,
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Landingpage', href: pageHref('landing-page', 'de') },
  ],
  service: { name: 'Landingpage erstellen', type: 'Webdesign' },
  hero: {
    eyebrow: 'Landingpage · Hermannstadt',
    title: 'Eine Landingpage,',
    accent: 'die zu einem einzigen Schritt führt.',
    lead: 'Eine Landingpage ist eine einzige Seite mit einem einzigen Ziel: eine Angebotsanfrage, eine Terminbuchung oder eine Anmeldung. Sie nutzen sie für eine Werbekampagne, ein neues Produkt oder ein Event. Sie wird von Grund auf programmiert, wie alle unsere Websites, und ist 5 Werktage nach Erhalt von Texten und Fotos fertig.',
    facts: [
      {
        value: landing.price.replace(/^ab\s+/, ''),
        label: 'Paket Landing, Einstiegspreis',
      },
      { value: '5 Tage', label: 'Werktage, nachdem wir die Texte haben' },
      { value: '1 Ziel', label: 'ein einziger Button, auf der ganzen Seite wiederholt' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preis ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Wann Sie sie brauchen',
      title: { main: 'Wann Sie', accent: 'eine Landingpage brauchen.' },
      items: [
        {
          tag: 'Werbung',
          title: 'Eine Google-Ads- oder Meta-Kampagne',
          text: 'Die Anzeige verspricht etwas Bestimmtes, und die Seite macht genau dort weiter. Sie schicken die Leute nicht auf die Startseite, wo sie das Angebot selbst suchen müssen.',
        },
        {
          title: 'Ein neues Produkt oder eine neue Leistung',
          text: 'Sie stellen es getrennt vom Rest der Firma vor, mit eigenem Preis, eigenen Belegen und eigenen Fragen.',
        },
        {
          title: 'Ein Event oder eine Anmeldung',
          text: 'Kurs, Workshop, Eröffnung, Saisonangebot: Datum, Ort, was man bekommt und das Formular.',
        },
        {
          title: 'Eine Idee zum Testen',
          text: 'Sie wollen sehen, ob die Leute die Leistung wirklich anfragen, bevor Sie in eine ganze Website investieren.',
        },
        {
          title: 'Der erste Auftritt im Netz',
          text: 'Sie haben noch keine Website und brauchen etwas Ordentliches, schnell, mit Telefon und WhatsApp nur einen Tipp entfernt.',
        },
        {
          tag: 'Recruiting',
          title: 'Stellenangebote',
          text: 'Die Stelle, die Arbeitszeiten, das Gehalt (wenn Sie es nennen) und ein kurzes Formular. Funktioniert gut mit Meta-Anzeigen.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Was sie wirken lässt',
      title: { main: 'Fünf Dinge,', accent: 'die die Anfrage bringen.' },
      items: [
        {
          tag: 'Das Versprechen',
          title: 'Die Überschrift wiederholt, was die Anzeige versprochen hat',
          text: 'Jemand hat auf „Autoinspektion 249 Lei“ geklickt. Das Erste, was er auf der Seite sieht, muss genau das sein, nicht „Herzlich willkommen“.',
        },
        {
          tag: 'Der Beweis',
          title: 'Echte Fotos, Zahlen und Bewertungen',
          text: 'Fotos von Ihrem Ort und Ihren Leuten, Google-Bewertungen, Zahlen, hinter denen Sie stehen können. Keine Stockbilder, die man schon von Weitem erkennt.',
        },
        {
          tag: 'Der Schritt',
          title: 'Ein einziger Button',
          text: 'Derselbe Aufruf nach jedem Abschnitt: anrufen, auf WhatsApp schreiben oder das Formular ausfüllen. Kein Menü, das die Leute woanders hinschickt.',
        },
        {
          tag: 'Tempo',
          title: 'Lädt sofort, auf dem Handy',
          text: 'Die meisten kommen über Anzeigen auf dem Handy. Die Seite ist von Grund auf programmiert, ohne Theme und ohne Plugins, damit Sie keine Klicks von Leuten bezahlen, die gehen, bevor sie etwas sehen.',
        },
        {
          tag: 'Messung',
          title: 'Sie wissen, wie viele Anfragen sie gebracht hat',
          text: 'Das Formular und Tipps auf Telefon oder WhatsApp lassen sich als Conversions in Google Ads oder Meta erfassen, damit die Anzeigen lernen, wem sie gezeigt werden sollen.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Landingpage oder Website',
      title: { main: 'Landingpage', accent: 'oder Unternehmenswebsite?' },
      text: 'Der Unterschied ist nicht nur die Seitenzahl, sondern was der Besucher tun soll.',
      columns: ['Landing', 'Start'],
      highlight: 0,
      rows: [
        { label: 'Seiten', values: ['1', '1–3'] },
        { label: 'Das Ziel', values: ['eine einzige Aktion', 'die Firma vorstellen'] },
        { label: 'Formular + WhatsApp', values: ['Ja', 'Ja'] },
        { label: 'SEO', values: ['Basis', 'Basis-On-Page'] },
        { label: 'Wartung inklusive', values: ['der erste Monat', 'die ersten 2 Monate'] },
        { label: 'Zahlung in 3 Raten', values: ['auf Anfrage', 'Ja'] },
      ],
      note: 'Wenn Leute Sie über den Namen suchen und wissen wollen, wer Sie sind, brauchen Sie eine Website. Wenn Sie sie selbst mit einer Anzeige für eine einzige Sache holen, konvertiert eine Landingpage besser.',
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Eine Landingpage,', accent: 'zum öffentlichen Preis.' },
      text: 'Texte und Fotos schicken Sie uns, und wir sagen Ihnen, welche Abschnitte die Seite hat und was in jedem stehen muss.',
      plans: plansOf('site-uri', ['Landing', 'Start'], 'de'),
      split: true,
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zu Landingpages fragt.' },
      items: [
        {
          q: 'Kann ich die Landingpage auf meine bestehende Domain setzen?',
          a: 'Ja, als eigene Seite oder auf einer Subdomain (zum Beispiel angebot.ihrefirma.ro). Wenn nötig, kaufen Sie eine neue Domain auf Ihren Namen, meist unter 15 € im Jahr.',
        },
        {
          q: 'Wer schreibt die Texte?',
          a: 'Sie, weil Sie Ihre Kunden kennen. Wir geben Ihnen die Struktur: welche Abschnitte die Seite hat, in welcher Reihenfolge und worauf jeder antworten muss. Dann setzen wir sie ins Design.',
        },
        {
          q: 'Funktioniert das mit Google- und Meta-Werbung?',
          a: 'Ja, genau dafür ist sie gemacht. Wir verbinden das Formular und die Tipps aufs Telefon mit den Conversions in Google Ads oder Meta. Die Kampagnen können wir auch für Sie betreuen, separat.',
        },
        {
          q: 'Was passiert nach dem ersten Monat Wartung?',
          a: `Sie können mit der Wartung weitermachen, ab ${planByName('Esențial', 'de').price} im Monat, oder Sie schreiben uns nur, wenn Sie eine Änderung brauchen.`,
        },
        {
          q: 'Kann ich die Landingpage später zu einer Website ausbauen?',
          a: 'Ja. Design und Code bleiben, und neben der jetzigen Seite fügen wir die Seiten hinzu, die Sie brauchen.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Die Seite steht.', accent: 'Jetzt bring Leute darauf.' },
      services: ['google-ads', 'meta-ads', 'web-design'],
      niches: ['abonament', 'optimizare-seo'],
      guidesTitle: 'Ratgeber vor dem Start',
      guides: [
        {
          label: 'Landingpage oder Unternehmenswebsite?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        {
          label: 'Website oder Google Ads: womit anfangen',
          href: '/site-sau-google-ads-cu-ce-incepi/',
        },
        { label: '7 Fehler bei Google Ads', href: '/greseli-google-ads-buget/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
