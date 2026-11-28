/** /de/website-restaurant/: die deutsche Fassung von /creare-site-restaurant/. */
import { pageHref } from '../config';
import { linkIn, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { caseHref, pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe ein Restaurant und hätte gern eine Website mit Online-Bestellung.';

export const restaurantDe: BlockPage = {
  meta: {
    title: 'Website für Restaurants, mit Online-Bestellung | Nova Visio Tech',
    description:
      'Restaurant-Website mit Online-Bestellung: Tagesmenü, Kartenzahlung, Abholung oder Lieferung, Allergene und Firmenrechnungen. Echtes Beispiel: Savoarea Transilvaniei.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Restaurants', href: pageHref('restaurant', 'de') },
  ],
  service: {
    name: 'Website-Erstellung mit Online-Bestellung für Restaurants',
    type: 'Online-Bestellung',
  },
  hero: {
    eyebrow: 'Website für Restaurants und Catering',
    title: 'Website für Restaurants,',
    accent: 'mit Bestellungen direkt bei Ihnen.',
    lead: 'Lieferdienst-Apps bringen Bestellungen, nehmen aber von jeder eine Provision. Eine eigene Website mit Tagesmenü und Kartenzahlung lässt Kunden, die Sie schon kennen, direkt bei Ihnen bestellen.',
    facts: [
      { value: '790 €', label: 'der kleinste Shop: Shop Mini' },
      { value: 'Karte', label: 'Online-Zahlung oder bei Abholung' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'shop',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Echtes Beispiel ansehen', href: caseHref('savoarea', 'de') },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was dazugehört',
      title: { main: 'Was die Website', accent: 'eines Restaurants braucht.' },
      items: [
        {
          title: 'Die Speisekarte, klar und aktuell',
          text: 'Das Tages- oder Wochenmenü mit Fotos und Preisen, auf dem Handy leicht zu lesen.',
        },
        {
          title: 'Bestellung und Zahlung online',
          text: 'Warenkorb, Kartenzahlung (Stripe oder Netopia) oder Barzahlung bei Abholung bzw. Lieferung.',
        },
        {
          title: 'Abholung oder Lieferung',
          text: 'Liefergebiete, Mindestbestellwert und Zeitfenster, vor dem Warenkorb angezeigt.',
        },
        {
          title: 'Allergene bei jedem Gericht',
          text: 'Allergene und Nährwerte neben jedem Gericht, nicht in einem vergessenen PDF.',
        },
        {
          title: 'Für Firmen',
          text: 'Mittagessen ins Büro geliefert und Rechnungen auf die Steuernummer (CUI), mit automatischer Rechnungsstellung beim Paket Shop Pro.',
        },
        {
          tag: 'Wesentlich',
          title: 'Öffnungszeiten und Telefon sichtbar',
          text: 'Wann Sie kochen, wann Sie Bestellungen annehmen und wo man Sie findet, auf jeder Seite.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Echtes Beispiel',
      title: { main: 'Savoarea Transilvaniei:', accent: 'Online-Bestellungen in Hermannstadt.' },
      text: 'Savoarea kocht täglich siebenbürgisches Mittagessen. Auf der Website wählen die Kunden aus dem Tagesmenü, zahlen mit Karte und holen das Essen ab oder lassen es liefern; Firmen bekommen eine Rechnung auf ihre CUI.',
      clients: ['savoarea'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Online-Bestellung,', accent: 'auf bewährten Plattformen.' },
      text: 'Shopify oder WooCommerce: Zahlungen, Bestellungen und Rechnungen laufen von Anfang an, und Speisekarte und Preise ändern Sie selbst.',
      plans: plansOf('magazine', undefined, 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Restaurants', accent: 'uns fragen.' },
      items: [
        {
          q: 'Ich bin schon bei den Lieferdienst-Apps. Brauche ich trotzdem eine Website?',
          a: 'Die Apps bringen Sie vor neue Kunden. Die Website ist für die, die Sie schon kennen und direkt bestellen wollen, ohne die Provision der App, und für Firmen, die eine Rechnung auf ihre CUI wollen.',
        },
        {
          q: 'Kann ich das Tagesmenü selbst ändern?',
          a: 'Ja. Sie bekommen eine Video-Einweisung und ändern Gerichte, Preise und Verfügbarkeit, ohne uns anzurufen.',
        },
        {
          q: 'Wie zahlen die Kunden?',
          a: 'Online mit Karte, über Stripe oder Netopia, oder bar bei Abholung bzw. Lieferung, wie Sie es wählen.',
        },
        {
          q: 'Kann ich Firmenrechnungen automatisch ausstellen?',
          a: 'Ja, beim Paket Shop Pro läuft die Rechnungsstellung automatisch (SmartBill oder Oblio). Bei den kleineren Paketen werden Rechnungen manuell ausgestellt.',
        },
        {
          q: 'Wie lange dauert es?',
          a: '20–30 Arbeitstage für Shop Start, 30–40 für Shop Pro mit Integrationen. Der Termin steht fest und im Vertrag.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Bestellungen,', accent: 'von mehr Orten.' },
      services: ['magazin', 'meta-ads', 'vizibil-local'],
      niches: ['cofetarie', 'hotel', 'pensiune', 'brasov', 'romania'],
      guidesTitle: 'Nützliche Ratgeber',
      guides: [
        {
          label: 'So eröffnen Sie einen Onlineshop in Rumänien',
          href: '/cum-deschizi-un-magazin-online-romania/',
        },
        {
          label: 'Facebook- und Instagram-Werbung für lokale Unternehmen',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        {
          label: 'Google-Bewertungen: wie Sie sie erbitten',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
