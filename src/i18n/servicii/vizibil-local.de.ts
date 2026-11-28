/** /de/lokale-sichtbarkeit-google-chatgpt/: die deutsche Fassung von /vizibil-local-google-chatgpt/. */
import { pageHref } from '../config';
import { localizePrice } from '../format';
import type { BlockPage } from '../types';
import { linkIn } from './shared';

/** Der kostenlose Test startet, wenn jemand „AI“ per WhatsApp schickt. */
const TEST = 'AI';

export const vizibilLocalDe: BlockPage = {
  meta: {
    title: 'Lokale Sichtbarkeit: Google + ChatGPT | Nova Visio Tech',
    description:
      'Google-Profil in Ordnung, Antworten auf Bewertungen, QR-Code für neue Bewertungen, ChatGPT-Test davor und danach. 149 €, fertig in 3 Arbeitstagen.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Lokale Sichtbarkeit', href: pageHref('vizibil-local', 'de') },
  ],
  service: {
    name: 'Lokale Sichtbarkeit: Optimierung des Google-Profils und Sichtbarkeit in ChatGPT',
    type: 'Lokales SEO',
  },
  hero: {
    eyebrow: 'Lokale Sichtbarkeit · Hermannstadt (Sibiu)',
    title: 'Wenn jemand fragt, wohin er gehen soll,',
    accent: 'sollten Sie auftauchen.',
    lead: 'Immer mehr Menschen wählen eine Firma vor Ort, nachdem sie bei Google Maps gesucht oder ChatGPT gefragt haben. Beide schauen auf dieselben Dinge: Ihr Google-Profil, Ihre Bewertungen und wie klar Sie sagen, was Sie tun. Wir bringen das in 3 Arbeitstagen in Ordnung, zum Festpreis.',
    facts: [
      { value: '149 €', label: 'Festpreis, einmalig bezahlt' },
      { value: '3 Tage', label: 'Arbeitstage, nach Zugriff auf das Profil' },
      { value: '20', label: 'Bewertungen, auf die wir antworten' },
    ],
    visual: 'local',
    primary: { label: 'Ich will den kostenlosen Test', message: TEST },
    secondary: { label: 'Was enthalten ist', href: '#ce-facem' },
  },
  blocks: [
    {
      type: 'bento',
      eyebrow: 'Warum es zählt',
      title: { main: 'Ihr Google-Profil zählt', accent: 'mehr, als Sie denken.' },
      text: 'Wenn Sie „Zahnarzt Hermannstadt“ oder „Autowerkstatt in der Nähe“ suchen, sind die ersten Ergebnisse keine Websites, sondern Google-Profile. Und ChatGPT schaut, wenn es nach einer guten Firma vor Ort gefragt wird, ebenfalls auf Bewertungen und klare öffentliche Angaben.',
      items: [
        {
          tag: 'Google',
          title: 'Relevanz, Entfernung, Bekanntheit',
          text: 'So wählt Google nach eigener Aussage die Firmen für lokale Ergebnisse aus. Die Entfernung können Sie nicht ändern. Relevanz (Kategorien, Leistungen, Beschreibung) und Bekanntheit (Bewertungen, Antworten, Fotos) schon.',
        },
        {
          tag: 'Bewertungen',
          title: 'Acht von zehn wählen Firmen, die antworten',
          text: 'Acht von zehn Menschen wählen eine Firma, die auf alle Bewertungen antwortet, und fast die Hälfte wählt keine Firma mit weniger als 20 Bewertungen. (BrightLocal 2026, USA)',
        },
        {
          tag: 'KI',
          title: 'Immer mehr fragen eine KI',
          text: 'Von 6 % auf 45 % in einem Jahr: So viele Menschen nutzen einen KI-Assistenten, um eine Firma vor Ort zu finden. (BrightLocal 2026, USA) In Rumänien zieht der Trend nach, also ist jetzt der richtige Moment.',
        },
      ],
    },
    {
      type: 'story',
      id: 'ce-facem',
      eyebrow: 'In 3 Tagen',
      title: { main: 'Was wir konkret tun,', accent: 'in 3 Arbeitstagen.' },
      items: [
        {
          tag: 'Tag 1',
          title: 'Ihr Google-Profil, komplett',
          text: 'Haupt- und Nebenkategorien, Leistungen mit Beschreibungen, Firmenbeschreibung, Öffnungszeiten (auch an Feiertagen), Attribute, Fragen und Antworten. Dazu 10 Fotos aus denen, die Sie uns schicken.',
        },
        {
          tag: 'Tag 1–2',
          title: 'Antworten auf die letzten 20 Bewertungen',
          text: 'Von einem Menschen geschrieben, nicht kopiert: Dank für die guten, ruhige und konkrete Antworten auf die weniger guten. Sie geben sie frei, bevor wir sie veröffentlichen.',
        },
        {
          tag: 'Tag 2',
          title: 'QR-Code und Nachricht für neue Bewertungen',
          text: 'Ein QR-Code für die Theke oder den Beleg und eine fertige WhatsApp-Nachricht, die Sie zufriedenen Kunden schicken. Nur echte Kunden, keine gekauften Bewertungen.',
        },
        {
          tag: 'Tag 2',
          title: 'Überall dieselben Angaben',
          text: 'Name, Adresse, Telefon und Öffnungszeiten identisch auf Google, Facebook und der Website. Widersprechen sich die Angaben, vertrauen Google und ChatGPT ihnen weniger.',
        },
        {
          tag: 'Tag 3',
          title: 'Der ChatGPT-Test, davor und danach',
          text: 'Wir stellen dieselben 5 Fragen, die ein Kunde stellen würde („Wer ist gut für … in Hermannstadt?“), und notieren, wer genannt wird. Nach der Arbeit wiederholen wir sie, damit Sie den Unterschied sehen.',
        },
        {
          tag: 'Tag 3',
          title: 'Bericht auf einer Seite',
          text: 'Was wir gefunden haben, was wir geändert haben, was Sie ab jetzt tun sollten (5 Minuten pro Woche). Ohne Fachchinesisch.',
        },
      ],
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Festpreis,', accent: 'ohne Abo.' },
      plans: [
        {
          name: 'Lokale Sichtbarkeit',
          key: 'Vizibil Local',
          price: localizePrice('149 €', 'de'),
          note: 'Fertig in 3 Arbeitstagen.',
          features: [
            'Komplettes Google-Profil, mit 10 Fotos',
            'Antworten auf die letzten 20 Bewertungen',
            'QR-Code + Nachricht für neue Bewertungen',
            'Dieselben Angaben auf Google, Facebook und der Website',
            'Der ChatGPT-Test, davor und danach',
            'Bericht auf einer Seite',
          ],
          cta: 'Per WhatsApp bestellen',
        },
        {
          name: 'Lokale Sichtbarkeit + FAQ',
          key: 'Vizibil Local + FAQ',
          price: localizePrice('249 €', 'de'),
          note: 'Für alle, die schon eine Website haben.',
          features: [
            'Alles aus Lokale Sichtbarkeit, plus:',
            'Eine FAQ-Seite auf Ihrer Website',
            'Klarere Texte auf Ihrer Startseite',
            'Damit Google und ChatGPT genau verstehen, was Sie machen und wo',
          ],
          cta: 'Per WhatsApp bestellen',
        },
      ],
      footnote:
        'Festpreis, bei Bestellung komplett bezahlt (mit Rechnung). Die 3 Arbeitstage beginnen nach der Zahlung und sobald wir Manager-Zugriff auf das Profil haben. Noch kein Google-Profil? Wir legen es gemeinsam an; die Bestätigung macht Google, und manchmal dauert sie ein paar Tage länger.',
      link: linkIn('prices', 'de'),
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zur Lokalen Sichtbarkeit fragt.' },
      items: [
        {
          q: 'Garantieren Sie, dass ich bei Google ganz oben stehe?',
          a: 'Nein, und bitte laufen Sie vor jedem weg, der Ihnen das garantiert. Google entscheidet die Reihenfolge, und die Entfernung zum Suchenden zählt viel. Wir garantieren ein vollständiges, korrektes und aktives Profil, das die besten Chancen hat, gewählt zu werden.',
        },
        {
          q: 'Bleibt das Profil meins?',
          a: 'Ja, Sie bleiben Inhaber. Wir bekommen Manager-Zugriff, den Sie jederzeit mit einem Klick entfernen können.',
        },
        {
          q: 'Schreiben Sie Bewertungen für mich?',
          a: 'Nein. Gefälschte Bewertungen sind bei Google verboten und können zur Sperrung des Profils führen. Wir helfen Ihnen, echte Kunden um Bewertungen zu bitten, und antworten in Ihrem Namen auf die vorhandenen.',
        },
        {
          q: 'Brauche ich eine Website?',
          a: 'Pflicht ist sie nicht, aber sie hilft: Google und ChatGPT haben dann mehr Informationen über Sie. Haben Sie keine, sagen wir Ihnen ehrlich, ob sich eine Website jetzt oder später lohnt.',
        },
        {
          q: 'Was ist der kostenlose Test?',
          a: 'Sie schicken uns „AI“ per WhatsApp, und wir prüfen Ihr Google-Profil, Ihre Bewertungen und was ChatGPT über Ihre Branche in Hermannstadt antwortet. Sie bekommen 3 konkrete Punkte zum Reparieren, die Sie auch selbst beheben können.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Der nächste Schritt,', accent: 'wenn Sie so weit sind.' },
      services: ['web-design', 'google-ads', 'social-media'],
      niches: ['optimizare-seo', 'meseriasi', 'judetul-sibiu'],
      guidesTitle: 'Ratgeber zur lokalen Sichtbarkeit',
      guides: [
        {
          label: '3 Einstellungen im Google-Unternehmensprofil',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        {
          label: 'So bitten Sie um Google-Bewertungen',
          href: '/recenzii-google-cum-le-ceri-sibiu/',
        },
        {
          label: 'Warum Sie nicht auf der ersten Google-Seite stehen',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
      ],
    },
  ],
  cta: {
    eyebrow: 'Kostenloser Test, innerhalb von 24 Stunden',
    title: 'Schicken Sie „AI“.',
    text: 'Schicken Sie uns „AI“ per WhatsApp. Innerhalb von 24 Stunden sagen wir Ihnen, was Google und ChatGPT über Ihre Firma sehen und was wir reparieren würden. Ist Ihr Profil schon gut, sagen wir Ihnen auch das.',
    label: '„AI“ per WhatsApp schicken',
    message: TEST,
    secondary: linkIn('prices', 'de'),
  },
};
