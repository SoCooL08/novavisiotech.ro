/** /de/onlineshop-erstellen/: die deutsche Fassung von /magazin-online-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { linkIn, plansOf } from './shared';

const MESSAGE = 'Hallo! Ich hätte gern einen Onlineshop. Können wir sprechen?';

export const magazinDe: BlockPage = {
  meta: {
    title: 'Onlineshop mit Zahlung und Versand | Nova Visio Tech',
    description:
      'Onlineshop auf Shopify oder WooCommerce: Zahlungen, Versand, automatische Rechnungen und Google-Feed. Ab 790 €, fertig in 20–30 Tagen, auch in 3 Raten.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Onlineshop', href: pageHref('magazin', 'de') },
  ],
  service: { name: 'Erstellung von Onlineshops', type: 'E-Commerce-Entwicklung' },
  hero: {
    eyebrow: 'Onlineshop · Hermannstadt (Sibiu)',
    title: 'Ein Onlineshop, rechtzeitig online,',
    accent: 'um die Saison mitzunehmen.',
    lead: 'Ein Shop verkauft nicht ab dem Tag des Launchs. Google braucht Wochen, um ihn zu indexieren, und Werbung braucht Daten, um zu lernen, wen sie ansprechen soll. Deshalb bauen wir ihn mit dem Kalender im Blick.',
    facts: [
      { value: '790 €', label: 'kleinster Shop: Shop Mini' },
      { value: '20–30', label: 'Arbeitstage, Shop Start' },
      { value: '3 Raten', label: 'ohne Zinsen, ohne Bank' },
    ],
    visual: 'shop',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Der echte Zeitplan',
      title: { main: 'Der echte Zeitplan', accent: 'eines neuen Shops.' },
      text: 'Das ist kein erfundener Druck, damit Sie heute unterschreiben. Das sind die technischen Fristen, wenn Sie in der Hochsaison verkaufen wollen (zum Beispiel zum Black Friday).',
      items: [
        {
          tag: 'Monat 1',
          title: 'Aufbau und Launch',
          text: 'Struktur, Produkte, Zahlungen, Versand, Rechnungen: 20–30 Arbeitstage, je nachdem, wie viele Produkte Sie haben.',
        },
        {
          tag: 'Monat 2',
          title: 'Indexierung bei Google',
          text: 'Die Produktseiten kommen in die Suche. Das dauert Wochen, nicht Tage, und lässt sich mit Geld nicht beschleunigen.',
        },
        {
          tag: 'Monat 3',
          title: 'Werbung mit echten Daten',
          text: 'Die Kampagnen lernen aus den ersten Verkäufen. Ohne diese Historie zahlen Sie in der Hochsaison mehr für denselben Kunden.',
        },
        {
          tag: 'Die Spitze',
          title: 'Hier ernten Sie nur noch',
          text: 'Starten Sie erst im Spitzenmonat, hat die Konkurrenz die Daten schon, die Sie gerade erst sammeln. Deshalb raten wir davon ab, dann zu starten: Sie würden einen Shop bezahlen, der in diesem Jahr nicht mehr für Sie arbeiten kann.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Was enthalten ist',
      title: { main: 'Was der Shop', accent: 'enthält.' },
      items: [
        {
          title: 'Onlinezahlungen, die funktionieren',
          text: 'Netopia oder Stripe, Karte und Nachnahme. Vor dem Launch mit echten Transaktionen getestet, nicht „sollte gehen“.',
        },
        {
          title: 'Versand und automatische Rechnungen',
          text: 'Fan, Cargus oder Sameday direkt angebunden, dazu SmartBill oder Oblio. Die Bestellung kommt rein, die Rechnung geht raus, das Versandetikett entsteht von selbst.',
        },
        {
          title: 'Kategorien, gebaut für die Suche',
          text: 'Nicht so gruppiert, wie es Ihnen gerade einfällt, sondern so, wie Leute suchen. Hier entscheidet sich, ob Sie bei Google auftauchen.',
        },
        {
          title: 'Feed für Google Merchant und Meta',
          text: 'Die Produkte landen automatisch in Google Shopping und im Facebook-Katalog. Ohne Feed keine Produktanzeigen.',
        },
        {
          title: 'Automatische E-Mails',
          text: 'Warenkorbabbruch und Willkommensnachricht. Ein abgebrochener Warenkorb ist der günstigste Verkauf, den Sie zurückholen können.',
        },
        {
          tag: 'Inklusive',
          title: 'Schulung, damit Sie nicht von uns abhängen',
          text: 'Wir zeigen Ihnen im Video, wie Sie Produkte anlegen, Preise ändern und Bestellungen bearbeiten.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Shop Start oder Shop Pro',
      title: { main: 'Einfacher Shop', accent: 'oder kompletter Shop?' },
      text: 'Der Unterschied ist nicht die Zahl der Produkte. Sondern wie viel Sie automatisieren und wie viel Sie nach jeder Bestellung von Hand machen.',
      columns: ['Shop Start', 'Shop Pro'],
      highlight: 1,
      rows: [
        { label: 'Anzahl der Produkte', values: ['bis zu 50', 'unbegrenzt, Massenimport'] },
        { label: 'Onlinezahlungen + Versand', values: ['Ja', 'Ja'] },
        { label: 'Rechnungen', values: ['manuell', 'automatisch'] },
        { label: 'Merchant- und Meta-Feed', values: ['—', 'Ja'] },
        { label: 'Filter und Suche nach Merkmalen', values: ['—', 'Ja'] },
        { label: 'Kundenkonto und Bestellhistorie', values: ['—', 'Ja'] },
        { label: 'Automatische E-Mails', values: ['Basis', 'komplett + Segmentierung'] },
        { label: 'Anbindung an die bestehende Warenwirtschaft', values: ['—', 'Ja'] },
      ],
      note: 'Haben Sie unter 50 Produkte und bearbeiten ein paar Bestellungen am Tag, reicht Start. Ändert sich der Bestand oft oder verkaufen Sie in Menge, bezahlt sich Pro durch die Stunden, die Sie nicht mehr verlieren.',
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Was ein Onlineshop', accent: 'kostet.' },
      text: 'Für Onlineshops nutzen wir erprobte Plattformen: Zahlungen, Versand, Rechnungen und Lagerbestand funktionieren vom ersten Tag an, und Produkte legen Sie selbst an.',
      plans: plansOf('magazine', undefined, 'de'),
      split: true,
      footnote:
        'Das Werbebudget ist separat und wird direkt an Google oder Meta gezahlt: Wir empfehlen mindestens 800 €/Monat, damit genug Daten für die Arbeit da sind. Sie möchten den Shop im Monatsabo, mit Werbung und Wartung inklusive? Sehen Sie sich das Paket Skalierung auf der Preisseite an.',
      link: linkIn('prices', 'de'),
    },
    {
      type: 'proof',
      eyebrow: 'Gelieferte Shops',
      title: { main: 'Shops,', accent: 'die schon online sind.' },
      text: 'Von uns gebaute Onlineshops, von Gastronomiebedarf bis Bekleidung.',
      clients: ['sofiaman', 'oti'],
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was uns fragt,', accent: 'wer einen Shop plant.' },
      items: [
        {
          q: 'Ich habe ein Ladengeschäft. Lohnt sich auch ein Onlineshop?',
          a: 'Kommt darauf an, was Sie verkaufen. Wenn Ihre Produkte bei Google nach Namen gesucht werden, ja. Wenn Sie etwas verkaufen, das Leute nur kaufen, wenn sie es im Laden sehen, sagen wir Ihnen ehrlich: nein.',
        },
        {
          q: 'Ich habe schon einen Shop auf einer Abo-Plattform. Lohnt sich ein Umzug?',
          a: 'Nicht automatisch. Wenn Sie verkaufen und es funktioniert, lassen wir es so. Reden sollten wir, wenn Sie die Plattform beim SEO einschränkt oder mehr kostet als ein eigener Shop.',
        },
        {
          q: 'Wie viele Produkte kann ich nach dem Launch selbst anlegen?',
          a: 'So viele Sie wollen. Sie bekommen eine Video-Schulung und legen Produkte an, ohne uns anzurufen.',
        },
        {
          q: 'Wie lange dauert der Aufbau?',
          a: '20–30 Arbeitstage für Shop Start, 30–40 für Shop Pro mit Massenimport und Integrationen. Der Termin ist fest und steht im Vertrag.',
        },
        {
          q: 'Wer kümmert sich um Mehrwertsteuer und DSGVO?',
          a: 'Die technische Einrichtung machen wir: Steuersätze, Rechnungen, Richtlinien, Cookie-Banner. Die Buchhaltung bleibt bei Ihrem Steuerberater.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Ein Shop braucht', accent: 'auch Besucher.' },
      services: ['google-ads', 'meta-ads', 'mentenanta'],
      niches: ['shopify', 'woocommerce', 'cofetarie'],
      guidesTitle: 'Ratgeber, bevor Sie einen Onlineshop eröffnen',
      guides: [
        {
          label: 'Firmen-Website oder Onlineshop?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'DSGVO auf einer kleinen Website: was Pflicht ist',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'So eröffnen Sie einen Onlineshop in Rumänien',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Ein Gespräch von 20 Minuten',
    title: 'Ergibt das für Sie Sinn?',
    text: 'Sie sagen uns, was Sie verkaufen, wir sagen Ihnen, ob sich ein Onlineshop in Ihrem Fall lohnt und wie lange es dauern würde. Wenn es sich nicht lohnt, sagen wir Ihnen auch das.',
    label: 'Lassen Sie uns reden',
    message: MESSAGE,
    secondary: linkIn('calc', 'de'),
  },
};
