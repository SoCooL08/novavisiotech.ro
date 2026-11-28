/** /de/website-buchhaltungsbuero/: die deutsche Version von /creare-site-contabilitate/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe ein Buchhaltungsbüro und hätte gern eine Website.';

export const contabilitateDe: BlockPage = {
  meta: {
    title: 'Website für Buchhaltungsbüros | Nova Visio Tech',
    description:
      'Eine Website für ein Buchhaltungsbüro oder einen Bilanzbuchhalter: Leistungen in Paketen, Angebote nach Belegzahl, Artikel zu Steuerfristen.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Buchhaltung', href: pageHref('contabilitate', 'de') },
  ],
  service: { name: 'Website-Erstellung für Buchhaltungsbüros', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Buchhalter und Buchhaltungsbüros',
    title: 'Eine Website für Buchhaltungsbüros,',
    accent: 'die die richtigen Kunden bringt.',
    lead: 'Unternehmer suchen einen Buchhalter in zwei Momenten: wenn sie die Firma gründen und wenn sie mit dem alten nicht mehr zufrieden sind. Beide Male wollen sie schnell wissen, ob Sie mit Firmen wie ihrer arbeiten, was es ungefähr kostet und wie die Übergabe der Belege läuft. Die Website beantwortet das alles vor dem ersten Gespräch.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Unternehmenswebsite, Paket Start' },
      { value: '1 Formular', label: 'mit Firmenart und Belegzahl' },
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
      title: { main: 'Was ein Unternehmer', accent: 'wissen will.' },
      items: [
        {
          tag: 'Leistungen',
          title: 'Was Sie machen, in Paketen',
          text: 'Buchhaltung für SRL und PFA (GmbH und Einzelunternehmer), Lohnabrechnung, Firmengründung, Steuerberatung. Eine Seite für jede Leistung, damit Sie bei „Buchhaltung PFA“ oder „Lohnabrechnung“ erscheinen.',
        },
        {
          tag: 'Preise',
          title: 'Ein Einstiegspreis',
          text: '„Ab X Lei im Monat, bis zu Y Belege.“ Wer den billigsten Buchhalter sucht, filtert sich selbst heraus.',
        },
        {
          title: 'Eine Angebotsanfrage, die Ihnen hilft',
          text: 'Das Formular fragt, was ein Angebot braucht: Rechtsform, umsatzsteuerpflichtig oder nicht, Angestellte, Belege pro Monat.',
        },
        {
          title: 'Wer unterschreibt',
          text: 'Der Bilanzbuchhalter, mit seiner Nummer im CECCAR-Register, die der Kunde öffentlich prüfen kann.',
        },
        {
          tag: 'Artikel',
          title: 'Die Fristen, erklärt',
          text: 'Was bis zum 25. eingereicht werden muss, was sich bei e-Factura oder SAF-T geändert hat. Artikel bringen Suchanfragen und zeigen, dass Sie auf dem Laufenden sind.',
        },
        {
          title: 'Wie die Belege übergeben werden',
          text: 'Per E-Mail, in einem gemeinsamen Ordner oder im Büro: Der Kunde weiß von Anfang an, wie er mit Ihnen arbeiten wird.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Kunden von überall',
      title: { main: 'Buchhaltung', accent: 'auch für Firmen aus anderen Städten.' },
      text: 'Die Belege laufen elektronisch, also muss der Kunde nicht in Ihrer Stadt sein. Die Website sorgt dafür, dass man Sie dort findet.',
      steps: [
        {
          title: 'Seiten pro Leistung',
          text: 'Google zeigt die Seite zur Lohnabrechnung dem, der „Lohnabrechnung Firma“ sucht, aus jeder Stadt.',
        },
        {
          title: 'Nützliche Artikel',
          text: 'Ein guter Artikel zu den Fristen des Monats bringt Jahr für Jahr Suchanfragen.',
        },
        {
          title: 'Ihr Google-Profil',
          text: 'Für Kunden aus Ihrer Stadt, die auf der Karte nach „Buchhalter“ suchen.',
        },
        {
          title: 'Das Gespräch online',
          text: 'Telefon, WhatsApp oder Video, direkt von der Website aus.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Start für einen Buchhalter, der allein arbeitet, Business für ein Büro mit mehr Leistungen und Artikeln, die im CMS veröffentlicht werden.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Buchhalter', accent: 'uns fragen.' },
      items: [
        {
          q: 'Ist es gut, Preise auf die Website zu stellen?',
          a: 'Einen Einstiegspreis, ja: Er erspart Gespräche mit Leuten, die nur den niedrigsten Preis suchen. Das genaue Angebot kommt weiterhin, nachdem Sie das Belegvolumen gesehen haben.',
        },
        {
          q: 'Wer schreibt die Artikel?',
          a: 'Sie, weil Sie die Themen und Fristen kennen. Im CMS von Business veröffentlichen Sie sie selbst, jederzeit, und die Video-Einweisung zeigt Ihnen, wie.',
        },
        {
          q: 'Kann ich ein Portal haben, in das Kunden Belege hochladen?',
          a: 'Das lässt sich bauen, als Sonderfunktion. Oft reicht ein gemeinsamer Ordner, den Sie schon nutzen; wir sagen Ihnen ehrlich, was sinnvoll ist.',
        },
        {
          q: 'Welche personenbezogenen Daten erhebt das Formular?',
          a: 'Nur was für das Angebot nötig ist: Name, Telefon, E-Mail und ein paar Angaben zur Firma. Keine persönliche Identifikationsnummer, keine über das Formular hochgeladenen Dokumente.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Kunden,', accent: 'aus der ganzen Stadt und dem Land.' },
      services: ['web-design', 'vizibil-local', 'google-ads'],
      niches: ['avocati', 'startup', 'romania'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'DSGVO für eine kleine Website: was Pflicht ist',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
