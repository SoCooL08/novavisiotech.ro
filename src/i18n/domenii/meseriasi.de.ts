/** /de/website-handwerker/: die deutsche Version von /creare-site-meseriasi/. */
import { pageHref } from '../config';
import { linkIn, planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { localPlanIn, quoteCta } from './shared';

const MESSAGE =
  'Hallo! Ich bin Handwerker (Installateur / Elektriker / …) und hätte gern eine Website.';

const local = localPlanIn('de');
const landing = planByName('Landing', 'de').price.replace(/^ab\s+/, '');

export const meseriasiDe: BlockPage = {
  meta: {
    title: 'Website für Installateure und Elektriker | Nova Visio Tech',
    description: `Eine Website für Installateur, Elektriker oder anderes Handwerk: große Telefonnummer, Gebiet und Anfahrtszeit, Richtpreise. Landing ab ${landing}.`,
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Handwerker', href: pageHref('meseriasi', 'de') },
  ],
  service: {
    name: 'Website-Erstellung für Installateure und Elektriker',
    type: 'Lokales Webdesign',
  },
  hero: {
    eyebrow: 'Website für Installateure, Elektriker und andere Handwerker',
    title: 'Eine Website für Handwerker,',
    accent: 'gemacht für den Menschen mit dem Rohrbruch.',
    lead: 'Wer um 10 Uhr abends einen Installateur sucht, liest nicht. Er will eine große Telefonnummer sehen, erfahren, dass Sie in sein Viertel kommen und ungefähr, was die Anfahrt kostet. Eine einfache, auf dem Handy schnelle Website plus ein gepflegtes Google-Profil bringen Ihnen genau diese Anrufe.',
    facts: [
      { value: landing, label: 'eine Seite, Paket Landing' },
      { value: local.price, label: 'Ihr Google-Profil, mit dem Paket Lokale Sichtbarkeit' },
      { value: '1 Tipp', label: 'von Google zum Anruf' },
    ],
    visual: 'local',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Lokale Sichtbarkeit ansehen', href: pageHref('vizibil-local', 'de') },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: { main: 'Was der Anrufer', accent: 'wissen will.' },
      items: [
        {
          tag: 'Telefon',
          title: 'Die Nummer, groß und fest auf dem Bildschirm',
          text: 'Anruf-Button und WhatsApp stehen unten auf dem Bildschirm, auf der ganzen Website. Der Kunde sucht nicht, er tippt.',
        },
        {
          tag: 'Gebiet',
          title: 'Wohin Sie kommen und wie schnell',
          text: 'Die echten Viertel und Orte, plus Ihre übliche Anfahrtszeit. „Wir sind in 30 Minuten in Heltau“ überzeugt mehr als „die ganze Gegend“.',
        },
        {
          tag: 'Preise',
          title: 'Richtpreise',
          text: 'Anfahrt, Stundensatz, die üblichen Arbeiten (Armatur tauschen, Abfluss freimachen). Der Endpreis steht vor Ort fest.',
        },
        {
          title: 'Ihre Zulassungen',
          text: 'Für Elektriker und Gasinstallateure die ANRE-Zulassung mit ihrer Nummer. Für den Kunden ist das der Unterschied zwischen einem Handwerker und „irgendjemandem“.',
        },
        {
          title: 'Arbeiten und Bewertungen',
          text: 'Ein paar Vorher-nachher-Fotos und Ihre Google-Bewertungen, auf der Website.',
        },
      ],
    },
    {
      type: 'story',
      eyebrow: 'Google',
      title: { main: 'So erscheinen Sie bei', accent: '„Installateur + Viertel“.' },
      items: [
        {
          tag: 'Karte',
          title: 'Zuerst Ihr Google-Profil',
          text: 'Bei „Elektriker in der Nähe“ steht die Karte über den Websites. Die richtige Kategorie, das Einzugsgebiet, die Öffnungszeiten und Fotos zählen am meisten.',
        },
        {
          tag: 'Bewertungen',
          title: 'Bewertungen, nach jedem Auftrag erbeten',
          text: 'Ein kurzer Link per WhatsApp, geschickt, wenn der Kunde zufrieden ist. Ein paar neue Bewertungen im Monat wiegen mehr als jeder Text.',
        },
        {
          tag: 'Website',
          title: 'Eine Seite pro Leistung',
          text: 'Rohrreinigung, Heizkessel, Elektroinstallationen: jede mit eigener Seite, damit Sie auch bei genauen Suchen erscheinen.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Klein und schnell', accent: 'oder komplett.' },
      text: 'Landing, wenn Sie eine Art von Arbeit machen, Start, wenn Sie eine Seite pro Leistung wollen. Lokale Sichtbarkeit bringt Ihr Google-Profil in Ordnung.',
      plans: [local, ...plansOf('site-uri', ['Landing', 'Start'], 'de')],
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Handwerker', accent: 'uns fragen.' },
      items: [
        {
          q: 'Ich habe genug Arbeit über Empfehlungen. Wozu eine Website?',
          a: 'Weil der, der die Empfehlung bekommt, Sie bei Google sucht, bevor er anruft. Findet er nichts, ruft er den Nächsten auf der Liste an.',
        },
        {
          q: 'Womit fange ich bei kleinem Budget an?',
          a: `Mit Ihrem Google-Profil (Lokale Sichtbarkeit, ${local.price}). Bei Notfällen bringt die Karte die meisten Anrufe. Die Website kommt danach.`,
        },
        {
          q: 'Kann ich Preise nennen, wenn jeder Auftrag anders ist?',
          a: 'Ja, als „ab“-Preise für die üblichen Arbeiten und die Anfahrt. Der Kunde versteht, dass der Endpreis vor Ort festgelegt wird.',
        },
        {
          q: 'Lohnt sich Google Ads?',
          a: 'Bei Notfällen (Rohrbruch, Stromausfall) ja: Man ruft das erste Ergebnis an. Das empfohlene Mindestbudget und das Honorar stehen auf der Google-Ads-Seite.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Anrufe,', accent: 'aus Ihrer Gegend.' },
      services: ['vizibil-local', 'google-ads', 'web-design'],
      niches: ['constructii', 'service-auto', 'judetul-sibiu'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        { label: 'Lokales SEO: so erscheinen Sie in Google Maps', href: '/seo-local-google-maps/' },
        {
          label: 'Google-Bewertungen richtig erbitten',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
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
