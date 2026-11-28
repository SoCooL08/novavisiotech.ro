/** /de/referenzen/ und die Fallstudien (/de/referenzen/<kunde>/): die deutsche Fassung von portofoliu.ts. */
import { pageHref } from './config';
import type { CASE_UI, CaseStudy } from './portofoliu';
import { linkIn } from './servicii/shared';
import type { BlockPage } from './types';

export const TAG_LABELS_DE: Record<string, string> = {
  'Dezvoltare web': 'Webentwicklung',
  SEO: 'SEO',
  eCommerce: 'Shop und Onlinebestellungen',
  'UX/UI': 'UX/UI',
};

export const CASE_UI_DE: typeof CASE_UI = {
  crumb: { label: 'Referenzen', href: pageHref('portfolio', 'de') },
  facts: {
    industry: 'Branche',
    location: 'Ort',
    work: 'Was wir gemacht haben',
    result: 'Das Ergebnis',
    highlight: 'Kurz gesagt',
    collab: 'in Zusammenarbeit',
  },
  live: 'Website live ansehen',
  newTab: '(öffnet in einem neuen Tab)',
  similar: 'Ich will so eine Website',
  similarMessage: (name: string) =>
    `Hallo! Ich habe das Projekt ${name} in Ihren Referenzen gesehen und hätte gern etwas Ähnliches.`,
  features: {
    eyebrow: 'Auf der Website',
    title: { main: 'Was die Website', accent: 'kann.' },
  },
  story: { eyebrow: 'Die Geschichte', title: { main: 'Wie das Projekt', accent: 'begann.' } },
  result: {
    eyebrow: 'Das Ergebnis',
    note: 'Vom Kunden gemeldetes Ergebnis.',
  },
  nav: { aria: 'Weitere Projekte', prev: 'Vorheriges Projekt', next: 'Nächstes Projekt' },
  cta: {
    eyebrow: 'Ihr Projekt',
    title: 'Sie sind als Nächstes dran.',
    text: 'Sagen Sie uns, was Sie vorhaben, und Sie bekommen innerhalb weniger Stunden ein Richtangebot, kostenlos und unverbindlich.',
    label: 'Schreiben Sie uns auf WhatsApp',
  },
};

