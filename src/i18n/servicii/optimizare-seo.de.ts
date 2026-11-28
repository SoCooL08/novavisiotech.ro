/** /de/seo-optimierung/: die deutsche Version von /optimizare-seo-sibiu/. */
import { pageHref } from '../config';
import type { BlockPage } from '../types';
import { auditCta, localPlanIn } from '../domenii/shared';
import { linkIn, pageLink, planByName, plansOf } from './shared';

const MESSAGE = 'Hallo! Ich hätte gern eine SEO-Analyse meiner Website: ';

const local = localPlanIn('de');
const care = planByName('Business+', 'de');

export const optimizareSeoDe: BlockPage = {
  meta: {
    title: 'SEO-Optimierung in Hermannstadt | Nova Visio Tech',
    description: `SEO in Hermannstadt (Sibiu): Tempo, Struktur, Texte und Google-Profil, gemessen in der Search Console. Kein garantierter Platz 1. Ab ${local.price}.`,
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'SEO-Optimierung', href: pageHref('optimizare-seo', 'de') },
  ],
  service: { name: 'SEO-Optimierung', type: 'SEO' },
  hero: {
    eyebrow: 'SEO-Optimierung · Hermannstadt',
    title: 'SEO in Hermannstadt,',
    accent: 'in die Website eingebaut, nicht nachträglich aufgeklebt.',
    lead: 'Die meisten SEO-Probleme, die wir sehen, liegen nicht an Keywords, sondern am Fundament: eine Website, die auf dem Handy langsam ist, Seiten ohne eigenen Titel, eine einzige Seite für zehn Leistungen. Wir beheben das im Code und arbeiten dann an dem, wonach Ihre Kunden in Hermannstadt und im ganzen Land suchen.',
    facts: [
      { value: '100', label: 'der Lighthouse-SEO-Wert unserer eigenen Website' },
      { value: local.price, label: 'Ihr Google-Profil in Ordnung gebracht' },
      { value: `${care.price}`, label: `im Monat, laufendes SEO in ${care.name}` },
    ],
    visual: 'search',
    primary: { label: 'Gratis-Analyse anfragen', message: MESSAGE },
    secondary: { label: 'Tempo Ihrer Website testen', href: pageHref('viteza', 'de') },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Was wir konkret tun',
      title: { main: 'SEO in Schichten,', accent: 'von unten nach oben.' },
      text: 'Die Reihenfolge zählt: Ein guter Text auf einer Seite, die 8 Sekunden lädt, steigt nicht.',
      items: [
        {
          tag: 'Fundament',
          title: 'Google kann die ganze Website lesen',
          text: 'Tempo auf dem Handy (Core Web Vitals), indexierbare Seiten, Sitemap, saubere Adressen, eine einzige H1-Überschrift pro Seite, strukturierte Daten (schema.org) für Firma, Leistungen und Fragen.',
        },
        {
          tag: 'Struktur',
          title: 'Eine Seite für alles, was Sie verkaufen',
          text: 'Eine Leistung, eine Seite, mit eigenem Titel und eigener Beschreibung. So kann Google Sie auch bei „Parkett verlegen Hermannstadt“ zeigen, nicht nur beim Firmennamen.',
        },
        {
          tag: 'Texte',
          title: 'Antworten auf das, was Menschen suchen',
          text: 'Preise, Fristen, Ihr Einsatzgebiet, die Fragen, die Kunden Ihnen am Telefon stellen. Für Menschen geschrieben, ohne vollgestopfte Keywords.',
        },
        {
          tag: 'Lokal',
          title: 'Ihr Google-Profil, vollständig',
          text: 'Bei Suchen „in der Nähe“ steht die Karte über den Websites. Kategorien, Leistungen, Fotos und Antworten auf Bewertungen bringen wir mit dem Paket Lokale Sichtbarkeit in Ordnung.',
        },
        {
          tag: 'Messung',
          title: 'Search Console, Monat für Monat',
          text: 'Impressionen, Klicks und durchschnittliche Position für jede Suche. Wir sehen, was steigt, was stagniert und wo sich eine neue Seite lohnt.',
        },
      ],
    },
    {
      type: 'compare',
      eyebrow: 'Was wir nicht tun',
      title: { main: 'Versprechen, die Sie Geld kosten,', accent: 'und was wir stattdessen tun.' },
      bad: {
        title: 'Was oft verkauft wird',
        items: [
          'Platz 1 garantiert in 30 Tagen',
          'Pakete mit Hunderten gekaufter Links',
          'Berichte mit 40 Seiten, aber ohne eine einzige Anfrage',
          'Keywords, wiederholt, bis der Text unlesbar ist',
          'Ein Abo, ohne zu wissen, was gemacht wurde',
        ],
      },
      good: {
        title: 'Was wir tun',
        items: [
          'Keine Ranking-Garantien: „No one can guarantee a #1 ranking on Google“ (Google Search Central)',
          'Wir kaufen keine Links: Googles Richtlinien werten sie als Spam',
          'Wir berichten Impressionen, Klicks und Anfragen, nicht nur Positionen',
          'Texte für Menschen, die beantworten, wonach gesucht wird',
          'Eine verständliche Liste der Arbeiten jedes Monats',
        ],
      },
    },
    {
      type: 'callout',
      eyebrow: 'Wir haben bei uns angefangen',
      title: { main: 'Unsere eigene Website,', accent: 'umgezogen, ohne Google zu verlieren.' },
      paragraphs: [
        'Am 19. Oktober 2026 haben wir novavisiotech.ro von WordPress auf eine programmierte Website umgezogen. Alle 37 alten Adressen sind gleich geblieben, die Sitemap ging noch am selben Abend an die Search Console, und der PageSpeed-Wert auf dem Handy stieg von 83 auf 99.',
        'Jede Leistungsseite und jede Branche hat jetzt ihre eigene Adresse, ihren Titel und ihre strukturierten Daten. Dasselbe Rezept wenden wir bei den Websites unserer Kunden an.',
      ],
      link: pageLink('refacere-site', 'de', 'So ziehen wir eine Website um'),
    },
    {
      type: 'plans',
      id: 'preturi',
      eyebrow: 'Preise',
      title: { main: 'Drei Wege,', accent: 'SEO zu bezahlen.' },
      text: 'Einmalig für Ihr Google-Profil, monatlich in der Wartung oder in einer neuen Website enthalten, wo technisches SEO vom ersten Tag an geschrieben wird.',
      plans: [local, care, ...plansOf('site-uri', ['Business'], 'de')],
      footnote:
        'Bei neuen Websites wächst das SEO mit dem Paket: Basis bei Landing und Start, erweitertes On-Page bei Business, vollständiges technisches SEO bei Premium. Bei Shops hat Shop Pro SEO für Produkte und einen Produkt-Feed.',
      link: linkIn('prices', 'de'),
    },
    {
      type: 'steps',
      eyebrow: 'Wie wir anfangen',
      title: { main: 'Von der Analyse', accent: 'zu den ersten Arbeiten.' },
      steps: [
        {
          title: 'Die Gratis-Analyse',
          text: 'Tempo auf dem Handy, welche Seiten Google sieht, Titel und Beschreibungen, Ihr Google-Profil. Sie bekommen das Fazit kurz und kostenlos.',
        },
        {
          title: 'Die Liste, nach Wirkung',
          text: 'Was Sie zuerst beheben, damit es am meisten bringt. Manchmal ist es eine Einstellung von 10 Minuten, manchmal eine neu gebaute Website.',
        },
        {
          title: 'Erst das Fundament, dann die Texte',
          text: 'Zuerst Tempo, Indexierung und Struktur, dann die neuen Seiten und die Texte für die Suchen, die Kunden bringen.',
        },
        {
          title: 'Wir messen',
          text: 'In der Search Console, an echten Suchen. Was nach ein paar Monaten keine Impressionen bringt, wird umgeschrieben oder gestrichen.',
        },
      ],
    },
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was man uns', accent: 'zu SEO fragt.' },
      items: [
        {
          q: 'Garantieren Sie die erste Seite bei Google?',
          a: 'Nein. Google selbst sagt, dass niemand Platz 1 garantieren kann. Garantieren können wir unsere Arbeit: eine schnelle Website, die Google lesen kann, mit einer Seite pro Leistung und einem Fortschritt, der Monat für Monat gemessen wird.',
        },
        {
          q: 'Wie lange dauert es, bis man etwas sieht?',
          a: 'Technische Korrekturen zeigen sich in der Search Console nach einigen Wochen, sobald Google die Seiten neu liest. Positionen bei umkämpften Suchen bewegen sich in Monaten, nicht in Tagen. Wenn Sie diesen Monat Kunden brauchen, bringt Google Ads ab dem ersten Tag Besucher.',
        },
        {
          q: 'Machen Sie SEO auch für eine bestehende WordPress-Website?',
          a: 'Ja, über die Wartung Business+ oder nach der Analyse. Wenn das Problem das Fundament selbst ist (schweres Theme, Dutzende Plugins, schwacher Wert auf dem Handy), sagen wir Ihnen ehrlich, ob sich Reparieren oder Neubauen lohnt.',
        },
        {
          q: 'Was ist lokales SEO?',
          a: 'Der Teil, der Sie bei „Elektriker Hermannstadt“ oder „in der Nähe“ auf die Karte bringt. Dort zählen Ihr Google-Profil und Ihre Bewertungen mehr als die Website. Deshalb ist Lokale Sichtbarkeit der günstigste erste Schritt.',
        },
        {
          q: 'Hilft das auch bei ChatGPT?',
          a: 'KI-Assistenten schauen auf dieselben Dinge: klare, überall gleiche Angaben, Bewertungen, Seiten, die genau sagen, was Sie machen und wo. Bei Lokale Sichtbarkeit machen wir den ChatGPT-Test vorher und nachher.',
        },
        {
          q: 'Muss ich Blogartikel schreiben?',
          a: 'Das ist keine Pflicht. Artikel helfen bei Suchen wie „was kostet“ oder „wie wähle ich“, wenn sich die Leute noch informieren. Bei Suchen „Leistung + Stadt“ zählen die Leistungsseiten mehr.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Mehr Kunden', accent: 'aus der Suche.' },
      services: ['vizibil-local', 'google-ads', 'mentenanta'],
      niches: ['refacere-site', 'landing-page', 'judetul-sibiu'],
      guidesTitle: 'Hilfreiche Ratgeber',
      guides: [
        { label: 'Lokales SEO: so erscheinen Sie in Google Maps', href: '/seo-local-google-maps/' },
        {
          label: 'Warum Sie nicht auf der ersten Google-Seite sind',
          href: '/de-ce-nu-apari-pe-prima-pagina-google-sibiu/',
        },
        {
          label: 'Google-Unternehmensprofil: 3 Einstellungen',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'Warum Ihre Website langsam ist', href: '/de-ce-site-ul-tau-este-lent/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE, 'de'),
};
