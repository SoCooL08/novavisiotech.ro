/** /de/website-wartung/: die deutsche Fassung von /mentenanta-site/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { footnoteOf, linkIn, pageLink, plansOf } from './shared';

const MESSAGE = 'Hallo! Können Sie meine Website kostenlos prüfen?';

export const mentenantaDe: BlockPage = {
  meta: {
    title: 'Website-Wartung ab 49 €/Monat | Nova Visio Tech',
    description:
      'Website-Wartung ab 49 €/Monat: tägliche Backups, Sicherheitsupdates, Überwachung 24/7, SSL und Stunden für Änderungen. Fordern Sie einen kostenlosen Website-Check an.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website-Wartung', href: pageHref('mentenanta', 'de') },
  ],
  service: { name: 'Website-Wartung', type: 'Wartung und Sicherheit von Websites' },
  hero: {
    eyebrow: 'Website-Wartung · Hermannstadt (Sibiu)',
    title: 'Ihr Auto fahren Sie nicht drei Jahre ohne Ölwechsel.',
    accent: 'Ihre Website schon.',
    lead: 'Wartung heißt nicht, einmal im Monat auf „Update“ zu klicken. Es heißt, dass jemand täglich nachsieht, damit Sie es nicht müssen. Echte Probleme kommen nicht mit rotem Bildschirm: Sie schleichen sich ein, und meist erfahren Sie davon durch einen Kunden.',
    facts: [
      { value: '49 €', label: 'pro Monat im Paket Essenziell' },
      { value: 'täglich', label: 'komplettes Backup, getrennt gespeichert' },
      { value: '24/7', label: 'Überwachung der Website' },
    ],
    visual: 'uptime',
    primary: { label: 'Website kostenlos prüfen lassen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Was langsam kaputtgeht',
      title: { main: 'Was langsam kaputtgeht,', accent: 'ohne dass Sie es merken.' },
      text: 'Nichts davon erzeugt einen sichtbaren Fehler. Alles kostet Sie Kunden.',
      items: [
        {
          tag: 'Monat 1',
          title: 'Ein Plugin aktualisiert sich und gerät in Konflikt',
          text: 'Das Kontaktformular verschickt keine E-Mails mehr. Die Website sieht perfekt aus, aber Anfragen kommen nicht mehr an, und Sie halten es für einen schwächeren Monat.',
        },
        {
          tag: 'Monat 3',
          title: 'Google ändert seine Kriterien',
          text: 'Die Website bleibt gleich, aber die Anforderungen steigen. Sie rutschen ein paar Plätze ab. Man sieht es nirgends, aber der Traffic sinkt Monat für Monat.',
        },
        {
          tag: 'Monat 6',
          title: 'Mit jedem neuen Foto wird sie langsamer',
          text: 'Sie haben Bilder direkt vom Handy hochgeladen, jedes mehrere MB groß. Am Desktop merken Sie es nicht. Am Handy, mit mobilen Daten, schließen Leute die Seite, bevor sie lädt.',
        },
        {
          tag: 'Monat 9',
          title: 'Das Zertifikat läuft an einem Sonntag ab',
          text: 'Der Browser zeigt „Nicht sicher“. Wer kommt, geht sofort. Sie erfahren es Montagmorgen, wenn überhaupt.',
        },
        {
          tag: 'Monat 12',
          title: 'Jemand schleust Code ein',
          text: 'Ein altes Plugin, eine bekannte Sicherheitslücke. Die Website leitet Besucher woandershin oder landet auf der schwarzen Liste von Google. Die Wiederherstellung kostet meist viel mehr als die Wartung.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Was wir tun',
      title: { main: 'Was wir konkret tun,', accent: 'jeden Monat.' },
      items: [
        {
          tag: 'Täglich',
          title: 'Komplettes Backup',
          text: 'Dateien und Datenbank, getrennt vom Server gespeichert. Passiert etwas, gehen wir auf gestern zurück, nicht auf letzten Monat.',
        },
        {
          tag: 'Täglich',
          title: 'Uptime-Überwachung',
          text: 'Fällt die Website aus, erfahren wir es zuerst, nicht Sie durch einen Kunden.',
        },
        {
          tag: 'Wöchentlich',
          title: 'Updates mit Backup vorher',
          text: 'Wir drücken nicht blind auf „Alle aktualisieren“. Vorher gibt es immer das Backup des Tages, danach prüfen wir, ob Website und Formular funktionieren.',
        },
        {
          tag: 'Wöchentlich',
          title: 'Sicherheitsscan',
          text: 'Veränderter Code, fremde Dateien, Zugriffsversuche. Geprüft, nicht vermutet.',
        },
        {
          tag: 'Monatlich',
          title: 'Stunden für Änderungen inklusive',
          text: 'Sie ändern einen Preis, einen Text, ein Foto, Ihre Öffnungszeiten. Sie schreiben uns auf WhatsApp und es wird erledigt, ohne Angebot für jede Kleinigkeit.',
        },
        {
          tag: 'Monatlich',
          title: 'Ein Bericht, den man lesen kann',
          text: 'Was wir getan haben, was wir gefunden haben, was wir empfehlen. Kein Plugin-Export, den niemand liest.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Pakete',
      title: { main: 'Was jedes Paket', accent: 'enthält.' },
      columns: ['Essenziell', 'Partnerschaft', 'Business+'],
      highlight: 1,
      rows: [
        { label: 'Monatspreis', values: ['49 €', '129 €', '249 €'] },
        { label: 'Backups und Updates', values: ['Ja', 'Ja', 'Ja'] },
        { label: 'Uptime-Überwachung', values: ['Ja', 'Ja', 'Ja'] },
        { label: 'Sicherheitsscan', values: ['Ja', 'Ja', 'Ja'] },
        { label: 'Stunden für Änderungen pro Monat', values: ['—', 'bis zu 2', 'bis zu 5'] },
        { label: 'Monatsbericht', values: ['—', 'Ja', 'Ja'] },
        { label: 'Bevorzugter Support per WhatsApp', values: ['—', 'Ja', 'Ja'] },
        { label: 'Erweiterte Sicherheitsüberwachung', values: ['—', '—', 'Ja'] },
        { label: 'Laufende SEO-Optimierung', values: ['—', '—', 'Ja'] },
      ],
      note: footnoteOf('mentenanta', 'de')?.replace(/^\*\s*/, ''),
    },
    {
      type: 'callout',
      eyebrow: 'Website von uns',
      title: { main: 'Bauen wir Ihre Website,', accent: 'ist die Wartung schon dabei.' },
      paragraphs: [
        'In den Monatspaketen (Einstieg, Wachstum, Skalierung) ist die Wartung im Preis enthalten, und bei komplett bezahlten Websites sind die ersten 1–3 Monate inklusive. Wir liefern keine Website ab und verschwinden: Eine Website, die ein Jahr lang vergammelt, ist für uns keine Referenz mehr, sondern ein Problem für beide.',
        'Die Pakete auf dieser Seite sind für den Fall, dass Sie schon eine Website haben, die jemand anderes gebaut hat, und möchten, dass sich jemand darum kümmert.',
      ],
      link: {
        label: 'Pakete mit Website ansehen',
        href: pageHref('pricing', 'de', '#pachet-complet'),
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Was die Wartung', accent: 'kostet.' },
      text: 'Backups, Sicherheit und Überwachung im Hintergrund, plus Stunden für Änderungen in den größeren Paketen. Kündbar, wann Sie wollen.',
      plans: plansOf('mentenanta', undefined, 'de'),
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zur Wartung fragt.' },
      items: [
        {
          q: 'Meine Website läuft gut. Warum sollte ich monatlich zahlen?',
          a: 'Aus demselben Grund, aus dem Sie das Öl wechseln, solange das Auto gut läuft. Wartung repariert nicht, was kaputt ist, sie verhindert, dass etwas kaputtgeht. Warten Sie, bis es so weit ist, zahlen Sie die Wiederherstellung, und die ist immer teurer.',
        },
        {
          q: 'Kann ich nur zahlen, wenn ich etwas brauche?',
          a: 'Können Sie, aber es kostet Sie mehr. Ein Notfalleinsatz bei einer infizierten oder ausgefallenen Website bedeutet viele Stunden und meist Tage ohne Anfragen.',
        },
        {
          q: 'Meine Website ist nicht von Ihnen. Übernehmen Sie die Wartung?',
          a: 'Ja, nach einer Prüfung. Ist sie auf etwas gebaut, das sich nicht vernünftig warten lässt, sagen wir Ihnen das ehrlich, bevor Sie das Abo abschließen, nicht danach.',
        },
        {
          q: 'Was passiert, wenn ich kündige?',
          a: 'Sie kündigen, wann Sie wollen. Sie bekommen die Backups und vollen Zugriff. Wir halten Ihre Website nicht als Geisel, und es gibt keine Ausstiegsgebühren.',
        },
        {
          q: 'Verfallen ungenutzte Stunden?',
          a: 'Sie sammeln sich bis zu 3 Monate an und verfallen dann. Sonst würden wir in einem Monat 20 Stunden schulden und könnten niemandem sauber liefern.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Wenn es Zeit', accent: 'für mehr ist.' },
      services: ['web-design', 'magazin', 'vizibil-local'],
      niches: ['refacere-site', 'woocommerce', 'optimizare-seo'],
      guidesTitle: 'Ratgeber zur Website-Wartung',
      guides: [
        { label: 'Warum Website-Wartung wichtig ist', href: '/mentenanta-site-de-ce-conteaza/' },
        { label: 'Warum Ihre Website langsam ist', href: '/de-ce-site-ul-tau-este-lent/' },
        {
          label: 'Die ersten 30 Tage nach dem Launch Ihrer Website',
          href: '/primele-30-de-zile-dupa-lansarea-site-ului/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Kostenloser Check',
    title: 'Wir prüfen Ihre Website.',
    text: 'Wir sagen Ihnen, was aktuell ist, was veraltet ist und was Sie in den nächsten Monaten etwas kosten könnte. Gibt es nichts zu reparieren, sagen wir Ihnen auch das, ohne Ihnen etwas zu verkaufen.',
    label: 'Kostenlosen Check anfragen',
    message: MESSAGE,
    secondary: pageLink('viteza', 'de', 'Geschwindigkeit selbst testen'),
  },
};