export const CASES_DE: Record<string, CaseStudy> = {
  savoarea: {
    meta: {
      title: 'Savoarea Transilvaniei: Onlinebestellung | Nova Visio Tech',
      description:
        'Fallstudie: Website mit Onlinebestellung und Kartenzahlung für Savoarea Transilvaniei, ein Restaurant in Hermannstadt mit täglich frisch gekochtem Mittagessen.',
    },
    industry: 'Restaurant, täglich gekochtes Mittagessen',
    location: 'Hermannstadt (Sibiu)',
    summary:
      'Savoarea Transilvaniei kocht in Hermannstadt jeden Tag siebenbürgisches Mittagessen. Auf der Website wählen die Gäste aus dem Tagesmenü, zahlen mit Karte und holen das Essen ab oder lassen es liefern.',
    features: [
      {
        title: 'Tages- und Wochenmenü',
        text: 'Suppen, traditionelle Gerichte und komplette Menüs, mit Allergenen und Nährwerten zu jedem Gericht.',
      },
      {
        title: 'Onlinebestellung',
        text: 'Bestellungen zwischen 12:00 und 18:00, online mit Karte bezahlt oder bar bei Abholung oder Lieferung.',
      },
      {
        title: 'Abholung oder Lieferung',
        text: 'Abholung in der Strada Egalității 16 oder Lieferung in Hermannstadt, kostenlos ab 5 Menüs.',
      },
      {
        title: 'Für Firmen',
        text: 'Mittagessen ins Büro geliefert, Firmenrechnungen per E-Mail und E-Mail-Hinweise mit dem Tagesmenü.',
      },
    ],
  },
  fideliana: {
    meta: {
      title: 'Fideliana: Website mit Produktbestellung | Nova Visio Tech',
      description:
        'Fallstudie: Website für Fideliana in Hermannstadt, Ausrüstung für schwere Maschinen, mit Produkten nach Kategorien und Bestellung im Warenkorb.',
    },
    industry: 'Ausrüstung für schwere Maschinen',
    location: 'Hermannstadt (Sibiu)',
    summary:
      'Fideliana fertigt und liefert Ausrüstung und Teile für Bau-, Landwirtschafts-, Winterdienst- und Logistikmaschinen. Die Website zeigt sie nach Maschinentyp und bringt Bestellungen direkt über die Seite.',
    features: [
      {
        title: 'Produkte nach Maschinentyp',
        text: 'Bagger, Radlader, Traktoren, Lkw, Geländewagen und Stapler, jeweils mit ihrer Ausrüstung: Schaufeln, Schneeschilde, Schnellwechsler.',
      },
      {
        title: 'Bestellung im Warenkorb',
        text: 'Ein Warenkorb, mit Zahlung per Überweisung, Karte oder Nachnahme und Lieferung in ganz Rumänien.',
      },
      {
        title: 'Angebotsanfrage und WhatsApp',
        text: 'Angebotsformular, WhatsApp, Telefon und E-Mail, für Kunden, die zuerst sprechen wollen.',
      },
      {
        title: 'Partner, Aktionen, Blog',
        text: 'Seiten für Partnermarken, Aktionen, Neuigkeiten und Ratgeber zu Schaufeln und Zahnsystemen.',
      },
    ],
  },
  oti: {
    meta: {
      title: 'OTI: Onlineshop für Gastro-Bedarf | Nova Visio Tech',
      description:
        'Fallstudie: Onlineshop OTI für Gastronomie- und Haushaltsbedarf, gebaut für große Bestellmengen, mit Preisen mit und ohne MwSt. und Mengenrabatten.',
    },
    industry: 'Gastronomie- und Haushaltsbedarf',
    location: 'Rumänien',
    summary:
      'OTI verkauft online Bedarf für Gastronomie und Haushalt: Papier, Einwegverpackungen, Säcke und Reinigungsmittel. Der Shop ist für große Bestellmengen gebaut.',
    features: [
      {
        title: 'Preise mit und ohne MwSt.',
        text: 'Jedes Produkt zeigt den Preis mit und ohne MwSt., den Bestand und die Menge, und in den Warenkorb geht es direkt aus der Liste.',
      },
      {
        title: 'Mengenrabatte',
        text: '3 %, 5 % und 10 % Rabatt ab 500, 1.000 und 2.000 Lei ohne MwSt., dazu Treuepunkte.',
      },
      {
        title: 'Konto, Favoriten, Verlauf',
        text: 'Kundenkonto, Favoritenliste, zuletzt angesehene Produkte und Newsletter.',
      },
      {
        title: 'Lieferung und Rechtliches',
        text: 'Klar angezeigter Mindestbestellwert, Lieferung in 1–2 Arbeitstagen und alle rechtlichen Seiten: Rückgabe, Garantie, AGB.',
      },
    ],
  },
  sonnenhaus: {
    meta: {
      title: 'Sonnenhaus: Website für eine Pension | Nova Visio Tech',
      description:
        'Fallstudie: Website für die Pension Sonnenhaus in Marpod bei Hermannstadt, mit Zimmern, Galerie, Karte und Buchung per WhatsApp.',
    },
    industry: 'Pension mit Pool',
    location: 'Marpod, Kreis Sibiu',
    summary:
      'Sonnenhaus ist eine Pension mit beheiztem Pool in Marpod, etwa 30 km von Hermannstadt entfernt. Die Website zeigt Zimmer, Ausstattung und Umgebung und leitet Buchungsanfragen direkt zu WhatsApp.',
    features: [
      {
        title: 'Zimmer und Preise',
        text: 'Doppelzimmer Superior, Zweibettzimmer und Miete des ganzen Hauses für 10–14 Personen, mit Preisen, Frühstück und Hausregeln.',
      },
      {
        title: 'Buchung per WhatsApp',
        text: 'Die Buchungsbuttons öffnen WhatsApp, und eine Buchung wird mit 50 % Anzahlung bestätigt.',
      },
      {
        title: 'Galerie und Ausstattung',
        text: 'Galerie nach Kategorien: Zimmer, Wohnzimmer mit Kamin, Küche, Pool, Hof und Pavillon.',
      },
      {
        title: 'Karte und Ausflugsziele',
        text: 'Interaktive Karte des Harbachtals und der Sehenswürdigkeiten in der Nähe, nach Fahrzeit: Altstadt von Hermannstadt, ASTRA, Bâlea-See.',
      },
      {
        title: 'Bewertungen und Fragen',
        text: 'Bewertungen von Google, Booking.com und TripAdvisor, dazu Antworten zu Haustieren, Anfahrt und dem Pool im Winter.',
      },
    ],
  },
  sofiaman: {
    meta: {
      title: 'Sofiaman: Onlineshop für Pyjamas | Nova Visio Tech',
      description:
        'Fallstudie: Onlineshop Sofiaman für Pyjamas und Loungewear, mit Größentabelle, Bewertungen und schnellem Checkout.',
    },
    industry: 'Pyjamas und Loungewear',
    location: 'Târgu Neamț, Kreis Neamț',
    summary:
      'Sofiaman verkauft online Pyjamas, Loungewear und Heimtextilien und hat auch Ladengeschäfte. Der Onlineshop führt Besucher schnell vom Produkt zur Bestellung.',
    features: [
      {
        title: 'Kollektionen und Kategorien',
        text: 'Pyjamas, Nachthemden, Bademäntel, Hausschuhe, Bettwäsche, Decken und Kerzen, dazu Saisonkollektionen und Neuheiten.',
      },
      {
        title: 'Größentabelle und Bewertungen',
        text: 'Größentabelle, große Größen, Noten und Produktbewertungen, Bestseller und schnelles Hinzufügen zum Warenkorb.',
      },
      {
        title: 'Zahlung und Lieferung',
        text: 'Karte, Apple Pay, Google Pay und Shop Pay; Lieferung über mehrere Versanddienste und an Paketstationen, ab einem bestimmten Betrag kostenlos.',
      },
      {
        title: 'Rückgabe und Ladengeschäfte',
        text: 'Rückgabe innerhalb von 30 Tagen, kostenlos in den Läden, und eine Seite mit den Ladengeschäften.',
      },
      {
        title: 'Rumänisch und Englisch',
        text: 'Website auf Rumänisch und Englisch, mit Auswahl von Land und Währung.',
      },
    ],
  },
  maisonducil: {
    meta: {
      title: 'Maison Ducil Thailand: zweisprachige Website | NVT',
      description:
        'Fallstudie: Website auf Thai und Englisch für Maison Ducil in Bangkok, eine Schule für Wimpernverlängerung, mit Onlinekursen, Produkten und Kontakt über LINE.',
    },
    industry: 'Kurse und Produkte für Wimpernverlängerung',
    location: 'Bangkok, Thailand',
    summary:
      'Maison Ducil ist eine Schule für Wimpernverlängerung in Bangkok, die auch aus Frankreich importierte Produkte verkauft. Die Website ist auf Thai und Englisch und sammelt Anmeldungen für die Onlinekurse.',
    features: [
      {
        title: 'Thai und Englisch',
        text: 'Zwei Sprachversionen, für Kunden in Thailand und für internationale.',
      },
      {
        title: 'Onlinekurse und Warteliste',
        text: 'Drei Onlinekurse (Verlängerung, Wimpernlifting, Klebstoffchemie), mit Formular für die Warteliste.',
      },
      {
        title: 'Produkte, mit Vergleich',
        text: 'Kleber, Pinzetten, Wimpern und Zubehör, mit einem Vergleich von drei Klebern nach Trocknungszeit; gekauft wird im offiziellen Shop auf Shopee.',
      },
      {
        title: 'Kontakt über LINE',
        text: 'LINE (die in Thailand genutzte Messenger-App), Telefon und E-Mail, dazu soziale Netzwerke und Newsletter.',
      },
    ],
  },
  metas: {
    meta: {
      title: 'Metas Automobile: Website für Autohändler | Nova Visio Tech',
      description:
        'Fallstudie: Website für Metas Automobile, Gebrauchtwagenhändler in Hermannstadt, mit Fahrzeugbestand, Autokredit, Inzahlungnahme und Preis- oder Probefahrtanfragen.',
    },
    industry: 'Gebrauchtwagenhandel',
    location: 'Hermannstadt (Sibiu)',
    summary:
      'Metas Automobile verkauft Gebrauchtwagen in Hermannstadt und holt Autos auf Bestellung aus Deutschland und dem übrigen Europa. Die Website stellt den Bestand nach vorn und führt Besucher zur Preisanfrage oder Probefahrt.',
    features: [
      {
        title: 'Der Fahrzeugbestand',
        text: 'Jedes Auto hat seine eigene Seite: Preis in Euro, Baujahr, Kraftstoff, Leistung, Kilometerstand und Motor.',
      },
      {
        title: 'Autokredit',
        text: 'Finanzierung über Partner (TBI Bank, Mogo), mit Laufzeiten bis zu 60 Monaten.',
      },
      {
        title: 'Inzahlungnahme und Import auf Bestellung',
        text: 'Das alte Auto kann bewertet und als Anzahlung genommen werden, und Autos lassen sich auf Bestellung aus Europa holen.',
      },
      {
        title: 'Preisanfrage und Probefahrt',
        text: 'Formulare für Preisanfrage und Probefahrttermin, dazu WhatsApp und Preise in EUR oder RON.',
      },
    ],
  },
  drsava: {
    meta: {
      title: 'Dr. Sava Lidia: Website für Zahnarztpraxis | Nova Visio Tech',
      description:
        'Fallstudie: Firmen-Website für die Zahnarztpraxis Dr. Sava Lidia in Hermannstadt, mit Infos zur Abrechnung über die Krankenkasse, Galerie und Blog.',
    },
    industry: 'Zahnarztpraxis',
    location: 'Hermannstadt (Sibiu)',
    summary:
      'Die Praxis von Dr. Lidia Sava in Hermannstadt setzt auf Vorsorge und auf Kinder und junge Patienten. Die Website stellt die Praxis vor und erklärt, welche Leistungen die staatliche Krankenkasse (CAS) übernimmt.',
    features: [
      {
        title: 'Die Praxis',
        text: 'Über die Ärztin, die Praxis und die Betreuung junger Patienten, mit Fokus auf Vorsorge und Mundhygiene.',
      },
      {
        title: 'Abrechnung über die CAS',
        text: 'Welche zahnärztlichen Leistungen die Krankenkasse Sibiu (CAS) übernimmt.',
      },
      {
        title: 'Fotogalerie',
        text: 'Fotos der Praxis, des Sterilisationsraums und der Geräte.',
      },
      {
        title: 'Blog für Patienten',
        text: 'Artikel für Patienten, verlinkt von den Hauptseiten.',
      },
    ],
  },
  arulash: {
    meta: {
      title: 'Arulash Academy: Website für Wimpernakademie | NVT',
      description:
        'Fallstudie: Website für die AruLash Academy in Mangalia, Kurse für Wimpernverlängerung, mit Arbeiten, Bewertungen und Terminbuchung.',
    },
    industry: 'Akademie für Wimpernverlängerung',
    location: 'Mangalia',
    summary:
      'Die AruLash Academy ist die Akademie für Wimpernverlängerung von Andreea Ruican in Mangalia, mit Online- und Präsenzkursen. Die Website stellt Kurse und Arbeiten vor und führt Kursteilnehmerinnen zur Terminbuchung.',
    features: [
      {
        title: 'Die Kurse im Detail',
        text: 'Der Kurs Basic 1–4D (5 Tage, Gruppen von höchstens 3) und der Einzelkurs zur Vertiefung, mit allem, was man lernt.',
      },
      {
        title: 'Arbeiten',
        text: 'Galerie mit Arbeiten und Auszeichnungen, dazu die Wimpernstile: natürlich, soft und kreative Effekte.',
      },
      {
        title: 'Bewertungen und Fragen',
        text: 'Meinungen der Kursteilnehmerinnen und Antworten zu Einsteigern, Dauer, Modellen und Unterstützung nach dem Kurs.',
      },
      {
        title: 'Termin mit einem Klick',
        text: 'Die Buttons „Termin buchen“ und „Schreib mir“ führen direkt in die Instagram-Nachrichten, wo die Termine vereinbart werden.',
      },
    ],
  },
};

