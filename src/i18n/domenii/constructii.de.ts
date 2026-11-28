/** /de/website-bauunternehmen/: die deutsche Version von /creare-site-firma-constructii/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe eine Baufirma und hätte gern eine Website. Wir machen: ';

export const constructiiDe: BlockPage = {
  meta: {
    title: 'Website für Bau- und Renovierungsfirmen | Nova Visio Tech',
    description:
      'Eine Website für eine Bau- oder Renovierungsfirma: Projekte mit Vorher-nachher-Fotos, Ihr Einsatzgebiet und Angebotsanfragen mit Fotos per WhatsApp.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Baufirmen', href: pageHref('constructii', 'de') },
  ],
  service: { name: 'Website-Erstellung für Bauunternehmen', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Bau, Renovierung und Innenausbau',
    title: 'Eine Website für Baufirmen,',
    accent: 'mit Ihren Projekten als Beweis.',
    lead: 'Wer ein Haus renoviert oder eine Halle baut, fürchtet vor allem eins: dass die Firma mitten in der Arbeit verschwindet. Die Website zeigt ihm Ihre fertigen Projekte, Ihr Einsatzgebiet, wie das Angebot entsteht und wer ans Telefon geht. Den Rest klären Sie beim Ortstermin.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Unternehmenswebsite, Paket Start' },
      { value: '1 Tipp', label: 'bis WhatsApp, mit Fotos der Baustelle' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: { main: 'Was ein Kunde prüft,', accent: 'bevor er Sie ruft.' },
      items: [
        {
          tag: 'Projekte',
          title: 'Echte Projekte, vorher und nachher',
          text: 'Eine Seite pro Projekt: was verlangt wurde, was Sie gemacht haben, wie lange es gedauert hat, Fotos von der Baustelle und vom Ergebnis. Stockfotos erkennt man von Weitem.',
        },
        {
          tag: 'Leistungen',
          title: 'Was Sie machen, Stück für Stück',
          text: 'Rohbau, Wohnungsrenovierung, Dächer, Fassaden, Hallen. Eine Seite für jede Leistung, damit Sie bei „Wohnung renovieren“ erscheinen und nicht nur beim Firmennamen.',
        },
        {
          title: 'Ihr Einsatzgebiet',
          text: 'Die echten Städte und Orte, wie weit Sie anfahren und ab welchem Auftragswert.',
        },
        {
          title: 'Wie das Angebot entsteht',
          text: 'Besichtigung, Aufmaß, Kostenvoranschlag, Termin. Der Kunde weiß von Anfang an, wie viele Schritte es sind und wie lange sie dauern.',
        },
        {
          title: 'Team und Maschinen',
          text: 'Wer tatsächlich arbeitet, mit welcher Ausrüstung, seit wie vielen Jahren. Fakten, nicht „Professionalität und Zuverlässigkeit“.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Angebotsanfragen',
      title: { main: 'Weniger Fahrten', accent: 'zu Kunden, die nicht kaufen.' },
      bad: {
        title: 'Ohne Website',
        items: [
          'Anrufe mit „Was kostet eine Renovierung?“, ohne jede Information',
          'Besichtigungen bei zu kleinen oder zu weit entfernten Aufträgen',
          'Der Kunde vergleicht nur den Preis, nicht die Arbeit',
          'Empfehlungen haben keinen Ort, an dem man Sie prüfen kann',
        ],
      },
      good: {
        title: 'Mit Website',
        items: [
          'Die Anfrage kommt per WhatsApp mit Fotos und Maßen',
          'Gebiet und Mindestauftragswert stehen auf der Website',
          'Der Kunde hat schon Projekte wie seins gesehen',
          'Wer die Empfehlung bekommt, sieht die Firma in 30 Sekunden',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Start für ein Team mit 2–3 Arten von Arbeiten, Business für eine Firma mit mehr Leistungen, einer Projektgalerie, die Sie selbst ergänzen, und einem Blog.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Baufirmen', accent: 'uns fragen.' },
      items: [
        {
          q: 'Soll ich Preise auf die Website stellen?',
          a: 'Ein Richtpreis pro Quadratmeter oder ein Mindestauftragswert filtert die Anfragen heraus, die nicht passen. Der Endpreis steht weiterhin nach Besichtigung und Kostenvoranschlag fest.',
        },
        {
          q: 'Darf ich Fotos aus den Häusern meiner Kunden zeigen?',
          a: 'Mit ihrer Zustimmung, ja. Ohne Personen im Bild und ohne genaue Adresse: „Wohnungsrenovierung, 3 Zimmer, Hermannstadt“ reicht.',
        },
        {
          q: 'Kann ich neue Projekte selbst hinzufügen?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS: Sie laden die Fotos vom Handy hoch, schreiben zwei Zeilen, und das Projekt erscheint auf der Website.',
        },
        {
          q: 'Lohnt sich Google Ads für Baufirmen?',
          a: 'Bei Suchen wie „Wohnung renovieren Hermannstadt“ hat der Mensch den Bedarf schon, also ja, wenn die Website die passende Seite für die Anzeige hat. Das empfohlene Mindestbudget steht auf der Google-Ads-Seite.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr passende', accent: 'Anfragen.' },
      services: ['web-design', 'google-ads', 'vizibil-local'],
      niches: ['productie', 'imobiliare', 'judetul-sibiu'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Was Google Ads in Hermannstadt kostet',
          href: '/cat-costa-google-ads-sibiu-buget-real/',
        },
        {
          label: 'Google-Bewertungen richtig erbitten',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
