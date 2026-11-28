/** /de/webdesign-leistungen/: die deutsche Fassung von /servicii-web-design/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { linkIn, plansOf } from './shared';

const MESSAGE = 'Hallo! Ich hätte gern eine neue Website. Können wir sprechen?';

export const webDesignDe: BlockPage = {
  meta: {
    title: 'Webdesign und programmierte Websites | Nova Visio Tech',
    description:
      'Firmen-Websites, von Grund auf programmiert, schnell auf dem Handy und gebaut für Anfragen. Webdesign aus Hermannstadt (Sibiu), ab 260 €, auch in 3 Raten.',
  },
  crumbs: [{ label: 'Leistungen', href: pageHref('web-design', 'de') }],
  service: { name: 'Erstellung von Firmen-Websites', type: 'Webdesign' },
  hero: {
    eyebrow: 'Webdesign · Hermannstadt (Sibiu)',
    title: 'Alles, damit Sie',
    accent: 'gefunden, gewählt und gekauft werden.',
    lead: 'Eine schöne Website bezahlt keine Rechnungen. Wir bauen von Grund auf programmierte Firmen-Websites, die Besucher zu Anfragen machen, und die Kampagnen, die sie dorthin bringen: vom ersten Eindruck bis zur WhatsApp-Nachricht.',
    facts: [
      { value: '260 €', label: 'günstigster Preis: eine Landingpage' },
      { value: '5 Tage', label: 'Arbeitstage für eine Landingpage' },
      { value: '3 Raten', label: 'ohne Zinsen, ohne Bank' },
    ],
    visual: 'build',
    primary: { label: 'Über Ihr Projekt sprechen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Warum programmiert',
      title: { main: 'Eine Website, die für Sie arbeitet,', accent: 'statt nur da zu sein.' },
      text: 'Die meisten Websites sind teure Broschüren: Sie sehen gut aus, bringen aber nichts. Wir bauen anders.',
      items: [
        {
          tag: 'Tempo',
          title: 'Sie lädt, bevor der Besucher geht',
          text: 'Wer warten muss, ist als Kunde verloren. Unsere Websites sind direkt in Code geschrieben, ohne Themes und ohne Plugins, und starten deshalb schnell, auch mit mobilen Daten.',
        },
        {
          tag: 'Ziel',
          title: 'Jede Seite führt zu einer Nachricht',
          text: 'Die Struktur führt Besucher zur Anfrage oder Bestellung: Telefon mit einem Tipp, WhatsApp eingebaut, ein Formular, das wirklich bei Ihnen ankommt.',
        },
        {
          tag: 'Google',
          title: 'Technisches SEO ab dem ersten Tag',
          text: 'Titel, Beschreibungen, strukturierte Daten und optimierte Core Web Vitals, damit Google versteht, was Sie machen und wo.',
        },
        {
          tag: 'Sicherheit',
          title: 'Weniger Türen für Angreifer',
          text: 'Ohne WordPress und ohne Plugins, die aktualisiert werden müssen, bietet eine programmierte Website viel weniger Angriffsfläche. Gehostet wird auf Cloudflare.',
        },
        {
          tag: 'Selbstständig',
          title: 'Sie können sie selbst bearbeiten',
          text: 'Im Paket Business bekommen Sie ein CMS, in dem Sie Texte und Fotos ändern, plus Video-Schulung, damit Sie nicht für jedes Komma auf uns angewiesen sind.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Was Sie bekommen',
      title: { main: 'Was Sie bekommen,', accent: 'in jedem Paket.' },
      items: [
        {
          title: 'Design nach Ihrer Identität',
          text: 'Zuerst für das Handy gedacht, in den Farben und im Ton Ihrer Firma, nicht auf einer gekauften Vorlage.',
        },
        {
          title: 'Eine Struktur, die verkauft',
          text: 'Der Seitenaufbau geht davon aus, was Ihre Kunden suchen und was Sie von der Konkurrenz unterscheidet.',
        },
        {
          title: 'Gemessenes Tempo',
          text: 'Wir prüfen die Website vor der Übergabe mit Google PageSpeed. Das Versprechen ist eine Zahl, kein Adjektiv.',
        },
        {
          title: 'Technisches SEO',
          text: 'Damit Google Sie versteht und anzeigt: Titel, Beschreibungen, Sitemap, strukturierte Daten.',
        },
        {
          title: 'Formular + WhatsApp',
          text: 'Anfragen kommen direkt bei Ihnen an, und Kunden rufen Sie mit einem Tipp an oder schreiben Ihnen.',
        },
        {
          tag: 'Inklusive',
          title: 'Wartung zum Start',
          text: 'Die ersten 1–3 Monate Wartung sind inklusive, je nach Paket. Wir liefern nicht ab und verschwinden.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'So arbeiten wir',
      title: { main: 'Vom ersten Gespräch', accent: 'bis zur fertigen Website.' },
      steps: [
        {
          title: 'Wir verstehen Ihr Geschäft',
          text: 'Wer kauft, was gesucht wird, was Sie unterscheidet. Ohne das ist jedes Design Raterei.',
        },
        {
          title: 'Wir planen und gestalten',
          text: 'Seitenaufbau und Design nach Ihrer Marke. Sie geben das Aussehen frei, bevor die erste Zeile Code entsteht.',
        },
        {
          title: 'Wir bauen und testen',
          text: 'Entwicklung, Inhalte, Integrationen und Tests auf allen Bildschirmen, vom Handy bis zum Monitor.',
        },
        {
          title: 'Wir gehen live und übergeben',
          text: 'Wir stellen die Website online und zeigen Ihnen, wie Sie sie verwalten. Danach bleiben wir an Ihrer Seite.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Ohne WordPress, ohne Themes und ohne Plugins zum Aktualisieren. Sie zahlen komplett oder in 3 Raten, ohne Zinsen.',
      plans: plansOf('site-uri', undefined, 'de'),
      split: true,
      link: linkIn('prices', 'de'),
    },
    {
      type: 'proof',
      eyebrow: 'Referenzen',
      title: { main: 'Umgesetzte Websites', accent: 'für echte Unternehmen.' },
      text: 'Einige unserer Projekte.',
      clients: ['fideliana', 'sonnenhaus', 'arulash'],
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was uns', accent: 'alle fragen.' },
      items: [
        {
          q: 'Wie lange dauert eine Website?',
          a: 'Eine Landingpage ist in 5 Arbeitstagen fertig. Bei größeren Websites legen wir den Termin im Angebot fest, je nach Seitenzahl und danach, wie schnell wir Texte und Fotos bekommen, und schreiben ihn in den Vertrag.',
        },
        {
          q: 'Warum programmiert und nicht mit WordPress?',
          a: 'Wegen Tempo und Sicherheit: Ohne Themes und Plugins, die ständig aktualisiert werden müssen, lädt die Website schneller und bietet viel weniger Angriffsfläche. Für Onlineshops nutzen wir Shopify oder WooCommerce, erprobte Plattformen für Zahlungen und Lagerbestand.',
        },
        {
          q: 'Kann ich die Texte selbst ändern?',
          a: 'Ja. Im Paket Business bekommen Sie ein CMS, in dem Sie Texte und Fotos ändern, plus Video-Schulung. In den kleineren Paketen laufen Änderungen über die Wartungsstunden.',
        },
        {
          q: 'Kann ich in Raten zahlen?',
          a: 'Ja, in 3 Raten ohne Zinsen: Anzahlung bei Unterschrift, die zweite Rate zum Launch, die dritte nach 30 Tagen. Ohne Bank und ohne zusätzlichen Papierkram.',
        },
        {
          q: 'Arbeiten Sie auch mit Firmen außerhalb von Hermannstadt?',
          a: 'Ja. Wir sprechen per WhatsApp, Telefon oder Videocall, ein Treffen ist zum Start nicht nötig. In unseren Referenzen ist sogar ein Kunde aus Thailand.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Weiter',
      title: { main: 'Eine Website ist erst der Anfang.', accent: 'Unsere weiteren Leistungen.' },
      services: [
        'magazin',
        'google-ads',
        'meta-ads',
        'social-media',
        'mentenanta',
        'vizibil-local',
      ],
      niches: [
        'landing-page',
        'refacere-site',
        'multilingv',
        'abonament',
        'optimizare-seo',
        'judetul-sibiu',
        'service-auto',
        'productie',
        'pensiune',
        'restaurant',
        'stomatologic',
        'beauty',
        'brasov',
        'romania',
      ],
      guidesTitle: 'Ratgeber, bevor Sie eine Website machen lassen',
      guides: [
        {
          label: 'Was eine Website in Rumänien kostet',
          href: '/cat-costa-un-site-in-romania/',
        },
        {
          label: 'Landingpage oder Firmen-Website?',
          href: '/landing-page-sau-site-de-prezentare/',
        },
        {
          label: 'So wählen Sie eine Webdesign-Agentur in Hermannstadt',
          href: '/cum-alegi-firma-web-design-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Das erste Gespräch ist kostenlos',
    title: 'Lassen Sie uns reden.',
    text: 'Sagen Sie uns, was Sie erreichen wollen, und wir schlagen Ihnen die passende Lösung vor: Website, Werbung oder beides. Ohne Fachchinesisch und ohne Verpflichtung.',
    label: 'Schreiben Sie uns auf WhatsApp',
    message: MESSAGE,
    secondary: linkIn('calc', 'de'),
  },
};
