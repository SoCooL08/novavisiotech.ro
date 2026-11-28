/** /de/kontakt/: die deutsche Fassung von /contact-agentie-web-design/. */
import { SITE, waLink } from '../../config/site';
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { servicesIn } from './catalog-limbi';

const MESSAGE = 'Hallo! Ich hätte gern ein Angebot für ein Projekt.';

export const contactDe: BlockPage = {
  meta: {
    title: 'Kontakt: Webdesign-Agentur in Hermannstadt | Nova Visio Tech',
    description:
      'Schreiben Sie uns auf WhatsApp, rufen Sie an oder hinterlassen Sie eine Nachricht: Website, Onlineshop, Werbung oder Wartung. Ein Richtangebot bekommen Sie in etwa zwei Stunden.',
  },
  crumbs: [{ label: 'Kontakt', href: pageHref('contact', 'de') }],
  hero: {
    eyebrow: 'Kontakt · Hermannstadt (Sibiu)',
    title: 'Lassen Sie uns etwas bauen,',
    accent: 'das zählt.',
    lead: 'Sagen Sie uns, was Sie brauchen (Website, Onlineshop, Werbung oder Wartung), und Sie bekommen innerhalb weniger Stunden ein Richtangebot. Das erste Gespräch ist kostenlos und unverbindlich.',
    facts: [
      { value: 'Sibiu', label: 'Sitz in Hermannstadt; wir arbeiten in ganz Rumänien' },
      { value: '< 1 Stunde', label: 'übliche Antwortzeit auf WhatsApp' },
      { value: '~2 Stunden', label: 'bis Sie das Angebot haben' },
    ],
    primary: { label: 'Schreiben Sie uns auf WhatsApp', message: MESSAGE },
    secondary: { label: 'Termin buchen', href: '/de/termin-buchen/' },
  },
  blocks: [
    {
      type: 'contact',
      id: 'formular',
      eyebrow: 'Schreiben Sie uns',
      title: { main: 'Wählen Sie, was', accent: 'Ihnen am leichtesten fällt.' },
      text: 'WhatsApp ist am schnellsten. Möchten Sie ausführlicher schreiben, dauert das Formular weniger als eine Minute.',
      channels: [
        {
          label: 'WhatsApp',
          value: SITE.phoneDisplay,
          href: waLink(MESSAGE),
          note: 'Am schnellsten: meist in weniger als einer Stunde.',
          primary: true,
        },
        {
          label: 'Telefon',
          value: SITE.phoneDisplay,
          href: `tel:${SITE.phone}`,
          note: 'Montag–Freitag, 09:00–17:00 (rumänische Zeit).',
        },
        {
          label: 'E-Mail',
          value: SITE.email,
          href: `mailto:${SITE.email}`,
          note: 'Für ausführliche Details oder Dateien.',
        },
      ],
      address: {
        label: 'Unser Büro',
        value: SITE.legal.address,
        href: 'https://www.google.com/maps/search/?api=1&query=Str.+Gutuilor+23+Sibiu',
        hours: 'Montag–Freitag, 09:00–17:00',
      },
      form: {
        title: 'Schicken Sie uns ein paar Details',
        text: 'Füllen Sie aus, was Sie können; den Rest klären wir gemeinsam.',
        fields: {
          name: 'Name',
          email: 'E-Mail',
          phone: 'Telefon',
          service: 'Gewünschte Leistung',
          servicePlaceholder: 'Auswählen…',
          message: 'Nachricht',
          messagePlaceholder: 'Was Sie machen, was Sie brauchen und, falls bekannt, bis wann.',
        },
        optional: 'optional',
        services: [...servicesIn('de').map((s) => s.name), 'Etwas anderes / weiß nicht genau'],
        consent: {
          before:
            'Ich bin einverstanden, dass meine Daten zur Kontaktaufnahme genutzt werden, gemäß der',
          link: {
            label: 'Datenschutzerklärung',
            href: pageHref('legal', 'de', '#confidentialitate'),
          },
          after: '.',
        },
        submit: 'Nachricht senden',
        sending: 'Wird gesendet…',
        success: {
          title: 'Nachricht gesendet!',
          text: 'Danke. Wir antworten so schnell wie möglich, meist innerhalb von etwa zwei Stunden während der Bürozeiten.',
        },
        errors: {
          required: 'Bitte füllen Sie dieses Feld aus.',
          email: 'Die E-Mail-Adresse scheint nicht zu stimmen.',
          tooLong: 'Der Text ist zu lang.',
          consent:
            'Bitte setzen Sie das Häkchen bei der Einwilligung, damit wir Ihnen antworten können.',
          captcha:
            'Die Spam-Prüfung hat nicht geklappt. Versuchen Sie es noch einmal oder schreiben Sie uns auf WhatsApp.',
          rate: 'Sie haben in den letzten Minuten mehrere Nachrichten geschickt. Versuchen Sie es bitte etwas später.',
          config:
            'Das Formular ist noch nicht aktiv. Schreiben Sie uns auf WhatsApp, wir antworten schnell.',
          server:
            'Die Nachricht konnte nicht gesendet werden. Versuchen Sie es noch einmal oder schreiben Sie uns auf WhatsApp.',
        },
        fallback: {
          text: 'Lieber schneller?',
          label: 'Schreiben Sie uns auf WhatsApp',
          message: MESSAGE,
        },
      },
    },
    {
      type: 'steps',
      eyebrow: 'Wie es weitergeht',
      title: { main: 'Nachdem Sie uns geschrieben haben:', accent: 'vier einfache Schritte.' },
      steps: [
        {
          title: 'Wir antworten',
          text: 'Auf WhatsApp meist in weniger als einer Stunde, per E-Mail in etwa zwei Stunden, während der Bürozeiten.',
        },
        {
          title: 'Wir sprechen 20 Minuten',
          text: 'Was Sie verkaufen, an wen und was Sie erreichen wollen. Wir sagen Ihnen ehrlich, was Sinn ergibt und was nicht.',
        },
        {
          title: 'Sie bekommen ein schriftliches Angebot',
          text: 'Klarer Preis, Termin und genau, was das Projekt enthält. Ohne versteckte Kosten.',
        },
        {
          title: 'Wir legen los',
          text: 'Mit Anzahlung oder in 3 Raten ohne Zinsen. Den Fortschritt sehen Sie laufend mit.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Bevor', accent: 'Sie uns schreiben.' },
      items: [
        {
          q: 'Kostet das erste Gespräch etwas?',
          a: 'Nein. Gespräch und Richtangebot sind kostenlos und unverbindlich.',
        },
        {
          q: 'Müssen wir uns persönlich treffen?',
          a: 'Nicht nötig. Wir arbeiten mit Firmen aus ganz Rumänien per WhatsApp, Telefon und Videocall. Sind Sie in Hermannstadt und treffen sich lieber persönlich, machen wir einen Termin aus.',
        },
        {
          q: 'Was sollte ich vorbereiten?',
          a: 'Es hilft zu wissen, was Sie erreichen wollen (mehr Anfragen, Onlineverkäufe, Terminbuchungen), und, falls vorhanden, eine Website, die Ihnen als Beispiel gefällt. Den Rest klären wir gemeinsam.',
        },
        {
          q: 'Was passiert mit den Daten aus dem Formular?',
          a: 'Wir nutzen sie nur, um Ihnen zu antworten, und geben sie an niemanden weiter. Die Details stehen in der Datenschutzerklärung.',
        },
      ],
    },
  ],
};
