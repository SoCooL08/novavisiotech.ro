/** /de/website-produktionsbetrieb/: die deutsche Fassung von /creare-site-firma-productie/. */
import { pageHref } from '../config';
import { linkIn } from '../servicii/shared';
import type { BlockPage } from '../types';
import { auditCta, monthlyPlans } from './shared';

const MESSAGE =
  'Hallo! Ich habe einen Produktionsbetrieb und hätte gern eine kostenlose Analyse meiner Website.';

export const productieDe: BlockPage = {
  meta: {
    title: 'Website für Produktionsbetriebe in Hermannstadt | Nova Visio Tech',
    description:
      'Website für Produktionsbetriebe: eine Seite pro Fertigungsschritt, ausgeführte Arbeiten mit echten Fotos, ein Kapazitätsblatt. Bestehen Sie die Prüfung Ihres B2B-Kunden.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Produktionsbetriebe', href: pageHref('productie', 'de') },
  ],
  service: { name: 'Website-Erstellung für Produktionsbetriebe', type: 'B2B-Webdesign' },
  hero: {
    eyebrow: 'Industrielle Produktion · Hermannstadt (Sibiu) und Kronstadt (Brașov)',
    title: 'Website für Produktionsbetriebe,',
    accent: 'die den Filter des B2B-Kunden besteht.',
    lead: 'In der Industrie verlieren Sie Aufträge nicht beim Preis, sondern bevor es zum Preis kommt. Der Einkäufer bekommt drei Lieferanten, sucht sie der Reihe nach und streicht den, der sich nicht schnell überprüfen lässt. Findet er über Sie nur eine CUI auf einem Firmenverzeichnis, sind Sie raus aus dem Gespräch, ohne es zu merken.',
    facts: [
      { value: '1 Seite', label: 'pro Fertigungsschritt' },
      { value: '10 Tage', label: 'Arbeitstage, Basisversion' },
      { value: '30 Tage', label: 'Garantie: wir erstatten die Einrichtung' },
    ],
    visual: 'build',
    primary: { label: 'Kostenlose Analyse anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'table',
      eyebrow: 'Die Prüfung',
      title: { main: 'Was ein Einkäufer prüft,', accent: 'bevor er ein Angebot anfragt.' },
      columns: ['Wie wichtig'],
      highlight: 0,
      rows: [
        { label: 'Hat eine eigene Website', values: ['Ja / Nein'] },
        { label: 'Man sieht, was Sie genau herstellen', values: ['Entscheidend'] },
        { label: 'Ausgeführte Arbeiten, mit Fotos', values: ['Entscheidend'] },
        { label: 'Ausstattung und Kapazität', values: ['Wichtig'] },
        { label: 'Zertifizierungen, falls vorhanden', values: ['Wichtig'] },
        { label: 'Wen man für ein Angebot anruft', values: ['Entscheidend'] },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Wie er entscheidet',
      title: { main: 'Wie ein Industriekunde', accent: 'entscheidet.' },
      text: 'Nicht wie ein Verbraucher. Er kauft nicht spontan und lässt sich nicht von Animationen beeindrucken. Er durchläuft einen Prozess:',
      items: [
        {
          tag: 'Schritt 1',
          title: 'Er hat einen Bedarf und sucht Lieferanten',
          text: 'Bei Google, mit Fachbegriffen: „geschweißte Metallkonstruktionen“, „Laserschneiden Blech“, „Stahlhallen Hermannstadt“. Enthält Ihre Website diese Wörter nicht, existieren Sie in diesem Schritt nicht.',
        },
        {
          tag: 'Schritt 2',
          title: 'Er öffnet ein paar Websites und streicht schnell',
          text: 'Er sucht den Beweis, dass Sie ausführen können, was er braucht. Eine alte oder leere Website bedeutet Risiko, und mit dem Geld der Firma geht er kein Risiko ein.',
        },
        {
          tag: 'Schritt 3',
          title: 'Er sucht Arbeiten wie seine',
          text: 'Er will keine „umfangreiche Erfahrung“. Er will sehen, dass Sie genau dieses Teil, genau diese Konstruktion schon gebaut haben. Fotos aus Ihrer Halle schlagen jeden Text.',
        },
        {
          tag: 'Schritt 4',
          title: 'Er fragt bei denen an, die übrig sind',
          text: 'Meist bei zwei Lieferanten. Hier beginnt die Preisverhandlung, aber nur, wenn Sie die ersten drei Schritte bestanden haben.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Das bekommen Sie',
      title: { main: 'Was er üblicherweise findet', accent: 'und was er bei Ihnen findet.' },
      bad: {
        title: 'Auf den meisten Websites',
        items: [
          '„Metallbearbeitung“, ohne Details',
          'Stockfotos',
          'Nichts zu Maschinen oder Abmessungen',
          'Zertifizierungen tauchen nirgends auf',
          'Ein anonymes Formular',
        ],
      },
      good: {
        title: 'Auf Ihrer Website',
        items: [
          'Eine Seite pro Fertigungsschritt: Laserschneiden, Abkanten, MIG/TIG-Schweißen, Sandstrahlen, Lackieren',
          'Ausgeführte Arbeiten, nach Projektart, mit Fotos aus der Halle',
          'Kapazitätsblatt: Ausstattung, Maximalabmessungen, Materialien',
          'Zertifizierungen (EN 1090, ISO 9001), falls vorhanden',
          'Der Ansprechpartner mit Name und Telefon, plus Angebotsanfrage mit angehängter Zeichnung',
        ],
      },
    },
    {
      type: 'proof',
      eyebrow: 'Wir haben mit einem Hersteller gearbeitet',
      title: { main: 'Wir wissen, was', accent: 'ein technischer Kunde sucht.' },
      text: 'Wir haben die Website für Fideliana geliefert, die Ausrüstung für schwere Maschinen herstellt, mit Produkten nach Maschinentyp und Bestellung aus dem Warenkorb. Wir kennen den Unterschied zwischen „Metallkonstruktionen“ und dem, was ein Kunde sucht, der ein bestimmtes Teil braucht.',
      clients: ['fideliana'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    monthlyPlans(
      'Das Paket Wachstum hat 5–8 Seiten, genug für eine Seite pro Fertigungsschritt, plus Google- und Meta-Werbung.',
      'de',
    ),
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Hersteller', accent: 'uns fragen.' },
      items: [
        {
          q: 'Meine Kunden kommen über Empfehlungen. Brauche ich eine Website?',
          a: 'Die Empfehlung bringt Sie ins Gespräch, die Website hält Sie darin. Auch wenn Sie jemand empfiehlt, sucht der Einkäufer Sie, bevor er anruft, und was er dann findet, entscheidet, ob er anruft.',
        },
        {
          q: 'Ich habe keine guten Fotos aus der Halle.',
          a: 'Wir machen sie. Fotografie vor Ort ist in den größeren Paketen enthalten, und in der Industrie ist das der Teil, der am meisten zählt.',
        },
        {
          q: 'Wie lange dauert es?',
          a: '10 Arbeitstage für die Basisversion, 15–20 für eine komplette Website, mit Portfolio und Seiten pro Fertigungsschritt. Der Termin steht fest.',
        },
        {
          q: 'Wer schreibt die Fachtexte?',
          a: 'Wir schreiben sie, nach einem Gespräch mit Ihnen oder Ihrer Person in der Produktion. Sie korrigieren, was nicht stimmt.',
        },
        {
          q: 'Machen Sie auch Werbung für die Industrie?',
          a: 'Ja, aber ehrlich: Im industriellen B2B schlägt eine gute Position bei Google auf Fachbegriffe meist die Werbung. Wir fangen mit der richtig gemachten Website an und sehen dann weiter.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Nach der Website', accent: 'der nächste Schritt.' },
      services: ['google-ads', 'mentenanta', 'web-design'],
      niches: ['transport', 'constructii', 'service-auto', 'brasov', 'romania'],
      guidesTitle: 'Ratgeber für die Website eines Produktionsbetriebs',
      guides: [
        {
          label: 'Was ein B2B-Kunde auf der Website Ihrer Firma sucht',
          href: '/site-firma-productie-client-b2b/',
        },
        { label: 'Warum Ihre Website langsam lädt', href: '/de-ce-site-ul-tau-este-lent/' },
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE, 'de'),
};
