/** /de/website-immobilienmakler/: die deutsche Version von /creare-site-imobiliare/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe ein Immobilienbüro und hätte gern eine Website mit Inseraten.';

export const imobiliareDe: BlockPage = {
  meta: {
    title: 'Website für Immobilienmakler | Nova Visio Tech',
    description:
      'Eine Website für ein Immobilienbüro: Inserate mit Filtern, Objektseite mit Energieklasse, Besichtigung per WhatsApp und eine Seite für Eigentümer.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Immobilien', href: pageHref('imobiliare', 'de') },
  ],
  service: { name: 'Website-Erstellung für Immobilienmakler', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Immobilienbüros und Makler',
    title: 'Eine Website für Immobilienmakler,',
    accent: 'die auch Eigentümer bringt, nicht nur Käufer.',
    lead: 'Auf den Portalen steht Ihr Inserat neben Dutzenden gleichen. Auf Ihrer eigenen Website sieht der Käufer nur Ihre Angebote, mit großen Fotos, der Energieklasse und einem Button für die Besichtigung. Und der Eigentümer, der verkaufen will, findet eine Seite, die ihm sagt, warum er mit Ihnen arbeiten sollte.',
    facts: [
      {
        value: planByName('Business', 'de').price,
        label: 'komplette Website mit CMS, Paket Business',
      },
      { value: '1 Tipp', label: 'vom Inserat zur Besichtigungsanfrage' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'search',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: {
        main: 'Eine Immobilien-Website,',
        accent: 'die sich auf dem Handy leicht bedienen lässt.',
      },
      items: [
        {
          tag: 'Inserate',
          title: 'Die Liste, mit Filtern, die zählen',
          text: 'Kauf oder Miete, Typ, Gegend, Preis, Zimmerzahl. Die Filter bleiben in der Adresse, damit ein Link per WhatsApp genau dieselbe Suche öffnet.',
        },
        {
          tag: 'Exposé',
          title: 'Jedes Objekt mit eigener Seite',
          text: 'Große Galerie, Flächen, Baujahr, Etage, Energieklasse, Karte der Gegend. Eine eigene Seite heißt, dass sie auch bei Google erscheinen kann.',
        },
        {
          title: 'Besichtigung per WhatsApp',
          text: 'Der Button öffnet WhatsApp mit dem Inseratscode schon im Text. Der Makler weiß sofort, um welches Objekt es geht.',
        },
        {
          title: 'Die Seite für Eigentümer',
          text: 'Wie Sie bewerten, wie Sie vermarkten, welche Provision Sie nehmen. Für ein Maklerbüro sind Eigentümer, die verkaufen wollen, so wichtig wie die Käufer.',
        },
        {
          title: 'Das Maklerteam',
          text: 'Jeder Makler mit seinem Gebiet, seinem Telefon und seinen Inseraten.',
        },
        {
          tag: 'Gegenden',
          title: 'Seiten pro Stadtviertel',
          text: 'Was in jedem Viertel verkauft wird und zu welchen Preisen Sie abgeschlossen haben. Sie beantworten Suchen wie „Wohnung kaufen Turnișor“.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Was das Gesetz verlangt',
      title: { main: 'Die Energieklasse,', accent: 'in jedem Inserat.' },
      paragraphs: [
        'Das rumänische Gesetz 372/2005 über die Gesamtenergieeffizienz von Gebäuden, geändert durch Gesetz 101/2020, verlangt, dass Verkaufs- und Mietinserate die Kennwerte aus dem Energieausweis enthalten: Energieklasse, spezifischer Primärenergieverbrauch, CO2-Emissionen und Anteil erneuerbarer Energie.',
        'Auf der Website sind diese Felder Teil des Formulars jedes Inserats: Ohne sie lässt sich kein Objekt veröffentlichen. So hängen Sie nicht vom Gedächtnis jedes Maklers ab.',
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Die Inserate',
      title: { main: 'Woher die Inserate', accent: 'auf der Website kommen.' },
      steps: [
        {
          title: 'Aus dem CMS',
          text: 'Der Makler legt das Inserat am Handy oder Computer an: Fotos, Felder, Beschreibung. Es erscheint wenige Minuten nach der Veröffentlichung auf der Website.',
        },
        {
          title: 'Aus Ihrem CRM',
          text: 'Wenn Ihr Immobilien-CRM die Inserate exportiert (zum Beispiel als XML-Datei), können wir sie automatisch übernehmen. Das wird separat angeboten, nachdem wir den Export gesehen haben.',
        },
        {
          title: 'Verkauft oder vermietet',
          text: 'Ein abgeschlossenes Inserat bekommt das Etikett „verkauft“ oder verweist auf ähnliche Angebote, nicht auf eine Fehlerseite.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Business für einen Makler oder ein kleines Büro, das Inserate im CMS anlegt, Premium für automatischen Import aus dem CRM, erweiterte Filter oder mehrere Sprachen.',
      plans: plansOf('site-uri', ['Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Immobilienbüros', accent: 'uns fragen.' },
      items: [
        {
          q: 'Brauche ich die Portale noch, wenn ich eine Website habe?',
          a: 'Ja. Die Portale bringen das Suchvolumen, die Website bringt Vertrauen und direkte Anfragen. Wer ein Inserat im Portal sieht, schaut oft auf die Website, um zu sehen, wer Sie sind und welche Angebote Sie noch haben.',
        },
        {
          q: 'Zeigen wir die genaue Adresse des Objekts?',
          a: 'Wir empfehlen eine Karte der Gegend, nicht die genaue Adresse: Sie schützen den Eigentümer und bekommen die Besichtigungsanfrage, bevor jemand allein zum Haus fährt.',
        },
        {
          q: 'Kann ich für einzelne Inserate werben?',
          a: 'Ja. Jedes Inserat hat seine eigene Seite, kann also bei Meta oder Google beworben werden, und die Anfragen erscheinen im Bericht pro Objekt.',
        },
        {
          q: 'Was ist mit der Energieklasse bei Grundstücken?',
          a: 'Der Energieausweis wird für Gebäude verlangt. Bei Grundstücken erscheint das Feld nicht im Formular.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Anfragen,', accent: 'weniger verpasste Anrufe.' },
      services: ['web-design', 'meta-ads', 'google-ads'],
      niches: ['constructii', 'arhitect', 'judetul-sibiu'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Facebook- und Instagram-Werbung für lokale Unternehmen',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'DSGVO für eine kleine Website', href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
