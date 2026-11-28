/** /de/webdesign-kreis-hermannstadt/: die deutsche Version von /creare-site-judetul-sibiu/. */
import { pageHref } from '../config';
import { linkIn, planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { localPlanIn, pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe eine Firma im Kreis Hermannstadt (Sibiu), im Ort ';

const local = localPlanIn('de');

export const judetulSibiuDe: BlockPage = {
  meta: {
    title: 'Website in Mediasch, Heltau, Kreis Sibiu | Nova Visio Tech',
    description:
      'Websites für Firmen in Mediasch, Heltau, Freck, Agnetheln, Selischte, Talmesch und im ganzen Kreis Hermannstadt: dieselben Preise wie in der Stadt, in 3 Raten.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website im Kreis Hermannstadt', href: pageHref('judetul-sibiu', 'de') },
  ],
  service: { name: 'Website-Erstellung für Firmen im Kreis Hermannstadt', type: 'Webdesign' },
  hero: {
    eyebrow: 'Webdesign · Kreis Hermannstadt',
    title: 'Websites im Kreis Hermannstadt,',
    accent: 'von Mediasch bis Selischte.',
    lead: 'Der Kreis Hermannstadt (Sibiu) hat 2 Munizipien, 9 Städte und 53 Gemeinden. Ihre Kunden in Mediasch, Freck oder Agnetheln suchen bei Google mit dem Namen ihres eigenen Ortes, nicht nur mit „Sibiu“. Wir bauen Websites für Firmen im ganzen Kreis, zu denselben Preisen wie in der Stadt, mit Seiten und Google-Profil für das Gebiet, in dem Sie arbeiten.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Unternehmenswebsite, Paket Start' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
      { value: local.price, label: 'Ihr Google-Profil, mit dem Paket Lokale Sichtbarkeit' },
    ],
    visual: 'local',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Die Gegenden des Kreises',
      title: { main: 'Jede Gegend', accent: 'hat andere Kunden.' },
      text: 'Wir machen nicht für jede Stadt eine identische Seite. Wir bauen eine Website, die klar sagt, wo Sie arbeiten und was die Leute dort suchen.',
      items: [
        {
          tag: 'Mediasch',
          title: 'Mediasch (Mediaș) und das Kokeltal',
          text: 'Das zweite Munizipium des Kreises, mit viel Industrie und B2B-Firmen. Für einen Lieferanten ist die Website die Prüfung, die der Einkäufer macht, bevor er ein Angebot anfragt. Genauso in Kleinkopisch (Copșa Mică) und Elisabethstadt (Dumbrăveni).',
        },
        {
          tag: 'Bei Hermannstadt',
          title: 'Heltau, Schellenberg, Großau',
          text: 'Neue Wohnviertel und junge Familien, die Dienste nah am Zuhause suchen: Kindergarten, Zahnarzt, Fitnessstudio, Autowerkstatt. Es zählen Karte, Öffnungszeiten und das Telefon mit einem Tipp.',
        },
        {
          tag: 'Tourismus',
          title: 'Mărginimea Sibiului und Salzburg (Ocna Sibiului)',
          text: 'Selischte, Städterdorf, Auendorf, die Salzseen von Salzburg: Pensionen, Agrotourismus, regionale Produkte. Hier zählen Fotos, Direktbuchung und eine englische oder deutsche Version.',
        },
        {
          tag: 'Alttal',
          title: 'Freck (Avrig) und Talmesch (Tălmaciu)',
          text: 'An den Straßen nach Fogarasch und ins Alttal: Handwerker, Bau, Transport, Dienste für alle, die dort durchfahren.',
        },
        {
          tag: 'Harbachtal',
          title: 'Agnetheln (Agnita) und das Harbachtal',
          text: 'Sächsische Dörfer, Natur, ruhiger Tourismus. Sonnenhaus, die Pension in Marpod, für die wir die Website gebaut haben, liegt genau hier.',
        },
        {
          tag: 'Reußmarkt',
          title: 'Reußmarkt (Miercurea Sibiului) und Richtung Mühlbach',
          text: 'Firmen an der Straße nach Alba, die auch mit Kunden aus dem Nachbarkreis arbeiten. Eine Leistungsseite kann beide Gegenden nennen.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Google in kleinen Städten',
      title: { main: 'So erscheinen Sie bei', accent: '„Leistung + Ort“.' },
      items: [
        {
          tag: 'Profil',
          title: 'Ihr Google-Profil, für Ihre Gegend',
          text: 'Adresse oder Einzugsgebiet, Kategorien, Öffnungszeiten und Fotos. Bei Suchen „in der Nähe“ steht die Karte über den Websites.',
        },
        {
          tag: 'Seiten',
          title: 'Die Orte, auf der Website genannt',
          text: 'Ein Abschnitt „wo wir arbeiten“ mit den echten Orten, keine Liste von 50 Dörfern im Footer. Wenn Sie auch anfahren, sagen Sie, bis wohin und zu welchen Kosten.',
        },
        {
          tag: 'Belege',
          title: 'Arbeiten und Bewertungen aus der Gegend',
          text: 'Fotos von Arbeiten in Mediasch oder Freck und Bewertungen von Kunden dort. Für Google und für Menschen sind sie der Beweis, dass Sie wirklich dort arbeiten.',
        },
        {
          tag: 'Wettbewerb',
          title: 'Sie konkurrieren mit den Firmen in Ihrem Ort',
          text: 'Bei „Installateur Heltau“ treten Sie nicht gegen alle Firmen aus Hermannstadt an, sondern gegen die, die klar sagen, dass sie in Heltau arbeiten.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Ein Beispiel aus dem Kreis',
      title: { main: 'Sonnenhaus,', accent: 'eine Pension in Marpod.' },
      text: 'Eine Website mit Zimmern, Preisen, Galerie und einer Karte des Harbachtals, mit Buchungen direkt über WhatsApp.',
      clients: ['sonnenhaus'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Dieselben Preise', accent: 'wie in Hermannstadt.' },
      text: 'Der Preis hängt nicht vom Ort ab: Das ganze Projekt kann über WhatsApp, Telefon und E-Mail laufen.',
      plans: [
        ...plansOf('site-uri', ['Landing', 'Start', 'Business'], 'de'),
        ...plansOf('magazine', ['Shop Mini'], 'de'),
      ],
      split: true,
      footnote:
        'Für Videos und Fotos (die Social-Media-Pakete) kommen wir nach Hermannstadt und Umgebung. Für größere Websites oder Monatspakete mit Website siehe alle Preise.',
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Firmen', accent: 'aus dem Kreis uns fragen.' },
      items: [
        {
          q: 'Muss ich nach Hermannstadt kommen?',
          a: 'Nein. Wir sprechen auf WhatsApp oder am Telefon, und Texte und Fotos schicken Sie uns per WhatsApp oder E-Mail, wie die Firmen aus Kronstadt (Brașov) oder dem Rest des Landes.',
        },
        {
          q: 'Kann ich bei Google auch in Hermannstadt erscheinen, nicht nur in meinem Ort?',
          a: 'Ja, wenn Sie auch dort arbeiten. Die Website nennt klar Ihre Einsatzgebiete, und Ihr Google-Profil kann ein Einzugsgebiet haben, das sie abdeckt.',
        },
        {
          q: 'Machen Sie für jeden Ort eine eigene Seite?',
          a: 'Nur wenn Sie über jeden etwas anderes zu sagen haben: Arbeiten, Anfahrtspreise, ein Team vor Ort. Identische Seiten mit anderem Ortsnamen wertet Google als Spam, und sie können die ganze Website nach unten ziehen.',
        },
        {
          q: 'Ich habe nur eine Facebook-Seite. Brauche ich eine Website?',
          a: `Für den Anfang zählt bei lokalen Suchen Ihr Google-Profil mehr als eine Website. Lokale Sichtbarkeit (${local.price}) ist der erste Schritt; die Website kommt, wenn Sie auch bei Suchen nach Leistungen erscheinen wollen.`,
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Kunden', accent: 'aus Ihrer Gegend.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['pensiune', 'productie', 'brasov'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Google-Unternehmensprofil: 3 Einstellungen',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        {
          label: 'Google-Bewertungen richtig erbitten',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        { label: 'Eine Webdesign-Agentur auswählen', href: '/cum-alegi-firma-web-design-sibiu/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
