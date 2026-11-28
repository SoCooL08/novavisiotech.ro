/** /de/website-zahnarztpraxis/: die deutsche Fassung von /creare-site-cabinet-stomatologic/. */
import { pageHref } from '../config';
import { linkIn, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { caseHref, pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe eine Zahnarztpraxis und hätte gern eine Website.';

export const stomatologicDe: BlockPage = {
  meta: {
    title: 'Website für Zahnarztpraxen | Nova Visio Tech',
    description:
      'Website für Zahnarzt- oder Arztpraxis: Ärztin, Praxis, Behandlungen klar erklärt, Abrechnung über die Krankenkasse (CAS) und Termin mit einem Klick. Beispiel: Dr. Sava Lidia.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Zahnarztpraxen', href: pageHref('stomatologic', 'de') },
  ],
  service: { name: 'Website-Erstellung für Zahnarztpraxen', type: 'Medizinisches Webdesign' },
  hero: {
    eyebrow: 'Website für Zahnarzt- und Arztpraxen',
    title: 'Website für Zahnarztpraxen,',
    accent: 'die Vertrauen schafft.',
    lead: 'Bevor er anruft, will der Patient drei Dinge wissen: wer der Arzt ist, wie die Praxis aussieht und ob die Behandlung, die er braucht, dort gemacht wird. Eine klare Website beantwortet alle drei und legt ihm das Telefon einen Klick entfernt hin.',
    facts: [
      { value: '550 €', label: 'Unternehmenswebsite, Paket Start' },
      { value: '1 Klick', label: 'bis zum Telefon oder WhatsApp' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'build',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Echtes Beispiel ansehen', href: caseHref('drsava', 'de') },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was ein Patient sucht',
      title: { main: 'Was ein Patient sucht,', accent: 'bevor er anruft.' },
      items: [
        {
          title: 'Die Ärztin und das Team',
          text: 'Wer Sie behandelt, welche Erfahrung sie hat und worauf sie sich konzentriert: Kinder, Prävention, Implantate.',
        },
        {
          title: 'Die Praxis, mit echten Fotos',
          text: 'Behandlungsraum, Geräte, Sterilisation. Echte Fotos beruhigen einen Patienten, der Angst vor dem Zahnarzt hat.',
        },
        {
          title: 'Behandlungen, erklärt',
          text: 'Jede Behandlung verständlich für den Patienten: was sie bedeutet, wie lange sie dauert, was danach kommt.',
        },
        {
          title: 'Abrechnung über die Krankenkasse (CAS)',
          text: 'Was über die Krankenkasse abgerechnet werden kann, klar gesagt, ohne dass man anrufen muss, um nachzufragen.',
        },
        {
          title: 'Einfache Terminvereinbarung',
          text: 'Telefon und WhatsApp mit einem Klick, mit den Öffnungszeiten auf jeder Seite.',
        },
        {
          title: 'Wo Sie sind',
          text: 'Adresse, Karte und Anfahrt, auch wo man parken kann.',
        },
      ],
    },
    {
      type: 'callout',
      eyebrow: 'Wie wir schreiben',
      title: { main: 'Vertrauen durch Klarheit,', accent: 'nicht durch Superlative.' },
      paragraphs: [
        'Auf einer medizinischen Website schreiben wir keine Ergebnisversprechen und kein „der Beste der Stadt“. Wir schreiben, was die Praxis macht, wer dort arbeitet und wie ein Termin zustande kommt, verständlich für den Patienten.',
        'Die echten Google-Bewertungen holen wir auf die Website, damit neue Patienten sehen, was die sagen, die schon bei Ihnen waren.',
      ],
      link: {
        label: 'Lokale Sichtbarkeit ansehen (das Google-Profil)',
        href: pageHref('vizibil-local', 'de'),
      },
    },
    {
      type: 'proof',
      eyebrow: 'Echtes Beispiel',
      title: { main: 'Dr. Sava Lidia,', accent: 'Zahnarztpraxis in Hermannstadt.' },
      text: 'Unternehmenswebsite für eine Praxis mit Schwerpunkt auf Prävention und jungen Patienten: Ärztin, Praxis, Abrechnung über die Krankenkasse (CAS), Galerie und Blog für Patienten.',
      clients: ['drsava'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Start für eine Praxis mit wenigen Behandlungen, Business, wenn Sie eine Seite pro Behandlung und einen Blog wollen.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Ärzte', accent: 'uns fragen.' },
      items: [
        {
          q: 'Kann ich die Preise der Behandlungen angeben?',
          a: 'Ja, wenn Sie wollen. Viele Praxen nennen Richtpreise für die Basisbehandlungen und schreiben bei komplexen „nach Beratung“.',
        },
        {
          q: 'Kann ich Termine online vergeben?',
          a: 'Telefon und WhatsApp mit einem Klick sind inklusive. Ein Terminsystem mit Kalender kalkulieren wir separat, je nachdem, was Sie in der Praxis schon nutzen.',
        },
        {
          q: 'Kann ich Öffnungszeiten oder Texte selbst ändern?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS, in dem Sie Texte und Fotos ändern, dazu eine Video-Einweisung.',
        },
        {
          q: 'Helfen Sie mir, bei Google in meiner Stadt zu erscheinen?',
          a: 'Die Website startet mit Basis-SEO und einer Seite pro Behandlung. Für „Zahnarzt + Stadt“ zählt auch das Google-Profil stark, das wir mit Lokaler Sichtbarkeit einrichten.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Patienten,', accent: 'aus lokalen Suchen.' },
      services: ['vizibil-local', 'google-ads', 'mentenanta'],
      niches: ['clinica', 'beauty', 'brasov', 'romania'],
      guidesTitle: 'Nützliche Ratgeber',
      guides: [
        {
          label: 'Warum Sie nicht auf der ersten Google-Seite erscheinen',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
        {
          label: 'Google-Bewertungen: wie Sie sie erbitten',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        {
          label: 'DSGVO auf einer kleinen Website: was Pflicht ist',
          href: '/gdpr-site-mic-ce-esti-obligat-sa-ai/',
        },
      ],
    },
  ],
  cta: quoteCta(MESSAGE, undefined, 'de'),
};
