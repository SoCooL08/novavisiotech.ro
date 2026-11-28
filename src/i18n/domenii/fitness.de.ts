/** /de/website-fitnessstudio/: die deutsche Version von /creare-site-sala-fitness/. */
import { pageHref } from '../config';
import { planByName, plansOf } from '../servicii/shared';
import type { BlockPage } from '../types';
import { pricesLink, quoteCta } from './shared';

const MESSAGE = 'Hallo! Ich habe ein Fitnessstudio / ein Studio und hätte gern eine Website.';

export const fitnessDe: BlockPage = {
  meta: {
    title: 'Website für Fitnessstudios | Nova Visio Tech',
    description:
      'Eine Website für Fitnessstudio, Pilates-Studio oder Personal Trainer: Mitgliedschaften mit Preisen, Kursplan, Trainer und Probetraining mit einem Tipp.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Fitnessstudios', href: pageHref('fitness', 'de') },
  ],
  service: { name: 'Website-Erstellung für Fitnessstudios', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Fitnessstudios, Studios und Trainer',
    title: 'Eine Website fürs Fitnessstudio,',
    accent: 'von der Suche bis zum ersten Training.',
    lead: 'Wer ein neues Studio sucht, will drei Dinge wissen, bevor er kommt: was die Mitgliedschaft kostet, wann die Kurse sind, die ihn interessieren, und wie das Studio aussieht. Findet er das in 30 Sekunden, bucht er ein Probetraining. Wenn nicht, geht er zum Studio nebenan.',
    facts: [
      { value: planByName('Start', 'de').price, label: 'Unternehmenswebsite, Paket Start' },
      { value: '1 Tipp', label: 'bis zum Probetraining' },
      { value: '3 Raten', label: 'ohne Zinsen und ohne Bank' },
    ],
    visual: 'reels',
    primary: { label: 'Kostenloses Angebot anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Was sie enthält',
      title: { main: 'Was jemand sucht,', accent: 'der das Studio wechselt.' },
      items: [
        {
          tag: 'Mitgliedschaften',
          title: 'Die Preise, offen sichtbar',
          text: 'Monatsabo, Einzeltrainings, Studentenpakete. Ein versteckter Preis ist der erste Grund, warum jemand nicht anruft.',
        },
        {
          tag: 'Kursplan',
          title: 'Der Kursplan, nach Tagen',
          text: 'Pilates, Spinning, funktionelles Training, mit Trainer und Niveau. Er wird im CMS geändert, nicht über ein Foto auf Facebook.',
        },
        {
          tag: 'Probetraining',
          title: 'Probetraining mit einem Tipp',
          text: 'Der Button öffnet WhatsApp mit Kurs und Tag schon im Text. Wenn Sie schon eine Buchungs-App nutzen, binden wir sie an die Website an.',
        },
        {
          title: 'Die Trainer',
          text: 'Wer sie sind, welche Zertifikate sie haben, worauf sie sich konzentrieren. Viele wählen das Studio nach dem Trainer.',
        },
        {
          title: 'Das Studio, im Video',
          text: 'Geräte, Umkleiden, Parkplatz. Ein kurzer Clip, bei Ihnen gedreht, sagt mehr als zehn Stockfotos.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Wie wir schreiben',
      title: { main: 'Keine Versprechen,', accent: 'die Sie nicht halten können.' },
      bad: {
        title: 'Was wir nicht schreiben',
        items: [
          '„10 kg weniger in 30 Tagen“',
          'Stockfotos mit Models, die nicht bei Ihnen trainieren',
          'Preise „an der Rezeption“',
          'Ein Kursplan von vor einer Saison',
        ],
      },
      good: {
        title: 'Was wir schreiben',
        items: [
          'Was jeder Kurs macht und für wen er passt',
          'Fotos und Clips aus Ihrem Studio, mit Ihren Leuten',
          'Preise für jede Art von Mitgliedschaft',
          'Ein aktueller Kursplan, von Ihnen gepflegt',
        ],
      },
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Websites,', accent: 'von Grund auf programmiert.' },
      text: 'Start für einen Trainer oder ein kleines Studio, Business für ein Studio mit Kursplan, mehreren Trainern und Blog.',
      plans: plansOf('site-uri', ['Start', 'Business', 'Premium'], 'de'),
      split: true,
      link: pricesLink('de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Studios und Trainer', accent: 'uns fragen.' },
      items: [
        {
          q: 'Kann ich Mitgliedschaften online verkaufen?',
          a: 'Ja, mit Kartenzahlung. Das geht als kleiner Shop (Shop Mini) oder angebunden an die Verwaltungs-App des Studios, wenn sie Online-Zahlungen kann.',
        },
        {
          q: 'Ich nutze schon eine Buchungs-App. Verliere ich sie?',
          a: 'Nein. Die Website verlinkt auf sie oder bettet sie in die Seite ein, je nachdem, was die App erlaubt. Wir prüfen das vor dem Angebot.',
        },
        {
          q: 'Was bringt mehr Mitglieder: Website oder Instagram?',
          a: 'Instagram macht Sie bekannt, die Website sorgt dafür, dass man Sie wählt: Dort prüft man Preis und Kursplan. Am besten wirken sie zusammen, deshalb machen wir auch Reels.',
        },
        {
          q: 'Kann ich den Kursplan selbst ändern?',
          a: 'Ja. Beim Paket Business bekommen Sie ein CMS mit Video-Einweisung.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Mitglieder,', accent: 'aus dem Viertel und der Stadt.' },
      services: ['social-media', 'meta-ads', 'vizibil-local'],
      niches: ['beauty', 'landing-page', 'judetul-sibiu'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        {
          label: 'Facebook- und Instagram-Werbung für lokale Unternehmen',
          href: '/reclame-facebook-instagram-afaceri-locale/',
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
