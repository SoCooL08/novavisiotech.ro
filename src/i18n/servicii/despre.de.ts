/** /de/ueber-uns/: die deutsche Fassung von /agentie-marketing-digital-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { linkIn, pageLink } from './shared';

const MESSAGE = 'Hallo! Ich würde gern über ein Projekt sprechen.';

export const despreDe: BlockPage = {
  meta: {
    title: 'Über uns: Digitalagentur in Hermannstadt | Nova Visio Tech',
    description:
      'Über Nova Visio Tech, Agentur für digitales Marketing und Webdesign in Hermannstadt (Sibiu): programmierte Websites, Kampagnen und langfristige Betreuung.',
  },
  crumbs: [{ label: 'Über uns', href: pageHref('about', 'de') }],
  hero: {
    eyebrow: 'Über uns · Digitalagentur in Hermannstadt (Sibiu)',
    title: 'Wir bauen fürs Web mit Sorgfalt,',
    accent: 'nicht am Fließband.',
    lead: 'Wir machen keine „Websites zum Abhaken“. Wir bauen schnelle Websites und Kampagnen, die Kunden bringen, und bleiben danach an Ihrer Seite. Und Sie sprechen direkt mit dem Menschen, der Ihre Website baut, nicht mit einem Callcenter.',
    facts: [
      { value: 'Sibiu', label: 'Sitz in Hermannstadt; wir arbeiten in ganz Rumänien' },
      { value: '9', label: 'umgesetzte Projekte in unseren Referenzen' },
      { value: '< 1 Stunde', label: 'unsere übliche Antwortzeit' },
    ],
    primary: { label: 'Schreiben Sie uns auf WhatsApp', message: MESSAGE },
    secondary: pageLink('portfolio', 'de', 'Referenzen ansehen'),
  },
  blocks: [
    {
      type: 'founder',
      eyebrow: 'Unsere Geschichte',
      title: { main: 'Warum es', accent: 'Nova Visio Tech gibt.' },
      text: 'Zu viele Firmen bleiben auf einer Website sitzen, die „im Schnelldurchlauf“ gemacht wurde: langsam, nach dem Launch aufgegeben, ohne jemanden, der sie pflegt. Genau das wollten wir ändern.',
      paragraphs: [
        'Nova Visio Tech ist aus einem einfachen Frust entstanden: Jeden Tag sahen wir Websites, die beim Launch schön aussahen und danach sich selbst überlassen wurden, nicht aktualisiert, nicht abgesichert, ohne jemanden, den man anrufen kann, wenn etwas kaputtgeht.',
        'Also haben wir ein Studio aufgebaut, das Websites nicht nur erstellt, sondern sich auch um sie kümmert. Ein langfristiger Partner, kein Lieferant, der abliefert und verschwindet.',
        'Wir arbeiten bewusst mit wenigen Kunden gleichzeitig. Jedes Projekt bekommt die Aufmerksamkeit, die es verdient: von Grund auf geschriebener Code, optimiert, ohne aufgeblähte Vorlagen.',
        'Wir stehen noch am Anfang, und gerade deshalb stecken wir Herzblut in jedes Projekt.',
      ],
      name: 'Hila Șerban Mihai',
      role: 'Gründer und Webentwickler',
      values: [
        {
          title: 'Präzision statt Komplikation',
          text: 'Sauberer Code und eine solide Struktur. Einfache Dinge, perfekt gemacht, schlagen komplizierte Lösungen.',
        },
        {
          title: 'Kommunikation ohne Fachchinesisch',
          text: 'Wir erklären verständlich, und Sie sprechen direkt mit dem, der die Arbeit macht.',
        },
        {
          title: 'Langfristige Betreuung',
          text: 'Wir liefern nicht ab und verschwinden. Wir bleiben mit Wartung, Updates und Support an Ihrer Seite.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Unsere Methode',
      title: { main: 'Der Ablauf,', accent: 'in 4 Phasen.' },
      text: 'Wir raten nicht. Wir arbeiten nach einem klaren System, vom ersten Gespräch bis zum Launch.',
      steps: [
        {
          title: 'Analyse und Strategie',
          text: 'Vor jedem Pixel verstehen wir das Geschäft: den Markt, die Konkurrenz und was Ihre Kunden suchen.',
        },
        {
          title: 'Design und Struktur',
          text: 'Seitenaufbau und Weg des Besuchers. Sie geben das Aussehen frei, bevor wir eine Zeile Code schreiben.',
        },
        {
          title: 'Entwicklung',
          text: 'Von Grund auf geschriebene Websites, für Tempo und Sicherheit. Für Onlineshops Shopify oder WooCommerce.',
        },
        {
          title: 'Launch und Betreuung',
          text: 'Letzte Prüfungen, SEO und Launch. Danach bleiben wir mit der Wartung an Ihrer Seite.',
        },
      ],
    },
    {
      type: 'stack',
      eyebrow: 'Technologie',
      title: { main: 'Wir bauen auf', accent: 'einem soliden Fundament.' },
      text: 'Werkzeuge, gewählt für Tempo, Sicherheit und einfache Verwaltung.',
      groups: [
        {
          title: 'Programmierte Websites',
          items: ['Astro', 'TypeScript', 'Tailwind CSS', 'Cloudflare'],
        },
        { title: 'Onlineshops', items: ['Shopify', 'WooCommerce', 'Stripe', 'Netopia'] },
        { title: 'Design', items: ['Figma', 'UI / UX', 'Web-Animationen'] },
        { title: 'Marketing und Analyse', items: ['Google Ads', 'Meta Ads', 'Analytics', 'SEO'] },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Referenzen',
      title: { main: 'Was wir', accent: 'bisher gebaut haben.' },
      text: 'Einige unserer Projekte.',
      clients: ['fideliana', 'sonnenhaus', 'maisonducil'],
      link: linkIn('portfolio', 'de'),
    },
    {
      type: 'related',
      eyebrow: 'Leistungen',
      title: { main: 'Was wir', accent: 'für Sie tun können.' },
      services: ['web-design', 'magazin', 'google-ads', 'meta-ads', 'social-media', 'mentenanta'],
    },
  ],
  cta: {
    eyebrow: 'Lassen Sie uns anfangen',
    title: 'Lassen Sie uns reden.',
    text: 'Jetzt, wo Sie uns kennen, sagen Sie uns kurz, was Sie brauchen, und Sie bekommen innerhalb weniger Stunden ein unverbindliches Richtangebot. Ohne lange Formulare, ohne Verpflichtung.',
    label: 'Schreiben Sie uns auf WhatsApp',
    message: MESSAGE,
    secondary: pageLink('portfolio', 'de', 'Referenzen ansehen'),
  },
};
