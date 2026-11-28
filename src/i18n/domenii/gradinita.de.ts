/** /de/website-kindergarten/: die deutsche Version von /creare-site-gradinita/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE =
  'Hallo! Ich habe einen Kindergarten / eine Nachmittagsbetreuung und hätte gern eine Website.';

export const gradinitaDe: BlockPage = {
  meta: {
    title: 'Website für Privatkindergärten | Nova Visio Tech',
    description:
      'Website für Privatkindergarten oder Nachmittagsbetreuung: Tagesablauf, Speiseplan mit Allergenen, Team, Gebühren und Anmeldung, mit geschützten Kinderfotos.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Kindergärten', href: pageHref('gradinita', 'de') },
  ],
  service: {
    name: 'Website-Erstellung für Kindergärten und Nachmittagsbetreuung',
    type: 'Webdesign',
  },
  hero: {
    eyebrow: 'Website für Kindergärten, Krippen und Nachmittagsbetreuung',
    title: 'Eine Kindergarten-Website,',
    accent: 'die Eltern bis zum Ende lesen.',
    lead: 'Eltern, die einen Kindergarten wählen, lesen alles: wie ein Tag aussieht, was das Kind isst, wer sich um es kümmert, was es kostet und wann die Anmeldung läuft. Die Website beantwortet jede Frage in Ruhe und lädt zu einem Besuch ein, ohne Kindergesichter ohne Zustimmung der Eltern zu zeigen.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Unternehmenswebsite, Paket Start' },
      { value: '0', label: 'Kinderfotos ohne schriftliche Zustimmung der Eltern' },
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
      title: { main: 'Was Eltern', accent: 'wissen wollen.' },
      items: [
        {
          tag: 'Der Tag',
          title: 'Der Tagesablauf',
          text: 'Vom Bringen bis zum Abholen: Aktivitäten, Mahlzeiten, Mittagsschlaf, Zeit im Freien. Nach Uhrzeit, damit Eltern sich den Tag ihres Kindes vorstellen können.',
        },
        {
          tag: 'Speiseplan',
          title: 'Der Wochenspeiseplan, mit Allergenen',
          text: 'Was gekocht wird, wo (eigene Küche oder Catering) und welche Allergene jedes Gericht enthält. Er wird jede Woche im CMS geändert.',
        },
        {
          title: 'Das Team',
          text: 'Erzieherinnen und Betreuerinnen, mit Ausbildung und gesprochenen Sprachen. Eltern wollen wissen, wer bei ihrem Kind ist.',
        },
        {
          title: 'Gebühren und Anmeldung',
          text: 'Die Monatsgebühr, was sie enthält, der Anmeldezeitraum und ein Formular für die Voranmeldung. Kein „Rufen Sie für Details an“.',
        },
        {
          title: 'Genehmigungen',
          text: 'Die Genehmigungen, die Sie haben, zum Beispiel von ARACIP für Kindergärten. Sie gehören zu den ersten Dingen, die Eltern prüfen.',
        },
        {
          tag: 'Besuch',
          title: 'Der Tag der offenen Tür',
          text: 'Das Datum des nächsten Besuchs und ein Button zur Anmeldung. Die meisten Anmeldungen beginnen hier.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Kinderfotos',
      title: { main: 'Atmosphäre,', accent: 'ohne die Kinder zu zeigen.' },
      text: 'Fotos von Kindern sind personenbezogene Daten. Wir nutzen sie nur mit schriftlicher Zustimmung der Eltern und selbst dann mit Vorsicht.',
      bad: {
        title: 'Was wir vermeiden',
        items: [
          'Kindergesichter ohne schriftliche Zustimmung',
          'Namen der Kinder in den Bildunterschriften',
          'Öffentliche Galerien mit Hunderten Fotos von jedem Tag',
        ],
      },
      good: {
        title: 'Was wir machen',
        items: [
          'Fotos von Händen, Spielzeug, Räumen, von hinten oder aus der Ferne',
          'Gesichter nur mit schriftlicher Zustimmung, die der Kindergarten aufbewahrt',
          'Die täglichen Fotos bleiben in der privaten Elterngruppe, nicht auf der Website',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Start für einen Kindergarten oder eine Nachmittagsbetreuung mit einem Standort, Business für Speiseplan und Neuigkeiten aus dem CMS, mehrere Gruppen oder mehrere Standorte.',
      plans: plansOf('site-uri', ['Start', 'Business'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Kindergärten', accent: 'uns fragen.' },
      items: [
        {
          q: 'Können wir Anmeldungen online annehmen?',
          a: 'Die Voranmeldung, ja: Angaben der Eltern, Alter des Kindes, ab wann es starten soll. Vertrag und Unterlagen bleiben für den Besuch, nicht fürs Formular.',
        },
        {
          q: 'Können wir die Gebühr auf die Website stellen?',
          a: 'Ja, und wir empfehlen es: Eltern, die die Gebühr erst beim Besuch erfahren und gehen, haben Sie eine Stunde gekostet. Mit der Gebühr auf der Website kommen nur die zum Besuch, für die es passt.',
        },
        {
          q: 'Kann ich den Speiseplan jede Woche selbst ändern?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS: Sie ändern Gerichte und Allergene in wenigen Minuten.',
        },
        {
          q: 'Hilft uns die Website, bei „Kindergarten in der Nähe“ zu erscheinen?',
          a: 'Bei Kartensuchen zählt das Google-Profil am meisten, mit Fotos, Öffnungszeiten und Bewertungen. Wir bringen es mit dem Paket Lokale Sichtbarkeit in Ordnung, und die Website gibt ihm Gewicht.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Anmeldungen,', accent: 'aus dem Viertel.' },
      services: ['web-design', 'vizibil-local', 'social-media'],
      niches: ['fitness', 'judetul-sibiu', 'landing-page'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'DSGVO für eine kleine Website: was Pflicht ist',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
        {
          label: 'Google-Unternehmensprofil: 3 Einstellungen',
          href: '/google-business-profile-sibiu-3-setari/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
