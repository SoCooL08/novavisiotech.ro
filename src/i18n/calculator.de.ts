/** /de/website-kostenrechner/: die deutsche Fassung von calculator.ts (gleiche Felder, gleiche Paketschlüssel). */
import { pageHref } from './config';
import type { CalculatorContent } from './calculator';

export const calculatorDe: CalculatorContent = {
  meta: {
    title: 'Kostenrechner für Website und Onlineshop | Nova Visio Tech',
    description:
      'Finden Sie in 1 Minute heraus, was Ihre Website oder Ihr Onlineshop kostet: Seiten und monatliche Leistungen wählen, Preis sehen, auf einmal oder in 3 Raten.',
  },
  crumb: { label: 'Preisrechner', href: pageHref('calculator', 'de') },
  hero: {
    eyebrow: 'Preisrechner · 1 Minute',
    title: 'Was kostet',
    accent: 'Ihre Website?',
    lead: 'Wählen Sie, was Sie brauchen, und sehen Sie sofort den Preis, direkt aus unseren Paketen, auf einmal oder in 3 zinslosen Raten. Dann schicken Sie uns Ihre Konfiguration per WhatsApp und bekommen das schriftliche Angebot.',
  },
  title: 'Der Preisrechner',
  noscript: 'Der Rechner braucht JavaScript. Alle Preise finden Sie auch auf der',
  kind: {
    eyebrow: 'Was wir bauen',
    title: 'Was brauchen Sie?',
    options: [
      {
        id: 'site',
        label: 'Unternehmenswebsite',
        text: 'Von Grund auf programmiert: schnell und sicher.',
        from: 'Landing',
      },
      {
        id: 'shop',
        label: 'Onlineshop',
        text: 'Auf Shopify oder WooCommerce.',
        from: 'Shop Mini',
      },
      {
        id: 'none',
        label: 'Ich habe schon eine Website',
        text: 'Nur Werbung, Social Media oder Wartung.',
      },
    ],
  },
  size: {
    eyebrow: 'Wie groß',
    site: {
      title: 'Wie viele Seiten?',
      options: [
        { plan: 'Landing', label: 'Eine Seite' },
        { plan: 'Start', label: 'Bis zu 3 Seiten' },
        { plan: 'Business', label: '4–8 Seiten' },
        { plan: 'Premium', label: 'Mehr als 8 Seiten' },
      ],
      features: [
        { id: 'cms', plan: 'Business', label: 'Ich bearbeite die Texte selbst' },
        { id: 'blog', plan: 'Business', label: 'Blog / Artikel' },
        { id: 'pixel', plan: 'Business', label: 'Analytics und Google- / Meta-Pixel' },
        { id: 'limbi', plan: 'Premium', label: 'Mehrere Sprachen (RO / EN / DE)' },
        {
          id: 'custom',
          plan: 'Premium',
          label: 'Individuelle Funktionen (Buchungen, Berechnungen)',
        },
      ],
    },
    shop: {
      title: 'Wie viele Produkte?',
      options: [
        { plan: 'Shop Mini', label: 'Bis zu 30' },
        { plan: 'Shop Start', label: 'Bis zu 50' },
        { plan: 'Shop Pro', label: 'Mehr als 50' },
      ],
      features: [
        { id: 'curieri', plan: 'Shop Start', label: 'Mehrere Versanddienste' },
        { id: 'plati', plan: 'Shop Pro', label: 'Mehrere Zahlungsarten' },
        { id: 'variante', plan: 'Shop Pro', label: 'Varianten: Größen, Farben' },
        { id: 'facturi', plan: 'Shop Pro', label: 'Automatische Rechnungsstellung' },
        { id: 'cont', plan: 'Shop Pro', label: 'Kundenkonto, Gutscheine' },
      ],
    },
    featuresTitle: 'Was soll sie noch können?',
    featureFrom: 'ab {plan}',
    ladderAria: 'Das passende Paket',
    yours: 'Ihr Paket',
  },
  monthly: {
    eyebrow: 'Monatlich',
    title: 'Möchten Sie monatlich noch etwas?',
    none: 'Nein',
    rows: [
      {
        id: 'care',
        label: 'Wartung',
        text: 'Backup, Sicherheit, Überwachung; bei den größeren Paketen auch Stunden für Änderungen.',
        plans: ['Esențial', 'Parteneriat', 'Business+'],
      },
      {
        id: 'ads',
        label: 'Werbung',
        text: 'Unser Honorar. Das Werbebudget zahlen Sie direkt an Google oder Meta.',
        plans: ['Google Ads', 'Meta Ads', 'Google + Meta'],
      },
      {
        id: 'social',
        label: 'Social Media',
        text: 'Reels und Beiträge auf Instagram und Facebook, bei den größeren Paketen mit Dreh.',
        plans: ['Social Light', 'Social', 'Social + Comunitate'],
      },
    ],
    extrasTitle: 'Einmalig',
    extras: [
      {
        id: 'local',
        plan: 'Vizibil Local',
        label: 'Lokale Sichtbarkeit',
        text: 'Ihr Google-Profil sauber eingerichtet, Bewertungen und der ChatGPT-Test.',
      },
    ],
  },
  pay: {
    eyebrow: 'Zahlung',
    title: 'Wie zahlen Sie?',
    full: { label: 'Auf einmal', text: 'Eine einzige Zahlung, bei Vertragsabschluss.' },
    split: { label: 'In 3 Raten', text: 'Anzahlung, zum Launch, nach 30 Tagen. Ohne Zinsen.' },
  },
  receipt: {
    eyebrow: 'Ihre Konfiguration',
    now: 'Jetzt',
    monthly: 'Monatlich',
    perMonth: '/ Monat',
    empty: 'Wählen Sie mindestens eine Leistung, dann erscheint hier der Preis.',
    whatsapp: 'Per WhatsApp senden',
    form: 'Über das Formular',
    copy: 'Link kopieren',
    copied: 'Link kopiert',
    note: 'Die Preise sind dieselben wie auf der',
    noteLink: { label: 'Preisseite', href: pageHref('pricing', 'de') },
    noteAfter:
      '; das endgültige Angebot legen wir nach einem kurzen Gespräch fest. Getrennt zahlen Sie nur, was auf Ihren Namen läuft: die Domain (meist unter 15 €/Jahr), das Werbebudget und bei Shops das Shopify-Abo, falls Sie Shopify wählen.',
    pill: 'Angebot',
  },
  faq: {
    eyebrow: 'Fragen',
    title: { main: 'Zum', accent: 'Rechner.' },
    own: [
      {
        q: 'Ist der Preis im Rechner der endgültige?',
        a: 'Es ist der Preis der Pakete von der Preisseite, für das, was Sie gewählt haben. Das endgültige Angebot legen wir nach einem kurzen Gespräch fest, in dem wir schauen, welche Texte, Fotos und Funktionen Sie schon haben. Brauchen Sie etwas, das nicht im Paket steckt, nennen wir Ihnen den Preis vorher, schriftlich.',
      },
      {
        q: 'Warum ändert sich das Paket, wenn ich eine Funktion anhake?',
        a: 'Jede Funktion ist ab einem bestimmten Paket enthalten: der Blog und die Textbearbeitung ab Business, mehrere Sprachen ab Premium. Der Rechner wählt das kleinste Paket, das alle hat, damit Sie nicht für Ungenutztes zahlen.',
      },
    ],
    fromPricing: [
      'Kann ich in Raten zahlen?',
      'Ist das Werbebudget im Kampagnenpreis enthalten?',
      'Gibt es versteckte Kosten?',
    ],
  },
  cta: {
    eyebrow: 'Sie wissen nicht, was Sie wählen sollen?',
    title: 'Lassen Sie uns reden',
    text: 'Sagen Sie uns, was Sie machen und wo Sie hinwollen, und wir sagen Ihnen ehrlich, welches Paket Sinn ergibt, auch wenn es das kleinste ist.',
    message:
      'Hallo! Ich habe den Preisrechner gesehen und hätte gern einen Rat: Welches Paket passt zu mir?',
  },
  schema: {
    name: 'Website-Kostenrechner',
    description:
      'Kostenloser Rechner für den Preis einer Unternehmenswebsite oder eines Onlineshops, mit Wartung, Werbung und Social Media, auf einmal oder in 3 Raten.',
  },
  bundles: [
    { plan: 'Lansare', kinds: ['site'], upTo: 'Start', ads: ['Google Ads', 'Meta Ads'] },
    { plan: 'Creștere', kinds: ['site'], upTo: 'Business' },
  ],
  formService: {
    site: 'web-design',
    shop: 'magazin',
    'Google Ads': 'google-ads',
    'Meta Ads': 'meta-ads',
    'Google + Meta': 'google-ads',
    social: 'social-media',
    care: 'mentenanta',
    local: 'vizibil-local',
  },
  client: {
    money: '{x} €',
    perMonth: '{x} / Monat',
    now: 'Jetzt',
    thousands: '.',
    from: 'ab {x}',
    site: 'Website · {plan}',
    shop: 'Shop · {plan}',
    why: 'für: {list}',
    included1: 'erster Monat in {plan} enthalten',
    includedN: 'die ersten {n} Monate in {plan} enthalten',
    adsBudget: '+ das Werbebudget, direkt bezahlt (empfohlenes Minimum {x}/Monat)',
    socialMin: 'Mindestlaufzeit {n} Monate',
    split: 'danach {n} × {x}',
    splitSteps: ['Bei Vertragsabschluss', 'Zum Launch', 'Nach 30 Tagen'],
    onRequest: 'Bei {plan} legen wir die Raten im Angebot fest.',
    deposit: 'Anzahlung',
    bundle: {
      eyebrow: 'Günstiger',
      title: 'Mit Website inklusive: {plan}',
      text: '{setup} jetzt + {monthly} / Monat, Vertrag über {n} Monate. Am Ende gehört die Website Ihnen.',
      year: 'Im ersten Jahr: {bundle} statt {separate}, ohne Wartung und ohne Werbebudget.',
      yearFrom:
        'Im ersten Jahr: {bundle} statt mindestens {separate}, ohne Wartung und ohne Werbebudget.',
      care: 'Wartung und Hosting',
      show: 'Diese Variante anzeigen',
      hide: 'Zurück zur getrennten Zahlung',
      line: 'Komplettpaket {plan}',
      setup: '{x} Einrichtung',
      sub: 'Vertrag über {n} Monate, Website, Wartung und Werbung inklusive',
      included: 'inklusive',
      pay: 'Die Einrichtung wird bei Vertragsabschluss bezahlt, danach monatlich.',
    },
    message: {
      intro: 'Hallo! Ich habe den Preisrechner auf Ihrer Website benutzt:',
      split: 'in 3 Raten: {deposit} Anzahlung + {rest}',
      total: 'Gesamt: {now} jetzt',
      totalMonthly: ' + {monthly} / Monat',
      link: 'Die Konfiguration: {url}',
      outro: 'Können wir über das Angebot sprechen?',
    },
    live: 'Jetzt: {now}. Monatlich: {monthly}.',
  },
};
