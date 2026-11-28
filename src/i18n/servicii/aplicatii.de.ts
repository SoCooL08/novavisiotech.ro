/** /de/app-entwicklung/: die deutsche Fassung von /dezvoltare-aplicatii/ (gleiche Blöcke, gleiche Zahlen). */
import type { BlockPage } from '../types';
import { pageHref } from '../config';

const MESSAGE = 'Hallo! Ich habe eine App-Idee und würde gern 20 Minuten mit Ihnen sprechen.';

export const aplicatiiServiciuDe: BlockPage = {
  meta: {
    title: 'App-Entwicklung für iOS, Android und Web | Nova Visio Tech',
    description:
      'Apps nach Maß für iOS, Android und Web, gebaut wie Mai e loc? und Azi Pot. Prototyp vor dem Code, Festpreis schriftlich, der Code gehört Ihnen.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Apps nach Maß', href: pageHref('aplicatii', 'de') },
  ],
  service: {
    name: 'Entwicklung mobiler Apps und Web-Apps nach Maß',
    type: 'Softwareentwicklung',
  },
  hero: {
    eyebrow: 'Apps nach Maß · Hermannstadt (Sibiu)',
    title: 'Sie haben eine App-Idee?',
    accent: 'Wir bringen sie zum Laufen.',
    lead: 'Wir bauen Apps für iOS, Android und Web, genauso wie unsere eigenen: Mai e loc? und Azi Pot. Wir starten beim Problem, das Sie lösen, zeigen Ihnen einen Prototyp zum Durchtippen und schreiben erst dann Code.',
    facts: [
      { value: '2', label: 'eigene Apps, öffentlich gebaut' },
      { value: '3', label: 'Plattformen: iOS, Android und Web' },
      { value: '1', label: 'einziger Code für alle drei' },
    ],
    visual: 'apps',
    primary: { label: 'Idee per WhatsApp schildern', message: MESSAGE },
    secondary: { label: 'So arbeiten wir', href: '#cum-lucram' },
  },
  blocks: [
    {
      type: 'proof',
      eyebrow: 'Der Beweis',
      title: { main: 'Wir zeigen Ihnen keine Präsentation.', accent: 'Wir zeigen unsere Apps.' },
      text: 'Wir bauen sie von Grund auf und zeigen jeden Schritt auf Instagram, auch das, was nicht beim ersten Mal klappt. Die Screenshots stammen aus den Apps, mit Demodaten.',
      clients: [],
      apps: ['mai-e-loc', 'azi-pot'],
      internal: true,
    },
    {
      type: 'bento',
      eyebrow: 'Was sie kann',
      title: { main: 'Was Ihre App', accent: 'kann.' },
      text: 'All das nutzen wir schon in unseren eigenen Apps, wir lernen es also nicht auf Ihre Kosten.',
      items: [
        {
          tag: 'Konten',
          title: 'Anmeldung und Rollen',
          text: 'Ein Konto per E-Mail oder Telefon, und jeder sieht nur, was ihn betrifft: Kunde, Mitarbeiter, Administrator.',
        },
        {
          tag: 'Zahlungen',
          title: 'Kartenzahlung in der App',
          text: 'Über Stripe, auch mit Beträgen, die sich auf mehrere verteilen (so zahlt in Mai e loc? jeder Spieler nur seinen Platz).',
        },
        {
          tag: 'Offline',
          title: 'Funktioniert auch ohne Netz',
          text: 'Die Daten werden auf dem Handy gespeichert und synchronisiert, sobald das Internet zurück ist. Azi Pot ist von Anfang an so gebaut.',
        },
        {
          tag: 'Daten',
          title: 'Die Daten bleiben in der EU',
          text: 'Die Datenbank läuft auf Servern in Frankfurt, mit Zugriff nur für Berechtigte. Wichtig bei Gesundheitsdaten oder Daten von Kindern.',
        },
        {
          tag: 'Verwaltung',
          title: 'Verwaltung im Browser',
          text: 'Sie oder Ihr Team sehen Bestellungen, Termine oder Nutzer im Browser, ohne etwas zu installieren.',
        },
        {
          tag: 'Dokumente',
          title: 'Berichte und PDFs, die sich selbst schreiben',
          text: 'Ein Monatsbericht, eine Rechnung oder eine ganze Akte, aus bereits eingegebenen Daten. Wie die Krankenkassen-Akte in Azi Pot.',
        },
      ],
    },
    {
      type: 'steps',
      id: 'cum-lucram',
      eyebrow: 'So arbeiten wir',
      title: { main: 'Von der Idee in den App Store,', accent: 'Schritt für Schritt.' },
      text: 'Bei jedem Schritt wissen Sie, was als Nächstes kommt, was es kostet und was Sie bekommen.',
      steps: [
        {
          tag: 'Schritt 1',
          title: 'Ein Gespräch von 20 Minuten',
          text: 'Sie erzählen, welches Problem die App löst und für wen. Reicht eine Website oder ein vorhandenes Tool, sagen wir es Ihnen ehrlich.',
        },
        {
          tag: 'Schritt 2',
          title: 'Ein Prototyp zum Antippen',
          text: 'Die wichtigsten Bildschirme, miteinander verbunden, auf Ihrem Handy. Zeigen Sie ihn 3–5 Kunden, bevor Sie für Code bezahlen.',
        },
        {
          tag: 'Schritt 3',
          title: 'Festpreis und Termin, schriftlich',
          text: 'Sie wissen genau, was in die erste Version kommt, was sie kostet und wann sie fertig ist. Was nicht im Angebot steht, steht nicht auf der Rechnung.',
        },
        {
          tag: 'Schritt 4',
          title: 'Die erste Version, mit der Hauptfunktion',
          text: 'Wir bauen nur, was die Leute zum Loslegen brauchen. Den Fortschritt sehen Sie unterwegs auf dem Handy, nicht erst am Ende.',
        },
        {
          tag: 'Schritt 5',
          title: 'Start und was danach kommt',
          text: 'Wir veröffentlichen sie im App Store und bei Google Play, im Konto Ihrer Firma, und verbessern sie nach dem, was die Nutzer sagen.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Der Unterschied',
      title: { main: 'Wo bei einer App', accent: 'Geld verloren geht.' },
      bad: {
        title: 'Wie es meistens läuft',
        items: [
          'Monate Arbeit, bevor ein Kunde die App sieht',
          'Der Preis steigt unterwegs, „weil etwas dazugekommen ist“',
          'Code und Konten bleiben bei der Firma, die sie gebaut hat',
          'Zwei getrennte Apps für iPhone und Android, doppelt bezahlt',
        ],
      },
      good: {
        title: 'Wie wir arbeiten',
        items: [
          'Den Prototyp sehen und testen Sie mit Kunden vor dem Code',
          'Festpreis für die erste Version, schriftlich',
          'Code, App-Store-Konto und Google-Play-Konto laufen auf Ihren Namen',
          'Ein einziger Code für iOS, Android und Web',
        ],
      },
    },
    {
      type: 'callout',
      eyebrow: 'Ehrlich',
      title: { main: 'Wann wir Ihnen sagen,', accent: 'keine App zu bauen.' },
      paragraphs: [
        'Wenn die Leute sie einmal im Jahr öffnen, erledigt eine gute Website dasselbe, günstiger. Lässt sich das Problem mit einem Formular und einer Tabelle lösen, zeigen wir Ihnen wie, ohne etwas zu bauen.',
        'Eine App lohnt sich, wenn die Leute oft zurückkommen: Sie buchen, zahlen oder tragen jeden Tag etwas ein. Dann macht sie den Unterschied.',
      ],
      link: { label: 'Unsere Websites ansehen', href: pageHref('web-design', 'de') },
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zu Apps fragt.' },
      items: [
        {
          q: 'Was kostet eine App?',
          a: 'Das hängt davon ab, was sie können muss: Eine Termin-App kostet nicht so viel wie eine mit Zahlungen, die sich auf mehrere Nutzer verteilen. Nach dem 20-Minuten-Gespräch und dem Prototyp bekommen Sie einen Festpreis, schriftlich, für die erste Version.',
        },
        {
          q: 'Läuft sie auf iPhone und Android?',
          a: 'Ja. Wir bauen sie mit Expo (React Native): ein einziger Code für iOS und Android, dazu eine Web-Version, wenn nötig. Sie zahlen nicht zweimal für dieselbe App.',
        },
        {
          q: 'Gehört der Code mir?',
          a: 'Ja. Code, App-Store-Konto, Google-Play-Konto und Datenbank laufen auf den Namen Ihrer Firma. Wechseln Sie zu einer anderen Firma, nehmen Sie alles mit.',
        },
        {
          q: 'Wie lange dauert es?',
          a: 'Den Termin schreiben wir ins Angebot, nach dem Prototyp, wenn wir genau wissen, was in die erste Version kommt. Wir starten immer mit der kleinsten Version, die das Problem löst, damit Sie sie so schnell wie möglich im Einsatz sehen.',
        },
        {
          q: 'Bleibt meine Idee vertraulich?',
          a: 'Ja. Auf Wunsch unterschreiben wir eine Vertraulichkeitsvereinbarung, bevor Sie ins Detail gehen.',
        },
        {
          q: 'Was passiert nach dem Start?',
          a: 'Apps brauchen Updates: iOS und Android ändern sich jedes Jahr. Wir bieten eine monatliche Wartung an, mit dem Preis im Angebot, oder übergeben alles, damit jemand anderes weitermachen kann.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Was wir außer Apps', accent: 'noch machen.' },
      services: ['web-design', 'mentenanta', 'social-media'],
    },
  ],
  cta: {
    eyebrow: 'Der erste Schritt, kostenlos',
    title: 'Erzählen Sie uns Ihre Idee.',
    text: 'Schreiben Sie uns auf WhatsApp, was die App lösen soll. In 20 Minuten sagen wir Ihnen, ob sich eine App lohnt, was in die erste Version käme und wie die Schritte aussehen würden.',
    label: 'Auf WhatsApp schreiben',
    message: MESSAGE,
  },
};
