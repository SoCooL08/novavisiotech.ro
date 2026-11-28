/** /de/google-ads-betreuung/: die deutsche Fassung von /google-ads-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { footnoteOf, linkIn, plansOf } from './shared';

const MESSAGE = 'Hallo! Ich möchte wissen, ob Google Ads für mein Geschäft Sinn ergibt.';

export const googleAdsDe: BlockPage = {
  meta: {
    title: 'Google Ads ohne verschenktes Budget | Nova Visio Tech',
    description:
      'Google Ads aus Hermannstadt (Sibiu): Keywords nach Kaufabsicht, wöchentlich gepflegte Ausschlüsse, gemessene Conversions. Ab 290 €/Monat, Werbebudget separat.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Google Ads', href: pageHref('google-ads', 'de') },
  ],
  service: { name: 'Betreuung von Google-Ads-Kampagnen', type: 'Google-Ads-Werbung' },
  hero: {
    eyebrow: 'Google Ads · Hermannstadt (Sibiu)',
    title: 'Google Ads, ohne Ihr Budget',
    accent: 'für neugierige Klicks zu verbrennen.',
    lead: 'Sie zahlen für jeden Klick, nicht für jeden Kauf. Deshalb lautet die richtige Frage nicht „Was kostet eine Kampagne?“, sondern „Wie viele der Klickenden wollten wirklich kaufen?“.',
    facts: [
      { value: '290 €', label: 'Monatshonorar, Budget separat' },
      { value: '800 €', label: 'empfohlenes Mindestbudget pro Monat' },
      { value: '3 Monate', label: 'mindestens, um zu sehen, was wirkt' },
    ],
    visual: 'search',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Wohin das Geld geht',
      title: { main: 'Wohin das Geld', accent: 'wirklich geht.' },
      text: 'Dasselbe Muster sehen wir bei kleinen Firmen, die es allein oder mit jemand Billigem versucht haben.',
      items: [
        {
          tag: 'Fehler 1',
          title: 'Zu breite Keywords',
          text: 'Sie zahlen für „Autowerkstatt“ und für den Studenten, der wissen will, wie er selbst das Öl wechselt. Sein Klick kostet so viel wie der von jemandem, der morgen einen Termin will.',
        },
        {
          tag: 'Fehler 2',
          title: 'Null ausschließende Keywords',
          text: '„Gratis“, „gebraucht“, „Anleitung“, „Preis Arbeitszeit“. Wenn Sie sie nicht ausdrücklich ausschließen, zahlen Sie für alle, jeden Tag.',
        },
        {
          tag: 'Fehler 3',
          title: 'Traffic auf die Startseite',
          text: 'Der teuerste Fehler. Jemand sucht etwas Bestimmtes, landet auf der Startseite, muss wieder suchen und geht. Den Klick haben Sie umsonst bezahlt.',
        },
        {
          tag: 'Fehler 4',
          title: 'Keine Conversions eingerichtet',
          text: 'Wenn Google nicht weiß, was für Sie ein Verkauf ist, optimiert es auf Klicks. Es bringt Ihnen also mehr Neugierige, nicht mehr Kunden.',
        },
        {
          tag: 'Fehler 5',
          title: 'Kampagnen auf Autopilot',
          text: 'Im März gestartet, bis September nicht angefasst. In der Zwischenzeit hat Google das Budget dorthin verschoben, wo es Google passt, nicht dorthin, wo es Ihnen Geld bringt.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Der Unterschied',
      title: { main: 'Der Unterschied,', accent: 'kurz gesagt.' },
      bad: {
        title: 'Wie Geld verloren geht',
        items: [
          'Allgemeine Keywords ohne Kaufabsicht',
          'Traffic auf die Startseite',
          'Keine Liste ausschließender Keywords',
          'Kein Conversion-Tracking',
          'Monatsbericht mit Impressionen und Klicks',
        ],
      },
      good: {
        title: 'Wie daraus Kunden werden',
        items: [
          'Keywords nach Absicht gewählt, nicht nach Volumen',
          'Jede Kampagne führt auf ihre eigene Seite',
          'Ausschlüsse wöchentlich ergänzt, aus echten Suchanfragen',
          'Conversions vor dem ersten Tag eingerichtet',
          'Bericht: was Sie gezahlt haben und wie viele Kunden kamen',
        ],
      },
    },
    {
      type: 'breakdown',
      eyebrow: 'Das Budget',
      title: { main: 'Wie sich das Budget', accent: 'aufteilt.' },
      text: 'Es sind zwei verschiedene Beträge, und Sie sollten sie nicht verwechseln: was Sie an Google zahlen und was Sie uns zahlen.',
      caption: 'Beispiel · Werbebudget von 1.000 € pro Monat',
      rows: [
        {
          label: 'Werbebudget',
          hint: 'zahlen Sie direkt an Google, nicht an uns',
          value: '1.000 €',
        },
        {
          label: 'Oder 15 % des Budgets',
          hint: 'hier 150 €, weniger als das Minimum',
          value: '150 €',
        },
        {
          label: 'Kampagnenbetreuung',
          hint: 'unser Honorar: Es gilt der höhere Betrag',
          value: '290 €',
          accent: true,
        },
      ],
      note: 'Wir empfehlen ein Werbebudget von mindestens 800 €/Monat. Darunter kommen nicht genug Daten zusammen, um etwas zu optimieren: Sie zahlen fürs Raten. Haben Sie dieses Budget gerade nicht, sagen wir Ihnen ehrlich, dass Sie lieber warten sollten, statt kleiner anzufangen.',
    },
    {
      type: 'callout',
      eyebrow: 'Ehrlichkeit',
      title: { main: 'Wann wir Ihnen', accent: 'von Google Ads abraten.' },
      paragraphs: [
        'Wenn Ihre Website vorher nicht konvertiert hat, repariert Werbung sie nicht: Sie bringt nur mehr Leute, die wieder gehen. Werbung vervielfacht, was Sie schon haben. Ist das eine langsame Website ohne sichtbare Telefonnummer und ohne Seite für die gesuchte Leistung, vervielfachen Sie den Verlust.',
        'In diesem Fall schlagen wir vor, mit der Website anzufangen und die Werbung danach zu starten. Wir verlieren ein Monatshonorar, aber Sie verlieren keine 1.000 €, um dasselbe herauszufinden.',
      ],
      link: { label: 'So bauen wir Websites', href: pageHref('web-design', 'de') },
    },
    {
      type: 'steps',
      eyebrow: 'So arbeiten wir',
      title: { main: 'Vier Schritte,', accent: 'mit Blick auf die Daten.' },
      steps: [
        {
          title: 'Analyse und Ziele',
          text: 'Budget, Zielgruppe, was für Sie eine Conversion ist: ein Anruf, eine Anfrage, eine Bestellung.',
        },
        {
          title: 'Saubere Einrichtung',
          text: 'Kampagnen, Conversions und Zielseiten geprüft, bevor der erste Euro ausgegeben wird.',
        },
        {
          title: 'Kontrollierter Start',
          text: 'Wir starten mit gesteuertem Budget und schauen in den ersten Wochen täglich auf die Daten.',
        },
        {
          title: 'Optimierung',
          text: 'Wir bauen aus, was Kunden bringt, und streichen, was Geld verbrennt. Wöchentlich, nicht einmal im Quartal.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Was die Betreuung', accent: 'kostet.' },
      text: 'Der Preis ist unser Honorar: Strategie, Einrichtung, Optimierung. Das Werbebudget zahlen Sie direkt an Google, es gehört Ihnen. Mindestens 3 Monate.',
      plans: plansOf('reclame', ['Google Ads', 'Google + Meta', 'Meta Ads'], 'de'),
      footnote: footnoteOf('reclame', 'de'),
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns fragt,', accent: 'vor der ersten Kampagne.' },
      items: [
        {
          q: 'Wann sehe ich Ergebnisse?',
          a: 'Die ersten Klicks kommen nach wenigen Stunden. Die ersten brauchbaren Erkenntnisse nach 3–4 Wochen: So lange braucht eine Kampagne, um Daten zu sammeln. Deshalb verlangen wir mindestens 3 Monate, darunter wissen wir nicht, ob es funktioniert hat oder Glück war.',
        },
        {
          q: 'Gehört das Google-Ads-Konto mir?',
          a: 'Ja. Es läuft auf Ihre Firma, mit Ihrer Karte, und wir haben Verwaltungszugriff. Wenn wir uns trennen, bleiben Konto und Historie bei Ihnen, und die Historie ist der wertvolle Teil.',
        },
        {
          q: 'Warum garantieren Sie keine Kundenzahl?',
          a: 'Weil wir es nicht können, und wer es Ihnen garantiert, sagt nicht die Wahrheit. Wir garantieren, was wir kontrollieren: korrekte Einrichtung, gepflegte Ausschlüsse, gemessene Conversions und einen klaren Bericht.',
        },
        {
          q: 'Lohnt es sich auch für eine kleine Firma in Hermannstadt?',
          a: 'Ja, wenn Leute aktiv suchen, was Sie verkaufen, und Sie ein Budget von mindestens 800 €/Monat haben. Nein, wenn Sie etwas verkaufen, das niemand bei Google sucht: Dort funktioniert Meta besser.',
        },
        {
          q: 'Was passiert mit den Kampagnen, wenn wir aufhören?',
          a: 'Sie stoppen sie, wann Sie wollen. Wir löschen nichts und halten Ihr Konto nicht als Geisel.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Werbung wirkt besser', accent: 'zusammen.' },
      services: ['meta-ads', 'magazin', 'web-design'],
      niches: ['landing-page', 'optimizare-seo', 'meseriasi'],
      guidesTitle: 'Ratgeber zu Google Ads',
      guides: [
        {
          label: 'Was Google Ads in Hermannstadt kostet',
          href: '/cat-costa-google-ads-sibiu-buget-real/',
        },
        {
          label: 'Website oder Google Ads: womit anfangen?',
          href: '/site-sau-google-ads-cu-ce-incepi/',
        },
        { label: 'Facebook Ads oder Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
      ],
    },
  ],
  cta: {
    eyebrow: '20 Minuten, kostenlos',
    title: 'Ergibt das für Sie Sinn?',
    text: 'Sie sagen uns, was Sie verkaufen und welches Budget Sie im Kopf haben. Wir sagen Ihnen, ob Google Ads jetzt die richtige Wahl ist, was wir im ersten Monat tun würden und was Sie realistisch erwarten können. Ist die Antwort „noch nicht“, bekommen Sie sie trotzdem kostenlos.',
    label: 'Lassen Sie uns reden',
    message: MESSAGE,
    secondary: linkIn('prices', 'de'),
  },
};