export const portofoliuDe: BlockPage = {
  meta: {
    title: 'Referenzen: Websites, Shops und Apps | Nova Visio Tech',
    description:
      'Echte Projekte von Nova Visio Tech: Websites und Onlineshops für Firmen in Hermannstadt, Rumänien und Thailand, dazu unsere Apps Mai e loc? und Azi Pot.',
  },
  crumbs: [{ label: 'Referenzen', href: pageHref('portfolio', 'de') }],
  hero: {
    eyebrow: 'Webdesign-Referenzen · Hermannstadt (Sibiu)',
    title: 'Unsere Arbeit,',
    accent: 'Ihre Ergebnisse.',
    lead: 'Wir sammeln keine schönen Websites um ihrer selbst willen. Ob ein Onlineshop, der verkauft, oder eine Firmen-Website, die Anfragen bringt: Jedes Projekt beginnt mit einer einfachen Frage: Wie bringen wir mehr Kunden?',
    facts: [
      { value: '9', label: 'umgesetzte Projekte' },
      { value: '2', label: 'eigene Apps, öffentlich gebaut' },
      { value: 'RO · TH', label: 'Kunden in Rumänien und Thailand' },
    ],
    primary: {
      label: 'Angebot anfragen',
      message: 'Hallo! Ich habe Ihre Referenzen gesehen und möchte so eine Website.',
    },
    secondary: { label: 'Preise ansehen', href: pageHref('pricing', 'de') },
  },
  blocks: [
    {
      type: 'proof',
      id: 'proiecte',
      eyebrow: 'Projekte',
      title: { main: 'Jedes Projekt,', accent: 'mit seiner Geschichte.' },
      text: 'Tippen Sie auf ein Projekt, um zu sehen, was es kann. Die ersten zwei sind unsere eigenen Apps, in Entwicklung.',
      clients: [
        'savoarea',
        'fideliana',
        'oti',
        'sonnenhaus',
        'maisonducil',
        'sofiaman',
        'metas',
        'drsava',
        'arulash',
      ],
      apps: ['mai-e-loc', 'azi-pot'],
      internal: true,
      filters: {
        all: 'Alle',
        aria: 'Projekte filtern',
        options: [
          { label: 'Apps', kind: 'app' },
          { label: 'Firmen-Websites', kind: 'site' },
          { label: 'Shops und Onlinebestellungen', kind: 'shop' },
        ],
      },
    },
    {
      type: 'steps',
      eyebrow: 'So arbeiten wir',
      title: { main: 'Jedes Projekt,', accent: 'derselbe Standard.' },
      steps: [
        {
          title: 'Wir verstehen das Geschäft',
          text: 'Ziele, Zielgruppe, Konkurrenz. Wir legen fest, was „Erfolg“ heißt, bevor wir etwas bauen.',
        },
        {
          title: 'Wir bauen mit Plan',
          text: 'Design und Entwicklung nach Ihrer Identität, gemacht für Tempo und für Anfragen vom ersten Tag an.',
        },
        {
          title: 'Wir gehen live und messen',
          text: 'Wir stellen die Website online, richten das Tracking ein und sehen anhand von Daten, was funktioniert.',
        },
        {
          title: 'Wir passen laufend an',
          text: 'Wir stärken, was Kunden bringt, und streichen, was Geld verbrennt. Wachstum ist ein Prozess.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Warum wir',
      title: { main: 'Was unsere Kunden', accent: 'bekommen.' },
      items: [
        {
          title: 'Direkte Kommunikation',
          text: 'Sie sprechen direkt mit dem, der Ihr Projekt baut. Ohne Zwischenhändler, ohne Stille Post.',
        },
        {
          title: 'Tempo und technische Qualität',
          text: 'Schnelle Websites, optimiert für Google und das Handy. Die Technik wird ernst genommen, nicht „auf später“ verschoben.',
        },
        {
          title: 'Support nach dem Launch',
          text: 'Wir verschwinden nach der Übergabe nicht. Wir bleiben in der Nähe, mit Wartung und Anpassungen bei Bedarf.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Leistungen',
      title: { main: 'Was wir', accent: 'für Sie tun können.' },
      services: ['web-design', 'magazin', 'google-ads'],
    },
  ],
  cta: {
    eyebrow: 'Ihr Projekt',
    title: 'Sie sind als Nächstes dran.',
    text: 'Sagen Sie uns, was Sie vorhaben, und Sie bekommen ein kostenloses, unverbindliches Angebot.',
    label: 'Angebot anfragen',
    message: 'Hallo! Ich habe Ihre Referenzen gesehen und möchte so eine Website.',
    secondary: linkIn('prices', 'de'),
  },
};
