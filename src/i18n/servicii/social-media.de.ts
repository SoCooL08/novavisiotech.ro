/** /de/social-media-betreuung/: die deutsche Fassung von /social-media-sibiu/. */
import { pageHref, ROUTES } from '../config';
import type { BlockPage } from '../types';
import { footnoteOf, linkIn, plansOf } from './shared';

const MESSAGE = 'Hallo! Ich möchte über Social Media für mein Geschäft sprechen.';

export const socialMediaDe: BlockPage = {
  meta: {
    title: 'Social-Media-Betreuung: Reels und Posts | Nova Visio Tech',
    description:
      'Social-Media-Betreuung aus Hermannstadt (Sibiu): Content-Plan, Skripte, Dreh, Schnitt und Veröffentlichung auf Instagram und Facebook. Ab 320 €/Monat.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Social Media', href: pageHref('social-media', 'de') },
  ],
  service: { name: 'Social-Media-Betreuung', type: 'Social-Media-Marketing' },
  hero: {
    eyebrow: 'Social Media · Hermannstadt (Sibiu)',
    title: 'Inhalte, die beim Scrollen stoppen',
    accent: 'und Nachrichten bringen.',
    lead: 'Content-Plan, Skripte, Dreh, Schnitt und Veröffentlichung auf Instagram und Facebook, Monat für Monat. Sie geben frei, wir machen den Rest.',
    facts: [
      { value: '320 €', label: 'pro Monat, das Paket Social Light' },
      { value: '4', label: 'Reels pro Monat, geschnitten' },
      { value: '8', label: 'Posts pro Monat, in Ihrem Design' },
    ],
    visual: 'reels',
    primary: { label: 'Ich will Reels', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'steps',
      eyebrow: 'So arbeiten wir',
      title: { main: 'Von der Idee', accent: 'zum Post.' },
      text: 'Jeden Monat derselbe Ablauf, damit Sie nicht mehr von spontaner Inspiration abhängen.',
      steps: [
        {
          tag: 'Monatsanfang',
          title: 'Der Content-Plan',
          text: 'Wir schicken Ihnen den Plan des Monats zur Freigabe: Themen, Reels und Posts.',
        },
        {
          tag: 'Skripte',
          title: 'Was gesagt und was gedreht wird',
          text: 'Wir schreiben jedes Reel so, dass die ersten Sekunden den Daumen beim Scrollen stoppen.',
        },
        {
          tag: 'Dreh',
          title: 'Sie oder wir, bei Ihnen',
          text: 'Bei Social Light filmen Sie mit dem Handy, nach den Skripten. Bei den anderen Paketen kommen wir einmal im Monat zu Ihnen.',
        },
        {
          tag: 'Veröffentlichung',
          title: 'Schnitt und Planung',
          text: 'Untertitel, Cover, Text und geplante Veröffentlichung auf Instagram und Facebook.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Was Sie bekommen',
      title: { main: 'Was Sie', accent: 'jeden Monat bekommen.' },
      items: [
        {
          title: '4 Reels, fertig zum Posten',
          text: 'Idee, Skript, Schnitt mit Untertiteln, Cover und Text. Im Paket Social drehen wir sie auch selbst.',
        },
        {
          title: 'Ein Monatsplan, den Sie freigeben',
          text: 'Nichts geht online, ohne dass Sie es wissen. Sie sehen den ganzen Plan, bevor der Monat beginnt.',
        },
        {
          title: '8 Posts in Ihren Firmenfarben',
          text: 'Karussells und Grafiken nach Ihrer Identität, keine generischen Vorlagen.',
        },
        {
          title: 'Geplante Veröffentlichung',
          text: 'Auf Instagram und Facebook, im Voraus geplant, damit Sie nicht mehr daran denken müssen.',
        },
        {
          tag: 'Social + Community',
          title: 'Antworten auf Kommentare und Nachrichten',
          text: 'Wir antworten Montag bis Freitag, Angebotsanfragen landen direkt bei Ihnen.',
        },
        {
          title: 'Kurzer Monatsbericht',
          text: 'Aufrufe, neue Follower und erhaltene Nachrichten: was funktioniert hat und was wir ändern.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Der Beweis',
      title: { main: 'Wir machen das', accent: 'auch für uns.' },
      paragraphs: [
        'Die Reels auf dem Instagram von Nova Visio Tech entstehen im selben Ablauf wie für Kunden: Idee, Skript, Dreh, Schnitt, Veröffentlichung.',
        'Sie finden sie auf unserer Startseite, damit Sie den Stil sehen, bevor wir sprechen. Die Reels sind auf Rumänisch.',
      ],
      link: { label: 'Unsere Reels ansehen', href: `${ROUTES.home.de}#reels` },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Was Social Media', accent: 'kostet.' },
      text: 'Content-Plan, Skripte, Dreh, Schnitt und Veröffentlichung auf Instagram und Facebook. Sie geben frei, wir machen den Rest.',
      plans: plansOf('social-media', undefined, 'de'),
      footnote: footnoteOf('social-media', 'de'),
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'über Social Media fragt.' },
      items: [
        {
          q: 'Wer filmt?',
          a: 'Bei Social Light filmen Sie mit dem Handy, nach unseren Skripten. Bei Social und Social + Community kommen wir einmal im Monat zu Ihnen (bis zu 1,5 Stunden), in Hermannstadt (Sibiu) und Umgebung.',
        },
        {
          q: 'Ist das Werbebudget enthalten?',
          a: 'Nein. Die Pakete decken die Inhalte ab. Möchten Sie Posts bewerben, zahlen Sie das Budget direkt an Meta, und die Betreuung der Werbung ist eine eigene Leistung.',
        },
        {
          q: 'Was, wenn mir ein Beitrag nicht gefällt?',
          a: 'Den Monatsplan geben Sie frei, bevor wir anfangen, und in den Social-Paketen ist bei jedem Beitrag eine Korrekturrunde enthalten.',
        },
        {
          q: 'Warum mindestens 3 Monate?',
          a: 'Inhalte brauchen Zeit, um zu wachsen, und ein einzelner Monat sagt zu wenig darüber, was bei Ihrem Publikum funktioniert.',
        },
        {
          q: 'Beantworten Sie auch Nachrichten?',
          a: 'Ja, im Paket Social + Community: Kommentare und Direktnachrichten, Montag bis Freitag, Angebotsanfragen landen direkt bei Ihnen. Zu Social Light lässt es sich für +90 €/Monat dazubuchen.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Inhalte kommen weiter', accent: 'mit Werbung.' },
      services: ['meta-ads', 'vizibil-local', 'web-design'],
      niches: ['fitness', 'cofetarie', 'fotograf'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Facebook- und Instagram-Werbung für lokale Firmen',
          href: '/reclame-facebook-instagram-afaceri-locale/',
        },
        { label: 'Facebook Ads oder Google Ads?', href: '/facebook-ads-sau-google-ads-sibiu/' },
        {
          label: 'Google-Bewertungen: wie Sie danach fragen',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Schnelle Antwort',
    title: 'Lassen Sie uns drehen.',
    text: 'Sagen Sie uns kurz, was Sie machen und für wen, und wir sagen Ihnen, mit welchem Paket der Start Sinn ergibt. Ohne Verpflichtung.',
    label: 'Schreiben Sie uns auf WhatsApp',
    message: MESSAGE,
    secondary: linkIn('prices', 'de'),
  },
};
