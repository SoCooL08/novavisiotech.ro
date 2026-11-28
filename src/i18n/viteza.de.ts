/** /de/website-speedtest/: die deutsche Fassung von viteza.ts (gleiche Felder). */
import { pageHref } from './config';
import { planByName } from './servicii/shared';
import type { VitezaContent } from './viteza';

const landing = planByName('Landing', 'de').price.replace(/^ab /, '');
const care = planByName('Esențial', 'de').price;

export const vitezaDe: VitezaContent = {
  meta: {
    title: 'Kostenloser Website-Speedtest: Ihr Google-PageSpeed-Wert',
    description:
      'Finden Sie in unter einer Minute heraus, wie schnell Ihre Website auf dem Handy lädt: Google-PageSpeed-Wert, LCP, CLS und was sie bremst. Kostenlos, ohne Konto.',
  },
  crumb: { label: 'Website-Speedtest', href: pageHref('viteza', 'de') },
  hero: {
    eyebrow: 'Website-Speedtest · kostenlos',
    title: 'Wie schnell lädt',
    accent: 'Ihre Website?',
    lead: 'Geben Sie die Adresse ein und Sie bekommen den offiziellen Google-PageSpeed-Wert, wie lange ein Mensch auf dem Handy wartet, bis er die Seite sieht, und was sie genau bremst. Ohne Konto, ohne E-Mail.',
  },
  form: {
    label: 'Website-Adresse',
    placeholder: 'ihre-firma.de',
    device: 'Testen auf',
    mobile: 'Handy',
    desktop: 'Computer',
    submit: 'Testen',
    note: 'Den Test macht Google (PageSpeed Insights), genau wie auf pagespeed.web.dev. Er dauert 20–40 Sekunden.',
    noscript: 'Der Test braucht JavaScript. Sie können ihn direkt ausführen auf',
  },
  run: {
    eyebrow: 'Der Test läuft',
    title: 'Google öffnet jetzt Ihre Website',
    progress: 'Fortschritt des Tests',
    elapsed: 'Sekunden',
  },
  result: {
    eyebrow: 'Ergebnis',
    titlePrefix: 'Ergebnis für',
    again: 'Andere Website testen',
    copy: 'Link kopieren',
    copied: 'Link kopiert',
    report: 'Vollständiger Bericht bei PageSpeed',
    scoresTitle: 'Die Google-Werte',
    compare: {
      title: 'Neben unserem Wert',
      yours: 'Ihre Website',
      ours: 'Diese Website',
      oursScore: 99,
      note: 'Derselbe Lighthouse-Test auf dem Handy, automatisch bei jeder Änderung unserer Website ausgeführt.',
    },
    metricsTitle: 'Wie lange ein Mensch wartet',
    metricsLead: 'Der Labortest: ein Mittelklasse-Handy im langsamen 4G, wie Google es simuliert.',
    metricsLeadDesktop: 'Der Labortest: ein Computer mit Kabelverbindung, wie Google es simuliert.',
    filmTitle: 'Wie sie lädt, Bild für Bild',
    filmLcp: 'der Hauptinhalt erscheint',
    race: {
      title: 'Das Rennen: Ihre Website neben unserer',
      lead: 'Die echten Bilder aus dem Google-Test, nebeneinander, in Echtzeit.',
      again: 'Noch einmal starten',
    },
    issuesTitle: 'Was sie am meisten bremst',
    issuesLead: 'Aus dem Google-Bericht, sortiert danach, wie viel Zeit die Seite gewinnen würde.',
    fieldTitle: 'Was echte Besucher erleben',
    fieldLead: 'Chrome-Daten (CrUX) der letzten 28 Tage, für 75 % der Besuche.',
    money: {
      text: 'Eine Deloitte-Studie für Google mit 37 Marken: 0,1 s schneller auf dem Handy brachten +8,4 % Conversions im Einzelhandel und +10,1 % im Tourismus.',
      source: 'Quelle: Milliseconds Make Millions (2020)',
      href: 'https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html',
    },
    cta: {
      title: 'Sollen wir sie reparieren?',
      whatsapp: 'Ich will sie schneller machen',
      prices: 'Preise ansehen',
    },
  },
  explain: {
    eyebrow: 'Was der Test misst',
    title: { main: 'Vier Werte,', accent: 'die zählen.' },
    lead: 'Google misst, was der Mensch erlebt, nicht wie „schön“ der Code ist. Die Schwellen unten sind die, die Google für die Core Web Vitals veröffentlicht.',
    items: [
      {
        abbr: 'Wert',
        name: 'Leistung (0–100)',
        text: 'Die Lighthouse-Note auf dem Handy, berechnet aus den Werten unten. 90–100 ist grün, 50–89 orange, unter 50 rot.',
        target: 'Unser Ziel: über 95',
      },
      {
        abbr: 'LCP',
        name: 'Hauptinhalt',
        text: 'Wann das größte Element auf dem Bildschirm erscheint: das Bild oben oder die Überschrift. Der Moment, in dem man spürt, dass die Seite „offen“ ist.',
        target: 'Gut: unter 2,5 s',
      },
      {
        abbr: 'INP / TBT',
        name: 'Reaktion auf Tippen',
        text: 'Wie lange es dauert, bis die Seite auf ein Tippen reagiert. Im Test sehen Sie es als TBT: wie lange das Handy von Skripten blockiert ist.',
        target: 'Gut: INP unter 200 ms',
      },
      {
        abbr: 'CLS',
        name: 'Stabilität',
        text: 'Wie sehr die Seite beim Laden „springt“: Buttons, die unter dem Finger wegrutschen, Text, den ein spät erscheinendes Bild nach unten schiebt.',
        target: 'Gut: unter 0,1',
      },
    ],
  },
  proof: {
    eyebrow: 'So arbeiten wir',
    title: { main: 'Unsere Websites', accent: 'bestehen diesen Test bei jeder Änderung.' },
    lead: 'Jede Änderung an einer von uns programmierten Website läuft zuerst durch einen automatischen Lighthouse-Test. Fällt die Leistung unter 95 oder geht der LCP über 2 Sekunden, geht die Änderung nicht online.',
    points: [
      { value: '99', label: 'Leistung auf dem Handy, auf dieser Website' },
      { value: '< 2 s', label: 'bis der Hauptinhalt erscheint' },
      { value: '0', label: 'Plugins zum Aktualisieren' },
    ],
    links: [
      { label: 'Von Grund auf programmierte Websites', href: pageHref('web-design', 'de') },
      { label: 'Wartung, die sie schnell hält', href: pageHref('mentenanta', 'de') },
      { label: 'Umgesetzte Projekte', href: pageHref('portfolio', 'de') },
    ],
  },
  faq: {
    eyebrow: 'Fragen',
    title: { main: 'Zum', accent: 'Speedtest.' },
    items: [
      {
        q: 'Warum kommt von Test zu Test ein anderer Wert heraus?',
        a: 'Der Test läuft jedes Mal auf einem Google-Server, und Ihre Website antwortet etwas anders: Der Server ist ausgelasteter, eine Anzeige oder ein externes Skript lädt langsamer. Unterschiede von ein paar Punkten sind normal. Führen Sie den Test 2–3 Mal aus und schauen Sie auf den mittleren Wert.',
      },
      {
        q: 'Welcher Wert ist gut?',
        a: 'Google färbt 90–100 grün, 50–89 orange und unter 50 rot. Auf dem Handy ist über 90 für eine Unternehmenswebsite oder einen Shop sehr gut. Wichtiger als der Wert sind die echten Zahlen: Hauptinhalt unter 2,5 s und eine Seite, die nicht springt.',
      },
      {
        q: 'Warum ist es auf dem Handy schlechter als auf dem Computer?',
        a: 'Auf dem Handy simuliert Google ein Mittelklasse-Handy im langsamen 4G, also einen echten Kunden im Auto oder auf dem Parkplatz. Das ist der harte Test, aber der, der zählt: Die meisten Besuche auf Websites lokaler Firmen kommen vom Handy.',
      },
      {
        q: 'Spielt die Geschwindigkeit für die Position bei Google eine Rolle?',
        a: 'Ja, aber nicht allein. Die Core Web Vitals (LCP, INP, CLS) gehören zu den Signalen der „Seitenerfahrung“, die Google nutzt, neben Inhalt und Relevanz. Eine schnelle Website steigt nicht nur durch Tempo, aber eine langsame verliert Menschen, bevor sie Ihr Angebot sehen.',
      },
      {
        q: 'Was kostet es, meine Website schneller zu machen?',
        a: `Das hängt davon ab, was der Bericht zeigt. Manchmal reichen ein paar Optimierungen (Bilder, Cache, Skripte), manchmal steckt die Website in einem schweren Theme und ein Neubau lohnt sich. Wir sagen Ihnen kostenlos, was möglich ist, sobald wir das Ergebnis gesehen haben. Eine neue, von uns programmierte Website startet bei ${landing} (Landingpage), und die Wartung, die sie schnell hält, ab ${care} pro Monat.`,
      },
      {
        q: 'Speichern Sie die Adresse, die ich teste?',
        a: 'Wir legen sie nicht in einer Datenbank ab und verlangen keine E-Mail. Die Adresse geht an Google, das den Test macht, und das Ergebnis liegt 30 Minuten im Speicher von Cloudflare, damit ein wiederholter Test sofort kommt. Danach verschwindet es.',
      },
    ],
  },
  cta: {
    eyebrow: 'Möchten Sie eine Website, die den Test besteht?',
    title: 'Lassen Sie uns reden',
    text: 'Schicken Sie uns das Ergebnis per WhatsApp und wir sagen Ihnen ehrlich, ob sich eine Reparatur oder ein Neubau lohnt.',
    message:
      'Hallo! Ich habe den Speedtest auf Ihrer Website gemacht und hätte gern Ihre Meinung zu meiner Website.',
  },
  client: {
    stages: {
      mobile: [
        'Wir öffnen die Website auf einem Test-Handy im langsamen 4G',
        'Wir warten auf den ersten Text auf dem Bildschirm',
        'Wir messen, wann der Hauptinhalt erscheint',
        'Wir prüfen, ob die Seite beim Laden springt',
        'Wir zählen die Skripte, die das Handy blockieren',
        'Wir prüfen Barrierefreiheit und Basis-SEO',
        'Wir berechnen den Endwert',
      ],
      desktop: [
        'Wir öffnen die Website auf einem Test-Computer',
        'Wir warten auf den ersten Text auf dem Bildschirm',
        'Wir messen, wann der Hauptinhalt erscheint',
        'Wir prüfen, ob die Seite beim Laden springt',
        'Wir zählen die Skripte, die die Seite blockieren',
        'Wir prüfen Barrierefreiheit und Basis-SEO',
        'Wir berechnen den Endwert',
      ],
    },
    device: { mobile: 'auf dem Handy', desktop: 'auf dem Computer' },
    verdict: { good: 'Schnell', average: 'Geht besser', poor: 'Langsam' },
    chip: { good: 'Gut', average: 'Mittel', poor: 'Schwach' },
    scores: {
      performance: 'Leistung',
      accessibility: 'Barrierefreiheit',
      bestPractices: 'Best Practices',
      seo: 'SEO',
    },
    outOf: 'von 100',
    metrics: {
      lcp: {
        name: 'Hauptinhalt',
        hint: 'wann das Bild oder die Überschrift oben erscheint',
        target: 'gut: unter 2,5 s',
      },
      fcp: {
        name: 'Erster Text',
        hint: 'wann der Mensch das Erste auf dem Bildschirm sieht',
        target: 'gut: unter 1,8 s',
      },
      tbt: {
        name: 'Blockade',
        hint: 'wie lange die Seite nicht auf Tippen reagiert',
        target: 'gut: unter 200 ms',
      },
      cls: {
        name: 'Stabilität',
        hint: 'wie sehr die Seite beim Laden springt',
        target: 'gut: unter 0,1',
      },
      si: {
        name: 'Visuelle Geschwindigkeit',
        hint: 'wie schnell sich der Bildschirm füllt',
        target: 'gut: unter 3,4 s',
      },
    },
    field: {
      lcp: 'Hauptinhalt (LCP)',
      inp: 'Reaktion auf Tippen (INP)',
      cls: 'Stabilität (CLS)',
      pass: 'Besteht den Core-Web-Vitals-Test',
      fail: 'Besteht den Core-Web-Vitals-Test nicht',
      origin: 'Daten für die ganze Domain (diese Seite hat allein nicht genug Besuche).',
      none: 'Google hat für diese Website noch nicht genug echte Chrome-Besuche, um sie zu zeigen. Es bleibt der Labortest oben.',
    },
    race: {
      done: 'fertig in {s}',
      win: 'Diese Website war {x}-mal schneller fertig.',
      close: 'Ihre Website ist etwa so schnell wie unsere. Sehr gut!',
      note: 'Derselbe Google-Test, dieselben Bedingungen: Ihre Website jetzt, unsere am {date}.',
    },
    issues: {
      none: 'Nichts Ernstes zu reparieren. Die Website liegt schon im grünen Bereich.',
      savings: '~{s} schneller',
    },
    cta: {
      poor: 'Eine langsame Website verliert Menschen, bevor sie das Angebot sehen. Schicken Sie uns das Ergebnis und wir sagen Ihnen kostenlos, was sich reparieren lässt und was es kostet.',
      average:
        'Ein paar Sekunden lassen sich noch gewinnen. Schicken Sie uns das Ergebnis und wir sagen Ihnen kostenlos, was Sie zuerst reparieren sollten.',
      good: 'Ihre Website ist schnell. Wenn sie nach jedem Update so bleiben soll, sehen Sie sich die Wartung an.',
      message:
        'Hallo! Ich habe den Speedtest auf Ihrer Website für {url} gemacht: {score}/100 {device}, der Hauptinhalt erscheint in {lcp}. Können Sie mir helfen, sie schneller zu machen?',
    },
    errors: {
      invalid: 'Die Adresse sieht nicht richtig aus. Schreiben Sie sie so: ihre-firma.de',
      limit:
        'Sie haben in den letzten Minuten viele Tests gemacht. Versuchen Sie es in ein paar Minuten noch einmal.',
      unreachable:
        'Google konnte die Website nicht öffnen: Vielleicht ist sie offline, die Adresse ist falsch oder sie blockiert Roboter. Prüfen Sie die Adresse und versuchen Sie es erneut.',
      quota:
        'Der Test funktioniert gerade nicht (Google-Limit). Sie können ihn direkt bei PageSpeed ausführen, mit schon eingetragener Adresse.',
      timeout:
        'Der Test hat zu lange gedauert. Versuchen Sie es erneut oder führen Sie ihn direkt bei PageSpeed aus.',
      failed:
        'Bei Google ist etwas schiefgegangen. Versuchen Sie es erneut oder führen Sie den Test direkt bei PageSpeed aus.',
      network:
        'Wir konnten keine Verbindung herstellen. Prüfen Sie Ihr Internet und versuchen Sie es erneut.',
      retry: 'Erneut versuchen',
      direct: 'In PageSpeed öffnen',
    },
  },
  schema: {
    name: 'Website-Speedtest',
    description:
      'Kostenloser Speedtest für Websites, mit dem Google-PageSpeed-Insights-Wert auf Handy und Computer, Core Web Vitals und Empfehlungen.',
  },
};
