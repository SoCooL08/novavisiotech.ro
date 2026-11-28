/** /de/website-autowerkstatt/: die deutsche Fassung von /creare-site-service-auto/. */
import { pageHref } from '../config';
import { linkIn } from '../servicii/shared';
import type { BlockPage } from '../types';
import { auditCta, monthlyPlans } from './shared';

const MESSAGE =
  'Hallo! Ich habe eine Autowerkstatt und hätte gern eine kostenlose Analyse meiner Website.';

export const serviceAutoDe: BlockPage = {
  meta: {
    title: 'Website für Autowerkstätten in Hermannstadt | Nova Visio Tech',
    description:
      'Website für Autowerkstätten, gebaut für Terminanfragen: eine Seite pro Leistung, Telefon mit einem Klick, unter 3 Sekunden mobil. Hermannstadt, Kronstadt, ganz Rumänien.',
  },
  crumbs: [
    { label: 'Leistungen', href: pageHref('web-design', 'de') },
    { label: 'Website für Autowerkstätten', href: pageHref('service-auto', 'de') },
  ],
  service: { name: 'Website-Erstellung für Autowerkstätten', type: 'Webdesign' },
  hero: {
    eyebrow: 'Website für Autowerkstätten · Hermannstadt (Sibiu) und Kronstadt (Brașov)',
    title: 'Website für Autowerkstätten,',
    accent: 'gebaut, damit das Telefon klingelt.',
    lead: 'Es fängt nicht beim Design an. Es fängt in dem Moment an, in dem jemand wirklich nach Ihnen sucht: Sonntagabend, wenn eine Warnleuchte aufgegangen ist und er das Auto am Montag um 7 braucht. Findet er dann nur einen Eintrag bei Google Maps, ruft er jemand anderen an.',
    facts: [
      { value: '10 Tage', label: 'Arbeitstage, Basisversion' },
      { value: '< 3 s', label: 'Ladezeit mit mobilen Daten' },
      { value: '30 Tage', label: 'Garantie: wir erstatten die Einrichtung' },
    ],
    visual: 'local',
    primary: { label: 'Kostenlose Analyse anfragen', message: MESSAGE },
    secondary: { label: 'Preise ansehen', href: '#preturi' },
  },
  blocks: [
    {
      type: 'story',
      eyebrow: 'Das Problem',
      title: {
        main: 'Nicht, dass Sie keine Website haben.',
        accent: 'Sondern dass Sie keiner findet, wenn es zählt.',
      },
      text: 'Wir haben Dutzende Websites von Autowerkstätten in Hermannstadt und Kronstadt geöffnet. Das Muster wiederholt sich:',
      items: [
        {
          tag: 'Muster 1',
          title: 'Nur Google Maps',
          text: 'Sie haben gute Bewertungen und zufriedene Kunden, aber wer „Autowerkstatt“ sucht, sieht nur eine Markierung auf der Karte. Die Konkurrenz mit Website steht über Ihnen.',
        },
        {
          tag: 'Muster 2',
          title: 'Eine Website von 2016, liegen gelassen',
          text: 'Sie öffnet sich auf dem Handy langsam, der Text ist klein, die Nummer nicht anklickbar. Der Besucher schließt sie nach Sekunden und Sie erfahren nie, dass er da war.',
        },
        {
          tag: 'Muster 3',
          title: 'Es ist nicht zu sehen, was Sie genau machen',
          text: 'Da steht „Autoreparaturen“, aber gesucht wird „Zahnriemenwechsel“, „Computerdiagnose“, „TÜV“. Steht es nicht auf der Website, erscheinen Sie in der Suche nicht.',
        },
        {
          tag: 'Muster 4',
          title: 'Keine Möglichkeit, einen Termin zu machen',
          text: 'Kein Formular, kein WhatsApp. Wer Sie um 23:40 findet, kann keine Nachricht hinterlassen, und bis zum Morgen hat er es vergessen.',
        },
      ],
    },
    {
      type: 'bento',
      eyebrow: 'Das bekommen Sie',
      title: { main: 'Was eine Werkstatt-Website kann,', accent: 'die wirklich Termine bringt.' },
      text: 'Kein preisgekröntes Design. Ein paar Dinge, richtig gemacht:',
      items: [
        {
          title: 'Unter 3 Sekunden mit mobilen Daten',
          text: 'Nicht im WLAN im Büro, sondern im 4G, auf dem Parkplatz, so wie die Leute Sie wirklich suchen. Von Grund auf programmiert, ohne aufgeblähte Themes.',
        },
        {
          title: 'Eine Seite pro Leistung',
          text: 'Zahnriemen, Bremsen, Diagnose, Klimaanlage, TÜV. So erscheinen Sie bei Google für das, was gesucht wird, nicht für einen allgemeinen Begriff.',
        },
        {
          title: 'Telefon und WhatsApp mit einem Klick',
          text: 'Auf der ganzen Website, nicht versteckt im Footer oder in einem Formular mit neun Feldern.',
        },
        {
          title: 'Google-Bewertungen auf der Website',
          text: 'Den Beweis haben Sie schon. Er liegt nur auf Maps, wo ihn niemand sieht, der die Website öffnet.',
        },
        {
          title: 'Ihr Google-Profil, richtig eingerichtet',
          text: 'Öffnungszeiten, Leistungen, Fotos, Kategorien. Es ist kostenlos, und fast niemand füllt es richtig aus.',
        },
        {
          tag: 'Inklusive',
          title: 'Monatliche Wartung',
          text: 'Updates, Backups, Sicherheit und Stunden für Änderungen. Wir verschwinden nach dem Launch nicht.',
        },
      ],
    },
    {
      type: 'proof',
      eyebrow: 'Wir haben in der Branche gearbeitet',
      title: { main: 'Wir wissen, wie ein Autokunde', accent: 'sucht.' },
      text: 'Wir haben die Website für Metas Automobile geliefert, einen Autohandel in Hermannstadt: Fahrzeugbestand, Autokredit, Preisanfrage und Probefahrt. Wir wissen, was einen Kunden zum Anrufen bringt.',
      clients: ['metas'],
      internal: true,
      link: linkIn('portfolio', 'de'),
    },
    monthlyPlans(
      'Das Paket Wachstum enthält auch Google- und Meta-Werbung, für Werkstätten, die Termine wollen und nicht nur eine Online-Präsenz.',
      'de',
    ),
    {
      type: 'faq',
      eyebrow: 'Häufige Fragen',
      title: { main: 'Was Werkstätten', accent: 'uns fragen.' },
      items: [
        {
          q: 'Wie lange dauert es, bis sie fertig ist?',
          a: '10 Arbeitstage für die Basisversion, 15–20 für eine komplette Website. Der Termin steht fest und im Vertrag.',
        },
        {
          q: 'Ich habe schon eine Website. Lohnt sich Reparieren oder Neubau?',
          a: 'Das hängt davon ab, was darunter steckt. Wir sagen es Ihnen ehrlich, nachdem wir hineingeschaut haben, auch wenn die Antwort „Lassen Sie die Finger davon, sie ist in Ordnung“ lautet.',
        },
        {
          q: 'Muss ich die Texte selbst schreiben?',
          a: 'Nein. Wir schreiben sie, auf Basis dessen, was Sie uns am Telefon über Leistungen und Kunden erzählen. Sie bestätigen nur.',
        },
        {
          q: 'Was passiert, wenn etwas kaputtgeht?',
          a: 'Die Wartung ist im Abo enthalten. Sie zahlen nichts extra und suchen am Wochenende niemanden.',
        },
        {
          q: 'Ist Werbung Pflicht?',
          a: 'Nein. Das Paket Einstieg ist nur Website und Wartung. Das Werbebudget ist separat, und Sie zahlen es direkt an Google oder Meta.',
        },
      ],
    },
    {
      type: 'related',
      eyebrow: 'Siehe auch',
      title: { main: 'Nach der Website', accent: 'der nächste Schritt.' },
      services: ['google-ads', 'vizibil-local', 'mentenanta'],
      niches: ['meseriasi', 'transport', 'productie', 'brasov', 'romania'],
      guidesTitle: 'Ratgeber für die Website einer Autowerkstatt',
      guides: [
        {
          label: 'Was die Website einer Autowerkstatt enthalten sollte',
          href: '/site-service-auto-ce-trebuie-sa-contina/',
        },
        {
          label: 'Google Business Profile: 3 Einstellungen, die zählen',
          href: '/google-business-profile-sibiu-3-setari/',
        },
        { label: 'Was eine Website in Rumänien kostet', href: '/cat-costa-un-site-in-romania/' },
      ],
    },
  ],
  cta: auditCta(MESSAGE, 'de'),
};
