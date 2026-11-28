/** /de/shopify-shop-erstellen/: die deutsche Version von /magazin-online-shopify/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { quoteCta } from '../domenii/shared';
import { footnoteOf, linkIn, planByName, plansOf } from './shared';

const mini = planByName('Shop Mini', 'de');

const MESSAGE = 'Hallo! Ich möchte einen Onlineshop auf Shopify. Ich verkaufe: ';

export const shopifyDe: BlockPage = {
  meta: {
    title: 'Shopify-Onlineshop für Rumänien | Nova Visio Tech',
    description: `Ein Shopify-Shop für Rumänien: Zahlungen, Versand mit Sameday oder FAN Courier, Rechnungen in SmartBill oder Oblio, Rechtstexte. Ab ${mini.price}, in 3 Raten.`,
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Onlineshops', href: pageHref('magazin', 'de') },
    { label: 'Shopify', href: pageHref('shopify', 'de') },
  ],
  service: { name: 'Shopify-Onlineshop erstellen', type: 'E-Commerce' },
  hero: {
    eyebrow: 'Onlineshop · Shopify',
    title: 'Ein Onlineshop auf Shopify,',
    accent: 'sauber für Rumänien eingerichtet.',
    lead: 'Shopify kümmert sich um Server, Sicherheit und Updates. Den rumänischen Teil verbinden wir: Rechnungen in SmartBill oder Oblio, Versandetiketten bei Ihrem Kurier, Kartenzahlung und die Seiten, die die Verbraucherschutzbehörde ANPC verlangt. Sie legen Produkte an und sehen die Bestellungen auf dem Handy.',
    facts: [
      { value: mini.price, label: 'Shop Mini, bis zu 30 Produkte' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
      { value: 'RO · EN', label: 'Sofiaman: ein Shopify-Shop in zwei Sprachen' },
    ],
    visual: 'shop',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was wir verbinden',
      title: {
        main: 'Shopify kann verkaufen.',
        accent: 'Wir bringen es zum Verkaufen in Rumänien.',
      },
      text: 'Shopify ist für den amerikanischen Markt gebaut. Ohne die Bausteine unten werden die ersten Bestellungen von Hand erledigt.',
      items: [
        {
          tag: 'Rechnungen',
          title: 'Die Rechnung geht von selbst raus',
          text: 'Über Apps aus dem Shopify App Store (z. B. Fluxsales, Facturier, Expedly) erzeugt eine bezahlte Bestellung die Rechnung in SmartBill, Oblio oder FGO, mit Ihrer eigenen Serie.',
        },
        {
          tag: 'Kuriere',
          title: 'Versandetikett aus der Bestellung',
          text: 'Sameday, FAN Courier, Cargus, GLS oder DPD, mit Ihrem eigenen Kuriervertrag. Der Kunde bekommt die Sendungsnummer per E-Mail.',
        },
        {
          tag: 'Zahlungen',
          title: 'Karte, Nachnahme, Express-Checkout',
          text: 'Kartenzahlung, Nachnahme beim Kurier und, wo verfügbar, Apple Pay und Google Pay. Wir testen sie vor dem Start mit echten Bestellungen.',
        },
        {
          tag: 'Recht',
          title: 'Die gesetzlich vorgeschriebenen Seiten',
          text: 'AGB, Rückgabe innerhalb von 14 Tagen, DSGVO, Cookies und die ANPC-Angaben zur Streitbeilegung, auf Rumänisch geschrieben, nicht maschinell übersetzt.',
        },
        {
          tag: 'Sprache',
          title: 'Checkout auf Rumänisch',
          text: 'Warenkorb, Bestätigungs-E-Mails und Fehlermeldungen, übersetzt und geprüft. Der Kunde stößt beim Bezahlen nicht auf „Shipping address“.',
        },
        {
          tag: 'Google',
          title: 'Produkte in Google Shopping',
          text: 'Ein Produkt-Feed für das Google Merchant Center und ein Katalog für Meta, damit die Anzeigen Produkt und Preis zeigen.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Shopify oder WooCommerce',
      title: { main: 'Auf welcher Plattform', accent: 'sollten Sie bauen?' },
      text: 'Wir arbeiten mit beiden, zum selben Preis. Wir wählen danach, wie Sie arbeiten wollen, nicht danach, was für uns bequemer ist.',
      columns: ['Shopify', 'WooCommerce'],
      rows: [
        {
          label: 'Hosting und Sicherheit',
          values: ['Im Abo enthalten', 'Separat bezahlt'],
        },
        { label: 'Monatliches Plattform-Abo', values: ['Ja', '—'] },
        { label: 'Plugin-Updates', values: ['—', 'Ja, monatlich'] },
        { label: 'Volle Kontrolle über den Code', values: ['—', 'Ja'] },
        { label: 'Verwaltung per Handy-App', values: ['Ja', 'Ja'] },
        { label: 'Gut für den ersten Shop', values: ['Ja', 'Ja'] },
      ],
      note: 'Das Shopify-Abo und kostenpflichtige Apps bezahlen Sie direkt an Shopify und die Anbieter, nicht über uns. Deren Preise stehen auf den Websites der Anbieter.',
    },
    {
      type: 'proof',
      eyebrow: 'Shops auf Shopify',
      title: { main: 'Zwei Shopify-Shops,', accent: 'schon online.' },
      text: 'Sofiaman verkauft Pyjamas und Heimtextilien, auf Rumänisch und Englisch, mit Express-Checkout. OTI verkauft HoReCa-Verbrauchsmaterial in großen Mengen, mit Preisen mit und ohne Mehrwertsteuer.',
      clients: ['sofiaman', 'oti'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Derselbe Preis,', accent: 'auf Shopify oder WooCommerce.' },
      text: 'Das Paket wächst mit der Zahl der Produkte und mit den Automatisierungen.',
      plans: plansOf('magazine', undefined, 'de'),
      split: true,
      footnote: footnoteOf('magazine', 'de'),
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zu Shopify fragt.' },
      items: [
        {
          q: 'Was kostet mich Shopify im Monat?',
          a: 'Das Abo zahlen Sie direkt an Shopify, je nach gewähltem Plan; die aktuellen Preise stehen auf shopify.com. Dazu kommen die Apps für Rechnungen und Versand, die meisten mit einer kleinen Monatsgebühr. Die vollständige Rechnung bekommen Sie im Angebot, bevor Sie unterschreiben.',
        },
        {
          q: 'Wem gehört der Shop?',
          a: 'Ihnen. Das Shopify-Konto läuft auf Ihre Firma, mit Ihrer Karte, und wir arbeiten als Mitarbeiter darin. Wenn wir nicht mehr zusammenarbeiten, entziehen Sie uns den Zugang, und der Shop läuft weiter.',
        },
        {
          q: 'Kann ich meinen Shop von einer anderen Plattform umziehen?',
          a: 'Ja. Produkte, Kunden und Bestellungen lassen sich importieren, und die alten Adressen bekommen eine 301-Weiterleitung, damit Sie Ihre Google-Positionen nicht verlieren.',
        },
        {
          q: 'Kann ich auch in einem anderen Land verkaufen?',
          a: 'Ja. Shopify kann mehrere Sprachen und Währungen im selben Shop. Sofiaman ist auf Rumänisch und Englisch, mit Auswahl von Land und Währung.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Ein Shop braucht', accent: 'auch Besucher.' },
      services: ['magazin', 'google-ads', 'meta-ads'],
      niches: ['woocommerce', 'multilingv', 'refacere-site'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Shopify oder WooCommerce für Rumänien',
          href: '/shopify-sau-woocommerce-romania/',
        },
        {
          label: 'Einen Onlineshop in Rumänien eröffnen',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        {
          label: 'Unternehmenswebsite oder Onlineshop?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, 'Lassen Sie uns Ihren Shop eröffnen.', 'de'),
};
