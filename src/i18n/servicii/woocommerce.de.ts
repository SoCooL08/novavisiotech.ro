/** /de/woocommerce-shop-erstellen/: die deutsche Version von /magazin-online-woocommerce/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { linkIn, planByName, plansOf } from './shared';

const mini = planByName('Shop Mini', 'de');

const MESSAGE = 'Hallo! Ich möchte einen Onlineshop auf WooCommerce. Ich verkaufe: ';

export const woocommerceDe: BlockPage = {
  meta: {
    title: 'WooCommerce-Onlineshop mit Wartung | Nova Visio Tech',
    description: `Ein WooCommerce-Shop: volle Kontrolle, Netopia oder Stripe, automatische Etiketten und Rechnungen, Updates und Backups von uns. Ab ${mini.price}, in 3 Raten.`,
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Onlineshops', href: pageHref('magazin', 'de') },
    { label: 'WooCommerce', href: pageHref('woocommerce', 'de') },
  ],
  service: { name: 'WooCommerce-Onlineshop erstellen', type: 'E-Commerce' },
  hero: {
    eyebrow: 'Onlineshop · WooCommerce',
    title: 'Ein Onlineshop auf WooCommerce,',
    accent: 'Ihrer bis zur letzten Datei.',
    lead: 'WooCommerce läuft auf WordPress, auf Ihrem eigenen Hosting: kein Plattform-Abo und keine Grenzen dafür, was sich bauen lässt. Der Preis dieser Freiheit ist die Pflege: Plugins wollen aktualisiert, Backups geprüft werden. Das übernehmen wir, Monat für Monat.',
    facts: [
      { value: mini.price, label: 'Shop Mini, bis zu 30 Produkte' },
      { value: '3', label: 'Zahlungsarten bei Fideliana: Überweisung, Karte, Nachnahme' },
      { value: planByName('Esențial', 'de').price, label: 'im Monat, Basis-Wartung' },
    ],
    visual: 'shop',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Shopify oder WooCommerce?', href: pageHref('shopify', 'de') },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Wann es Sinn ergibt',
      title: { main: 'Wann wir WooCommerce', accent: 'statt Shopify wählen.' },
      text: 'Es ist nicht die „bessere“ Plattform, sondern die passende für bestimmte Shops.',
      items: [
        {
          tag: 'Besondere Bestellungen',
          title: 'Sie verkaufen anders als ein normaler Shop',
          text: 'Ein Tagesmenü mit Bestellzeiten, Preise mit und ohne Mehrwertsteuer, eine Angebotsanfrage neben dem Warenkorb, konfigurierbare Produkte. Auf WordPress lässt sich das ohne die Grenzen einer geschlossenen Plattform bauen.',
        },
        {
          tag: 'Inhalte',
          title: 'Sie haben viel zu erklären',
          text: 'Blog, Ratgeber, lange Kategorieseiten: WordPress ist für Inhalte gemacht. Fideliana hat Ratgeber zu Baggerlöffeln und Zähnen direkt neben den Produkten.',
        },
        {
          tag: 'Kosten',
          title: 'Sie wollen kein Plattform-Abo',
          text: 'Sie bezahlen Hosting und Wartung, kein Monatsabo an die Plattform und ihre Apps. Bei einem großen Shop sieht man den Unterschied übers Jahr.',
        },
        {
          tag: 'Schon auf WordPress',
          title: 'Ihre Website läuft schon auf WordPress',
          text: 'Wir fügen den Shop zu Ihrer bestehenden Website hinzu, nachdem wir geprüft haben, dass altes Theme und alte Plugins ihn nicht bremsen.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Was wir verbinden',
      title: { main: 'Der rumänische Teil,', accent: 'von Anfang an verbunden.' },
      items: [
        {
          tag: 'Zahlungen',
          title: 'Netopia oder Stripe',
          text: 'Kartenzahlung online, Nachnahme, Überweisung für Firmen. Jede Methode wird vor dem Start mit einer echten Bestellung getestet.',
        },
        {
          title: 'Rechnungen in SmartBill oder Oblio',
          text: 'Eine bezahlte Bestellung erzeugt die Rechnung mit Ihrer Serie und schickt sie dem Kunden per E-Mail.',
        },
        {
          title: 'Versandetiketten bei Ihrem Kurier',
          text: 'Fan Courier, Sameday oder Cargus, mit Ihrem eigenen Vertrag, das Etikett direkt aus der Bestellung erzeugt.',
        },
        {
          title: 'Rechtstexte und ANPC',
          text: 'AGB, Rückgabe, DSGVO, Cookies und die ANPC-Verbraucherinformationen, im Shop Mini enthalten.',
        },
        {
          tag: 'Wartung',
          title: 'Updates ohne Überraschungen',
          text: 'Erst ein Backup, dann die Updates von WordPress, WooCommerce und Plugins, dann eine Testbestellung. Nie an Ihrem stärksten Bestelltag.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Shops auf WooCommerce',
      title: { main: 'Zwei WooCommerce-Shops', accent: 'aus Hermannstadt.' },
      text: 'Savoarea Transilvaniei nimmt Bestellungen für das Tagesmenü an, mit Kartenzahlung und den Allergenen bei jedem Gericht. Fideliana verkauft Ausrüstung für Baumaschinen, mit Zahlung per Überweisung, Karte oder Nachnahme.',
      clients: ['savoarea', 'fideliana'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Der Aufbau', accent: 'und die Pflege.' },
      text: 'Der Shop wird einmal bezahlt, auf Wunsch in 3 Raten. Die Wartung ist monatlich und beginnt nach den im Paket enthaltenen Monaten.',
      plans: [
        ...plansOf('magazine', ['Shop Mini', 'Shop Start'], 'de'),
        ...plansOf('mentenanta', ['Parteneriat'], 'de'),
      ],
      footnote:
        'Das WordPress-Hosting bezahlen Sie separat beim Anbieter Ihrer Wahl. Shop Pro (ab 2.290 €), für unbegrenzte Produkte und automatische Rechnungen, steht auf der Preisseite.',
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zu WooCommerce fragt.' },
      items: [
        {
          q: 'Ist WooCommerce kostenlos?',
          a: 'Das Plugin ist kostenlos. Sie bezahlen Hosting, Domain, eventuelle lizenzierte Erweiterungen und die Wartung. Alles steht in unserem Angebot, damit Sie die Kosten für ein ganzes Jahr sehen.',
        },
        {
          q: 'Kann ich auf die Wartung verzichten?',
          a: 'Können Sie, aber ein nicht aktualisierter WordPress-Shop ist das Lieblingsziel automatischer Angriffe. Die ersten Monate Wartung sind im Paket enthalten, danach entscheiden Sie.',
        },
        {
          q: 'Warum sind Ihre Unternehmenswebsites nicht auf WordPress?',
          a: 'Eine Unternehmenswebsite braucht keine Datenbank und keine Plugins, also schreiben wir sie in Code: Sie ist schneller und bietet weniger Angriffsfläche. Ein Shop braucht Warenkorb, Lager und Bestellungen, und dort ist eine bewährte Plattform die richtige Wahl.',
        },
        {
          q: 'Kann ich den Shop später zu Shopify umziehen?',
          a: 'Ja. Produkte und Kunden werden exportiert, und die alten Adressen bekommen eine 301-Weiterleitung. Das ist ein Umzug von ein paar Tagen, kein neuer Shop von null.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Erst der Shop, dann', accent: 'die Kunden.' },
      services: ['magazin', 'mentenanta', 'google-ads'],
      niches: ['shopify', 'refacere-site', 'restaurant'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Shopify oder WooCommerce für Rumänien',
          href: '/shopify-sau-woocommerce-romania/',
        },
        { label: 'WordPress oder programmierte Website?', href: '/wordpress-sau-site-codat/' },
        {
          label: 'Einen Onlineshop in Rumänien eröffnen',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        { label: 'Website-Wartung: warum sie zählt', href: '/mentenanta-site-de-ce-conteaza/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, 'Lassen Sie uns Ihren Shop eröffnen.', 'de'),
};
