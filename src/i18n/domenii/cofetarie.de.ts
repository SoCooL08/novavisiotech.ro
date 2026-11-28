/** /de/website-konditorei-cafe/: die deutsche Version von /creare-site-cofetarie-cafenea/. */
import { pageHref } from '../config';
import { linkIn, planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe eine Konditorei / ein Café und hätte gern eine Website.';
const EU =
  'https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation/distance-selling_en';

export const cofetarieDe: BlockPage = {
  meta: {
    title: 'Website für Konditorei oder Café | Nova Visio Tech',
    description:
      'Eine Website für Konditorei oder Café: Tortenbestellung mit Datum und Aufschrift, Gebäck mit Allergenen, die Karte auf dem Handy, Öffnungszeiten und Karte.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Konditoreien und Cafés', href: pageHref('cofetarie', 'de') },
  ],
  service: { name: 'Website-Erstellung für Konditoreien und Cafés', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Konditoreien, Bäckereien und Cafés',
    title: 'Eine Website für Konditoreien,',
    accent: 'mit Tortenbestellungen ohne zehn Anrufe.',
    lead: 'Eine Tortenbestellung braucht fünf Angaben: Datum, Personenzahl, Geschmack, Aufschrift und ein Referenzfoto. Am Telefon geht die Hälfte davon verloren. Auf der Website füllt der Kunde alle aus, und die Bestellung kommt per WhatsApp bei Ihnen an, fertig zum Bestätigen.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Unternehmenswebsite, Paket Start' },
      {
        value: planByName('Shop Mini', 'de').price,
        label: 'mit Online-Bestellung und Zahlung, Shop Mini',
      },
      { value: '14', label: 'Allergene zur Angabe, nach EU-Verordnung 1169/2011' },
    ],
    visual: 'shop',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: { main: 'Was Kunden', accent: 'einer Konditorei suchen.' },
      items: [
        {
          tag: 'Torten',
          title: 'Die Tortenbestellung, Schritt für Schritt',
          text: 'Abholdatum und -zeit, Personenzahl, Geschmack, Aufschrift und Referenzfoto per WhatsApp. Mit klar angegebener Mindestvorlaufzeit.',
        },
        {
          tag: 'Die Vitrine',
          title: 'Das Gebäck, mit Allergenen',
          text: 'Jedes Produkt mit Foto, Preis, Gewicht und Allergenen. Wer eine Nussallergie hat, muss nicht mehr anrufen und fragen.',
        },
        {
          tag: 'Café',
          title: 'Die Karte, auf dem Handy',
          text: 'Kaffee, Getränke, Frühstück, mit Preisen. Sie öffnet sich über den QR-Code am Tisch und wird im CMS geändert, ohne Druckerei.',
        },
        {
          title: 'Veranstaltungen',
          text: 'Candy Bar, Hochzeits- und Tauftorten, Platten fürs Büro: eine Seite mit Ihrem Angebot und ein Anfrageformular.',
        },
        {
          title: 'Öffnungszeiten und Karte',
          text: 'Zeiten nach Wochentag, Adresse, Parken. Bei „Café in der Nähe“ sagen Google-Profil und Website dasselbe.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Was das Gesetz verlangt',
      title: { main: 'Die Allergene,', accent: 'vor der Bestellung.' },
      paragraphs: [
        'Die Verordnung (EU) Nr. 1169/2011 (Art. 14) verlangt, dass beim Fernabsatz von Lebensmitteln die Pflichtangaben, einschließlich der Allergene, verfügbar sind, bevor der Kunde die Bestellung abschließt, nicht erst auf dem Etikett bei der Lieferung.',
        'Deshalb stehen die Allergene auf der Website bei jedem Produkt, neben dem Preis, und ein Produkt lässt sich ohne ausgefüllte Allergene nicht veröffentlichen.',
      ],
      link: { label: 'Fernabsatz, auf der Website der EU-Kommission (Englisch)', href: EU },
    },
    {
      type: 'proof',
      eyebrow: 'Ein echtes Beispiel',
      title: { main: 'Savoarea Transilvaniei,', accent: 'Online-Bestellungen in Hermannstadt.' },
      text: 'Das Tagesmenü mit Allergenen und Nährwerten bei jedem Gericht, Online-Bestellung mit Kartenzahlung, Abholung oder Lieferung.',
      clients: ['savoarea'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Mit oder ohne', accent: 'Online-Bestellung.' },
      text: 'Start, wenn Sie die Präsentation und Tortenbestellungen per WhatsApp wollen, Shop Mini, wenn Sie Warenkorb und Online-Zahlung wollen.',
      plans: [
        ...plansOf('site-uri', ['Start', 'Business'], 'de'),
        ...plansOf('magazine', ['Shop Mini'], 'de'),
      ],
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Konditoreien', accent: 'uns fragen.' },
      items: [
        {
          q: 'Kann ich bei einer Tortenbestellung eine Anzahlung nehmen?',
          a: 'Ja, mit Kartenzahlung im Paket Shop Mini oder mit einem Zahlungslink nach der Bestätigung. Die Anzahlungsregel schreiben Sie selbst auf die Seite.',
        },
        {
          q: 'Kann ich die Produkte in der Vitrine selbst ändern?',
          a: 'Ja. Sie legen Produkt, Foto, Preis und Allergene im CMS an; beim Shop Mini bekommen Sie eine Video-Einweisung.',
        },
        {
          q: 'Brauche ich eine Lieferung?',
          a: 'Nicht unbedingt. Viele Konditoreien starten nur mit Abholung und ergänzen später die Lieferung in der Stadt. Die Website kann beides.',
        },
        {
          q: 'Kann ich die Café-Karte über einen QR-Code anbieten?',
          a: 'Ja. Die Karte ist eine Seite der Website, also ändert sich der QR-Code nicht, wenn Sie die Preise ändern.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Bestellungen,', accent: 'weniger Anrufe.' },
      services: ['magazin', 'social-media', 'vizibil-local'],
      niches: ['restaurant', 'woocommerce', 'hotel'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Unternehmenswebsite oder Onlineshop?',
          href: '/site-prezentare-sau-magazin-online-sibiu/',
        },
        {
          label: 'Facebook- und Instagram-Werbung für lokale Unternehmen',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
